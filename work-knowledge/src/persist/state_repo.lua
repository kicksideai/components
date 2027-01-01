-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local db = require("db")
local json = require("json")
local types = require("types")

local M = {}

local function decode(raw: unknown): (types.State?, error?)
    if type(raw) ~= "string" then return nil, nil end
    local state, err = json.decode(raw)
    if err then return nil, err end
    return state :: types.State, nil
end

function M.load(ex: db.Executor, attachment_id: string): (types.State?, error?)
    local rows, err = ex:query("SELECT state FROM kickside_work_knowledge_state WHERE attachment_id = $1", { attachment_id })
    if err or not rows or not rows[1] then return nil, err end
    return decode(rows[1].state)
end

function M.attach(tx: db.Transaction, attachment_id: string, board_id: string): (boolean?, error?)
    local _, err = tx:execute([[INSERT INTO kickside_work_knowledge_state (attachment_id, board_id, state)
        VALUES ($1, $2, '{}') ON CONFLICT (attachment_id) DO NOTHING]], { attachment_id, board_id })
    if err then return nil, err end
    return true, nil
end

-- Locks the attachment's row for the transaction and returns its state.
function M.lock(tx: db.Transaction, attachment_id: string, board_id: string?): (types.State?, error?)
    local rows, err = tx:query([[UPDATE kickside_work_knowledge_state SET board_id = board_id
        WHERE attachment_id = $1 RETURNING board_id, state]], { attachment_id })
    if err or not rows or not rows[1] then return nil, err end
    if board_id and rows[1].board_id ~= board_id then
        return nil, errors.new({ kind = errors.CONFLICT, message = "knowledge attachment belongs to a different board",
            details = { code = "knowledge_attachment_mismatch" } })
    end
    return decode(rows[1].state)
end

function M.save(tx: db.Transaction, attachment_id: string, state: types.State): (boolean?, error?)
    state.revision = (state.revision or 0) + 1
    local encoded, err = json.encode(state)
    if err or not encoded then return nil, err end
    local _, save_err = tx:execute("UPDATE kickside_work_knowledge_state SET state = $1 WHERE attachment_id = $2",
        { encoded, attachment_id })
    if save_err then return nil, save_err end
    return true, nil
end

function M.delete(tx: db.Transaction, attachment_id: string): (boolean?, error?)
    local _, err = tx:execute("DELETE FROM kickside_work_knowledge_state WHERE attachment_id = $1", { attachment_id })
    if err then return nil, err end
    return true, nil
end

return M
