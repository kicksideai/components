-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Row access over the inventory tables. Every write of the plugin runs through
-- transaction, which locks nothing itself: the ledger locks the product before
-- deciding on a stock row. Placeholders are numbered in order of appearance; the driver
-- binds them positionally.
local sql = require("sql")
local registry = require("registry")
local consts = require("consts")
local persist_types = require("persist_types")
local types = require("types")
local rows = require("rows")

local M = {}

local T = consts.TABLES

local function unconfigured(): error
    return errors.new({ details = { code = "database_unavailable" }, kind = errors.UNAVAILABLE, message = "inventory database is not configured" })
end

local function db_id(): (string?, error?)
    local entry, err = registry.get(consts.DB_CONFIG)
    if err then return nil, errors.wrap(err, "inventory database configuration lookup failed") end
    if not entry then return nil, unconfigured() end
    local db_id = (entry.meta or {}).db_id
    if type(db_id) ~= "string" or db_id == "" then return nil, unconfigured() end
    return db_id, nil
end

function M.open(): (sql.DB?, error?)
    local db_id, id_err = db_id()
    if not db_id then return nil, id_err end
    local db, err = sql.get(db_id)
    if err then return nil, err end
    if not db then return nil, errors.new({ details = { code = "database_unavailable" }, kind = errors.UNAVAILABLE, message = "inventory database unavailable" }) end
    return db, nil
end

-- transaction runs fn in one transaction: it commits when fn succeeds and rolls
-- back when fn answers with an error.
function M.transaction<T>(what: string, fn: (persist_types.Executor, string) -> (T?, error?)): (T?, error?)
    local db, err = M.open()
    if not db then return nil, err end
    local tx, berr = db:begin()
    if berr then
        db:release()
        return nil, errors.wrap(berr, what .. " begin failed")
    end
    local out, ferr = fn(tx, db:type())
    if ferr then
        tx:rollback()
        db:release()
        return nil, ferr
    end
    local _, cerr = tx:commit()
    db:release()
    if cerr then return nil, errors.wrap(cerr, what .. " commit failed") end
    return out, nil
end

-- read runs fn over one connection without a transaction.
function M.read<T>(fn: (persist_types.Executor) -> (T?, error?)): (T?, error?)
    local db, err = M.open()
    if not db then return nil, err end
    local out, ferr = fn(db)
    db:release()
    return out, ferr
end

local text, int, maybe = rows.text, rows.int, rows.maybe

-- locations

