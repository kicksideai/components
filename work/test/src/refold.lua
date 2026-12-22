-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board_fold = require("board_fold")
local database = require("database")

type Map = { [string]: unknown }
local M = {}

-- item folds the history of one item into an empty row and returns its process data. The board keeps its own rows.
function M.item(board_id: string, item_id: string, events: { Map }): string
    local own: { Map } = {}
    for _, event in ipairs(events) do
        if (event.body :: Map).item == item_id then own[#own + 1] = event end
    end
    local db = assert(database.open())
    local tx = assert(db:begin())
    assert(tx:execute("DELETE FROM kickside_work_item WHERE board_id = $1 AND item_id = $2", { board_id, item_id }))
    for _, name in ipairs({ "kickside_work_board", "kickside_work_board_meta" }) do
        assert(tx:execute("UPDATE " .. name .. " SET applied_seq = $2 WHERE board_id = $1", { board_id, (own[1].seq :: integer) - 1 }))
    end
    local folded, err = board_fold.fold(tx, db:type(), 100, board_id, own :: { any }, own[#own].seq :: integer, 5000)
    local held = tx:query("SELECT process_data FROM kickside_work_item WHERE board_id = $1 AND item_id = $2", { board_id, item_id })
    tx:rollback()
    db:release()
    assert(folded, tostring(err))
    return assert(held)[1].process_data :: string
end

return M
