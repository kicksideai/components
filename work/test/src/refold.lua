-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board_fold = require("board_fold")
local database = require("database")
local json = require("json")

type Map = { [string]: unknown }
local M = {}

-- item folds the history of one item into empty rows and returns its process data. The board keeps its own rows.
function M.item(board_id: string, item_id: string, events: { Map }): string
    local own: { Map } = {}
    for _, event in ipairs(events) do
        if (event.body :: Map).item == item_id then own[#own + 1] = event end
    end
    local db = assert(database.open())
    local tx = assert(db:begin())
    for _, name in ipairs({ "kickside_work_item", "kickside_work_stage_run", "kickside_work_interval" }) do
        assert(tx:execute("DELETE FROM " .. name .. " WHERE board_id = $1 AND item_id = $2", { board_id, item_id }))
    end
    assert(tx:execute("DELETE FROM kickside_work_change WHERE board_id = $1 AND subject = $2", { board_id, "i:" .. item_id }))
    for _, name in ipairs({ "kickside_work_board", "kickside_work_board_meta" }) do
        assert(tx:execute("UPDATE " .. name .. " SET applied_seq = $1 WHERE board_id = $2", { (own[1].seq :: integer) - 1, board_id }))
    end
    local folded, err = board_fold.fold(tx, db:type(), 100, board_id, own :: { any }, own[#own].seq :: integer, 5000)
    local held = tx:query("SELECT process_data FROM kickside_work_item WHERE board_id = $1 AND item_id = $2", { board_id, item_id })
    tx:rollback()
    db:release()
    if not folded then error(tostring(err) .. " " .. (json.encode(err and err:details() or {}) :: string), 0) end
    return assert(held)[1].process_data :: string
end

return M
