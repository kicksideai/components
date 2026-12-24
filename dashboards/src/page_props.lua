-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/v1/dashboards/pages/{id}/props (data point contract section 4).
-- The HTTP handler: page_view.props holds the logic.
local http = require("http")
local page_view = require("page_view")

local function handler()
    local req = http.request()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)

    local status, body = page_view.props(req:param("id"))
    res:set_status(status)
    res:write_json(body)
end

return { handler = handler }
