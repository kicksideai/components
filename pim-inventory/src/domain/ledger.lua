-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The stock ledger. Every operation runs inside one transaction the caller
-- opened, locks the product across locations, first expires the row's held
-- reservations past their time, then decides, and writes the stock row, the
-- reservation row and the movement row together. The movement table is the
-- append-only record; stock rows are its sums. Each movement carries the row
-- balances after it, the product's available units over every location after
-- it and, when it took the product under its reorder point, that point.
local uuid = require("uuid")
local store = require("store")
local consts = require("consts")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

type Frame = { tx: persist_types.Executor, dialect: string, catalog_id: string, actor: string, now: string }
M.Frame = Frame

type Move = { key: string?, kind: string, delta_on_hand: integer, delta_reserved: integer, reservation_id: string?, note: string?, reorder_point: integer? }

local function invalid(code: string, message: string, details: types.JsonObject?): error
    local d: types.JsonObject = details or {}
    d.code = code
    return errors.new({ kind = errors.INVALID, message = message, details = d })
end

local function conflict(code: string, message: string): error
    return errors.new({ kind = errors.CONFLICT, message = message, details = { code = code } })
end

-- apply writes a movement and the stock row it leaves behind. The product's
-- available units are summed after the write; a movement that takes them from
-- at or above the reorder point to below it records the point.
local function apply(f: Frame, s: types.Stock, m: Move): (types.Movement?, error?)
    s.on_hand = s.on_hand + m.delta_on_hand
    s.reserved = s.reserved + m.delta_reserved
    s.available = s.on_hand - s.reserved
    s.updated_at = f.now
    local werr = store.write_stock(f.tx, f.catalog_id, s)
    if werr then return nil, werr end
    local available, aerr = store.product_available(f.tx, f.catalog_id, s.product_id)
    if aerr or available == nil then return nil, aerr end
    local delta_available = m.delta_on_hand - m.delta_reserved
    local low_point: integer? = nil
    local point = m.reorder_point
    if point and point > 0 and delta_available < 0 and available < point and available - delta_available >= point then
        low_point = point
    end
    local row: types.Movement = { movement_id = uuid.v7() :: string, key = m.key, product_id = s.product_id, location_id = s.location_id, kind = m.kind,
        delta_on_hand = m.delta_on_hand, delta_reserved = m.delta_reserved, on_hand = s.on_hand, reserved = s.reserved,
        product_available = available, low_point = low_point, reservation_id = m.reservation_id, note = m.note, actor = f.actor, at = f.now }
    local ierr = store.insert_movement(f.tx, f.catalog_id, row)
    if ierr then return nil, ierr end
    return row, nil
end

-- expire_row releases the held reservations of a locked row past now and
-- answers the stock as it stands after.
local function expire_row(f: Frame, s: types.Stock, limit: integer): (types.Stock?, integer?, error?)
    local held, err = store.held_on_row(f.tx, f.catalog_id, s.product_id, s.location_id, f.now, limit)
    if err or not held then return nil, nil, err end
    for _, r in ipairs(held) do
        local serr = store.settle_reservation(f.tx, f.catalog_id, r.reservation_id, "expired", f.now)
        if serr then return nil, nil, serr end
        local _, merr = apply(f, s, { kind = "expire", delta_on_hand = 0, delta_reserved = -r.qty, reservation_id = r.reservation_id })
        if merr then return nil, nil, merr end
    end
    return s, #held, nil
end

-- lock serializes product decisions and expires the row's stale holds.
local function lock(f: Frame, product_id: string, location_id: string, create: boolean): (types.Stock?, error?)
    local s, err = store.lock_stock(f.tx, f.dialect, f.catalog_id, product_id, location_id, create, f.now)
    if err then return nil, err end
    if not s then return nil, nil end
    local after, _, eerr = expire_row(f, s, consts.LIMITS.page)
    if eerr then return nil, eerr end
    local remaining, rerr = store.held_on_row(f.tx, f.catalog_id, product_id, location_id, f.now, 1)
    if rerr then return nil, rerr end
    if #remaining > 0 then return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "inventory expiry has another bounded page", details = { code = "expiry_pending" } }) end
    return after, eerr
end

