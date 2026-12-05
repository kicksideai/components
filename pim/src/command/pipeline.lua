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
local function covered(c: command_types.Command, deadline: types.Deadline, target_seq: integer?): (integer?, error?)
    local target = target_seq
    if target == nil then
        local head, err = c.client:find({ thread_id = c.thread.id })
        if err then return nil, err end
        if not head then return nil, failure.catalog_not_initialized() end
        target = head.event_count
    end
    local caught, err = threads.catch_up(c.client, c.thread.id, c.thread.kind, deadline, target)
    if err or not caught then return nil, err end
    local last_seq = caught.last_seq
    if not caught.done or not last_seq then
        local position = target_seq and "the target sequence" or "the thread head"
        return nil, failure.projection_behind("the projection did not reach " .. position)
    end
    return last_seq, nil
end

local function contention(err: error, attempt: command_types.Attempt): error
    local details = err:details() or {}
    if details.reason == "version_mismatch" then
        if details.subject == "schema" then
            return errors.new({ kind = errors.CONFLICT, retryable = false, message = "schema generation changed",
                details = { code = "schema_generation_conflict", reason = details.reason,
                    expected_generation = details.expected, generation = details.version }, cause = err })
        end
        for _, outcome in ipairs((attempt.result.outcomes or {}) :: { types.Outcome }) do
            if outcome.product_id and details.subject == "p:" .. outcome.product_id then
                return errors.new({ kind = errors.CONFLICT, retryable = false, message = "product changed",
                    details = { code = "version_conflict", reason = details.reason, product_id = outcome.product_id,
                        expected_version = details.expected, current_version = details.version }, cause = err })
            end
        end
    end
    return errors.new({ kind = errors.CONFLICT, retryable = true,
        message = "catalog changed while preparing the command", cause = err,
        details = { code = "catalog_contention", reason = details.reason, head = details.head,
            expected_head = details.expected_head, subject = details.subject, version = details.version,
            expected = details.expected } })
end

function M.run(c: command_types.Command, on_contention: ((error) -> error)?): (types.JsonObject?, error?)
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
    local last_seq, cerr = covered(c, until_at)
    if cerr or not last_seq then return nil, cerr end
    if key then
        local replayed, rerr = receipts.replay(key, c.receipt, last_seq, cover)
        if rerr or replayed then return replayed, rerr end
    end
    local attempt, berr = c.build(last_seq, until_at)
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
    else
        local at = clock.now()
        for _, event in ipairs(events) do
            local body = event.body :: types.JsonObject
            body.actor = c.actor
            body.at = at
        end
        if key then receipts.mark(events, key, c.thread.source, attempt.result, attempt.receipt_after_fold) end
        if c.trace_context then
            for _, event in ipairs(events) do event.trace_context = c.trace_context end
        end
        local reserve = c.reserve
        local before_append: (() -> (boolean?, error?))? = nil
        if key and reserve then
            before_append = function(): (boolean?, error?)
                return reserve(key.marker, key.request_hash, at)
            end
        end
        local max_seq, aerr, duplicate = threads.append(c.client, c.thread.id, events, attempt.expect, before_append)
        if key and (duplicate or (not max_seq and not aerr)) then
            local as_of: integer?
            if max_seq then
                local cerr: error?
                as_of, cerr = cover(max_seq)
                if cerr then return nil, cerr end
            end
            local winner, werr = receipts.replay(key, c.receipt, as_of, cover)
            if werr or winner then return winner, werr end
            return nil, failure.corrupt("committed command receipt is missing")
        end
        if aerr then
            if key and aerr:kind() == errors.CONFLICT and (aerr:details() or {}).code ~= "idempotency_conflict" then
                local as_of, herr = covered(c, until_at)
                if herr or not as_of then return nil, herr end
                local winner, werr = receipts.replay(key, c.receipt, as_of, cover)
                if werr or winner then return winner, werr end
            end
            if not failure.commit_contention(aerr) then return nil, errors.wrap(aerr, "append failed") end
            local conflict = contention(aerr, attempt)
            return nil, on_contention and on_contention(conflict) or conflict
        else
            local as_of, derr = covered(c, until_at, max_seq :: integer)
            if derr or not as_of then return nil, derr end
            return receipts.finish(key, c.receipt, attempt.result, max_seq, as_of, attempt.receipt_after_fold, cover)
        end
    end
end

return M
