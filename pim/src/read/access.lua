-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
local component = require("component")
local database = require("database")
local types = require("types")
local persist_types = require("persist_types")
local failure = require("failure")
local clock = require("clock")
local threads = require("threads")
local read_types = require("read_types")

local M = {}


function M.describe(raw: unknown): (types.CatalogAccess?, error?)
    local mask = type(raw) == "number" and math.tointeger(raw) or nil
    if not mask or mask < 0 then
        return nil, failure.corrupt("component access mask is malformed")
    end
    return { read = (mask & component.ACCESS.READ) ~= 0, write = (mask & component.ACCESS.WRITE) ~= 0,
        admin = (mask & component.ACCESS.ADMIN) ~= 0 }, nil
end

-- reader admits the ambient caller to read catalog_id.
function M.reader(catalog_id: string): (types.Reader?, error?)
    if catalog_id == "" then return nil, failure.invalid("catalog_id required") end
    local mask, err = component.validate_access(catalog_id, component.ACCESS.READ)
    if err then return nil, failure.coded(errors.wrap(err, "catalog access denied"), "catalog_access_denied") end
    local granted, gerr = M.describe(mask)
    if gerr or not granted then return nil, gerr end
    local levels: { [string]: boolean } = { read = granted.read, write = granted.write, admin = granted.admin }
    local function allows(level: string): boolean
        return levels[level] == true
    end
    local actor = security.actor()
    return { catalog_id = catalog_id, actor = actor and actor:id() or nil, allows = allows }, nil
end

function M.await_write(catalog_id: string, token: string?): error?
    if not token then return nil end
    local client, err = threads.open()
    if not client then return err end
    return threads.cover(client, catalog_id, token, clock.deadline(types.LIMITS.command_deadline_ms))
end

function M.with_snapshot<T: types.ReadStamp>(r: types.Reader, fn: read_types.Snapshot<T>, token: string?): (T?, error?)
    local cover_err = M.await_write(r.catalog_id, token)
    if cover_err then return nil, cover_err end
    local result, catalog, err = database.with_snapshot(r.catalog_id, fn)
    if err or not result or not catalog then return nil, err end
    result.as_of = catalog.applied_seq
    result.generation = catalog.generation
    result.rebuilding = catalog.rebuild_after ~= nil
    return result, nil
end

return M
