-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/v1/dashboards/pages/{id}/points/{point} (contracts sections 3, 5.1, 7).
-- The HTTP handler: it decodes the request, calls read.read, which holds the
-- read logic, and encodes the answer. The runtime's JSON encoder cannot write
-- null inside an object, so keys with no value are left out.
local http = require("http")
local json = require("json")
local logger = require("logger")
local read = require("read")
local frame = require("frame")

-- Encodes first, so a body the encoder rejects never becomes an empty 200.
-- frame.encode writes each empty-cell marker as JSON null.
local function send(res, status, body)
    local text, err = frame.encode(body)
    if err or type(text) ~= "string" then
        logger:error("dashboards: response cannot be encoded", { error = tostring(err) })
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write('{"error":{"code":"internal","message":"The result cannot be encoded"}}')
        return
    end
    res:set_status(status)
    res:write(text)
end

local function handler()
    local req = http.request()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)

    -- A sign of life for the pulse of the page (live contract section 7): it reads nothing and runs nothing.
    if req:query("pulse") == "1" then
        return send(res, http.STATUS.OK, { state = "pulse" })
    end

    local args, args_error = read.parse_args(req:query("args"))
    local operation = req:query("operation")
    if operation == "" then
        operation = nil
    end
    -- The tile of a page that turned the stream off reads with ?stream=0 (live contract section 8).
    local stream
    if req:query("stream") == "0" then
        stream = false
    end
    -- The params of the request: the read parses this text with the parameters of the page.
    local params = req:query("params")
    if params == "" then
        params = nil
    end
    local status, body = read.read(req:param("id"), req:param("point"), args, {
        operation = operation,
        args_error = args_error,
        params = params,
        -- The tile asks for the version of the point with ?version=1 (live contract section 12).
        version_only = req:query("version") == "1",
        stream = stream,
    })
    send(res, status, body)
end

return { handler = handler }
