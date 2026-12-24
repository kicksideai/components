-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Inventory write commands: catalog access, configuration, validation, one
-- ledger transaction per command, then publication of every movement the
-- attachment thread does not hold yet.
local uuid = require("uuid")
local time = require("time")
local component = require("component")
local clock = require("clock")
local consts = require("consts")
local store = require("store")
local ledger = require("ledger")
local access = require("access")
local config = require("config")
local publish = require("publish")
local maintenance = require("maintenance")
local jobs = require("jobs")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

local L = consts.LIMITS
local PUBLICATION_KIND = { held = "reserve", committed = "commit", released = "release", expired = "expire" }

local function key_of(v: unknown): (string?, error?)
    local key = access.trim(v)
    if key == "" then return nil, access.invalid("key required") end
    if #key > L.key then return nil, access.invalid("key must be at most " .. L.key .. " characters") end
    return key, nil
end

local function qty_of(v: unknown, name: string, minimum: integer): (integer?, error?)
    if math.type(v) ~= "integer" then
        if type(v) == "number" and v == math.floor(v :: number) then v = math.floor(v :: number) else return nil, access.invalid(name .. " must be an integer") end
    end
    local n = v :: integer
    if n < minimum then return nil, access.invalid(name .. " must be at least " .. minimum) end
    if n > L.qty then return nil, access.invalid(name .. " must be at most " .. L.qty) end
    return n, nil
end

local function note_of(v: unknown): (string?, error?)
    if v == nil then return nil, nil end
    local note = access.trim(v)
    if #note > L.note then return nil, access.invalid("note must be at most " .. L.note .. " characters") end
    return note ~= "" and note or nil, nil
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
    local _, err = access.admit("upsert_location", input, component.ACCESS.ADMIN)
    if err then return nil, err end
    local r = input :: types.UpsertLocationRequest
    local code, title = access.trim(r.location.code), access.trim(r.location.title)
    if not code:match("^[a-z0-9][a-z0-9_%-]*$") or #code > L.code then return nil, access.invalid("location code must be lowercase letters, digits, _ or -, at most " .. L.code .. " characters") end
    if title == "" or #title > L.title then return nil, access.invalid("location title required, at most " .. L.title .. " characters") end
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

-- movement runs receive or adjust.
local function movement(method: string, input: unknown): (types.MovementResult?, error?)
    local actor, err = access.admit(method, input, component.ACCESS.WRITE)
    if err or not actor then return nil, err end
    local r = input :: types.JsonObject
    local catalog_id = r.catalog_id :: string
    local key, kerr = key_of(r.key)
    if kerr or not key then return nil, kerr end
    local amount, qerr = qty_of(method == "receive" and r.qty or r.on_hand, method == "receive" and "qty" or "on_hand", method == "receive" and 1 or 0)
    if qerr or not amount then return nil, qerr end
    local note, nerr = note_of(r.note)
    if nerr then return nil, nerr end
    local p, perr = access.product_of(catalog_id, r.product)
    if perr or not p then return nil, perr end
    local eerr = maintenance.prepare(catalog_id, actor)
    if eerr then return nil, eerr end
    local result, rerr = store.transaction("inventory " .. method, function(tx: persist_types.Executor, dialect: string): (types.MovementResult?, error?)
        local l, lerr = access.location_of(tx, catalog_id, r.location :: types.LocationRef?)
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
    local actor, err = access.admit("reserve", input, component.ACCESS.WRITE)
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
        if t > c.hold_seconds then return nil, access.invalid("ttl_seconds must be at most the catalog's hold of " .. c.hold_seconds .. " seconds") end
        ttl = t
    end
    local p, perr = access.product_of(r.catalog_id, r.product)
    if perr or not p then return nil, perr end
    local eerr = maintenance.prepare(r.catalog_id, actor)
    if eerr then return nil, eerr end
    local result, rerr = store.transaction("inventory reserve", function(tx: persist_types.Executor, dialect: string): (types.ReservationResult?, error?)
        local l, lerr = access.location_of(tx, r.catalog_id, r.location)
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
    local actor, err = access.admit(method, input, component.ACCESS.WRITE)
    if err or not actor then return nil, err end
    local r = input :: types.SettleRequest
    local eerr = maintenance.prepare(r.catalog_id, actor)
    if eerr then return nil, eerr end
    local result, rerr = store.transaction("inventory " .. method, function(tx: persist_types.Executor, dialect: string): (types.ReservationResult?, error?)
        local found, ferr = access.find_reservation(tx, r.catalog_id, r.key, r.reservation_id)
        if ferr then return nil, ferr end
        if not found then return nil, errors.new({ details = { code = "reservation_not_found" }, kind = errors.NOT_FOUND, message = "reservation not found" }) end
        return ledger.settle(frame(tx, dialect, r.catalog_id, actor), found, state)
    end)
    if rerr then return nil, rerr end
    return published(r.catalog_id, result, { reservation_id = result.reservation.reservation_id, kind = PUBLICATION_KIND[result.reservation.state] })
end

function M.commit(input: unknown): (types.ReservationResult?, error?) return settle("commit", "committed", input) end
function M.release(input: unknown): (types.ReservationResult?, error?) return settle("release", "released", input) end

-- sweep expires every hold past its time, in bounded transactions.
function M.sweep(input: unknown): (types.SweepResult?, error?)
    local actor, err = access.admit("sweep", input, component.ACCESS.WRITE)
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
