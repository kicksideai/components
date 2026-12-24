-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Where the token of a request comes from, and which store holds it (live contract section 5.1.1).
-- Both follow the router that serves the subscription endpoints: its token_auth middleware took the token
-- of the viewer, and the same token proves the viewer to the subscription service.
--
--   token.store_id()   -> id of the token store, or nil
--   token.read(req)    -> the token of an HTTP request, or nil
--
-- The router options are read each time. A reader without the right to read the router entry gets the
-- defaults of token_auth: the header Authorization with the prefix "Bearer ", the query value x-auth-token
-- and the cookie x-auth-token.
local registry = require("registry")

local M = {}

M.SERVICE_ENTRY = "kickside.dashboards:live_service"
M.ENDPOINT_ENTRY = "kickside.dashboards:live_subscribe.endpoint"

local DEFAULTS = { header = "Authorization", prefix = "Bearer ", query = "x-auth-token", cookie = "x-auth-token" }

local function router_options()
    local ok, endpoint = pcall(registry.get, M.ENDPOINT_ENTRY)
    local router = ok and type(endpoint) == "table" and type(endpoint.meta) == "table" and endpoint.meta.router or nil
    if type(router) ~= "string" or router == "" then
        return {}
    end
    local got, entry = pcall(registry.get, router)
    local data = got and type(entry) == "table" and type(entry.data) == "table" and entry.data or {}
    return type(data.options) == "table" and data.options or {}
end

-- A host may set meta.token_store on the entry kickside.dashboards:live_service. Without it, the store is the
-- one of the router of the subscription endpoint (option token_store, or token_auth.store).
function M.store_id()
    local service = registry.get(M.SERVICE_ENTRY)
    local chosen = type(service) == "table" and type(service.meta) == "table" and service.meta.token_store or nil
    if type(chosen) == "string" and chosen ~= "" then
        return chosen
    end
    local options = router_options()
    local id = options.token_store or options["token_auth.store"]
    if type(id) == "string" and id ~= "" then
        return id
    end
    return nil
end

local function named(value, default)
    return type(value) == "string" and value ~= "" and value or default
end

function M.read(req)
    local options = router_options()
    local header = req:header(named(options["token_auth.header.name"], DEFAULTS.header))
    if type(header) == "string" and header ~= "" then
        local prefix = named(options["token_auth.header.prefix"], DEFAULTS.prefix)
        if header:sub(1, #prefix):lower() == prefix:lower() then
            local token = header:sub(#prefix + 1):match("^%s*(%S+)%s*$")
            if token then
                return token
            end
        end
    end
    local query = req:query(named(options["token_auth.query.param"], DEFAULTS.query))
    if type(query) == "string" and query ~= "" then
        return query
    end
    -- The request object of the runtime has no cookie method, so the Cookie header is read and split.
    local raw = req:header("Cookie")
    if type(raw) == "string" and raw ~= "" then
        local wanted = named(options["token_auth.cookie.name"], DEFAULTS.cookie)
        for pair in raw:gmatch("[^;]+") do
            local name, value = pair:match("^%s*([^=%s]+)%s*=%s*(.-)%s*$")
            if name == wanted then
                value = value:match('^"(.*)"$') or value
                if value ~= "" then
                    return value
                end
            end
        end
    end
    return nil
end

return M
