-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board_client = require("board_client")
local document = require("document")
local funcs = require("funcs")
local generations = require("generations")
local types = require("types")
local uuid = require("uuid")
local work = require("work")

local PLUGIN = "kickside.work.knowledge:plugin"
local PROJECTION = "kickside.work.knowledge:documents"

local function documents(page: work.PluginFeed): { types.Document }
    local out: { types.Document } = {}
    for _, change in ipairs(page.changes) do
        if change.op == "delete" or (change.life ~= nil and change.life ~= "live") then
            out[#out + 1] = { item_id = change.item_id, updated_seq = change.updated_seq }
        else
            out[#out + 1] = document.document(change.item_id, change.updated_seq, change.values)
        end
    end
    return out
end

local function ensure_base(generation: types.Generation): (string?, error?)
    if generation.kb_id then return generation.kb_id, nil end
    local result, err = funcs.call("kickside.work.knowledge.command:knowledge_ensure", { name = generations.name(generation) })
    if err then return nil, err end
    local ensured = result :: types.EnsureResult
    return ensured.kb_id, nil
end

local function run(input: types.ProjectionRequest): (types.ProjectionResult?, error?)
    local config = input.projection.body.worker_config
    local board_id = input.thread_id
    if config.plugin ~= PLUGIN or config.board_id ~= board_id or input.projection.kind ~= PROJECTION then
        return nil, errors.new({ kind = errors.INVALID, message = "invalid knowledge projection registration",
            details = { code = "knowledge_projection_invalid" } })
    end
    local attachment = config.attachment_id
    local waiting: types.ProjectionResult = { last_seq = input.range.from_seq - 1 }
    local state, load_err = generations.load(attachment)
    if load_err then return nil, load_err end
    if not state or state.deleting then return nil, generations.unavailable() end

    local retired = state.retired and state.retired[1]
    if retired then
        local drop_err = generations.drop(retired)
        if drop_err then return nil, drop_err end
        local _, err = generations.commit(attachment, board_id, state.revision, function(held: types.State): error?
            table.remove(held.retired :: { types.Generation }, 1)
            if #(held.retired :: { types.Generation }) == 0 then held.retired = nil end
            return nil
        end)
        if err then return nil, err end
        return waiting, nil
    end

    local current = state.building or state.active
    local same = current ~= nil and current.registration == config.start_seq
    if state.building and not same then
        local _, err = generations.commit(attachment, board_id, state.revision, function(held: types.State): error?
            generations.retire(held, held.building)
            held.building, held.token = nil, nil
            return nil
        end)
        if err then return nil, err end
        return waiting, nil
    end

    local board, open_err = board_client.board()
    if open_err or not board then return nil, open_err end
    local page, feed_err = board:plugin_feed({ board_id = board_id, plugin = PLUGIN, kind = PROJECTION,
        attachment_id = attachment, projection_id = input.projection.id, token = same and state.token or nil })
    if feed_err or not page then return nil, feed_err end
    if page.attachment_id ~= attachment then return nil, generations.changed() end
    if state.building and page.reset then
        local _, err = generations.commit(attachment, board_id, state.revision, function(held: types.State): error?
            generations.retire(held, held.building)
            held.building, held.token = nil, nil
            return nil
        end)
        if err then return nil, err end
        return waiting, nil
    end

    local target: types.Generation
    local revision = state.revision
    if not same or page.reset then
        target = { id = uuid.v4(), registration = config.start_seq }
        -- The new generation is recorded before its knowledge base exists, so teardown can find it by name.
        local held, err = generations.commit(attachment, board_id, revision, function(next_state: types.State): error?
            next_state.building, next_state.token = target, nil
            return nil
        end)
        if err or not held then return nil, err end
        revision = held.revision
    else
        target = current :: types.Generation
    end
    local kb_id, base_err = ensure_base(target)
    if base_err or not kb_id then return nil, base_err end
    local batch = documents(page)
    if #batch > 0 then
        local _, write_err = funcs.call("kickside.work.knowledge.command:knowledge_write", { kb_id = kb_id, board_id = board_id, documents = batch })
        if write_err then return nil, write_err end
    end

    local committed, commit_err = generations.commit(attachment, board_id, revision, function(held: types.State): error?
        local building = held.building and held.building.id == target.id
        local generation = (building and held.building or held.active) :: types.Generation
        if generation.id ~= target.id then return generations.changed() end
        generation.kb_id = kb_id
        held.token = page.token
        if building and page.done then
            generations.retire(held, held.active)
            held.active, held.building = held.building, nil
        end
        return nil
    end)
    if commit_err or not committed then return nil, commit_err end
    local result: types.ProjectionResult = { last_seq = waiting.last_seq, patch = { token = page.token } }
    if page.done and not committed.retired then result.last_seq = input.range.to_seq end
    return result, nil
end

return { run = run }
