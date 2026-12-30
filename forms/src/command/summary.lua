-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A form's public component meta holds what lists and open views show of it.
-- The component module tells the people who can read the form about each change.
local component = require("component")
local funcs = require("funcs")
local logger = require("logger"):named("kickside.forms")
local database = require("database")
local forms = require("forms")
local types = require("types")
local M = {}

local function meta(form: types.FormRow): types.Summary
    return {title = form.title, status = form.live > 0 and "live" or "draft", version = form.version, live_revision = form.live,
        response_count = form.responses}
end

local function same(a: types.Summary?, b: types.Summary): boolean
    return a ~= nil and a.title == b.title and a.version == b.version and a.live_revision == b.live_revision
        and a.response_count == b.response_count
end

-- publish reads the stored state again after each write. Of two changes that
-- publish at once, the later writer finds the newer state and publishes it.
function M.publish(id: string): (boolean?, error?)
    local published: types.Summary?
    while true do
        local form, err = database.transaction(function(tx) return forms.get(tx, id) end)
        if err or not form then return nil, err end
        local current = meta(form)
        if same(published, current) then return true end
        local _, write_err = component.set_meta(id, current, {trusted_runtime = true})
        if write_err then return nil, write_err end
        published = current
    end
end

-- changed runs after the commit of a change, which stands when its summary fails.
function M.changed(id: string)
    local _, err = funcs.call("kickside.forms.command:publish_summary", id)
    if err then logger:error("Form summary was not published", {form_id = id, error = tostring(err)}) end
end

return M
