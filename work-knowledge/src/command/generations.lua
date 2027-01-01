-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- State transitions of an attachment's knowledge bases. Each change commits
-- under the row lock and fails when another writer moved the state first.
local db = require("db")
local funcs = require("funcs")
local state_repo = require("state_repo")
local types = require("types")

local M = {}

function M.name(generation: types.Generation): string
    return "work-knowledge:" .. generation.id
end

function M.unavailable(): error
    return errors.new({ kind = errors.NOT_FOUND, retryable = false, message = "Work Knowledge attachment is unavailable",
        details = { code = "knowledge_attachment_unavailable" } })
end

function M.changed(): error
    return errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "Work Knowledge state changed during the step",
        details = { code = "knowledge_projection_changed" } })
end

function M.load(attachment_id: string): (types.State?, error?)
    return db.with_db(function(ex: db.Executor): (types.State?, error?)
        return state_repo.load(ex, attachment_id)
    end)
end

-- Applies change to the locked state when its revision still matches.
function M.commit(attachment_id: string, board_id: string, revision: integer?,
    change: (types.State) -> error?): (types.State?, error?)
    return db.with_tx(function(tx: db.Transaction): (types.State?, error?)
        local held, err = state_repo.lock(tx, attachment_id, board_id)
        if err then return nil, err end
        if not held or held.deleting then return nil, M.unavailable() end
        if held.revision ~= revision then return nil, M.changed() end
        local change_err = change(held)
        if change_err then return nil, change_err end
        local _, save_err = state_repo.save(tx, attachment_id, held)
        if save_err then return nil, save_err end
        return held, nil
    end)
end

function M.retire(state: types.State, generation: types.Generation?)
    if not generation then return end
    local retired = state.retired or {}
    retired[#retired + 1] = generation
    state.retired = retired
end

function M.drop(generation: types.Generation): error?
    local _, err = funcs.call("kickside.work.knowledge.command:knowledge_drop", { name = M.name(generation), kb_id = generation.kb_id })
    return err
end

return M
