-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The inventory methods (spec 19.2): catalog access as PIM checks it, the
-- plugin's effective configuration read as the caller, request validation, one
-- ledger transaction per command, then publication of every movement the
-- catalog thread does not hold yet. A command answers once both are done, so a
-- caller that saw an error retries, replays the ledger and completes the
-- publication.
local security = require("security")
local uuid = require("uuid")
local component = require("component")
local clock = require("clock")
local time = require("time")
local requests = require("requests")
local consts = require("consts")
local store = require("store")
local ledger = require("ledger")
local config = require("config")
local catalog = require("catalog")
local publish = require("publish")
local maintenance = require("maintenance")
local jobs = require("jobs")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

local L = consts.LIMITS
local PUBLICATION_KIND = { held = "reserve", committed = "commit", released = "release", expired = "expire" }

local function invalid(message: string, code: string?): error
    return errors.new({ kind = errors.INVALID, message = message, details = { code = code or "invalid_request" } })
end

-- admit parses the request, checks the caller's access on the catalog and
-- answers the actor id.
local function admit(method: string, input: unknown, mask: integer): (string?, error?)
    local perr = requests.parse(method, input)
    if perr then return nil, perr end
    local actor = security.actor()
    if not actor then return nil, errors.new({ details = { code = "authentication_required" }, kind = errors.PERMISSION_DENIED, message = "an authenticated actor is required" }) end
    local catalog_id = (input :: types.JsonObject).catalog_id
    if type(catalog_id) ~= "string" or catalog_id == "" then return nil, invalid("catalog_id required") end
    local _, aerr = component.validate_access(catalog_id, mask)
    if aerr then return nil, errors.wrap(aerr, "catalog access denied") end
    local _, cerr = config.read(catalog_id :: string)
    if cerr then return nil, cerr end
    return actor:id(), nil
end

local function trim(v: unknown): string
    if type(v) ~= "string" then return "" end
    return (v:gsub("^%s*(.-)%s*$", "%1"))
end

local function key_of(v: unknown): (string?, error?)
    local key = trim(v)
    if key == "" then return nil, invalid("key required") end
    if #key > L.key then return nil, invalid("key must be at most " .. L.key .. " characters") end
    return key, nil
end

local function qty_of(v: unknown, name: string, minimum: integer): (integer?, error?)
    if math.type(v) ~= "integer" then
        if type(v) == "number" and v == math.floor(v :: number) then v = math.floor(v :: number) else return nil, invalid(name .. " must be an integer") end
    end
    local n = v :: integer
    if n < minimum then return nil, invalid(name .. " must be at least " .. minimum) end
    if n > L.qty then return nil, invalid(name .. " must be at most " .. L.qty) end
    return n, nil
end

local function note_of(v: unknown): (string?, error?)
    if v == nil then return nil, nil end
    local note = trim(v)
    if #note > L.note then return nil, invalid("note must be at most " .. L.note .. " characters") end
    return note ~= "" and note or nil, nil
end

-- location_of resolves a location ref to an active location.
local function location_of(db: persist_types.Executor, catalog_id: string, ref: types.LocationRef?): (types.Location?, error?)
    if type(ref) ~= "table" then return nil, invalid("location required") end
    local l: types.Location?
    local err: error?
    if type(ref.id) == "string" and ref.id ~= "" then l, err = store.location(db, catalog_id, ref.id :: string)
    elseif type(ref.code) == "string" and ref.code ~= "" then l, err = store.location_by_code(db, catalog_id, ref.code :: string)
    else return nil, invalid("location id or code required") end
    if err then return nil, err end
    if not l then return nil, invalid("unknown location", "unknown_location") end
    if not l.active then return nil, invalid("location " .. l.code .. " is inactive", "unknown_location") end
    return l, nil
end

local function product_of(catalog_id: string, ref: unknown): (catalog.Product?, error?)
    if type(ref) ~= "table" then return nil, invalid("product required") end
    local r = ref :: types.ProductRef
    if (type(r.id) ~= "string" or r.id == "") and (type(r.sku) ~= "string" or r.sku == "") then return nil, invalid("product id or sku required") end
    return catalog.product(catalog_id, r)
end

-- Drains publication and waits for this command's movements to be stamped.
local function published<T>(catalog_id: string, out: T, target: publish.Target?, drain_all: boolean?): (T?, error?)
    local _, perr = publish.run(catalog_id, target, drain_all)
    if perr then return nil, perr end
    return out, nil
