-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Publication of inventory events on the inventory attachment's thread. The
-- ledger commits first; every movement without a publication stamp is then
-- appended, oldest first, under the service's publish and append grants, and
-- stamped. Each event carries the movement id as its external identity, so a
-- publisher that stamped nothing after a successful append repeats the append
-- and the threads writer answers the stored event instead of a second one.
local contract = require("contract")
local error_envelope = require("error_envelope")
local clock = require("clock")
local consts = require("consts")
local store = require("store")
local types = require("types")

local M = {}

local L = consts.LIMITS
local EV = consts.EVENTS

type Event = { type: string, body: types.JsonObject, external: { external_source: string, external_id: string } }
type Client = { append_events: (Client, types.JsonObject) -> (unknown, error?) }
type Page = { thread_id: string, events: { Event }, ids: { string } }

local function open(): (Client?, error?)
    local def, err = contract.get(consts.THREADS_CONTRACT)
    if err then return nil, errors.wrap(err, "threads contract unavailable") end
    if not def then return nil, errors.new({ details = { code = "contract_unavailable" }, kind = errors.UNAVAILABLE, message = "threads contract unavailable" }) end
    local client, oerr = def:open()
    if oerr then return nil, errors.wrap(oerr, "threads open failed") end
    if not client then return nil, errors.new({ details = { code = "contract_unavailable" }, kind = errors.UNAVAILABLE, message = "threads open returned no client" }) end
    return client :: Client, nil
end

local function event(event_type: string, external_id: string, body: types.JsonObject): Event
    return { type = event_type, body = body, external = { external_source = consts.EVENT_SOURCE, external_id = external_id } }
end

-- events_of derives a movement's events: the stock change, the reorder point
-- crossing it recorded, and the reservation state it settled.
local function events_of(db: types.Executor, catalog_id: string, m: types.Movement): ({ Event }?, error?)
    local out: { Event } = {}
    out[#out + 1] = event(EV.stock_changed, m.movement_id, {
        movement_id = m.movement_id, key = m.key, product_id = m.product_id, location_id = m.location_id, kind = m.kind,
        delta_on_hand = m.delta_on_hand, delta_reserved = m.delta_reserved, on_hand = m.on_hand, reserved = m.reserved,
        available = m.on_hand - m.reserved, reservation_id = m.reservation_id, note = m.note, actor = m.actor, at = m.at,
    })
    if m.low_point then
        out[#out + 1] = event(EV.stock_low, m.movement_id .. "/low", {
            movement_id = m.movement_id, product_id = m.product_id, location_id = m.location_id,
            reorder_point = m.low_point, available = m.product_available, actor = m.actor, at = m.at,
        })
    end
    local reservation_event = EV.reservation[m.kind]
    if m.reservation_id and reservation_event then
        local r, rerr = store.reservation(db, catalog_id, m.reservation_id :: string)
        if rerr then return nil, rerr end
        if not r then return nil, errors.new({ details = { code = "row_corrupt" }, kind = errors.INTERNAL, message = "movement " .. m.movement_id .. " names a reservation that does not exist" }) end
        local state = ({ reserve = "held", commit = "committed", release = "released", expire = "expired" })[m.kind] :: string
        out[#out + 1] = event(reservation_event, m.movement_id .. "/reservation", {
            movement_id = m.movement_id, reservation_id = r.reservation_id, key = r.key, product_id = r.product_id, location_id = r.location_id,
            qty = r.qty, state = state, expires_at = r.expires_at, actor = m.actor, at = m.at,
        })
    end
    return out, nil
end

-- page reads the oldest unpublished movements and their events.
local function page(catalog_id: string): (Page?, error?)
    return store.read(function(db: types.Executor): (Page?, error?)
        local rows, err = store.unpublished_movements(db, catalog_id, L.publish_page)
        if err or not rows then return nil, err end
        if #rows == 0 then return { thread_id = "", events = {}, ids = {} }, nil end
        local thread_id, terr = store.catalog_attachment(db, catalog_id)
        if terr then return nil, terr end
        if not thread_id then
            return nil, errors.new({ kind = errors.CONFLICT, retryable = true, message = "the inventory attachment of this catalog is not bound yet",
                details = { code = "attachment_unbound" } })
        end
        local events: { Event } = {}
        local ids: { string } = {}
        for _, m in ipairs(rows) do
            local own, eerr = events_of(db, catalog_id, m)
            if eerr or not own then return nil, eerr end
            for _, e in ipairs(own) do events[#events + 1] = e end
            ids[#ids + 1] = m.movement_id
        end
        return { thread_id = thread_id, events = events, ids = ids }, nil
    end)
end

local function pending(cause: error?): error
    return errors.new({ kind = errors.UNAVAILABLE, retryable = true,
        message = "inventory publication is pending after ledger commit",
        details = { code = "publication_pending", committed = true, cause = cause and error_envelope.encode(cause) or nil } })
end

-- Publishes at most pages batches and reports whether unpublished movements remain.
function M.drain(catalog_id: string, pages: integer?): (integer?, boolean?, error?)
    local client: Client? = nil
    local total = 0
    local completed = 0
    while pages == nil or completed < pages do
        local p, perr = page(catalog_id)
        if perr or not p then return nil, nil, pending(perr) end
        if #p.ids == 0 then break end
        if not client then
            local c, oerr = open()
            if oerr or not c then return nil, nil, pending(oerr) end
            client = c
        end
        local _, aerr = (client :: Client):append_events({ thread_id = p.thread_id, events = p.events })
        if aerr then return nil, nil, pending(aerr) end
        local _, serr = store.transaction("inventory publication", function(tx: types.Executor, _dialect: string): (boolean?, error?)
            local merr = store.mark_published(tx, catalog_id, p.ids, clock.utc_now())
            if merr then return nil, merr end
            return true, nil
        end)
        if serr then return nil, nil, pending(serr) end
        total = total + #p.ids
        completed = completed + 1
    end
    local remaining, err = store.read(function(db: types.Executor): ({ types.Movement }?, error?)
        return store.unpublished_movements(db, catalog_id, 1)
    end)
    if err then return nil, nil, pending(err) end
    return total, #remaining > 0, nil
end

type Target = { movement_id: string?, reservation_id: string?, kind: string? }
M.Target = Target

function M.run(catalog_id: string, target: Target?, drain_all: boolean?): (integer?, error?)
    local pages: integer? = nil
    if not drain_all then pages = L.publish_pages end
    local total, more, err = M.drain(catalog_id, pages)
    if err then return nil, err end
    if more and target then
        local waiting, perr = store.read(function(db: types.Executor): (boolean?, error?)
            local rows, err = db:query("SELECT movement_id FROM " .. consts.TABLES.movement .. " WHERE catalog_id=$1 AND published_at IS NULL AND (movement_id=$2 OR (reservation_id=$3 AND kind=$4)) LIMIT 1",
                { catalog_id, target.movement_id or "", target.reservation_id or "", target.kind or "" })
            if err then return nil, errors.wrap(err, "command publication target read failed") end
            return #rows > 0, nil
        end)
        if perr then return nil, pending(perr) end
        more = waiting
    end
    if more then return nil, pending(nil) end
    return total, nil
end

return M
