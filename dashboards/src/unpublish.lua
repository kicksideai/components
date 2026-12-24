-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- DELETE /api/v1/dashboards/pages/{id}: removes a published page, its stored
-- row and its view.page entry, so its route and nav item go away and the
-- reconcile does not bring it back. Same permission as publishing. The work is in remove.lua.
local http = require("http")
local remove_lib = require("remove")

local function handler()
    local req = http.request()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)

    local result, err = remove_lib.remove(req:param("id"))
    if not result then
        res:set_status(err.status)
        res:write_json({ error = { code = err.code, message = err.message } })
        return
    end

    res:set_status(http.STATUS.OK)
    res:write_json(result)
end

return { handler = handler }