-- replay answers a stored movement when its key names the same request.
local function replay_movement(f: Frame, key: string, product_id: string, location_id: string, kind: string, delta: integer, note: string?): (types.MovementResult?, error?)
    local m, err = store.movement_by_key(f.tx, f.catalog_id, key)
    if err then return nil, err end
    if not m then return nil, nil end
    if m.product_id ~= product_id or m.location_id ~= location_id or m.kind ~= kind or m.delta_on_hand ~= delta or m.note ~= note then
        return nil, conflict("idempotency_mismatch", "key " .. key .. " was used with a different request")
    end
    local rows, serr = store.stock_rows(f.tx, f.catalog_id, { product_id }, location_id, 1, nil)
    if serr or not rows then return nil, serr end
    return { movement = m, stock = rows[1], replayed = true }, nil
end

-- receive adds qty units to the row.
function M.receive(f: Frame, key: string, product_id: string, location_id: string, qty: integer, note: string?): (types.MovementResult?, error?)
    local s, err = lock(f, product_id, location_id, true)
    if err or not s then return nil, err or errors.new({ details = { code = "row_corrupt" }, kind = errors.INTERNAL, message = "stock row missing after create" }) end
    local replayed, rerr = replay_movement(f, key, product_id, location_id, "receive", qty, note)
    if rerr or replayed then return replayed, rerr end
    local m, merr = apply(f, s, { key = key, kind = "receive", delta_on_hand = qty, delta_reserved = 0, note = note })
    if merr or not m then return nil, merr end
    return { movement = m, stock = s, replayed = false }, nil
end

-- adjust sets on_hand to a counted value; the delta is what the ledger records.
function M.adjust(f: Frame, key: string, product_id: string, location_id: string, on_hand: integer, note: string?, reorder_point: integer?): (types.MovementResult?, error?)
    local s, err = lock(f, product_id, location_id, true)
    if err or not s then return nil, err or errors.new({ details = { code = "row_corrupt" }, kind = errors.INTERNAL, message = "stock row missing after create" }) end
    local prior, perr = store.movement_by_key(f.tx, f.catalog_id, key)
    if perr then return nil, perr end
    if prior then
        if prior.product_id ~= product_id or prior.location_id ~= location_id or prior.kind ~= "adjust" or prior.on_hand ~= on_hand or prior.note ~= note then
            return nil, conflict("idempotency_mismatch", "key " .. key .. " was used with a different request")
        end
        return { movement = prior, stock = s, replayed = true }, nil
    end
    if on_hand < s.reserved then
        return nil, invalid("reserved_exceeds", "on_hand " .. on_hand .. " is below the " .. s.reserved .. " units held", { reserved = s.reserved })
    end
    local m, merr = apply(f, s, { key = key, kind = "adjust", delta_on_hand = on_hand - s.on_hand, delta_reserved = 0, note = note, reorder_point = reorder_point })
    if merr or not m then return nil, merr end
    return { movement = m, stock = s, replayed = false }, nil
end

-- reserve holds qty units until expires_at.
function M.reserve(f: Frame, key: string, product_id: string, location_id: string, qty: integer, expires_at: string, ttl_seconds: integer, reorder_point: integer?): (types.ReservationResult?, error?)
    local s, err = lock(f, product_id, location_id, true)
    if err or not s then return nil, err or errors.new({ details = { code = "row_corrupt" }, kind = errors.INTERNAL, message = "stock row missing after create" }) end
    local prior, perr = store.reservation_by_key(f.tx, f.catalog_id, key)
    if perr then return nil, perr end
    if prior then
        if prior.product_id ~= product_id or prior.location_id ~= location_id or prior.qty ~= qty or prior.ttl_seconds ~= ttl_seconds then
            return nil, conflict("idempotency_mismatch", "key " .. key .. " was used with a different request")
        end
        return { reservation = prior, stock = s, replayed = true }, nil
    end
    if s.available < qty then
        return nil, invalid("insufficient_stock", "only " .. s.available .. " of " .. qty .. " units available", { available = s.available })
    end
    local r: types.Reservation = { reservation_id = uuid.v7() :: string, key = key, product_id = product_id, location_id = location_id, qty = qty,
        state = "held", expires_at = expires_at, ttl_seconds = ttl_seconds, actor = f.actor, created_at = f.now, updated_at = f.now }
    local ierr = store.insert_reservation(f.tx, f.catalog_id, r)
    if ierr then return nil, ierr end
    local _, merr = apply(f, s, { kind = "reserve", delta_on_hand = 0, delta_reserved = qty, reservation_id = r.reservation_id, reorder_point = reorder_point })
    if merr then return nil, merr end
    return { reservation = r, stock = s, replayed = false }, nil
