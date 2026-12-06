-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local test = require("test")
local scoped = require("scoped")
local steps = require("steps")
local migrations = require("migrations")

local M = {}

M.install = test.run_cases(function()
    test.describe("Work installation", function()
        test.it("prepares the released Work schema with a partially installed column", function()
            local result = migrations.setup("app:db"):rollback({
                allowed_ids = { "kickside.work.migrations:02_command_versions" },
            })
            test.eq(result.status, "complete", result.error)
            test.eq(result.migrations_reverted, 1)
            local db = assert(sql.get("app:db"))
            assert(db:query("SELECT board_id FROM kickside_work_board", {}))
            local _, missing_column = db:query("SELECT command_versions FROM kickside_work_board", {})
            test.not_nil(missing_column)
            local _, missing_meta_column = db:query("SELECT command_versions FROM kickside_work_board_meta", {})
            test.not_nil(missing_meta_column)
            assert(db:execute("ALTER TABLE kickside_work_board_meta ADD COLUMN command_versions text NOT NULL DEFAULT '{}'", {}))
            db:release()
        end)
    end)
end)

M.upgrade = test.run_cases(function()
    test.describe("Work installation", function()
        test.it("runs keyed writes on an install created with the released schema", function()
            local db = assert(sql.get("app:db"))
            local _, board_err = db:query("SELECT command_versions FROM kickside_work_board", {})
            local _, meta_err = db:query("SELECT command_versions FROM kickside_work_board_meta", {})
            db:release()
            test.is_nil(board_err)
            test.is_nil(meta_err)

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
end)

return M
