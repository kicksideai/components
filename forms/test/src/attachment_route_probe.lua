-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local funcs = require("funcs")
local http = require("http")
local security = require("security")
local M = {}

function M.create(input)
    local service, err = component.get_service()
    if err or not service then return nil, err end
    local made, call_err = service:register({
        component_id = input.id, impl_id = "kickside.forms.binding:form", meta = {title = "Route"}})
    if call_err then return nil, call_err end
    if not made.success then return nil, errors.new(tostring(made.error)) end
    return made
end

function M.upload()
    local req, res = http.request(), http.response()
    local content = req:body()
    local ok, err = funcs.call("kickside.forms.command:place_attachment", {
        form_id = req:param("id"), version_id = req:param("version"),
        filename = "note.txt", mime_type = "text/plain", content = content})
    res:set_status(ok and 200 or 500)
    res:write_json({ok = ok, error = err and tostring(err), actor = security.actor():id()})
end

-- reach reports what the visitor's own frame may do.
function M.reach()
    local req, res = http.request(), http.response()
    local id = req:param("id")
    local _, read_err = component.validate_access(id, component.ACCESS.READ)
    local _, direct_err = funcs.call("kickside.forms.command:store_attachment", {form_id = id})
    res:write_json({
        read = read_err == nil, store = direct_err == nil,
        adopt = security.can("uploads.asset.adopt", "kickside.uploads"),
        actor = security.can("security.actor.create", "someone"),
        defer = security.can("kickside.execution.defer", "kickside.forms.command:place_attachment"),
        write = security.can("fs.get", "app:uploads"),
    })
end
return M
