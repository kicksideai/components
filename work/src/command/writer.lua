-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local security = require("security")
local component = require("component")
local clock = require("clock")
local failure = require("failure")
local error_envelope = require("error_envelope")
local read_threads = require("read_threads")
local threads = require("threads")
local receipts = require("receipts")
local domain = require("domain")
local limits = require("limits")
local guards = require("guards")

local database = require("database")
local board_repo = require("board_repo")
local item_repo = require("item_repo")
local boards = require("boards")
local principals = require("principals")
local identifiers = require("identifiers")
local rules = require("rules")
local plan_rules = require("plan_rules")
local job_types = require("job_types")
local plugin_lifecycle = require("plugin_lifecycle")
local types = require("types")
local uuid = require("uuid")

local M = {}

-- stamp_now is the command time in canonical UTC precision.
function M.stamp_now(): string
    return clock.timestamp(time.now())
end

-- Commands carry WRITE; read surfaces check READ independently.
function M.write_access(): integer
    return component.ACCESS.WRITE :: integer
end

function M.admin_access(): integer
    return component.ACCESS.ADMIN :: integer
end

local function missing_actor(): error
    return errors.new({ details = { code = "authentication_required" }, kind = errors.PERMISSION_DENIED, message = "an authenticated actor is required" })
end

function M.require_access(board_id: string, access: integer): error?
    if not security.actor() then return missing_actor() end
    if board_id == "" then return failure.invalid("board_id required") end
    local _, err = component.validate_access(board_id, access)
    if err then
        local received = err :: error
        local details = received:details() or {}
        if received:kind() == errors.PERMISSION_DENIED and details.code == nil then
            return error_envelope.wrap(received, "board access denied", { code = "board_access_denied", board_id = board_id, access = access })
        end
        return errors.wrap(received, "board access denied")
    end
    return nil
end

-- actor_id names the caller; require_access has already refused calls without one.
function M.actor_id(): string
    return (security.actor() :: security.Actor):id()
end

function M.owner_access(board_id: string, actor_id: string): error?
    if M.actor_id() == actor_id then return nil end
    return M.require_access(board_id, M.admin_access())
end

function M.invariants(board: domain.Board, item: domain.Item, ids: { string }): ({ domain.Finding }?, error?)
    local _, findings, err = guards.evaluate(board, item, nil, ids)
    return findings, err
end

local function stamp(write: domain.Write, ctx: types.ApplyContext, audit: string?)
    local command = ctx.command
    for _, event in ipairs(write.events) do
        receipts.decorate(event, ctx.actor, ctx.at, command.source, command.origin, command.trace_context)
        event.body.audit = audit
    end
end

-- status_of maps an append failure onto the outcome status that names it.
local function status_of(err: error): string
    local kind = err:kind()
    if kind == errors.PERMISSION_DENIED then return "denied" end
    if kind == errors.INVALID then return "invalid" end
    return "unavailable"
end

local function hide(o: domain.Outcome)
    o.item, o.version, o.key, o.comment = nil, nil, nil, nil
end