end

-- find answers the reservation a settle request names.
function M.find(db: persist_types.Executor, catalog_id: string, key: string?, reservation_id: string?): (types.Reservation?, error?)
    if reservation_id and reservation_id ~= "" then return store.reservation(db, catalog_id, reservation_id) end
    if key and key ~= "" then return store.reservation_by_key(db, catalog_id, key) end
    return nil, invalid("reservation_required", "key or reservation_id required")
end

-- settle moves a held reservation to committed or released. A reservation
-- already in the target state replays; one settled otherwise conflicts.
function M.settle(f: Frame, r: types.Reservation, state: string): (types.ReservationResult?, error?)
    local s, err = lock(f, r.product_id, r.location_id, false)
    if err then return nil, err end
    if not s then return nil, errors.new({ details = { code = "row_corrupt" }, kind = errors.INTERNAL, message = "reservation names a stock row that does not exist" }) end
    local current, cerr = store.reservation(f.tx, f.catalog_id, r.reservation_id)
    if cerr or not current then return nil, cerr or errors.new({ details = { code = "reservation_not_found" }, kind = errors.NOT_FOUND, message = "reservation not found" }) end
    if current.state == state then return { reservation = current, stock = s, replayed = true }, nil end
    if current.state == "expired" then
        if state == "released" then return { reservation = current, stock = s, replayed = true }, nil end
        return nil, invalid("reservation_expired", "reservation expired at " .. current.expires_at, { expires_at = current.expires_at })
    end
    if current.state ~= "held" then
        return nil, conflict("reservation_settled", "reservation is already " .. current.state)
    end
    local serr = store.settle_reservation(f.tx, f.catalog_id, current.reservation_id, state, f.now)
    if serr then return nil, serr end
    local delta_on_hand = state == "committed" and -current.qty or 0
    local _, merr = apply(f, s, { kind = state == "committed" and "commit" or "release", delta_on_hand = delta_on_hand, delta_reserved = -current.qty, reservation_id = current.reservation_id })
    if merr then return nil, merr end
    current.state = state
    current.updated_at = f.now
    return { reservation = current, stock = s, replayed = false }, nil
end

-- expire_rows expires the stale holds of the given rows.
function M.expire_rows(f: Frame, rows: { { product_id: string, location_id: string } }): (integer?, error?)
    local total = 0
    local seen: { [string]: boolean } = {}
    for _, row in ipairs(rows) do
        local key = row.product_id .. "/" .. row.location_id
        if seen[key] then goto continue end
        seen[key] = true
        if total >= consts.LIMITS.page then break end
        local s, err = store.lock_stock(f.tx, f.dialect, f.catalog_id, row.product_id, row.location_id, false, f.now)
        if err then return nil, err end
        if s then
            local _, n, eerr = expire_row(f, s, consts.LIMITS.page - total)
            if eerr then return nil, eerr end
            total = total + (n or 0)
        end
        ::continue::
    end
    return total, nil
end

type Released = { released: integer, spent: integer, more: boolean }
M.Released = Released

-- A deletion settles at most limit reservations across all product locations.
function M.release_product(f: Frame, product_id: string, note: string, limit: integer): (Released?, error?)
    local lerr = store.lock_product(f.tx, f.dialect, f.catalog_id, product_id)
    if lerr then return nil, lerr end
    local held, err = store.held_of_products(f.tx, f.catalog_id, { product_id }, limit + 1, nil, nil)
    if err or not held then return nil, err end
    local released = 0
    for i = 1, math.min(limit, #held) do
        local r = held[i]
        local s, serr = store.lock_stock(f.tx, f.dialect, f.catalog_id, product_id, r.location_id, false, f.now)
        if serr then return nil, serr end
        if not s then return nil, errors.new({ kind = errors.INTERNAL, message = "reservation names no stock row", details = { code = "row_corrupt" } }) end
        local expired = r.expires_at <= f.now
        local state, kind = expired and "expired" or "released", expired and "expire" or "release"
        local rerr = store.settle_reservation(f.tx, f.catalog_id, r.reservation_id, state, f.now)
        if rerr then return nil, rerr end
        local _, merr = apply(f, s, { kind = kind, delta_on_hand = 0, delta_reserved = -r.qty, reservation_id = r.reservation_id, note = note })
        if merr then return nil, merr end
        if not expired then released = released + 1 end
    end
    return { released = released, spent = math.min(limit, #held), more = #held > limit }, nil
end

return M
