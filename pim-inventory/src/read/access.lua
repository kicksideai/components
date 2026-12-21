-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Shared admission, catalog access and reference lookups for inventory reads and commands.
local security = require("security")
local component = require("component")
local requests = require("requests")
local config = require("config")
local catalog = require("catalog")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

function M.invalid(message: string, code: string?): error
    return errors.new({ kind = errors.INVALID, message = message, details = { code = code or "invalid_request" } })
end

-- admit parses the request, checks the caller's access on the catalog and
-- answers the actor id.
function M.admit(method: string, input: unknown, mask: integer): (string?, error?)
    local perr = requests.parse(method, input)
    if perr then return nil, perr end
    local actor = security.actor()
    if not actor then return nil, errors.new({ details = { code = "authentication_required" }, kind = errors.PERMISSION_DENIED, message = "an authenticated actor is required" }) end
    local catalog_id = (input :: types.JsonObject).catalog_id
    if type(catalog_id) ~= "string" or catalog_id == "" then return nil, M.invalid("catalog_id required") end
    local _, aerr = component.validate_access(catalog_id, mask)
    if aerr then return nil, errors.wrap(aerr, "catalog access denied") end
    local _, cerr = config.read(catalog_id :: string)
    if cerr then return nil, cerr end
    return actor:id(), nil
end

function M.trim(v: unknown): string
    if type(v) ~= "string" then return "" end
    return (v:gsub("^%s*(.-)%s*$", "%1"))
end

-- location_of resolves a location ref to an active location.
function M.location_of(db: persist_types.Executor, catalog_id: string, ref: types.LocationRef?): (types.Location?, error?)
    if type(ref) ~= "table" then return nil, M.invalid("location required") end
    local l: types.Location?
    local err: error?
    if type(ref.id) == "string" and ref.id ~= "" then l, err = store.location(db, catalog_id, ref.id :: string)
    elseif type(ref.code) == "string" and ref.code ~= "" then l, err = store.location_by_code(db, catalog_id, ref.code :: string)
    else return nil, M.invalid("location id or code required") end
    if err then return nil, err end
    if not l then return nil, M.invalid("unknown location", "unknown_location") end
    if not l.active then return nil, M.invalid("location " .. l.code .. " is inactive", "unknown_location") end
    return l, nil
end

function M.product_of(catalog_id: string, ref: unknown): (catalog.Product?, error?)
    if type(ref) ~= "table" then return nil, M.invalid("product required") end
    local r = ref :: types.ProductRef
    if (type(r.id) ~= "string" or r.id == "") and (type(r.sku) ~= "string" or r.sku == "") then return nil, M.invalid("product id or sku required") end
    return catalog.product(catalog_id, r)
end

-- find_reservation answers the reservation a request names by id or key.
function M.find_reservation(db: persist_types.Executor, catalog_id: string, key: string?, reservation_id: string?): (types.Reservation?, error?)
    if reservation_id and reservation_id ~= "" then return store.reservation(db, catalog_id, reservation_id) end
    if key and key ~= "" then return store.reservation_by_key(db, catalog_id, key) end
    return nil, M.invalid("key or reservation_id required", "reservation_required")
end

return M
