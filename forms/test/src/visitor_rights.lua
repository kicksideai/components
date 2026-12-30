-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local funcs = require("funcs")
local http = require("http")
local security = require("security")

local function run()
    local req, res = http.request(), http.response()
    local id = req:param("id")
    local file = {form_id = id, version_id = id, filename = "a.txt", mime_type = "text/plain", content = "a"}
    local _, read_err = component.validate_access(id, component.ACCESS.READ)
    local _, place_err = funcs.call("kickside.forms.command:place_attachment", file)
    local _, store_err = funcs.call("kickside.forms.command:store_attachment", file)
    local _, admin_err = funcs.call("kickside.forms.command:admin", {action = "list"})
    res:write_json({
        read = read_err == nil, place = place_err == nil, store = store_err == nil, admin = admin_err == nil,
        adopt = security.can("uploads.asset.adopt", "kickside.uploads"),
        actor = security.can("security.actor.create", "someone"),
        defer = security.can("kickside.execution.defer", "kickside.forms.command:place_attachment"),
        files = security.can("fs.get", "app:uploads"),
        database = security.can("db.get", "app:db"),
    })
end

return {run = run}
