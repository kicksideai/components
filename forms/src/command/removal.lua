-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What leaves the store: a deleted form, answers past their retention window
-- and files that wait for their release. Each batch commits on its own. Every
-- writer takes the form before its rows, so their locks have one order.
local execution_identity = require("execution_identity")
local component = require("component")
local security = require("security")
local database = require("database")
local expiry = require("expiry")
local failure = require("failure")
local files = require("files")
local forms = require("forms")
local release = require("release")
local responses = require("responses")
local summary = require("summary")
local M = {}
local FILES, ROWS = 64, 500
type Blocked = {component_id: string, error: error}
type Report = {success: boolean, error: error?, deleted: integer, needs_continue: boolean?, blocked: {Blocked}?, deadline_ms: integer?}
type Change = {kind: string?}
type Swept = {released: integer, failures: {release.Failure}, more: boolean}
type Read = (database.Tx, files.File?) -> ({files.File}?, error?)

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

-- The component module calls a deletion that waits again after the named time.
local function lease_active(seconds: integer): error
    return errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "A file of this form is still being stored",
        details = {code = "cleanup_pending", cleanup_pending = true, wait_for = "asset_adoption", retry_after_ms = seconds * 1000}})
end

-- sweep releases one page of files. It reads on past pages of which nothing can be released.
local function sweep(read: Read): (Swept?, error?)
    local swept: Swept = {released = 0, failures = {}, more = false}
    local last: files.File?
    repeat
        local rows, err = database.transaction(function(tx) return read(tx, last) end)
        if err or not rows then return nil, err end
        local released, failures = release.each(rows)
        swept.released, swept.more, last = released, #rows == FILES, rows[#rows]
        for _, failed in ipairs(failures) do table.insert(swept.failures, failed) end
    until swept.released > 0 or not swept.more
    return swept
end

-- held answers for files that stay: how long Uploads still stores one, or what refuses its release.
local function held(failures: {release.Failure}, now: integer): error?
    local wait = 0
    for _, failed in ipairs(failures) do
        local left = files.lease_end(failed.file) - now
        if left <= 0 or not errors.is(failed.error, errors.CONFLICT) then return failed.error end
        wait = math.max(wait, left)
    end
    return lease_active(wait)
end

-- delete clears one page of a form. The component module calls it until nothing is left.
function M.delete(id: string, now: integer): error?
    local denied = authorized(id)
    if denied then return denied end
    local swept, err = sweep(function(tx, last): ({files.File}?, error?)
        local close_err = forms.close(tx, id)
        if close_err then return nil, close_err end
        return files.of_form(tx, id, last, FILES)
    end)
    if err or not swept then return err end
    if swept.more or (swept.released > 0 and #swept.failures > 0) then return another_page() end
    if #swept.failures > 0 then return held(swept.failures, now) end
    local done, clear_err = database.transaction(function(tx): (boolean?, error?)
        local close_err = forms.close(tx, id)
        if close_err then return nil, close_err end
        return forms.clear(tx, id, ROWS)
    end)
    if clear_err then return clear_err end
    if not done then return another_page() end
    return nil
end

local function expire(now: integer): (integer?, error?)
    local touched: {[string]: boolean} = {}
    local expired, err = database.transaction(function(tx, config): (integer?, error?)
        if config.retention_days == 0 then return 0 end
        local rows, read_err = responses.older(tx, now, config.retention_days :: integer, FILES)
        if read_err or not rows then return nil, read_err end
        for _, row in ipairs(rows) do
            local hold_err = forms.hold(tx, row.form_id)
            if hold_err then return nil, hold_err end
            local _, remove_err = responses.remove(tx, row.form_id, row.id, now)
            if remove_err then return nil, remove_err end
            touched[row.form_id] = true
        end
        return #rows
    end)
    if err or not expired then return nil, err end
    for id in pairs(touched) do summary.changed(id) end
    return expired
end

-- retire removes one batch of expired responses and one batch of files. A file
-- that is refused for good is reported with its form, and the others go on.
function M.retire(now: integer, change: Change?): Report
    -- Forms keeps no jobs, so the end of a job makes none of its rows ready.
    if change and change.kind == "lease_released" then return {success = true, deleted = 0} end
    local expired, err = expire(now)
    if err or not expired then return {success = false, error = err, deleted = 0} end
    local swept, sweep_err = sweep(function(tx, last) return files.due(tx, now, last, FILES) end)
    if sweep_err or not swept then return {success = false, error = sweep_err, deleted = expired} end
    local report: Report = {success = true, deleted = expired + swept.released, needs_continue = expired == FILES or swept.more, blocked = {}}
    local known: {[string]: boolean} = {}
    for _, failed in ipairs(swept.failures) do
        local id = failed.file.form_id
        if failed.error:retryable() ~= false then report.error = report.error or failed.error
        elseif not known[id] then
            known[id] = true
            table.insert(report.blocked :: {Blocked}, {component_id = id, error = failed.error})
        end
    end
    if report.needs_continue then
        report.error = nil
        return report
    end
    if report.error then return {success = false, error = report.error, deleted = report.deleted} end
    local next_at, next_err = database.transaction(function(tx, config) return expiry.next(tx, config, now) end)
    if next_err then return {success = false, error = next_err, deleted = report.deleted} end
    report.deadline_ms = next_at and next_at * 1000 or nil
    return report
end

return M