end

local function frame(tx: persist_types.Executor, dialect: string, catalog_id: string, actor: string): ledger.Frame
    return { tx = tx, dialect = dialect, catalog_id = catalog_id, actor = actor, now = clock.utc_now() }
end

-- upsert_location creates or updates a location under the host attachment.
function M.upsert_location(input: unknown): (types.UpsertLocationResult?, error?)
    local _, err = admit("upsert_location", input, component.ACCESS.ADMIN)
    if err then return nil, err end
    local r = input :: types.UpsertLocationRequest
    local code, title = trim(r.location.code), trim(r.location.title)
    if not code:match("^[a-z0-9][a-z0-9_%-]*$") or #code > L.code then return nil, invalid("location code must be lowercase letters, digits, _ or -, at most " .. L.code .. " characters") end
    if title == "" or #title > L.title then return nil, invalid("location title required, at most " .. L.title .. " characters") end
    local active = r.location.active ~= false
    local context, aerr = config.context(r.catalog_id)
    local id = context and context.attachment_id
    if aerr or not id then return nil, aerr end
    return store.transaction("location upsert", function(tx: persist_types.Executor, _dialect: string): (types.UpsertLocationResult?, error?)
        local berr = store.bind_attachment(tx, r.catalog_id, id :: string)
        if berr then return nil, berr end
        local now = clock.utc_now()
        local current: types.Location?
        local cerr: error?
        if type(r.location.id) == "string" and r.location.id ~= "" then
            current, cerr = store.location(tx, r.catalog_id, r.location.id :: string)
            if cerr then return nil, cerr end
            if not current then return nil, errors.new({ details = { code = "location_not_found" }, kind = errors.NOT_FOUND, message = "location not found" }) end
        else
            current, cerr = store.location_by_code(tx, r.catalog_id, code)
            if cerr then return nil, cerr end
        end
        if current then
            local taken, terr = store.location_by_code(tx, r.catalog_id, code)
            if terr then return nil, terr end
            if taken and taken.location_id ~= current.location_id then return nil, errors.new({ details = { code = "location_code_conflict" }, kind = errors.CONFLICT, message = "code " .. code .. " names another location" }) end
            local next: types.Location = { location_id = current.location_id, code = code, title = title, active = active, created_at = current.created_at, updated_at = now }
            local uerr = store.update_location(tx, r.catalog_id, next)
            if uerr then return nil, uerr end
            return { location = next, created = false }, nil
        end
        local created: types.Location = { location_id = uuid.v7() :: string, code = code, title = title, active = active, created_at = now, updated_at = now }
        local ierr = store.insert_location(tx, r.catalog_id, created)
        if ierr then return nil, ierr end
        return { location = created, created = true }, nil
    end)
end

