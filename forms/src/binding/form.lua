-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local time = require("time")
local database = require("database")
local forms = require("forms")
local removal = require("removal")
local M = {}
type Status = {description: string, updated_at: string}

function M.get_status(): (Status?, error?)
    local id = ctx.get("component_id") :: string
    local form, err = database.transaction(function(tx) return forms.get(tx, id) end)
    if err or not form then return nil, err end
    return {description = form.live > 0 and "Live, revision " .. form.live or "Draft",
        updated_at = time.unix(form.changed, 0):utc():format_rfc3339()}
end

function M.delete(): {success: boolean, error: error?}
    local err = removal.delete(ctx.get("component_id") :: string, time.now():unix())
    return {success = err == nil, error = err}
end

return M
