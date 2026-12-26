-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local http = require("http")
local http_errors = require("http_errors")
local security = require("security")

local function handler()
    local response, request = http.response(), http.request()
    if not response or not request then return end
    response:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        response:set_status(http.STATUS.UNAUTHORIZED)
        response:write_json(http_errors.response(errors.new({ kind = errors.PERMISSION_DENIED,
            message = "authentication required", details = { code = "access_denied" } })))
        return
    end
    local result, err = funcs.call("kickside.work.knowledge.read:related", {
        board_id = tostring(request:param("id") or ""), item_id = tostring(request:param("item") or "") })
    if err then
        response:set_status(http_errors.classify(err))
        response:write_json(http_errors.response(err))
        return
    end
    response:set_status(http.STATUS.OK)
    response:write_json({ success = true, data = result })
end

return { handler = handler }
