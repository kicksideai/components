-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What leaves the store: a deleted form, answers past their retention window
-- and files that wait for their release. Each batch commits on its own.
local execution_identity = require("execution_identity")
local component = require("component")
local security = require("security")
local database = require("database")
local failure = require("failure")
local files = require("files")
local forms = require("forms")
local invitations = require("invitations")
local release = require("release")
local responses = require("responses")
local summary = require("summary")
local M = {}
local FILES, ROWS = 64, 500
type Report = {success: boolean, error: string?, deleted: integer, needs_continue: boolean?, deadline_ms: integer?}

local function authorized(id: string): error?
    local actor = security.actor()
    if not actor then return failure.denied("Deleting a form needs an identity.") end
    if execution_identity.is_maintenance_key(actor:id()) then return nil end
    local _, err = component.validate_access(id, component.ACCESS.DELETE)
    return err
end

local function another_page(): error
    return errors.new({kind = errors.CONFLICT, retryable = true, message = "Form cleanup has another page",
        details = {code = "cleanup_pending", cleanup_pending = true, needs_continue = true}})
end

-- delete clears one page of a form. The component module calls it until nothing is left.
function M.delete(id: string): error?
    local denied = authorized(id)
    if denied then return denied end
    local held, err = database.transaction(function(tx): ({files.File}?, error?)
        local close_err = forms.close(tx, id) or invitations.clear(tx, id)
        if close_err then return nil, close_err end
        return files.of_form(tx, id, FILES)
    end)
    if err or not held then return err end
    local _, release_err = release.each(held)
    if release_err then return release_err end
    if #held == FILES then return another_page() end
    local done, clear_err = database.transaction(function(tx): (boolean?, error?)
        local removed, remove_err = responses.clear(tx, id, ROWS)
        if remove_err then return nil, remove_err end
        if removed == ROWS then return false end
        local form_err = forms.remove(tx, id)
        if form_err then return nil, form_err end
        return true
    end)
    if clear_err then return clear_err end
    if not done then return another_page() end
    return nil
end

-- retire removes one batch of expired responses and one batch of files. Every
-- writer takes the form before its responses, so their locks have one order.
function M.retire(now: integer): Report
    local touched: {[string]: boolean} = {}
    local report: Report = {success = true, deleted = 0, needs_continue = false, deadline_ms = (now + 3600) * 1000}
    local expired, err = database.transaction(function(tx, config): (integer?, error?)
        if config.retention_days == 0 then return 0 end
        local rows, read_err = responses.older(tx, now, config.retention_days :: integer, FILES)
        if read_err or not rows then return nil, read_err end
        for _, row in ipairs(rows) do
            local _, lock_err = forms.lock(tx, row.form_id)
            if lock_err then return nil, lock_err end
            local _, remove_err = responses.remove(tx, row.form_id, row.id, now)
            if remove_err then return nil, remove_err end
            touched[row.form_id] = true
        end
        return #rows
    end)
    if err or not expired then return {success = false, error = tostring(err), deleted = 0} end
    for id in pairs(touched) do summary.changed(id) end
    local due, due_err = database.transaction(function(tx): ({files.File}?, error?) return files.due(tx, now, FILES) end)
    if due_err or not due then return {success = false, error = tostring(due_err), deleted = expired} end
    local released, release_err = release.each(due)
    report.deleted = expired + released
    if release_err then return {success = false, error = tostring(release_err), deleted = report.deleted} end
    report.needs_continue = expired == FILES or #due == FILES
    return report
end

return M
