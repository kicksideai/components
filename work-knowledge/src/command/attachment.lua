-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local db = require("db")
local generations = require("generations")
local state_repo = require("state_repo")
local types = require("types")

local M = {}

function M.attached(input: { board_id: string, attachment_id: string }): (boolean?, error?)
    return db.with_tx(function(tx: db.Transaction): (boolean?, error?)
        return state_repo.attach(tx, input.attachment_id, input.board_id)
    end)
end

function M.detached(input: { board_id: string, attachment_id: string }): (boolean?, error?)
    return db.with_tx(function(tx: db.Transaction): (boolean?, error?)
        local state, err = state_repo.lock(tx, input.attachment_id, input.board_id)
        if err then return nil, err end
        if not state or state.deleting then return true, nil end
        state.deleting = true
        return state_repo.save(tx, input.attachment_id, state)
    end)
end

local function fence(attachment_id: string): ({ types.Generation }?, error?)
    return db.with_tx(function(tx: db.Transaction): ({ types.Generation }?, error?)
        local state, err = state_repo.lock(tx, attachment_id)
        if err or not state then return nil, err end
        state.deleting = true
        local _, save_err = state_repo.save(tx, attachment_id, state)
        if save_err then return nil, save_err end
        local owned: { types.Generation } = {}
        for _, generation in ipairs(state.retired or {}) do owned[#owned + 1] = generation end
        if state.building then owned[#owned + 1] = state.building end
        if state.active then owned[#owned + 1] = state.active end
        return owned, nil
    end)
end

-- Removes every knowledge base the attachment owns, then its state. A failed
-- removal keeps the state so the next teardown attempt repeats it.
function M.teardown(attachment_id: string): (boolean?, error?)
    local owned, err = fence(attachment_id)
    if err then return nil, err end
    for _, generation in ipairs(owned or {}) do
        local drop_err = generations.drop(generation)
        if drop_err then return nil, drop_err end
    end
    return db.with_tx(function(tx: db.Transaction): (boolean?, error?)
        return state_repo.delete(tx, attachment_id)
    end)
end

return M
