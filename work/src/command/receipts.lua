-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Idempotency and durability helpers of the write commands: request hashes, the receipts stored on events, the
-- external identity of a command's events and the wait for the projection to cover an append.
local storage_types = require("storage_types")
local hash = require("hash")
local consts = require("consts")
local values = require("values")
local domain = require("domain")
local types = require("types")

local database = require("database")
local trace = require("trace")
local security = require("security")
local read_threads = require("read_threads")
local repository = require("repository")
local uuid = require("uuid")
local M = {}

function M.trace(raw: domain.TraceContext?, kind: string): (domain.TraceContext?, error?)
    local context, err = trace.normalize(raw)
    if err then return nil, err end
    if not context then context = trace.begin(kind) end
    return context :: domain.TraceContext, nil
end

function M.replay(board_id: string, key: string, boundary: integer?): (types.Durable?, error?)
    if boundary == nil then
        local err: error?
        boundary, err = read_threads.prune_boundary(board_id)
        if boundary == nil then return nil, err end
    end
    return database.with_db(function(db: storage_types.Database): (types.Durable?, error?)
        return repository.get(db, board_id, key, (security.actor() :: security.Actor):id(), boundary)
    end)
end

function M.keyed(board_id: string, key: string, deadline: domain.Deadline): (types.Durable?, error?, integer?, integer?)
    local boundary, err = read_threads.prune_boundary(board_id)
    if boundary == nil then return nil, err end
    local position, err = database.with_snapshot(deadline, function(db)
        local head, versions, pos_err = repository.position(db, board_id)
        if pos_err or not versions then return nil, pos_err end
        local hit, read_err = repository.get(db, board_id, key, (security.actor() :: security.Actor):id(), boundary)
        if read_err then return nil, read_err end
        return { hit = hit, head = head, version = versions[M.subject(key)] }, nil
    end)
    if not position then return nil, err end
    return position.hit, nil, position.head, position.version
end

function M.subject(key: string): string
    -- A fixed shard set bounds Core subject rows independently of command-key cardinality.
    return "command:" .. tostring(hash.sha256(key)):sub(1, 2)
end

function M.claim(board_id: string, key: string, hashed: string, result: domain.JsonObject, head: integer?, version: integer?): domain.Write
    return { group = "command", events = { { type = consts.EVENTS.COMMAND_RECORDED,
        subject = M.subject(key), body = { command_key = key, receipt = { request_hash = hashed, result = result } } } },
        ops = {}, expect_head = head, expect_subject = version and M.subject(key) or nil, expect_version = version }
end

function M.request_hash(value: unknown): string
    return tostring(hash.sha256(values.canonical(value)))
end

function M.position(board_id: string, deadline: domain.Deadline, token: string?): (integer?, error?)
    if token then
        local err = read_threads.cover(board_id, token, deadline.at)
        if err then return nil, err end
    end
    return database.with_db(function(db)
        local head, _, err = repository.position(db, board_id)
        return head, err
    end)
end

function M.after_conflict(board_id: string, deadline: domain.Deadline, conflict: error): error?
    local token = (conflict:details() or {}).token
    if not errors.is(conflict, errors.CONFLICT) or type(token) ~= "string" then return conflict end
    return read_threads.cover(board_id, token, deadline.at)
end

function M.conflict_of(): error
    return errors.new({ kind = errors.CONFLICT, message = "idempotency key reused with a different request", details = { code = "idempotency_conflict" } })
end

-- decorate fills the common body fields of a command's events.
function M.decorate(event: domain.Event, actor: string, at: string, source: string, origin: domain.JsonObject?, trace_context: domain.TraceContext?)
    event.trace_context = trace_context
    event.body.actor = actor
    event.body.at = at
    event.body.source = source
    event.body.origin = origin
end

