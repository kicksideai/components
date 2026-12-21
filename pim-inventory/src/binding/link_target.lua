-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The inventory.location link kind (spec 3.3): PIM asks the owner which ids
-- exist and how to label them, as the caller.
local security = require("security")
local component = require("component")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

type Request = { catalog_id: string, ids: { string } }

local function visible(request: Request): ({ types.Location }?, error?)
    if not security.actor() then return nil, errors.new({ details = { code = "authentication_required" }, kind = errors.PERMISSION_DENIED, message = "an authenticated actor is required" }) end
    if type(request.catalog_id) ~= "string" or request.catalog_id == "" then return nil, errors.new({ details = { code = "invalid_request" }, kind = errors.INVALID, message = "catalog_id required" }) end
    local _, aerr = component.validate_access(request.catalog_id, component.ACCESS.READ)
    if aerr then return nil, errors.wrap(aerr, "catalog access denied") end
    local wanted: { [string]: boolean } = {}
    for _, id in ipairs(request.ids or {}) do if type(id) == "string" then wanted[id] = true end end
    return store.read(function(db: persist_types.Executor): ({ types.Location }?, error?)
        local out: { types.Location } = {}
        for id in pairs(wanted) do
            local location, err = store.location(db, request.catalog_id, id)
            if err then return nil, err end
            if location and location.active then out[#out + 1] = location end
        end
        return out, nil
    end)
end

function M.resolve(request: Request): (unknown, error?)
    local rows, err = visible(request)
    if err or not rows then return nil, err end
    local ids: { string } = {}
    for _, l in ipairs(rows) do ids[#ids + 1] = l.location_id end
    return { ids = ids }, nil
end

function M.describe(request: Request): (unknown, error?)
    local rows, err = visible(request)
    if err or not rows then return nil, err end
    local targets: { [string]: { label: string, data: { code: string } } } = {}
    for _, l in ipairs(rows) do targets[l.location_id] = { label = l.title, data = { code = l.code } } end
    return { targets = targets }, nil
end

return M
