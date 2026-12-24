-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Which page takes the pictures of a polish run. This file is the one place that holds the order: a page that the page opener
-- of the host opened (a lease), then the open page of the person who owns the run, then waiting.
--
-- A target is the id of a lease or "user". An automatic run uses the page of the person only while the person allows it. A
-- run that the person asked for always may.
--
-- The row holds the open lease. Only the caller whose update takes the lease out of the row closes it. A stop can do that
-- while the opener still opens the page, and the page can come after that close. So open closes such a lease once more.
local records = require("records")
local capture_client = require("capture_client")
local clock = require("clock")
local opener = require("opener")
local page_store = require("page_store")
local build = require("build")
local time = require("time")
local uuid = require("uuid")

local M = {}

M.USER, M.SERVER = "user", "server"
-- The reason of a running row whose round looks for a page.
M.NO_BROWSER = "no_open_browser"
-- The pages that the opener opens for one round at most.
local LEASES = 2
-- A round that waits for a browser asks the opener again after this time.
local ASK_AGAIN = 60
-- Seconds that a round looks for a page: while the opener can have one soon, and otherwise.
local LONG_WAIT, SHORT_WAIT = 60 * 60, 10 * 60

local function changed(row: any, changes, only: any?)
    local written = records.update(row.id, changes, only)
    if written then capture_client.polish_changed(row.page_id) end
    return written
end

M.changed = changed

-- True when the run may use the open page of the person. Without a row (a picture outside a run, or a run from before the rows
-- existed) it may.
function M.allows_user(row: any)
    return not row or row.trigger_kind ~= "automatic" or records.automatic(row.user_id)
end

M.has_server = opener.configured

-- True when a run that starts now can get a page at all.
function M.possible(trigger, user_id)
    return opener.configured() or M.allows_user({ trigger_kind = trigger, user_id = user_id })
end

-- The target of the next picture, or nil when no page can take it.
function M.target(row: any)
    if row and row.browser == M.SERVER and row.lease_id then return row.lease_id end
    return M.allows_user(row) and M.USER or nil
end

-- Closes a lease of the run. Returns false when somebody else closed it.
local function close(row: any, lease)
    if not records.update(row.id, { lease_id = records.NONE, browser = records.NONE, browser_name = records.NONE }, { lease_id = lease }) then
        return false
    end
    capture_client.lease("lease_close", row.page_id, lease)
    opener.close(lease)
    -- The removal of a page keeps the row of a run with an open lease (remove.lua), so that the lease closes here.
    local page, err = page_store.get(row.page_id)
    if not page and err and err.code == "not_found" then records.remove(row.id) end
    capture_client.polish_changed(row.page_id)
    return true
end

-- Another picture of the same round opens the lease at this moment. True when it got a page.
local function opened_by_other(id)
    for _ = 1, opener.LIMITS.open * 2 do
        local row = records.get(id)
        if not row or not row.lease_id or row.state ~= "running" then return false end
        if row.browser == M.SERVER then return true end
        time.sleep("500ms")
    end
    return false
end

-- Asks the page opener for a page. Returns true when the run has one.
local function open(row: any)
    if not row or row.state ~= "running" or not opener.configured() then return false end
    if row.lease_id then return opened_by_other(row.id) end
    if row.lease_count >= LEASES then return false end
    -- The lease stands in the row before the call, so a stop and an error can close it.
    local lease = uuid.v4()
    if not records.update(row.id, { lease_id = lease, lease_count = row.lease_count + 1 }, { state = "running", lease_count = row.lease_count }) then
        return opened_by_other(row.id)
    end
    local page = page_store.get(row.page_id)
    local answer, refusal = opener.open({
        lease_id = lease, first_run_id = row.first_run_id or row.run_id, round = math.max(1, row.round or 1), user_id = row.user_id,
        page_id = row.page_id, path = page and build.page_path(page.route), width = 1440, height = 900, theme = "light",
        trigger = row.trigger_kind, first_version = row.first_version == 1,
    }, clock.now())
    if answer then
        local known = capture_client.lease("lease_open", row.page_id, lease, answer.expires_at)
        if known and records.update(row.id, {
                browser = M.SERVER, browser_name = answer.browser, browser_reason = records.NONE, browser_message = records.NONE,
                round_started_at = clock.now(), reason = records.NONE,
            }, { state = "running", lease_id = lease }) then
            capture_client.polish_changed(row.page_id)
            return true
        end
        -- A stop during the call took the lease out of the row and closed it.
        if known then capture_client.lease("lease_close", row.page_id, lease) end
        refusal = { reason = "failed", message = "The page in the server browser could not be used.", opened = true }
    end
    if refusal.opened then
        if not close(row, lease) then opener.close(lease) end
    else
        -- Without a page there is no lease to close, and the round can ask again.
        records.update(row.id, { lease_id = records.NONE, lease_count = row.lease_count }, { lease_id = lease })
    end
    if records.update(row.id, { browser_reason = refusal.reason, browser_message = refusal.message or records.NONE }, { state = "running" }) then
        capture_client.polish_changed(row.page_id)
    end
    return false
