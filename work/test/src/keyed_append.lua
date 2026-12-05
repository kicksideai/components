-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local receipt = require("receipt_probe")
local authorization = require("authorization")
local schema_guard = require("schema_guard_probe")
local delivery = require("delivery_probe")
local binding = require("binding_probe")
local retention = require("retention_probe")
local retirement = require("retirement_probe")
local reindex = require("reindex_probe")
local move = require("move_probe")
local bulk = require("bulk_fixture")
local pack = require("pack_fixture")
local contract = require("contract")
local domain = require("domain")

type Write = { thread_id: string, events: {domain.Event}, expect: {version: integer?}? }
local M = {}

local function real(): (domain.ThreadClient?, error?)
    local definition, err = contract.get("app:threads_fixture")
    if err or not definition then return nil, err end
    local client, open_err = definition:open("app:real_threads")
    return client :: domain.ThreadClient?, open_err
end

function M.retire_subjects(input: { thread_id: string, subjects: { string } }): (unknown, error?)
    local client, err = real()
    if err or not client then return nil, err end
    local result, retire_err = client:retire_subjects(input)
    if retire_err then return nil, retire_err end
    local after_err = retirement.after(input.thread_id, input.subjects)
    if after_err then return nil, after_err end
    return result, nil
end

function M.append_events(input: domain.ThreadRequest): (unknown, error?)
    local client, err = real()
    if err or not client then return nil, err end
    local writes = input.writes :: {Write}?
    if not writes then return client:append_events(input) end
    local board_id: string? = nil
    local schema = false
    local bulk_progress: domain.Event? = nil
    local bulk_chunk = false
    local pack_schema = false
    local migration = false
    local move_phase: string? = nil
    for _, write in ipairs(writes) do
        local first = write.events[1]
        if first and first.type:match("^kickside%.work%.events:") and not first.type:match(":prefix%.") then
            board_id = board_id or write.thread_id
            for _, event in ipairs(write.events) do
                if event.type == "kickside.work.events:bulk.progress" then bulk_progress = event end
                if event.body and event.body.source == "bulk" then bulk_chunk = true end
                if event.type == "kickside.work.events:schema.applied" and event.body.source == "pack" then pack_schema = true end
                if event.type == "kickside.work.events:item.move_prepared" or event.type == "kickside.work.events:item.moved_out" then
                    move_phase = event.type
                end
                if event.type == "kickside.work.events:schema.applied" then schema = true end
                if event.type == "kickside.work.events:item.migrated" then migration = true end
            end
        end
    end
    if not board_id then return client:append_events(input) end
    if bulk_progress then
        local refused = bulk.before_progress(board_id, bulk_progress)
        if refused then return nil, refused end
        local out, err = client:append_events(input)
        if out and not err then bulk.after_progress(board_id, bulk_progress) end
        return out, err
    end
    if move_phase then
        local refused = move.before_append(board_id, move_phase)
        if refused then return nil, refused end
    end
    local injected = retention.before_append(board_id, writes)
    if injected then return nil, injected end
    if schema then
        if pack_schema then
            local refused = pack.refuse(board_id, "before_schema")
            if refused then return nil, refused end
        end
        local refused = binding.before_append(board_id)
        if refused then return nil, refused end
        local observed, observe_err = schema_guard.interleave(client, board_id, false)
        if not observed then return nil, observe_err end
        return observed:append_events(input)
    end
    injected = delivery.before_append(client, board_id, writes)
    if injected then return nil, injected end
    local observed, observe_err = schema_guard.interleave(client, board_id)
    if not observed then return nil, observe_err end
    local held, retrying_receipt = receipt.hold(client :: receipt.ProjectionControl, board_id, writes)
    local out, append_err = observed:append_events(input)
    if append_err and (held or retrying_receipt) then
        assert(not receipt.release(client :: receipt.ProjectionControl, board_id))
    end
    if not append_err and out then
        if migration then authorization.arm_migration_failure(board_id) end
        local top, token = 0, nil :: string?
        for _, result in ipairs((out :: {writes: {{thread_id: string, max_seq: integer, token: string?}}}).writes) do
            if result.thread_id == board_id and result.max_seq > top then top, token = result.max_seq, result.token end
        end
        if bulk_chunk and token then bulk.record_page_token(board_id, token) end
        if held and token then receipt.record_token(board_id, token) end
    end
    return out, append_err
end

function M.catch_up_projection(input: domain.ThreadRequest): (unknown, error?)
    local client, err = real()
    if not client then return nil, err end
    local out, catch_err = client:catch_up_projection(input)
    if catch_err or not out then return out, catch_err end
    if input.target_seq ~= nil then return out, nil end
    local wait_err = reindex.wait(input.thread_id :: string)
    if wait_err then return nil, wait_err end
    return out, nil
end

function M.await_projection(input: domain.ThreadRequest): (unknown, error?)
    local client, err = real()
    if not client then return nil, err end
    local board_id = input.thread_id :: string
    local token = input.token :: string
    local receipt_err = receipt.cover(board_id, token)
    if receipt_err then return nil, receipt_err end
    local out, await_err = client:await_projection(input)
    if await_err or not out or not out.covered then return out, await_err end
    local bulk_err = bulk.after_cover(board_id, token)
    if bulk_err then return nil, bulk_err end
    return out, nil
end

return M