-- fill_keys sets the item key on every outcome that names an item, from the
-- projection the command waited for.
local function fill_keys(board_id: string, outcomes: { domain.Outcome }, replayed: boolean?): error?
    local ids: { string } = {}
    local seen: { [string]: boolean } = {}
    for _, o in ipairs(outcomes) do
        if o.item and not seen[o.item] then
            seen[o.item] = true
            ids[#ids + 1] = o.item
        end
    end
    if #ids == 0 then return nil end
    local settings, settings_err = limits.read()
    if settings_err or not settings then return settings_err end
    local board: domain.Board?
    local rows, err = database.with_db(function(db)
        local read, read_err = board_repo.get(db, board_id)
        if not read then return nil, read_err end
        board = read
        return item_repo.many(db, board_id, ids, settings.storage_batch)
    end)
    if not board or not rows then return err end
    local principal_err = principals.resolve(board)
    if principal_err then return principal_err end
    local keys: { [string]: string } = {}
    for _, it in ipairs(rows) do
        if it.life ~= "purged" and rules.visible(board, it.document) then keys[it.item_id] = identifiers.key_of(board.key_prefix, it.number) end
    end
    for _, o in ipairs(outcomes) do
        if o.item then
            if keys[o.item] then o.key = keys[o.item]
            else
                hide(o)
                if replayed then
                    o.status = "invalid"
                    o.findings = { { code = "unknown_item", message = "item is unavailable" } }
                end
            end
        end
    end
    return nil
end

-- roll_back marks an outcome as not applied because the command did not land.
local function roll_back(outcome: domain.Outcome)
    outcome.status = "unchanged"
    outcome.rolled_back = true
end

local function conflict_outcomes(outcomes: { domain.Outcome }, write: domain.Write, selected: { domain.Outcome }, code: string, err: error)
    local message = code == "head_changed" and failure.head_changed():message() or err:message()
    local details = err:details() or {}
    details.code = code
    for _, i in ipairs(write.ops) do
        local o = selected[i]
        o.status = "conflict"
        o.version, o.rolled_back = nil, nil
        o.findings = { { code = code, message = message } }
        o.error = { kind = err:kind(), message = message, retryable = err:retryable() == true, details = details }
        outcomes[i] = o
    end
end

-- finish answers a command. A committed write is acknowledged by its sequence and token; while the projection
-- cannot establish what the caller may see, the answer omits as_of and the item identities. The command's statuses
-- keep what each op did, including on items the answer hides.
local function finish(ctx: types.ApplyContext, outcomes: { domain.Outcome }, applied: boolean, seq: integer?, replayed: boolean?, token: string?): (domain.ApplyResult?, error?)
    local statuses = ctx.command.statuses
    if statuses then
        for i, outcome in ipairs(outcomes) do statuses[i] = outcome.status end
    end
    local committed = seq ~= nil and not replayed
    local as_of = replayed and seq or nil
    local err: error?
    if not as_of then as_of, err = receipts.position(ctx.board_id, ctx.until_at, token) end
    if as_of then err = fill_keys(ctx.board_id, outcomes, replayed) end
    if err or not as_of then
        if not committed then return nil, err end
        as_of = nil
        for _, outcome in ipairs(outcomes) do hide(outcome) end
    end
    return { outcomes = outcomes, applied = applied, seq = seq, as_of = as_of, replayed = replayed, token = token }, nil
end

-- groups_of partitions op indices by the write group they join, in order of first appearance.
local function groups_of(keys: { string }, indices: { integer }): ({ string }, { [string]: { integer } })
    local groups: { [string]: { integer } } = {}
    local order: { string } = {}
    for _, i in ipairs(indices) do
        local g = keys[i]
        if not groups[g] then
            groups[g] = {}
            order[#order + 1] = g
        end
        table.insert(groups[g], i)
    end
    return order, groups
end

-- claim_retry decides whether a keyed append conflict came from the command shard
-- rather than a caller's item/schema/head guard. Returns (retry, use_head_fallback).
local function claim_retry(key: string, err: error, prev_version: integer?, next_version: integer?,
    used_head_fallback: boolean, allow_head_fallback: boolean): (boolean, boolean)
    local subject = (err:details() or {}).subject
    local claim_subject = receipts.subject(key)
    if next_version ~= nil and next_version ~= prev_version then
        -- Another concurrent command advanced this command shard in the covered projection.
        if threads.mismatch(err, "version_mismatch") and (subject == nil or subject == claim_subject) then
            return true, false
        end
    end
    if threads.mismatch(err, "version_mismatch") and not used_head_fallback and prev_version == nil
        and next_version == nil and allow_head_fallback then
        -- A board upgraded from before 02_command_versions may already hold a shard version > 0
        -- in Core while command_versions still omits it. Fall back once to a head-fenced claim so
        -- the fold records the shard version; a genuine item conflict will still fail and stop.
        if subject == nil or subject == claim_subject then return true, true end
    end
    if used_head_fallback and allow_head_fallback and threads.mismatch(err, "head_mismatch") then
        return true, next_version == nil
    end
    return false, false
end

local function run_atomic(ctx: types.ApplyContext, plan: (types.PlanContext) -> (types.WritePlan?, error?)): (domain.ApplyResult?, error?)
    local expected_head = ctx.command.expected_head
    if clock.passed(ctx.until_at, time.now()) then return nil, failure.busy() end
    local hit, ferr = receipts.atomic_apply(ctx)
    if ferr then return nil, ferr end
    if hit then return finish(ctx, receipts.apply_outcomes(hit), true, hit.seq, true) end
    if ctx.command.replay_only then
        return nil, errors.new({ kind = errors.CONFLICT, message = "the command has no retained receipt",
            details = { code = "replay_unavailable" } })
    end
    local last_seq, position_err = ctx.head, nil :: error?
    if last_seq == nil then last_seq, position_err = receipts.position(ctx.board_id, ctx.until_at) end
    if last_seq == nil then return nil, position_err end
    if expected_head ~= nil and last_seq ~= expected_head then return nil, failure.head_changed() end
    local selected, plan_err = plan({ board_id = ctx.board_id, deadline = ctx.until_at, head = last_seq, keyed = ctx.base ~= nil, actor = ctx.actor, at = ctx.at })
    if plan_err or not selected then return nil, plan_err end
    local outcomes: { domain.Outcome } = selected.outcomes
    local writes: { domain.Write } = selected.writes
    if ctx.base and (selected.refused or #writes == 0) and selected.as_of > last_seq then
        local replay, err = receipts.atomic_apply(ctx)
        if err then return nil, err end
        if replay then return finish(ctx, receipts.apply_outcomes(replay), true, replay.seq, true) end
    end
    if expected_head ~= nil and selected.as_of > expected_head then return nil, failure.head_changed() end
    if clock.passed(ctx.until_at, time.now()) then return nil, failure.busy() end
    if selected.refused then
        for _, outcome in ipairs(outcomes) do
            if outcome.status == "applied" or outcome.status == "unchanged" then roll_back(outcome) end
        end
        return finish(ctx, outcomes, false, nil, nil)
    end
    if #writes == 0 then return finish(ctx, outcomes, false, nil, nil) end
    local fenced = false
    for _, write in ipairs(writes) do
        local w = write :: domain.Write
        -- A provider's admission describes this prepared board snapshot.
        local head = selected.fence_head and selected.as_of or w.expect_head
        w.expect_head = expected_head or (head and math.max(head, last_seq))
        fenced = fenced or w.expect_head ~= nil
        stamp(w, ctx, selected.audit)
    end
    local aerr: error
    ctx.claim_head_fallback = false
    while true do
        local prev_version = ctx.claim_version
        local used_head_fallback = ctx.claim_head_fallback == true
        receipts.seal_atomic(ctx, writes, outcomes)
        local max_seq, err, token = threads.append(ctx.c, ctx.board_id, writes)
        if not err then
            ctx.claim_head_fallback = false
            return finish(ctx, outcomes, true, max_seq, nil, token)
        end
        aerr = err
        if not ctx.base or not threads.mismatch(err) or not (err:details() or {}).token then break end
        local wait_err = receipts.after_conflict(ctx.board_id, ctx.until_at, err)
        if wait_err then return nil, wait_err end
        local replay, read_err = receipts.atomic_apply(ctx)
        if read_err then return nil, read_err end
        if replay then return finish(ctx, receipts.apply_outcomes(replay), true, replay.seq, true) end
        if fenced and expected_head == nil and not selected.fence_head and threads.mismatch(err, "head_mismatch") then
            if clock.passed(ctx.until_at, time.now()) then return nil, failure.busy() end
            return run_atomic(ctx, plan)
        end
        local retry, next_fallback = claim_retry(ctx.base, err, prev_version, ctx.claim_version,
            used_head_fallback, expected_head == nil and not fenced)
        if not retry then break end
        if clock.passed(ctx.until_at, time.now()) then return nil, failure.busy() end
        ctx.claim_head_fallback = next_fallback
        -- Only the command claim depends on the shard version. Keep the prepared subject guards.
        table.remove(writes)
    end
    if threads.mismatch(aerr, "head_mismatch") then return nil, failure.head_changed() end
    if not threads.mismatch(aerr, "version_mismatch") then return nil, errors.wrap(aerr, "board append failed") end
    local subject = (aerr:details() or {}).subject
    for _, outcome in ipairs(outcomes) do roll_back(outcome) end
    local matched = false
    for _, w in ipairs(writes) do
        if type(subject) == "string" and #w.ops > 0 and (w.expect_subject == subject or (w.guards and w.guards[subject])
            or (subject == "schema" and w.expect_schema_version ~= nil)) then
            conflict_outcomes(outcomes, w, selected.outcomes, "version_mismatch", aerr)
            matched = true
        end
    end
    if not matched then
        for _, w in ipairs(writes) do conflict_outcomes(outcomes, w, selected.outcomes, "version_mismatch", aerr) end
    end
    return finish(ctx, outcomes, false, nil, nil)
end

-- run_independent commits each group on its own. After a commit, a group that cannot commit answers in its
-- outcomes; the third result is the last error that left a group unavailable.
local function run_independent(ctx: types.ApplyContext, plan: (types.PlanContext) -> (types.WritePlan?, error?), keys: { string }): (domain.ApplyResult?, error?, error?)
    local pending: { integer } = {}
    for i = 1, #keys do pending[i] = i end
    local outcomes: { domain.Outcome } = {}
    local last_append: integer? = nil
    local last_token: string? = nil
    local claim_token: string? = nil
    local replayed = false
    local wrote = false
    local unavailable: error? = nil
    local function refuse(ops: { integer }, err: error)
        local status = status_of(err)
        if status == "unavailable" then unavailable = err end
        local details = err:details()
        local code = details and details.code == "event_too_large" and "event_too_large" or status
        for _, i in ipairs(ops) do
            outcomes[i] = { op = i, status = status, error = { kind = err:kind(), message = err:message(), retryable = err:retryable() == true, details = details }, findings = { { code = code, message = err:message() } } }
        end
    end
    local function recover(): error?
        local order, groups = groups_of(keys, pending)
        local found, err = receipts.group_receipts(ctx, order)
        if err or not found then return err end
        local remaining: { integer } = {}
        for _, group in ipairs(order) do
            local hit = found[group]
            if hit then
                for _, outcome in ipairs(receipts.apply_outcomes(hit)) do outcomes[outcome.op] = outcome end
                if not last_append or hit.seq > last_append then last_append = hit.seq end
                replayed = true
            else
                for _, i in ipairs(groups[group]) do remaining[#remaining + 1] = i end
            end
        end
        table.sort(remaining)
        pending = remaining
        return nil
    end
    if clock.passed(ctx.until_at, time.now()) then return nil, failure.busy() end
    local recovery_err = recover()
    if recovery_err then return nil, recovery_err end
    if #pending == 0 then return finish(ctx, outcomes, replayed, last_append, replayed and true or nil) end
    local last_seq, position_err = ctx.head, nil :: error?
    if last_seq == nil then last_seq, position_err = receipts.position(ctx.board_id, ctx.until_at) end
    if last_seq == nil then return nil, position_err end
    local selected, plan_err = plan({ board_id = ctx.board_id, deadline = ctx.until_at, head = last_seq, keyed = ctx.base ~= nil, actor = ctx.actor, at = ctx.at, indices = pending })
    if plan_err or not selected then return nil, plan_err end
    if ctx.base and selected.as_of > last_seq then
        local err = recover()
        if err then return nil, err end
        if #pending == 0 then return finish(ctx, outcomes, replayed, last_append, true) end
    end
    local remaining: { [integer]: boolean } = {}
    for _, i in ipairs(pending) do remaining[i] = true end
    local writes: { domain.Write } = {}
    local in_write: { [integer]: boolean } = {}
    for _, w in ipairs(selected.writes) do
        if #w.ops == 0 or remaining[w.ops[1]] then
            writes[#writes + 1] = w
            for _, i in ipairs(w.ops) do in_write[i] = true end
        end
    end
    for _, i in ipairs(pending) do
        if not in_write[i] then outcomes[i] = selected.outcomes[i] end
    end
    for _, w in ipairs(writes) do
        local w_outcomes: { domain.Outcome } = {}
        for _, i in ipairs(w.ops) do w_outcomes[#w_outcomes + 1] = selected.outcomes[i] end
        stamp(w, ctx, selected.audit)
        local hit: types.Durable?
        local max_seq, aerr, token
        -- stopped is set when the group cannot reach its append.
        local stopped = false
        if claim_token and w.group == plan_rules.FREE then
            local found
            aerr = read_threads.cover(ctx.board_id, claim_token, ctx.until_at.at)
            if not aerr then found, aerr = receipts.group_receipts(ctx, { w.group }) end
            if aerr then stopped = true
            else
                hit = found and found[w.group]
                claim_token = nil
            end
        end
        ctx.claim_head_fallback = false
        while not hit and not stopped do
            local prev_version = ctx.claim_version
            local used_head_fallback = ctx.claim_head_fallback == true
            local batch, claimed = receipts.seal_group(ctx, w, w_outcomes, w.group == plan_rules.FREE)
            max_seq, aerr, token = threads.append(ctx.c, ctx.board_id, batch)
            if not aerr then
                ctx.claim_head_fallback = false
                if token then
                    last_token = token
                    if claimed then claim_token = token end
                end
            end
            if not aerr or not ctx.base or not threads.mismatch(aerr) or not (aerr:details() or {}).token then break end
            local found
            local err = receipts.after_conflict(ctx.board_id, ctx.until_at, aerr)
            if not err then found, err = receipts.group_receipts(ctx, { w.group }) end
            if err then aerr, stopped = err, true; break end
            hit = found and found[w.group]
            claim_token = nil
            if hit then break end
            if w.expect_head ~= nil and threads.mismatch(aerr, "head_mismatch") then
                if clock.passed(ctx.until_at, time.now()) then aerr, stopped = failure.busy(), true; break end
                local rest, err, blocked = run_independent(ctx, plan, keys)
                if rest or not wrote then return rest, err, blocked end
                local open: { integer } = {}
                for i = 1, #keys do if not outcomes[i] then open[#open + 1] = i end end
                refuse(open, err :: error)
                return finish(ctx, outcomes, true, last_append, nil, last_token), nil, err
            end
            local retry, next_fallback = false, false
            if claimed then
                retry, next_fallback = claim_retry(ctx.base, aerr, prev_version, ctx.claim_version,
                    used_head_fallback, w.expect_head == nil)
            end
            if not retry then break end
            if clock.passed(ctx.until_at, time.now()) then aerr, stopped = failure.busy(), true; break end
            ctx.claim_head_fallback = next_fallback
        end
        if stopped and not wrote then return nil, aerr end
        local committed = not hit and not aerr
        if hit then
            w_outcomes = receipts.apply_outcomes(hit)
            max_seq, aerr = hit.seq, nil
        end
        if not aerr then
            if ctx.base then ctx.claimed = true end
            for _, o in ipairs(w_outcomes) do outcomes[o.op] = o end
            if committed then wrote = true else replayed = true end
            if not last_append or (max_seq :: integer) > last_append then last_append = max_seq end
        elseif threads.mismatch(aerr, "head_mismatch") then
            conflict_outcomes(outcomes, w, selected.outcomes, "head_changed", aerr)
        elseif threads.mismatch(aerr, "version_mismatch") then
            conflict_outcomes(outcomes, w, selected.outcomes, "version_mismatch", aerr)
        else refuse(w.ops, aerr) end
    end
    local result, err = finish(ctx, outcomes, wrote or replayed, last_append, (replayed and not wrote) and true or nil, last_token)
    return result, err, unavailable
end

function M.run(command: types.Command, plan: (types.PlanContext) -> (types.WritePlan?, error?)): (domain.ApplyResult?, error?, error?)
    local actor = security.actor()
    if not actor then return nil, missing_actor() end
    local board_id, resolve_err = command.board_id, nil :: error?
    if not board_id then board_id, resolve_err = boards.resolve(nil) end
    if not board_id then return nil, resolve_err end
    local access_err = M.require_access(board_id, command.access)
    if access_err then return nil, access_err end
    if command.trace_kind then
        local trace, trace_err = receipts.trace(command.trace_context, command.trace_kind)
        if trace_err then return nil, trace_err end
        command.trace_context = trace
    end
    local until_at, deadline_err = limits.deadline("command_deadline_ms")
    if not until_at then return nil, deadline_err end
    if command.deadline and command.deadline.ns < until_at.ns then until_at = command.deadline end
    if clock.passed(until_at, time.now()) then return nil, failure.busy() end
    if not command.replay_only then
        local reconcile_err = plugin_lifecycle.reconcile(board_id)
        if reconcile_err then return nil, reconcile_err end
    end
    local boundary: integer?
    local boundary_err: error?
    if command.key then
        boundary, boundary_err = read_threads.prune_boundary(board_id)
        if boundary == nil then return nil, boundary_err end
    end
    local c, open_err = read_threads.open()
    if not c then return nil, open_err end
    local ctx: types.ApplyContext = {
        command = command, c = c, board_id = board_id, actor = actor:id(), at = M.stamp_now(),
        base = command.key and (command.namespace or "apply") .. "/" .. command.key or nil,
        until_at = until_at, prune_boundary = boundary, generation = uuid.v4(),
    }
    if command.groups then return run_independent(ctx, plan, command.groups) end
    return run_atomic(ctx, plan)
end

-- commit answers the sequence of a committed write even when the projection wait fails.
function M.commit(client: domain.ThreadClient, board_id: string, writes: { domain.Write }, deadline: domain.Deadline, reserve: (() -> error?)?): (integer?, integer?, error?, string?)
    local seq, err, token = threads.append(client, board_id, writes, reserve)
    if err then return nil, nil, err end
    local as_of, cover_err = receipts.position(board_id, deadline, token)
    return seq, as_of, cover_err, token
end

-- A keyed phase carries a receipt. Snapshot checks fence their own head. A phase completes once the projection
-- covers it; an error with a sequence names a committed phase that the projection has not covered.
function M.system(board_id: string, key: string?, writes: { domain.Write }, result: domain.JsonObject, boundary: domain.Deadline?): (domain.JsonObject?, error?, integer?)
    local until_at, deadline_err = limits.deadline("command_deadline_ms")
    if deadline_err or not until_at then return nil, deadline_err end
    if boundary and boundary.ns < until_at.ns then until_at = boundary end
    for _, write in ipairs(writes) do
        for _, event in ipairs(write.events) do
            receipts.decorate(event, M.actor_id(), M.stamp_now(), event.body.source or "work", nil, event.trace_context)
        end
    end
    local c, err = read_threads.open()
    if err or not c then return nil, err end
    if not key then
        local seq, _, aerr = M.commit(c, board_id, writes, until_at)
        if aerr then return nil, aerr, seq end
        return result, nil
    end
    local hashed = receipts.request_hash(result)
    local fenced = false
    for _, write in ipairs(writes) do
        if write.expect_head ~= nil then fenced = true end
    end
    local hit, kerr, head, version = receipts.keyed(board_id, key, until_at)
    if kerr then return nil, kerr end
    if hit then return hit.receipt.result, nil end
    local head_fallback = false
    while true do
        local prev_version = version
        local used_head_fallback = head_fallback
        local use_head = head_fallback and version == nil
        local claim = receipts.claim(key, hashed, result, use_head and head or nil, not use_head and (version or 0) or nil)
        receipts.decorate(claim.events[1], M.actor_id(), M.stamp_now(), "work", nil, nil)
        table.insert(writes, 1, claim)
        local seq, _, aerr = M.commit(c, board_id, writes, until_at)
        if not aerr then return result, nil end
        table.remove(writes, 1)
        if seq then return nil, aerr, seq end
        local wait_err = receipts.after_conflict(board_id, until_at, aerr)
        if wait_err then return nil, wait_err end
        hit, kerr, head, version = receipts.keyed(board_id, key, until_at)
        if kerr then return nil, kerr end
        if hit then return hit.receipt.result, nil end
        local retry, next_fallback = claim_retry(key, aerr, prev_version, version, used_head_fallback, not fenced)
        if not retry then return nil, job_types.error_with_retryable(aerr, true) end
        if clock.passed(until_at, time.now()) then return nil, failure.busy() end
        head_fallback = next_fallback
    end
end

function M.progress(board_id: string, id: string, kind: string, processed: integer, total: integer, status: string, counts: { [string]: integer }, boundary: domain.Deadline?): error?
    local event: domain.Event = { type = "kickside.work.events:" .. kind .. ".progress", subject = kind .. ":" .. id,
        body = { operation_id = id, processed = processed, total = total, status = status, counts = counts } }
    local _, err = M.system(board_id, kind .. "/" .. id .. "/" .. status .. "/" .. processed,
        { { group = kind, events = { event }, ops = {} } }, {}, boundary)
    return err
end

return M
