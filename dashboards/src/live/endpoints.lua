-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The subscription endpoints of the real-time contract (live contract section 5.1):
--
--   POST   /api/v1/dashboards/pages/{id}/points/{point}/subscriptions         subscribe
--   PUT    /api/v1/dashboards/pages/{id}/points/{point}/subscriptions/{sub}   renew
--   DELETE /api/v1/dashboards/pages/{id}/points/{point}/subscriptions/{sub}   end
--
-- These handlers decode the request and encode the answer. The logic is in src/live/api.lua.
-- Owner: WP8 (RC1).
local http = require("http")
local json = require("json")
local logger = require("logger")
local frame = require("frame")
local api = require("live_api")
local token_lib = require("live_token")

local MAX_BODY_BYTES = 8192

-- Encodes first, so a body the encoder rejects never becomes an empty 200. The frame writer
-- writes the empty-cell marker of a result as JSON null (data point contract section 5.1).
local function send(res, status, body)
    local text, err = frame.encode(body)
    if err or type(text) ~= "string" then
        logger:error("dashboards: live response cannot be encoded", { error = tostring(err) })
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write('{"error":{"code":"internal","message":"The result cannot be encoded"}}')
        return
    end
    res:set_status(status)
    res:write(text)
end

-- A JSON object whose keys are all strings, or nil.
local function string_keyed(value)
    if type(value) ~= "table" then
        return nil
    end
    for k in pairs(value) do
        if type(k) ~= "string" then
            return nil
        end
    end
    return value
end

-- The `args` of a request: the body's `args` for POST and PUT, the query value `args` for DELETE.
-- Returns a table of string keys, or nil plus a reason; with from_body, also the `topic` of the body.
local function request_args(req, from_body)
    if from_body then
        local body = req:body()
        if body == nil or body == "" then
            return {}
        end
        if #body > MAX_BODY_BYTES then
            return nil, "args is too large"
        end
        local decoded, err = json.decode(body)
        if err or type(decoded) ~= "table" then
            return nil, "the body is not a JSON object"
        end
        if decoded.args == nil then
            return {}, nil, decoded.topic, decoded.alive == true
        end
        local args = string_keyed(decoded.args)
        if not args then
            return nil, "args is not a JSON object"
        end
        return args, nil, decoded.topic, decoded.alive == true
    end
    local raw = req:query("args")
    if raw == nil or raw == "" then
        return {}
    end
    if #raw > MAX_BODY_BYTES then
        return nil, "args is too large"
    end
    local value, err = json.decode(raw)
    local args = not err and string_keyed(value) or nil
    if not args then
        return nil, "args is not a JSON object"
    end
    return args
end

-- The text of the `params` of a request: the query value, for POST, PUT and DELETE alike. The service and the
-- read parse it with the parameters of the page (src/params.lua), which refuses a text that is too large.
local function request_params(req)
    local raw = req:query("params")
    if raw == nil or raw == "" then
        return nil
    end
    return raw
end

local function begin()
    local req = http.request()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)
    return req, res
end

local function subscribe()
    local req, res = begin()
    local args, args_error, topic, alive = request_args(req, true)
    -- The URL of a tile whose page turned the stream off ends in ?stream=0.
    local stream
    if req:query("stream") == "0" then
        stream = false
    end
    local opts = { topic = topic, stream = stream, alive = alive, token = token_lib.read(req), params = request_params(req) }
    send(res, api.subscribe(req:param("id"), req:param("point"), args, args_error, opts))
end

local function renew()
    local req, res = begin()
    local args, _, _, alive = request_args(req, true)
    send(res, api.renew(req:param("id"), req:param("point"), req:param("sub"), args, {
        alive = alive, token = token_lib.read(req), params = request_params(req),
    }))
end

local function finish()
    local req, res = begin()
    local args = request_args(req, false)
    send(res, api.finish(req:param("id"), req:param("point"), req:param("sub"), args, { token = token_lib.read(req), params = request_params(req) }))
end

return { subscribe = subscribe, renew = renew, finish = finish }
