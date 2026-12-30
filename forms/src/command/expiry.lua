-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- When the next answer or file expires. Core's retention sleeps until that time.
local logger = require("logger"):named("kickside.forms")
local notifier = require("notifier")
local database = require("database")
local files = require("files")
local responses = require("responses")
local types = require("types")
local M = {}

-- next answers in seconds, or with nothing while no row waits for a time after now.
function M.next(tx: database.Tx, config: types.Config, now: integer): (integer?, error?)
    local due, due_err = files.next_due(tx, now)
    if due_err or config.retention_days == 0 then return due, due_err end
    local oldest, err = responses.oldest(tx)
    if err then return nil, err end
    if not oldest then return due end
    local at = oldest + config.retention_days * 86400
    return due and math.min(due, at) or at
end

-- precedes tells whether a row that expires at this time is the next one.
function M.precedes(tx: database.Tx, config: types.Config, now: integer, at: integer): (boolean?, error?)
    local first, err = M.next(tx, config, now)
    if err then return nil, err end
    return first == nil or at < first
end

-- wake runs after the commit of such a row. The row stands when the message fails.
function M.wake(form_id: string)
    local _, err = notifier.notify({kind = "owner_eligibility_changed", owner_locator = {kind = "component", id = form_id}})
    if err then logger:error("Retention was not woken", {form_id = form_id, error = tostring(err)}) end
end

return M
