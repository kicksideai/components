-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board_fold = require("board_fold")
local receipt_repo = require("receipt_repo")
local sql = require("sql")
local test = require("test")

local function define()
    test.describe("pre-schema position", function()
        test.it("folds a command shard and its applied position before the first schema", function()
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local id = "pre-schema-command-fixture"
            local folded, fold_err = board_fold.fold(tx, db:type(), 100, id, {
                { seq = 1, type = "kickside.work.events:board.updated",
                    body = { title = "Before schema", description = "", icon = "" } },
                { seq = 2, type = "kickside.work.events:command.recorded", subject = "command:ab", subject_version = 3,
                    body = { command_key = "fixture", actor = "fixture", at = "2026-12-05T00:00:00Z",
                        receipt = { request_hash = "fixture", result = {} } } },
            }, 2, 100)
            local pos, versions, read_err = receipt_repo.position(tx, id)
            assert(tx:rollback())
            db:release()
            test.is_nil(fold_err)
            test.not_nil(folded)
            test.is_nil(read_err)
            test.eq(pos, 2)
            test.eq(versions["command:ab"], 3)
        end)
    end)
end

return { run = test.run_cases(define) }