function M.list_locations(input: unknown): (types.ListLocationsResult?, error?)
    local _, err = admit("list_locations", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.ListLocationsRequest
    local limit: integer = r.limit or L.page
    if limit < 1 or limit > L.page then return nil, invalid("limit must be 1.." .. L.page) end
    return store.read(function(db: persist_types.Executor): (types.ListLocationsResult?, error?)
        local rows, lerr = store.locations(db, r.catalog_id, r.active == true, r.after, limit + 1)
        if lerr or not rows then return nil, lerr end
        local next: string? = nil
        if #rows > limit then
            rows[limit + 1] = nil
            next = rows[limit].code
        end
        return { locations = rows, next = next }, nil
    end)
end

function M.get_stock(input: unknown): (types.StockResult?, error?)
    local _, err = admit("get_stock", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.StockRequest
    local ids: { string } = {}
    if r.product then
        local p, perr = product_of(r.catalog_id, r.product)
        if perr or not p then return nil, perr end
        ids[1] = p.product_id
    elseif r.products then
        if #r.products > L.page then return nil, invalid("at most " .. L.page .. " products per read") end
        for _, id in ipairs(r.products) do
            local product, perr = product_of(r.catalog_id, { id = id })
            if perr or not product then return nil, perr end
            ids[#ids + 1] = product.product_id
        end
    else
        return nil, invalid("product or products required")
    end
    local limit: integer = r.limit or L.page
    if limit < 1 or limit > L.page then return nil, invalid("limit must be 1.." .. L.page) end
    return store.read(function(db: persist_types.Executor): (types.StockResult?, error?)
        local location_id: string? = nil
        if r.location then
            local l, lerr = location_of(db, r.catalog_id, r.location)
            if lerr or not l then return nil, lerr end
            location_id = l.location_id
        end
        local stocks: { types.Stock } = {}
        if not r.after or r.after.kind == "stock" then
            local rows, serr = store.stock_rows(db, r.catalog_id, ids, location_id, limit + 1, r.after)
            if serr or not rows then return nil, serr end
            stocks = rows
            if #stocks > limit then
                stocks[limit + 1] = nil
                local last = stocks[limit]
                return { stock = stocks, held = {}, next = { kind = "stock", product_id = last.product_id, location_id = last.location_id } }, nil
            end
        end
        local after = r.after and r.after.kind == "held" and r.after or nil
        local remaining: integer = limit - #stocks
        local held, herr = store.held_of_products(db, r.catalog_id, ids, remaining + 1, after, location_id)
        if herr or not held then return nil, herr end
        local next: types.StockCursor? = nil
        if #held > remaining then
            held[remaining + 1] = nil
            if remaining == 0 then
                local last = stocks[#stocks]
                next = { kind = "stock", product_id = last.product_id, location_id = last.location_id }
            else
                local last = held[remaining]
                next = { kind = "held", expires_at = last.expires_at, reservation_id = last.reservation_id }
            end
        end
        return { stock = stocks, held = held, next = next }, nil
    end)
end

-- movement runs receive or adjust.
local function movement(method: string, input: unknown): (types.MovementResult?, error?)
    local actor, err = admit(method, input, component.ACCESS.WRITE)
    if err or not actor then return nil, err end
    local r = input :: types.JsonObject
    local catalog_id = r.catalog_id :: string
    local key, kerr = key_of(r.key)
    if kerr or not key then return nil, kerr end
    local amount, qerr = qty_of(method == "receive" and r.qty or r.on_hand, method == "receive" and "qty" or "on_hand", method == "receive" and 1 or 0)
    if qerr or not amount then return nil, qerr end
    local note, nerr = note_of(r.note)
    if nerr then return nil, nerr end
    local p, perr = product_of(catalog_id, r.product)
    if perr or not p then return nil, perr end
    local eerr = maintenance.prepare(catalog_id, actor)
    if eerr then return nil, eerr end
    local result, rerr = store.transaction("inventory " .. method, function(tx: persist_types.Executor, dialect: string): (types.MovementResult?, error?)
        local l, lerr = location_of(tx, catalog_id, r.location :: types.LocationRef?)
        if lerr or not l then return nil, lerr end
        local f = frame(tx, dialect, catalog_id, actor)
        if method == "receive" then return ledger.receive(f, key, p.product_id, l.location_id, amount, note) end
        return ledger.adjust(f, key, p.product_id, l.location_id, amount, note, p.reorder_point)
    end)
    if rerr then return nil, rerr end
    return published(catalog_id, result, { movement_id = result.movement.movement_id })
end

function M.receive(input: unknown): (types.MovementResult?, error?) return movement("receive", input) end
function M.adjust(input: unknown): (types.MovementResult?, error?) return movement("adjust", input) end

function M.reserve(input: unknown): (types.ReservationResult?, error?)
    local actor, err = admit("reserve", input, component.ACCESS.WRITE)
    if err or not actor then return nil, err end
    local r = input :: types.ReserveRequest
    local c, cerr = config.read(r.catalog_id)
    if cerr or not c then return nil, cerr end
    local key, kerr = key_of(r.key)
    if kerr or not key then return nil, kerr end
    local qty, qerr = qty_of(r.qty, "qty", 1)
    if qerr or not qty then return nil, qerr end
    local ttl = c.hold_seconds
    if r.ttl_seconds ~= nil then
        local t, terr = qty_of(r.ttl_seconds, "ttl_seconds", L.hold_min)
        if terr or not t then return nil, terr end
        if t > c.hold_seconds then return nil, invalid("ttl_seconds must be at most the catalog's hold of " .. c.hold_seconds .. " seconds") end
        ttl = t
    end
    local p, perr = product_of(r.catalog_id, r.product)
    if perr or not p then return nil, perr end
    local eerr = maintenance.prepare(r.catalog_id, actor)
    if eerr then return nil, eerr end
    local result, rerr = store.transaction("inventory reserve", function(tx: persist_types.Executor, dialect: string): (types.ReservationResult?, error?)
        local l, lerr = location_of(tx, r.catalog_id, r.location)
        if lerr or not l then return nil, lerr end
        local previous, derr = store.earliest_hold(tx, r.catalog_id)
        if derr then return nil, derr end
        local f = frame(tx, dialect, r.catalog_id, actor)
        local held, herr = ledger.reserve(f, key, p.product_id, l.location_id, qty, time.now():utc():add(ttl * time.SECOND):format(time.RFC3339), ttl, p.reorder_point)
        if herr then return nil, herr end
        local aerr = maintenance.arm(tx, dialect, r.catalog_id, previous)
        if aerr then return nil, aerr end
        return held, nil
    end)
    if rerr then return nil, rerr end
    local _, nerr = jobs.nudge_workers()
    if nerr then return nil, nerr end
    return published(r.catalog_id, result, { reservation_id = result.reservation.reservation_id, kind = PUBLICATION_KIND[result.reservation.state] })
end

local function settle(method: string, state: string, input: unknown): (types.ReservationResult?, error?)
    local actor, err = admit(method, input, component.ACCESS.WRITE)
    if err or not actor then return nil, err end
    local r = input :: types.SettleRequest
    local eerr = maintenance.prepare(r.catalog_id, actor)
    if eerr then return nil, eerr end
    local result, rerr = store.transaction("inventory " .. method, function(tx: persist_types.Executor, dialect: string): (types.ReservationResult?, error?)
        local found, ferr = ledger.find(tx, r.catalog_id, r.key, r.reservation_id)
        if ferr then return nil, ferr end
        if not found then return nil, errors.new({ details = { code = "reservation_not_found" }, kind = errors.NOT_FOUND, message = "reservation not found" }) end
        return ledger.settle(frame(tx, dialect, r.catalog_id, actor), found, state)
    end)
    if rerr then return nil, rerr end
    return published(r.catalog_id, result, { reservation_id = result.reservation.reservation_id, kind = PUBLICATION_KIND[result.reservation.state] })
end

function M.commit(input: unknown): (types.ReservationResult?, error?) return settle("commit", "committed", input) end
function M.release(input: unknown): (types.ReservationResult?, error?) return settle("release", "released", input) end

function M.get_reservation(input: unknown): ({ reservation: types.Reservation }?, error?)
    local _, err = admit("get_reservation", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.SettleRequest
    return store.read(function(db: persist_types.Executor): ({ reservation: types.Reservation }?, error?)
        local found, ferr = ledger.find(db, r.catalog_id, r.key, r.reservation_id)
        if ferr then return nil, ferr end
        if not found then return nil, errors.new({ details = { code = "reservation_not_found" }, kind = errors.NOT_FOUND, message = "reservation not found" }) end
        return { reservation = found }, nil
    end)
end

function M.list_reservations(input: unknown): (types.ListReservationsResult?, error?)
    local _, err = admit("list_reservations", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.ListReservationsRequest
    local limit = r.limit or 50
    if limit < 1 or limit > L.page then return nil, invalid("limit must be 1.." .. L.page) end
    if r.state ~= nil and not consts.STATES[r.state :: string] then return nil, invalid("unknown state " .. tostring(r.state)) end
    local product_id: string? = nil
    if r.product then
        local p, perr = product_of(r.catalog_id, r.product)
        if perr or not p then return nil, perr end
        product_id = p.product_id
    end
    return store.read(function(db: persist_types.Executor): (types.ListReservationsResult?, error?)
        local rows, lerr = store.reservations(db, r.catalog_id, product_id, r.state, r.after, limit)
        if lerr or not rows then return nil, lerr end
        local next: string? = nil
        if #rows > limit then
            rows[limit + 1] = nil
            next = rows[limit].reservation_id
        end
        return { reservations = rows, next = next }, nil
    end)
end

-- sweep expires every hold past its time, in bounded transactions.
function M.sweep(input: unknown): (types.SweepResult?, error?)
    local actor, err = admit("sweep", input, component.ACCESS.WRITE)
    if err or not actor then return nil, err end
    local r = input :: types.SweepRequest
    local total = 0
    while true do
        local n, more, terr = maintenance.expire(r.catalog_id, actor)
        if terr then return nil, terr end
        total = total + (n :: integer)
        if not more then break end
    end
    return published(r.catalog_id, { expired = total } :: types.SweepResult, nil, true)
end

return M