end

-- The run was stopped. Its workflow can wait for a picture a moment longer, and this ends the wait.
function M.stopped(row: any)
    capture_client.polish_stopped(row.page_id)
end

-- The round ended, was stopped or failed: its page closes.
function M.end_round(id)
    local row = records.get(id)
    if row and row.lease_id then close(row, row.lease_id) end
end

-- A new round: a page of its own from the page opener. Returns true when it has one.
function M.start_round(id)
    if not opener.configured() then return false end
    M.end_round(id)
    records.update(id, { lease_count = 0 })
    return open(records.get(id))
end

-- True when the round has no page of the opener and needs the one of the person. Without an opener this is the normal case.
function M.needs_user(id)
    if not opener.configured() then return false end
    local row = records.get(id)
    return row ~= nil and row.browser ~= M.SERVER
end

local function may_ask_again(row: any)
    return row ~= nil and row.lease_id == nil and row.lease_count < LEASES and opener.AGAIN[row.browser_reason] == true
        and opener.configured()
end

-- True when a later question to the page opener can give a page.
function M.opens_later(id)
    return may_ask_again(records.get(id))
end

-- The round still waits. asked_at is the time of the last question to the page opener; returns the time of the last one now.
function M.ask_again(id, asked_at)
    local now = clock.now()
    if asked_at and now - asked_at < ASK_AGAIN then return asked_at end
    local row = records.get(id)
    if not may_ask_again(row) then return asked_at end
    open(row)
    return clock.now()
end

-- The run looks for a page and has none. The status tells it to the person. This time is no working time.
function M.missing(id)
    local row = records.get(id)
    if row and row.state == "running" and not row.browser and not row.lease_id and row.reason ~= M.NO_BROWSER then
        changed(row, { reason = M.NO_BROWSER, round_started_at = records.NONE })
    end
end

-- Seconds that the round looks for a page.
function M.wait_seconds(id)
    return M.opens_later(id) and LONG_WAIT or SHORT_WAIT
end

-- The open page of the person took a picture request. The time that the run looked for a page is no working time.
function M.accepted(row: any, target)
    if not row or target ~= M.USER then return end
    local now = records.get(row.id)
    if now and now.state == "running" and now.browser ~= M.USER and not now.lease_id then
        changed(now, { browser = M.USER, browser_name = records.NONE, round_started_at = clock.now(), reason = records.NONE })
    end
end

-- The page of the target gave no picture. Returns true when another page can take the same request.
function M.lost(row: any, target)
    if not row then return false end
    if target == M.USER then
        local now = records.get(row.id)
        if now and now.browser == M.USER then changed(now, { browser = records.NONE }) end
        return false
    end
    local told = opener.state(target)
    if close(row, target) then
        changed(row, {
            browser_reason = told and told.reason or "failed",
            browser_message = told and told.message or "The page in the server browser closed.",
        })
    end
    local now = records.get(row.id)
    return now ~= nil and now.state == "running" and (open(now) or M.allows_user(now))
end

-- True when the page opener says that the page of this lease works. Without an answer nobody knows, so it counts as working.
function M.works(target)
    if target == M.USER then return true end
    local told = opener.state(target)
    return told == nil or told.state == "open"
end

return M