-- mark gives every event its external identity and records the receipt at the write's final sequence.
function M.mark(events: { domain.Event }, marker: string, receipt: domain.Receipt?, stored_key: string?)
    local delivery = uuid.v4()
    for n, event in ipairs(events) do
        event.external = { external_source = consts.EXTERNAL_SOURCE .. "/" .. delivery, external_id = n == 1 and marker or (marker .. "/" .. n) }
    end
    local last = events[#events]
    if receipt and last then
        last.body.receipt = receipt
        last.body.command_key = stored_key or marker
    end
end

function M.apply_outcomes(found: types.Durable): { domain.Outcome }
    local result = found.receipt.result :: { outcomes: { domain.Outcome }? }
    return result.outcomes or {}
end

function M.apply_hash(request: domain.ApplyRequest, mode: string, ops: { domain.Op }, source: string): string
    return M.request_hash({ op = "apply", mode, ops, source, origin = request.origin,
        expected_head = request.expected_head, expected_generation = request.expected_generation })
end

local function read_claim(db: storage_types.Executor, ctx: types.ApplyContext, key: string): (types.Durable?, error?)
    local command, err = repository.get(db, ctx.board_id, key, ctx.actor, ctx.prune_boundary :: integer)
    if err then return nil, err end
    if command and command.receipt.request_hash ~= ctx.command.fingerprint then return nil, M.conflict_of() end
    return command, nil
end

local function guard(db: storage_types.Executor, ctx: types.ApplyContext, key: string): error?
    local head, versions, err = repository.position(db, ctx.board_id)
    if err or not versions then return err end
    ctx.head, ctx.claim_version = head, versions[M.subject(key)]
    return nil
end

function M.atomic_apply(ctx: types.ApplyContext): (types.Durable?, error?)
    local key = ctx.base
    if not key then return nil, nil end
    return database.with_snapshot(ctx.until_at, function(db)
        local err = guard(db, ctx, key)
        if err then return nil, err end
        return read_claim(db, ctx, key)
    end)
end

function M.group_receipts(ctx: types.ApplyContext, groups: { string }): ({ [string]: types.Durable }?, error?)
    local key = ctx.base
    if not key then return {}, nil end
    return database.with_snapshot(ctx.until_at, function(db): ({ [string]: types.Durable }?, error?)
        local err = guard(db, ctx, key)
        if err then return nil, err end
        local command, read_err = read_claim(db, ctx, key)
        if read_err then return nil, read_err end
        ctx.claimed = command ~= nil
        local found: { [string]: types.Durable } = {}
        if not command then return found, nil end
        ctx.generation = command.receipt.result.generation :: string
        for _, group in ipairs(groups) do
            local hit, err = repository.get(db, ctx.board_id, key .. "/" .. ctx.generation .. "/" .. group,
                ctx.actor, ctx.prune_boundary :: integer)
            if err then return nil, err end
            found[group] = hit
        end
        return found, nil
    end)
end

local function claim_write(ctx: types.ApplyContext, result: domain.JsonObject): domain.Write
    local write = M.claim(ctx.board_id, ctx.base :: string, ctx.command.fingerprint :: string, result, not ctx.claim_version and ctx.head or nil, ctx.claim_version)
    M.decorate(write.events[1], ctx.actor, ctx.at, ctx.command.source, ctx.command.origin, ctx.command.trace_context)
    return write
end

function M.seal_group(ctx: types.ApplyContext, write: domain.Write, outcomes: { domain.Outcome }, free: boolean): ({ domain.Write }, boolean)
    if not ctx.base then return { write }, false end
    M.mark(write.events, ctx.base .. "/" .. write.group, {
        request_hash = ctx.command.fingerprint :: string, result = { outcomes = outcomes } :: domain.JsonObject,
    }, ctx.base .. "/" .. ctx.generation .. "/" .. write.group)
    -- Free groups still need the claim because they have no subject guard.
    if not ctx.claimed or free then return { claim_write(ctx, { generation = ctx.generation }), write }, true end
    return { write }, false
end

function M.seal_atomic(ctx: types.ApplyContext, writes: { domain.Write }, outcomes: { domain.Outcome })
    if not ctx.base then return end
    for _, write in ipairs(writes) do
        M.mark(write.events, ctx.base .. "/" .. write.group)
    end
    -- The claim is the only receipt. Projection can publish it only after every group.
    writes[#writes + 1] = claim_write(ctx, { outcomes = outcomes } :: domain.JsonObject)
end

return M
