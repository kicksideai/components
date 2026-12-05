-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local test = require("test")
local scoped = require("scoped")
local steps = require("steps")

local M = {}

M.install = test.run_cases(function()
    test.it("installs the released Work schema", function()
        local db = assert(sql.get("app:db"))
        local _, missing_column = db:query("SELECT command_versions FROM kickside_work_board", {})
        assert(db:execute([[INSERT INTO kickside_work_board_meta (board_id, title, description, icon, applied_seq)
            VALUES ('released-install-fixture', 'Installed title', '', '', 5)]], {}))
        db:release()
        test.not_nil(missing_column)
    end)
end)

M.upgrade = test.run_cases(function()
    test.it("preserves released rows and runs keyed writes on the upgraded install", function()
        local db = assert(sql.get("app:db"))
        local rows = assert(db:query([[SELECT title, command_versions FROM kickside_work_board_meta
            WHERE board_id = 'released-install-fixture']], {}))
        db:release()
        test.eq(#rows, 1)
        test.eq(rows[1].title, "Installed title")
        test.eq(rows[1].command_versions, "{}")

        local board = scoped.board(scoped.admin())
        local ops = { { op = "create", type = "task", values = { title = "After upgrade" } } }
        local first = assert(steps.apply(board, ops, { key = "after-upgrade" }))
        local second = assert(steps.apply(board, ops, { key = "after-upgrade" }))
        test.is_true(first.applied)
        test.is_true(second.replayed)
        test.eq(second.seq, first.seq)
        test.eq(assert(board.call("count", {})).total, 1)
    end)
end)

return M
