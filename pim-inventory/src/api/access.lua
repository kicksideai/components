-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Shared parts of the inventory endpoints: the JSON response and the call
-- through the kickside.pim.inventory:inventory contract under the request's
-- actor. The contract owns access and validation.
local http = require("http")
local json = require("json")
local client = require("client")
local security = require("security")
local http_errors = require("http_errors")

local M = {}

type Envelope = { [string]: unknown }
type Body = { [string]: unknown }
type Client = { [string]: (Client, Body) -> (unknown, error?) }

local function respond(res: http.Response, status: number, body: Envelope)
    res:set_status(status)
    res:write_json(body)
end

local function call(method: string, input: Body): (number, Envelope)
    local opened, err = client.open()
    if err then
        local body: Envelope = http_errors.response(err) :: Envelope
        body.success = false
        return http_errors.classify(err), body
    end
    local service = opened :: Client
    local fn = service[method]
    if not fn then return http.STATUS.INTERNAL_ERROR, { success = false, error = "inventory contract has no method " .. method } end
    local data, cerr = fn(service, input)
    if cerr then
        local status = http_errors.classify(cerr)
        local body: Envelope = http_errors.response(cerr) :: Envelope
        body.success = false
        return status, body
    end
    return http.STATUS.OK, { success = true, data = data }
end

local function begin(): (http.Response?, http.Request?)
    local res, req = http.response(), http.request()
    if not res or not req then return nil, nil end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        respond(res, http.STATUS.UNAUTHORIZED, { success = false, error = "authentication required" })
        return nil, nil
    end
    return res, req
end

local function body_of(req: http.Request): Body?
    local text = tostring(req:body() or "")
    if text == "" then return {} end
    local decoded: unknown = json.decode(text)
    if type(decoded) ~= "table" or (decoded :: { unknown })[1] ~= nil then return nil end
    return decoded :: Body
end

-- command runs a contract method on the JSON body of a POST.
function M.command(method: string)
    local res, req = begin()
    if not res or not req then return end
    local input = body_of(req)
    if not input then return respond(res, http.STATUS.BAD_REQUEST, { success = false, error = "invalid json" }) end
    input.catalog_id = tostring(req:param("id") or "")
    local status, body = call(method, input)
    respond(res, status, body)
end

-- ReadParams names what a read takes from its query string and route.
type ReadParams = { object: { string }?, text: { string }?, int: { string }?, bool: { string }?, list: { string }?, path: { string }?, product: boolean?, location: boolean? }

-- read runs a contract method on parameters of the query string and route.
function M.read(method: string, params: ReadParams)
    local res, req = begin()
    if not res or not req then return end
    local input: Body = { catalog_id = tostring(req:param("id") or "") }
    for _, name in ipairs(params.path or {}) do input[name] = tostring(req:param(name) or "") end
    for _, name in ipairs(params.text or {}) do
        local v = req:query(name)
        if v and v ~= "" then input[name] = v end
    end
    for _, name in ipairs(params.int or {}) do
        local v = req:query(name)
        if v and v ~= "" then
            local n = tonumber(v)
            if not n then return respond(res, http.STATUS.BAD_REQUEST, { success = false, error = name .. " must be a number" }) end
            input[name] = math.floor(n)
        end
    end
    for _, name in ipairs(params.bool or {}) do
        local v = req:query(name)
        if v == "true" then input[name] = true elseif v == "false" then input[name] = false end
    end
    for _, name in ipairs(params.list or {}) do
        local v = req:query(name)
        if v and v ~= "" then
            local items: { string } = {}
            for part in tostring(v):gmatch("[^,]+") do
                local trimmed = part:match("^%s*(.-)%s*$")
                if trimmed and trimmed ~= "" then items[#items + 1] = trimmed end
            end
            input[name] = items
        end
    end
    for _, name in ipairs(params.object or {}) do
        local raw = req:query(name)
        if raw and raw ~= "" then
            local value, err = json.decode(raw)
            if err then
                local invalid = errors.new({ kind = errors.INVALID, message = "invalid " .. name, details = { code = "invalid_request" } })
                return respond(res, http.STATUS.BAD_REQUEST, http_errors.response(invalid) :: Envelope)
            end
            input[name] = value
        end
    end
    if params.product then
        local id, sku = req:query("id"), req:query("sku")
        if id and id ~= "" then input.product = { id = id } elseif sku and sku ~= "" then input.product = { sku = sku } end
    end
    if params.location then
        local code = req:query("location")
        if code and code ~= "" then input.location = { code = code } end
    end
    local status, body = call(method, input)
    respond(res, status, body)
end

return M
