-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- An append uses the guard from its plan. Success waits for the projection.
local clock = require("clock")
local failure = require("failure")
local receipts = require("receipts")
local threads = require("threads")
local types = require("types")
local command_types = require("command_types")

local M = {}

-- Missing the requested projection position is a retryable unavailability.
local function covered(c: command_types.Command, deadline: types.Deadline, target_seq: integer?): (integer?, error?, string?)
    local target = target_seq
    if target == nil then
        local head, err = c.client:find({ thread_id = c.thread.id })
        if err then return nil, err end
        if not head then return nil, failure.catalog_not_initialized() end
        target = head.event_count
    end
    local token, err = threads.await_head(c.client, c.thread.id, c.thread.kind, deadline)
    if err then return nil, err end
    if token then
        local position, read_err = c.client:get_projection_cursor({ thread_id = c.thread.id, kind = c.thread.kind })
        local verify_err = threads.verify_head(c.client, c.thread.id, token)
        if verify_err or read_err then return nil, verify_err or read_err end
        if position and position.cursor.last_seq >= target then return position.cursor.last_seq, nil, token end
    end
    return nil, failure.projection_behind("the projection has not reached the required position")
end

local function contention(err: error, attempt: command_types.Attempt): error
    local details = err:details() or {}
    local subject = details.subject
    local pinned = attempt.pinned
    local expected = pinned and type(subject) == "string" and pinned[subject] or nil
    if details.reason == "version_mismatch" and expected ~= nil and expected == details.expected then
        if subject == "schema" then
            return errors.new({ kind = errors.CONFLICT, retryable = false, message = "schema generation changed",
                details = { code = "schema_generation_conflict", reason = details.reason,
                    expected_generation = expected, generation = details.version, token = details.token }, cause = err })
        end
        local product_id = (subject :: string):match("^p:(.+)$")
        if product_id then
            return errors.new({ kind = errors.CONFLICT, retryable = false, message = "product changed",
                details = { code = "version_conflict", reason = details.reason, product_id = product_id,
                    expected_version = expected, current_version = details.version, token = details.token }, cause = err })
        end
    end
    return errors.new({ kind = errors.CONFLICT, retryable = true,
        message = "catalog changed while preparing the command", cause = err,
        details = { code = "catalog_contention", reason = details.reason, head = details.head,
            expected_head = details.expected_head, subject = details.subject, version = details.version,
            expected = details.expected, token = details.token } })
end

function M.run(c: command_types.Command): (types.JsonObject?, error?)
    local until_at = clock.deadline(c.deadline_ms)
    if c.deadline and c.deadline.ns < until_at.ns then until_at = c.deadline end
    local key, kerr = receipts.key(c.idempotency, c.actor, c.fingerprint)
    if kerr then return nil, kerr end
    local function cover(target: integer): (integer?, error?)
        return covered(c, until_at, target)
    end
    if key and not c.receipt_requires_head then
        local replayed, rerr = receipts.replay(key, c.receipt, nil, cover)
        if rerr or replayed then return replayed, rerr end
    end
    local last_seq, cerr, head_token = covered(c, until_at)
    if cerr or not last_seq or not head_token then return nil, cerr end
    if key then
        local replayed, rerr = receipts.replay(key, c.receipt, last_seq, cover)
        if rerr then return nil, rerr end
        if replayed then
            local verify_err = threads.verify_head(c.client, c.thread.id, head_token)
            if verify_err then return nil, verify_err end
            return replayed, nil
        end
    end
    local attempt, berr = c.build(last_seq, until_at)
    local verify_err = threads.verify_head(c.client, c.thread.id, head_token)
    if verify_err then return nil, verify_err end
    if berr or not attempt then
        if key then
            -- A winner can fold after the lookup and change the planner's inputs.
            local winner, rerr = receipts.replay(key, c.receipt, last_seq, cover)
            if rerr or winner then return winner, rerr end
        end
        return nil, berr
    end
    local position: types.ReceiptPosition = { catalog_seq = attempt.catalog_seq, as_of = attempt.as_of }
    local events = attempt.events
    if #events == 0 then
        local saved: boolean? = true
        if key then
            local replayed, rerr = receipts.replay(key, c.receipt, attempt.as_of, cover)
            if rerr or replayed then return replayed, rerr end
            if c.noop then
                saved, rerr = receipts.save_noop(c.noop, key, attempt.result, position)
                if rerr then return nil, rerr end
            end
        end
        if saved then return receipts.stamp(attempt.result, nil, attempt.as_of, nil), nil end
        local winner, werr = receipts.replay(key :: command_types.Key, c.receipt, attempt.as_of, cover)
        if werr or winner then return winner, werr end
        return nil, errors.new({ kind = errors.CONFLICT, retryable = true, message = "catalog changed while recording the command",
            details = { code = "catalog_contention", reason = "head_mismatch" } })
    end
    local at = clock.now()
    for _, event in ipairs(events) do
        local body = event.body :: types.JsonObject
        body.actor = c.actor
        body.at = at
        event.trace_context = c.trace_context or event.trace_context
    end
    if key then receipts.mark(events, key, c.thread.source, attempt.result, attempt.receipt_after_fold) end
    local reserve = c.reserve
    local before_append: (() -> (boolean?, error?))? = nil
    if key and reserve then
        before_append = function(): (boolean?, error?)
            return reserve(key.marker, key.request_hash, at)
        end
    end
    local max_seq, aerr, token, duplicate = threads.append(c.client, c.thread.id, events, attempt.expect, before_append)
    if key and (duplicate or (not max_seq and not aerr)) then
        local as_of: integer?
        if max_seq then
            local cerr: error?
            if token then
                cerr = threads.cover(c.client, c.thread.id, token, until_at)
                as_of = max_seq
            else
                as_of, cerr = cover(max_seq)
            end
            if cerr then return nil, cerr end
        end
        local winner, werr = receipts.replay(key, c.receipt, as_of, cover)
        if werr or winner then return winner, werr end
        return nil, failure.corrupt("committed command receipt is missing")
    end
    if aerr then
        local details = aerr:details() or {}
        if key and type(details.token) == "string" then
            local cover_err = threads.cover(c.client, c.thread.id, details.token, until_at)
            if cover_err then return nil, cover_err end
            local winner, werr = receipts.replay(key, c.receipt, details.head :: integer?, cover)
            if werr or winner then return winner, werr end
        elseif key and details.reason == "event_subject_mismatch" then
            local head, cover_err = covered(c, until_at)
            if cover_err then return nil, cover_err end
            local winner, werr = receipts.replay(key, c.receipt, head, cover)
            if werr or winner then return winner, werr end
        end
        if not failure.commit_contention(aerr) then return nil, errors.wrap(aerr, "append failed") end
        return nil, contention(aerr, attempt)
    end
    local as_of = max_seq
    if not token then return nil, failure.corrupt("command append returned no write token") end
    local cover_err = threads.cover(c.client, c.thread.id, token, until_at)
    if cover_err or not as_of then return nil, cover_err end
    local result, err = receipts.finish(key, c.receipt, attempt.result, max_seq, as_of, attempt.receipt_after_fold, cover)
    if result then result.token = token end
    return result, err
end

return M
