-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local read_threads = require("read_threads")
local types = require("types")
local json = require("json")
local consts = require("consts")
local failure = require("failure")
local M = {}

function M.await_head(c: types.ThreadClient, thread_id: string, kind: string, deadline: types.Deadline): (boolean?, error?)
    local observed, err = c:observe_projection({ thread_id = thread_id, kind = kind, through = "head" })
    if err then return nil, errors.wrap(err, "projection catch-up failed") end
    if not observed or type(observed.token) ~= "string" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "projection observation returned no token" })
    end
    local result, wait_err = c:await_projection({ thread_id = thread_id, kind = kind, token = observed.token, deadline = deadline.at })
    if wait_err then return nil, errors.wrap(wait_err, "projection catch-up failed") end
    if not result or type(result.covered) ~= "boolean" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "projection wait returned no coverage status" })
    end
    return result.covered, nil
end

-- mismatch reports whether err is the expect conflict named by reason
-- (head_mismatch or version_mismatch).
function M.mismatch(err: error, reason: string?): boolean
    if err:kind() ~= errors.CONFLICT then return false end
    local details = err:details() or {}
    if reason then return details.reason == reason end
    return details.reason == "head_mismatch" or details.reason == "version_mismatch"
end

-- Every name is already fenced by its Work owner. Never call in a SQL write transaction.
function M.retire(board_id: string, subjects: {string}): error?
    if #subjects == 0 then return nil end
    local client, err = read_threads.open()
    if err or not client then return err end
    local _, rerr = client:retire_subjects({thread_id=board_id, subjects=subjects})
    return rerr
end

local function large_text(value: unknown): boolean
    if type(value) == "string" then return #value > consts.LIMITS.event_text_bytes end
    if type(value) == "table" then
        for key, child in pairs(value :: { [unknown]: unknown }) do
            if large_text(key) or large_text(child) then return true end
        end
    end
    return false
end

function M.check_event(event: types.Event): error?
    local body, err = json.encode(event.body)
    if err or not body then return err end
    if #body > consts.LIMITS.event_body_bytes or (event.body.body and #event.body.body > consts.LIMITS.comment_bytes)
        or large_text(event.body) then
        return failure.invalid("event exceeds its size bound", { code = "event_too_large", event = event.type })
    end
    return nil
end

function M.append(c: types.ThreadClient, board_id: string, writes: { types.Write }, reserve: (() -> error?)?): (integer?, error?, string?)
    local list: { { [string]: unknown } } = {}
    local head: integer? = nil
    for _, write in ipairs(writes) do
        for _, event in ipairs(write.events) do
            local err = M.check_event(event)
            if err then return nil, err end
        end
        if write.expect_head ~= nil and write.group ~= "command" and write.group ~= "schema" then
            head = math.min(head or write.expect_head, write.expect_head)
        end
    end
    local fenced: { types.Event } = {}
    if head ~= nil then list[1] = { thread_id = board_id, events = fenced, expect = { head = head } } end
    local versions: { [string]: integer } = {}
    local pending = 0
    local schema_checked = false
    for _, write in ipairs(writes) do
        if head ~= nil then
            -- The head fence covers every subject read from this projection position.
            for _, event in ipairs(write.events) do fenced[#fenced + 1] = event end
        else
            local batches: { { events: { types.Event }, subject: string?, version: integer? } } = {}
            if write.guards then
                for _, event in ipairs(write.events) do
                    local batch = batches[#batches]
                    if not batch or batch.subject ~= event.subject then
                        batch = { events = {}, subject = event.subject, version = write.guards[event.subject] }
                        batches[#batches + 1] = batch
                    end
                    batch.events[#batch.events + 1] = event
                end
            else batches = { { events = write.events, subject = write.expect_subject, version = write.expect_version } } end
            for _, batch in ipairs(batches) do
                local expect: { [string]: unknown } = {}
                if write.expect_head ~= nil then
                    expect.head = write.expect_head + (write.group == "command" and pending or 0)
                elseif batch.subject and batch.version ~= nil then
                    local version = batch.version + (versions[batch.subject] or 0)
                    if write.group == "command" then
                        expect.subjects = { { subject = batch.subject, version = version } }
                    else
                        expect.subject, expect.version = batch.subject, version
                    end
                    if write.expect_schema_version ~= nil and not schema_checked and batch.subject == write.expect_subject then
                        -- Named transitions share the snapshot and are newly planned events.
                        -- Keyed attempts stamp fresh delivery identities after checking receipts.
                        expect.also = { subject = "schema", version = write.expect_schema_version }
                        schema_checked = true
                    end
                end
                for _, event in ipairs(batch.events) do versions[event.subject] = (versions[event.subject] or 0) + 1 end
                pending = pending + #batch.events
                list[#list + 1] = { thread_id = board_id, events = batch.events, expect = next(expect) and expect or nil }
            end
            if write.expect_schema_version ~= nil and not schema_checked then
                return nil, errors.new({ kind = errors.INTERNAL, message = "named transition has no item append guard", details = { code = "append_guard_missing" } })
            end
        end
    end
    local reserve_err = reserve and reserve()
    if reserve_err then return nil, reserve_err end
    local out, err = c:append_events({ writes = list })
    if err then return nil, err end
    local appended = (out :: { writes: { { thread_id: string, max_seq: integer, token: string? } } }).writes
    local top, token_seq, token = 0, 0, nil :: string?
    for _, write in ipairs(appended) do
        if write.thread_id == board_id then
            if write.max_seq > top then top = write.max_seq end
            if write.token and write.max_seq > token_seq then token, token_seq = write.token, write.max_seq end
        end
    end
    return top, nil, token
end

return M