function M.locations(db: persist_types.Executor, catalog_id: string, active_only: boolean, after: string?, limit: integer): ({ types.Location }?, error?)
    local statement = "SELECT * FROM " .. T.location .. " WHERE catalog_id = $1" .. (active_only and " AND active = 1" or "") .. " AND code>$2 ORDER BY code LIMIT " .. limit
    local result_rows, err = db:query(statement, { catalog_id, after or "" })
    if err then return nil, errors.wrap(err, "location list failed") end
    local out: { types.Location } = {}
    for _, r in ipairs(result_rows or {}) do
        local item, rerr = rows.location(r)
        if rerr then return nil, rerr end
        out[#out + 1] = item :: types.Location
    end
    return out, nil
end

function M.location(db: persist_types.Executor, catalog_id: string, location_id: string): (types.Location?, error?)
    local result_rows, err = db:query("SELECT * FROM " .. T.location .. " WHERE catalog_id = $1 AND location_id = $2", { catalog_id, location_id })
    if err then return nil, errors.wrap(err, "location read failed") end
    local row = result_rows and result_rows[1]
    if not row then return nil, nil end
    return rows.location(row)
end

function M.location_by_code(db: persist_types.Executor, catalog_id: string, code: string): (types.Location?, error?)
    local result_rows, err = db:query("SELECT * FROM " .. T.location .. " WHERE catalog_id = $1 AND code = $2", { catalog_id, code })
    if err then return nil, errors.wrap(err, "location read failed") end
    local row = result_rows and result_rows[1]
    if not row then return nil, nil end
    return rows.location(row)
end

function M.insert_location(db: persist_types.Executor, catalog_id: string, l: types.Location): error?
    local _, err = db:execute("INSERT INTO " .. T.location .. " (catalog_id, location_id, code, title, active, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7)",
        { catalog_id, l.location_id, l.code, l.title, l.active and 1 or 0, l.created_at, l.updated_at })
    if err then return errors.wrap(err, "location insert failed") end
    return nil
end

function M.update_location(db: persist_types.Executor, catalog_id: string, l: types.Location): error?
    local _, err = db:execute("UPDATE " .. T.location .. " SET code = $1, title = $2, active = $3, updated_at = $4 WHERE catalog_id = $5 AND location_id = $6",
        { l.code, l.title, l.active and 1 or 0, l.updated_at, catalog_id, l.location_id })
    if err then return errors.wrap(err, "location update failed") end
    return nil
end

-- stock

-- Product locks serialize decisions across every location of a product.
function M.lock_product(tx: persist_types.Executor, dialect: string, catalog_id: string, product_id: string): error?
    if dialect == sql.type.POSTGRES then
        local _, err = tx:query("SELECT pg_advisory_xact_lock(hashtext($1), hashtext($2))", { catalog_id, product_id })
        if err then return errors.wrap(err, "product stock lock failed") end
    else
        local _, err = tx:execute("UPDATE " .. T.attachment .. " SET attachment_id=attachment_id WHERE catalog_id=$1", { catalog_id })
        if err then return errors.wrap(err, "product stock writer lock failed") end
    end
    return nil
end

-- lock_stock reads one stock row under the writer lock, creating a zero row
-- first when asked, so every decision on the row serializes behind it.
function M.lock_stock(tx: persist_types.Executor, dialect: string, catalog_id: string, product_id: string, location_id: string, create: boolean, now: string): (types.Stock?, error?)
    local lerr = M.lock_product(tx, dialect, catalog_id, product_id)
    if lerr then return nil, lerr end
    if create then
        local _, ierr = tx:execute("INSERT INTO " .. T.stock .. " (catalog_id, product_id, location_id, on_hand, reserved, available, updated_at) VALUES ($1, $2, $3, 0, 0, 0, $4) ON CONFLICT (catalog_id, product_id, location_id) DO NOTHING",
            { catalog_id, product_id, location_id, now })
        if ierr then return nil, errors.wrap(ierr, "stock row create failed") end
    end
    local suffix = dialect == sql.type.POSTGRES and " FOR UPDATE" or ""
    local result_rows, err = tx:query("SELECT * FROM " .. T.stock .. " WHERE catalog_id = $1 AND product_id = $2 AND location_id = $3" .. suffix,
        { catalog_id, product_id, location_id })
    if err then return nil, errors.wrap(err, "stock lock failed") end
    local row = result_rows and result_rows[1]
    if not row then return nil, nil end
    return rows.stock(row)
end

function M.write_stock(tx: persist_types.Executor, catalog_id: string, s: types.Stock): error?
    local _, err = tx:execute("UPDATE " .. T.stock .. " SET on_hand = $1, reserved = $2, available = $3, updated_at = $4 WHERE catalog_id = $5 AND product_id = $6 AND location_id = $7",
        { s.on_hand, s.reserved, s.on_hand - s.reserved, s.updated_at, catalog_id, s.product_id, s.location_id })
    if err then return errors.wrap(err, "stock write failed") end
    return nil
end

function M.stock_rows(db: persist_types.Executor, catalog_id: string, product_ids: { string }, location_id: string?, limit: integer, after: types.StockCursor?): ({ types.Stock }?, error?)
    if #product_ids == 0 then return {}, nil end
    local params: { unknown } = { catalog_id }
    local marks: { string } = {}
    for _, id in ipairs(product_ids) do
        params[#params + 1] = id
        marks[#marks + 1] = "$" .. #params
    end
    local statement = "SELECT * FROM " .. T.stock .. " WHERE catalog_id = $1 AND product_id IN (" .. table.concat(marks, ", ") .. ")"
    if location_id then
        params[#params + 1] = location_id
        statement = statement .. " AND location_id = $" .. #params
    end
    if after then
        params[#params + 1] = after.product_id
        local product = "$" .. #params
        params[#params + 1] = after.product_id
        local equal = "$" .. #params
        params[#params + 1] = after.location_id
        statement = statement .. " AND (product_id>" .. product .. " OR (product_id=" .. equal .. " AND location_id>$" .. #params .. "))"
    end
    local result_rows, err = db:query(statement .. " ORDER BY product_id, location_id LIMIT " .. limit, params)
    if err then return nil, errors.wrap(err, "stock read failed") end
    local out: { types.Stock } = {}
    for _, r in ipairs(result_rows or {}) do
        local item, rerr = rows.stock(r)
        if rerr then return nil, rerr end
        out[#out + 1] = item :: types.Stock
    end
    return out, nil
end

-- reservations

function M.reservation(db: persist_types.Executor, catalog_id: string, reservation_id: string): (types.Reservation?, error?)
    local result_rows, err = db:query("SELECT * FROM " .. T.reservation .. " WHERE catalog_id = $1 AND reservation_id = $2", { catalog_id, reservation_id })
    if err then return nil, errors.wrap(err, "reservation read failed") end
    local row = result_rows and result_rows[1]
    if not row then return nil, nil end
    return rows.reservation(row)
end

function M.reservation_by_key(db: persist_types.Executor, catalog_id: string, key: string): (types.Reservation?, error?)
    local result_rows, err = db:query("SELECT * FROM " .. T.reservation .. " WHERE catalog_id = $1 AND key = $2", { catalog_id, key })
    if err then return nil, errors.wrap(err, "reservation read failed") end
    local row = result_rows and result_rows[1]
    if not row then return nil, nil end
    return rows.reservation(row)
end

function M.insert_reservation(tx: persist_types.Executor, catalog_id: string, r: types.Reservation): error?
    local _, err = tx:execute("INSERT INTO " .. T.reservation .. " (catalog_id, reservation_id, key, product_id, location_id, qty, state, expires_at, ttl_seconds, actor, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)",
        { catalog_id, r.reservation_id, r.key, r.product_id, r.location_id, r.qty, r.state, r.expires_at, r.ttl_seconds, r.actor, r.created_at, r.updated_at })
    if err then return errors.wrap(err, "reservation insert failed") end
    return nil
end

function M.settle_reservation(tx: persist_types.Executor, catalog_id: string, reservation_id: string, state: string, now: string): error?
    local _, err = tx:execute("UPDATE " .. T.reservation .. " SET state = $1, updated_at = $2 WHERE catalog_id = $3 AND reservation_id = $4", { state, now, catalog_id, reservation_id })
    if err then return errors.wrap(err, "reservation update failed") end
    return nil
end

-- held_on_row lists the held reservations of one stock row; with before, only
-- those expiring at or before that instant.
function M.held_on_row(tx: persist_types.Executor, catalog_id: string, product_id: string, location_id: string, before: string?, limit: integer): ({ types.Reservation }?, error?)
    local statement = "SELECT * FROM " .. T.reservation .. " WHERE catalog_id = $1 AND product_id = $2 AND location_id = $3 AND state = 'held'"
    local params: { unknown } = { catalog_id, product_id, location_id }
    if before then
        params[#params + 1] = before
        statement = statement .. " AND expires_at <= $4"
    end
    local result_rows, err = tx:query(statement .. " ORDER BY created_at, reservation_id" .. " LIMIT " .. limit, params)
    if err then return nil, errors.wrap(err, "reservation scan failed") end
    local out: { types.Reservation } = {}
    for _, r in ipairs(result_rows or {}) do
        local item, rerr = rows.reservation(r)
        if rerr then return nil, rerr end
        out[#out + 1] = item :: types.Reservation
    end
    return out, nil
end

-- Returns a bounded page of expired reservation candidates; stock rows may repeat.
function M.expired_rows(db: persist_types.Executor, catalog_id: string, now: string, limit: integer): ({ { product_id: string, location_id: string } }?, error?)
    local result_rows, err = db:query("SELECT product_id, location_id FROM " .. T.reservation .. " WHERE catalog_id = $1 AND state = 'held' AND expires_at <= $2 ORDER BY product_id, location_id LIMIT " .. limit,
        { catalog_id, now })
    if err then return nil, errors.wrap(err, "expiry scan failed") end
    local out: { { product_id: string, location_id: string } } = {}
    for _, r in ipairs(result_rows or {}) do
        local derr = rows.check(r, { "product_id", "location_id" }, {})
        if derr then return nil, derr end
        out[#out + 1] = { product_id = text(r, "product_id"), location_id = text(r, "location_id") }
    end
    return out, nil
end

function M.held_of_products(db: persist_types.Executor, catalog_id: string, product_ids: { string }, limit: integer, after: types.StockCursor?, location_id: string?): ({ types.Reservation }?, error?)
    if #product_ids == 0 then return {}, nil end
    local params: { unknown } = { catalog_id }
    local marks: { string } = {}
    for _, id in ipairs(product_ids) do
        params[#params + 1] = id
        marks[#marks + 1] = "$" .. #params
    end
    local statement = "SELECT * FROM " .. T.reservation .. " WHERE catalog_id=$1 AND state='held' AND product_id IN (" .. table.concat(marks, ", ") .. ")"
    if location_id then
        params[#params + 1] = location_id
        statement = statement .. " AND location_id=$" .. #params
    end
    if after then
        params[#params + 1] = after.expires_at
        local expires = "$" .. #params
        params[#params + 1] = after.expires_at
        local equal = "$" .. #params
        params[#params + 1] = after.reservation_id
        statement = statement .. " AND (expires_at>" .. expires .. " OR (expires_at=" .. equal .. " AND reservation_id>$" .. #params .. "))"
    end
    local result_rows, err = db:query(statement .. " ORDER BY expires_at,reservation_id LIMIT " .. limit, params)
    if err then return nil, errors.wrap(err, "reservation read failed") end
    local out: { types.Reservation } = {}
    for _, r in ipairs(result_rows or {}) do
        local item, rerr = rows.reservation(r)
        if rerr then return nil, rerr end
        out[#out + 1] = item :: types.Reservation
    end
    return out, nil
end

-- reservations pages a catalog's reservations newest first by id; after is the
-- last id of the previous page.
function M.reservations(db: persist_types.Executor, catalog_id: string, product_id: string?, state: string?, after: string?, limit: integer): ({ types.Reservation }?, error?)
    local params: { unknown } = { catalog_id }
    local clauses: { string } = { "catalog_id = $1" }
    if product_id then
        params[#params + 1] = product_id
        clauses[#clauses + 1] = "product_id = $" .. #params
    end
    if state then
        params[#params + 1] = state
        clauses[#clauses + 1] = "state = $" .. #params
    end
    if after then
        params[#params + 1] = after
        clauses[#clauses + 1] = "reservation_id < $" .. #params
    end
    local result_rows, err = db:query("SELECT * FROM " .. T.reservation .. " WHERE " .. table.concat(clauses, " AND ") .. " ORDER BY reservation_id DESC LIMIT " .. (limit + 1), params)
    if err then return nil, errors.wrap(err, "reservation list failed") end
    local out: { types.Reservation } = {}
    for _, r in ipairs(result_rows or {}) do
        local item, rerr = rows.reservation(r)
        if rerr then return nil, rerr end
        out[#out + 1] = item :: types.Reservation
    end
    return out, nil
end

-- movements

function M.movement_by_key(db: persist_types.Executor, catalog_id: string, key: string): (types.Movement?, error?)
    local result_rows, err = db:query("SELECT * FROM " .. T.movement .. " WHERE catalog_id = $1 AND key = $2", { catalog_id, key })
    if err then return nil, errors.wrap(err, "movement read failed") end
    local row = result_rows and result_rows[1]
    if not row then return nil, nil end
    return rows.movement(row)
end

function M.insert_movement(tx: persist_types.Executor, catalog_id: string, m: types.Movement): error?
    local _, err = tx:execute("INSERT INTO " .. T.movement .. " (catalog_id, movement_id, key, product_id, location_id, kind, delta_on_hand, delta_reserved, on_hand, reserved, product_available, low_point, reservation_id, note, actor, at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)",
        { catalog_id, m.movement_id, m.key or sql.NULL, m.product_id, m.location_id, m.kind, m.delta_on_hand, m.delta_reserved,
          m.on_hand, m.reserved, m.product_available, m.low_point or sql.NULL, m.reservation_id or sql.NULL, m.note or sql.NULL, m.actor, m.at })
    if err then return errors.wrap(err, "movement insert failed") end
    return nil
end

-- product_available answers the product's available units over every location.
function M.product_available(db: persist_types.Executor, catalog_id: string, product_id: string): (integer?, error?)
    local result_rows, err = db:query("SELECT COALESCE(SUM(available), 0) AS available FROM " .. T.stock .. " WHERE catalog_id = $1 AND product_id = $2", { catalog_id, product_id })
    if err then return nil, errors.wrap(err, "product available sum failed") end
    local row = result_rows and result_rows[1]
    if not row then return 0, nil end
    local derr = rows.check(row, {}, { "available" })
    if derr then return nil, derr end
    return int(row, "available"), nil
end

-- publication: movements the catalog thread does not hold yet

function M.unpublished_movements(db: persist_types.Executor, catalog_id: string, limit: integer): ({ types.Movement }?, error?)
    local result_rows, err = db:query("SELECT * FROM " .. T.movement .. " WHERE catalog_id = $1 AND published_at IS NULL ORDER BY at, movement_id LIMIT $2", { catalog_id, limit })
    if err then return nil, errors.wrap(err, "unpublished movement read failed") end
    local out: { types.Movement } = {}
    for i, row in ipairs(result_rows or {}) do
        local item, rerr = rows.movement(row)
        if rerr then return nil, rerr end
        out[i] = item :: types.Movement
    end
    return out, nil
end

function M.mark_published(tx: persist_types.Executor, catalog_id: string, movement_ids: { string }, now: string): error?
    if #movement_ids == 0 then return nil end
    local marks: { string } = {}
    local args: { unknown } = { now, catalog_id }
    for i, id in ipairs(movement_ids) do
        marks[i] = "$" .. (i + 2)
        args[i + 2] = id
    end
    local _, err = tx:execute("UPDATE " .. T.movement .. " SET published_at = $1 WHERE catalog_id = $2 AND published_at IS NULL AND movement_id IN (" .. table.concat(marks, ", ") .. ")", args)
    if err then return errors.wrap(err, "publication stamp failed") end
    return nil
end

function M.movement_unpublished(db: persist_types.Executor, catalog_id: string, movement_id: string?, reservation_id: string?, kind: string?): (boolean?, error?)
    local result_rows, err = db:query("SELECT movement_id FROM " .. T.movement .. " WHERE catalog_id=$1 AND published_at IS NULL AND (movement_id=$2 OR (reservation_id=$3 AND kind=$4)) LIMIT 1",
        { catalog_id, movement_id or "", reservation_id or "", kind or "" })
    if err then return nil, errors.wrap(err, "command publication target read failed") end
    return #result_rows > 0, nil
end

-- The host-supplied attachment association authorizes teardown of plugin rows.
function M.bind_attachment(tx: persist_types.Executor, catalog_id: string, attachment_id: string): error?
    local _, err = tx:execute("INSERT INTO " .. T.attachment .. " (catalog_id,attachment_id) VALUES ($1,$2) ON CONFLICT DO NOTHING", { catalog_id, attachment_id })
    if err then return err end
    local rows, rerr = tx:query("SELECT attachment_id FROM " .. T.attachment .. " WHERE catalog_id=$1", { catalog_id })
    if rerr then return rerr end
    if not rows[1] or rows[1].attachment_id ~= attachment_id then return errors.new({ kind = errors.CONFLICT, message = "activation attachment differs", details = { code = "attachment_mismatch" } }) end
    return nil
end

function M.attachment_catalog(db: persist_types.Executor, attachment_id: string): (string?, error?)
    local result, err = db:query("SELECT catalog_id FROM " .. T.attachment .. " WHERE attachment_id=$1", { attachment_id })
    if err then return nil, err end
    if not result[1] then return nil, nil end
    local derr = rows.check(result[1], { "catalog_id" }, {})
    if derr then return nil, derr end
    return text(result[1], "catalog_id"), nil
end

function M.catalog_attachment(db: persist_types.Executor, catalog_id: string): (string?, error?)
    local result, err = db:query("SELECT attachment_id FROM " .. T.attachment .. " WHERE catalog_id=$1", { catalog_id })
    if err then return nil, err end
    if not result[1] then return nil, nil end
    local derr = rows.check(result[1], { "attachment_id" }, {})
    if derr then return nil, derr end
    return text(result[1], "attachment_id"), nil
end

local SCOPE_COLUMNS = { location = "location_id", available = "available", on_hand = "on_hand", reserved = "reserved" }
local SCOPE_OPS = { eq = "=", lt = "<", lte = "<=", gt = ">", gte = ">=" }

-- match pages the distinct products holding a stock row that meets every
-- filter, in product id order. PIM validated the filter names, operators and
-- operand types against the scope's description.
function M.match(db: persist_types.Executor, request: types.ScopeMatchRequest): (types.ScopeMatchResult?, error?)
    local where = { "catalog_id=$1", "product_id>$2" }
    local args: { unknown } = { request.catalog_id, request.after or "" }
    local names: { string } = {}
    for name in pairs(request.params or {}) do names[#names + 1] = name end
    table.sort(names)
    for _, name in ipairs(names) do
        local column = SCOPE_COLUMNS[name]
        if not column then
            return nil, errors.new({ kind = errors.INVALID, message = "unknown stock filter " .. name, details = { code = "invalid_scope_filter", filter = name } })
        end
        local ops: { string } = {}
        for op in pairs(request.params[name]) do ops[#ops + 1] = op end
        table.sort(ops)
        for _, op in ipairs(ops) do
            local operand = request.params[name][op]
            if op == "in" then
                local list = operand :: { unknown }
                local marks: { string } = {}
                for _, value in ipairs(list) do
                    args[#args + 1] = value
                    marks[#marks + 1] = "$" .. #args
                end
                where[#where + 1] = column .. " IN (" .. table.concat(marks, ",") .. ")"
            elseif SCOPE_OPS[op] then
                args[#args + 1] = operand
                where[#where + 1] = column .. SCOPE_OPS[op] .. "$" .. #args
            else
                return nil, errors.new({ kind = errors.INVALID, message = "unsupported stock filter operator " .. op, details = { code = "invalid_scope_filter", filter = name } })
            end
        end
    end
    args[#args + 1] = request.limit + 1
    local result, err = db:query("SELECT DISTINCT product_id FROM " .. T.stock .. " WHERE " .. table.concat(where, " AND ")
        .. " ORDER BY product_id LIMIT $" .. #args, args)
    if err then return nil, errors.wrap(err, "inventory stock scope read failed") end
    local ids: { string } = {}
    for i = 1, math.min(#result, request.limit) do ids[i] = text(result[i], "product_id") end
    return { ids = ids, after = #result > request.limit and ids[#ids] or nil }, nil
end

-- delete_catalog_rows commits one row-bounded page, keeping the association and locations
-- until the ledger, reservations and stock are gone.
function M.delete_catalog_rows(tx: persist_types.Executor, catalog_id: string, limit: integer): (boolean?, error?)
    local remaining = limit
    for _, table in ipairs({ { T.movement, "movement_id" }, { T.reservation, "reservation_id" }, { T.stock, "product_id,location_id" }, { T.location, "location_id" }, { T.attachment, "catalog_id" } }) do
        local name, key = table[1], table[2]
        if remaining > 0 then
            local result, err = tx:execute("DELETE FROM " .. name .. " WHERE catalog_id=$1 AND (" .. key .. ") IN (SELECT " .. key .. " FROM " .. name .. " WHERE catalog_id=$2 ORDER BY " .. key .. " LIMIT " .. remaining .. ")", { catalog_id, catalog_id })
            if err then return nil, errors.wrap(err, "inventory delete failed") end
            remaining = remaining - result.rows_affected
        end
        local result_rows, rerr = tx:query("SELECT 1 AS present FROM " .. name .. " WHERE catalog_id=$1 LIMIT 1", { catalog_id })
        if rerr then return nil, rerr end
        if #result_rows > 0 then return false, nil end
    end
    return true, nil
end

function M.earliest_hold(db: persist_types.Executor, catalog_id: string): (string?, error?)
    local result_rows, err = db:query("SELECT MIN(expires_at) AS deadline FROM " .. T.reservation .. " WHERE catalog_id=$1 AND state='held'", { catalog_id })
    if err then return nil, errors.wrap(err, "inventory deadline read failed") end
    return maybe(result_rows[1], "deadline"), nil
end

function M.retention_deadline(db: persist_types.Executor, now: string): (string?, error?)
    local result_rows, err = db:query("SELECT expires_at AS deadline FROM " .. T.reservation .. " WHERE state='held' AND expires_at>$1 ORDER BY expires_at LIMIT 1", { now })
    if err then return nil, errors.wrap(err, "inventory retention deadline read") end
    return result_rows[1] and maybe(result_rows[1], "deadline") or nil, nil
end

return M
