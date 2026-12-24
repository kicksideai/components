-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local funcs = require("funcs")
local security = require("security")

local function post()
    local response = http.response()
    if not security.actor() then
        response:set_status(403)
        return
    end
    local result = funcs.new():call("kickside.dashboards.agent:resume_page_polish", http.request():param("id"))
    if not result then
        response:set_status(503)
    elseif result.errors then
        response:set_status(result.errors[1].code == "denied" and 403 or 400)
    else
        response:set_status(204)
    end
end

return { post = post }
