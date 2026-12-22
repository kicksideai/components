-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local local_types = require("local_types")
local registry = require("registry")
local security = require("security")
-- Item-key deliveries use the board apply receipt for exactly the accepted effect.
local board_client = require("board_client")
local writable_sink = require("writable_sink")
local data_error = require("data_error")
local domain = require("domain")
local values = require("values")
local hash = require("hash")
local identifiers = require("identifiers")
local outcomes = require("outcomes")
local clock = require("clock")
local failure = require("failure")
local limits = require("limits")
local time = require("time")
local M = {}

local SOURCE = "kickside.work.sink:automations"

type Target = { op: domain.Op, head: integer?, created: boolean? }

local function invalid(message: string, code: string): local_types.ItemWriteResult
    return data_error.failure(errors.new({ kind = errors.INVALID, message = message, details = { code = code } }))
end

local function refuse(code: string, message: string, details: domain.JsonObject?): error
    local out: domain.JsonObject = details or {}
    out.code = code
    return errors.new({ kind = errors.INVALID, retryable = false, message = message, details = out })
end

local function reference(name: string): domain.ItemRef
    return identifiers.parse_key(name) and { key = name } or { id = name }
end

local function changes(item: string, input: local_types.ItemWriteInput): domain.Op
    return { op = "set", item = item, values = input.values, clear = input.clear, unset = input.unset }
end

-- The board position of the lookup fences a write that depends on nobody else holding the value.
local function resolve(client: domain.BoardClient, board_id: string, match: string, input: local_types.ItemWriteInput): (Target?, error?)
    local value = (input.values or {})[match]
    if type(value) ~= "string" or writable_sink.trim(value) == "" then
        return nil, refuse("match_required", "input.values." .. match .. " holds the outside record's id as text")
    end
    local held, err = client:query({ board_id = board_id, where = { field = match, op = "eq", value = value },
        include_trashed = true, require_complete = true, limit = 2 })
    if err or not held then return nil, err end
    if held.reindexing or held.incomplete then return nil, failure.busy() end
    local ids: { string } = {}
    for i, item in ipairs(held.items) do ids[i] = item.id end
    local named: domain.ItemView? = nil
    if input.item then
        local found, get_err = client:get({ board_id = board_id, item = reference(input.item) })
        if get_err or not found then return nil, get_err end
        named = found.item
        if ids[1] and ids[1] ~= named.id and ids[2] ~= named.id then ids[#ids + 1] = named.id end
    end
    if #ids > 1 then
        return nil, refuse("match_ambiguous", "several items belong to the record " .. value .. ": " .. table.concat(ids, ", "), { items = ids })
    end
    local item = held.items[1]
    if item then
        if item.life ~= "live" then
            return nil, refuse("item_trashed", "the item of the record " .. value .. " is in the trash", { items = ids })
        end
        return { op = changes(item.id, input) }, nil
    end
    if named then
        if named.values[match] ~= nil then
            return nil, refuse("item_linked", "item " .. named.id .. " belongs to another record", { items = { named.id } })
        end
        return { op = changes(named.id, input), head = held.as_of }, nil
    end
    if not input.type then return nil, refuse("type_required", "input.type names the item type of a new item") end
    return { op = { op = "create", type = input.type, values = input.values }, head = held.as_of, created = true }, nil
end

local function aim(client: domain.BoardClient, board_id: string, match: string, identity: string, input: local_types.ItemWriteInput): (Target?, error?)
    if match ~= "" then return resolve(client, board_id, match, input) end
    local held, err = client:get({ board_id = board_id, item = reference(identity) })
    if err or not held then return nil, err end
    return { op = changes(held.item.id, input) }, nil
end

local function settled(applied: domain.ApplyResult, created: boolean?): local_types.ItemWriteResult
    local outcome = applied.outcomes[1]
    if outcome.status == "applied" or outcome.status == "unchanged" then
        return { success = true, result = outcome.status == "unchanged" and "noop" or created and "created" or "updated",
            dest_ref = { item_id = outcome.item } }
    end
    return data_error.failure(outcomes.error(outcome.status, outcome.findings, outcome.error) :: error)
end

function M.write(req: local_types.ItemWriteRequest): local_types.ItemWriteResult
    local origin, origin_err = writable_sink.origin(req)
    if not origin then
        local reported = origin_err :: { error: { message: string, code: string } }
        return invalid(reported.error.message, reported.error.code)
    end
    local config = req.config or {}
    local board_id, source, match = writable_sink.trim(config.board_id), writable_sink.trim(config.source), writable_sink.trim(config.match)
    if board_id == "" then return invalid("config.board_id is required", "invalid_config") end
    if source == "" then source = SOURCE end
    if security.can("work.source.write", source) ~= true then
        return data_error.failure(errors.new({ kind = errors.PERMISSION_DENIED, message = "source write capability is required",
            details = { code = "source_denied", source = source } }))
    end
    local declared, declaration_err = registry.get(source)
    if declaration_err and declaration_err:kind() ~= errors.NOT_FOUND then return data_error.failure(declaration_err) end
    if not declared or declared.kind ~= "registry.entry" or (declared.meta or {}).type ~= "kickside.work.write_source" then
        return invalid("source names a registered Work write source", "source_unregistered")
    end
    local input = req.input or {}
    local identity = writable_sink.trim(input.item or req.identity_key)
    if identity == "" then return invalid("identity_key is required", "identity_required") end
    local key = writable_sink.trim(req.idempotency_key)
    if key == "" then return invalid("idempotency_key is required", "idempotency_required") end
    if req.sink_op ~= "upsert" then return invalid("sink_op must be upsert", "unsupported_operation") end
    local client, err = board_client.board()
    if err or not client then return data_error.failure(err :: error) end
    local receipt = "sink/" .. tostring(hash.sha256(values.canonical({ origin, "upsert", key })))
    local function attempt(): (local_types.ItemWriteResult?, error?)
        local target, refusal = aim(client, board_id, match, identity, input)
        if not target then return nil, refusal end
        -- A fenced write carries no receipt: a repeated delivery finds the item by its value.
        local applied, apply_err = client:apply({ board_id = board_id, source = source, origin = { type = "automation", id = origin },
            trace_context = req.trace_context, expected_head = target.head, key = not target.head and receipt or nil, ops = { target.op } })
        if not applied then return nil, apply_err end
        return settled(applied, target.created), nil
    end
    local deadline, deadline_err = limits.deadline("command_deadline_ms")
    if deadline_err or not deadline then return data_error.failure(deadline_err :: error) end
    repeat
        local result, refusal = attempt()
        if result then return result end
        local reason = refusal :: error
        local code = (reason:details() or {}).code
        if code == "busy" then break end
        if code ~= "head_changed" then return data_error.failure(reason) end
    until clock.passed(deadline, time.now())
    return data_error.failure(failure.busy("The board is busy with other changes. The next try comes by itself."))
end
return M
