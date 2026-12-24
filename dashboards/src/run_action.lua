-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- POST /api/v1/dashboards/pages/{id}/actions/{action} (data point contract section 6).
-- The HTTP handler: it decodes the request, calls actions.perform, which holds the
-- action logic, and encodes the answer. The runtime's JSON encoder cannot write null
-- inside an object, so keys with no value are left out.
local http = require("http")
local json = require("json")
local logger = require("logger")
local actions = require("actions")

-- Encodes first, so a body the encoder rejects never becomes an empty 200.
local function send(res, status, body)
    local text, err = json.encode(body)
    if err or type(text) ~= "string" then
        logger:error("dashboards: action response cannot be encoded", { error = tostring(err) })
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

    local status, body = actions.perform(req:param("id"), req:param("action"), req:body())
    send(res, status, body)
end

return { handler = handler }
