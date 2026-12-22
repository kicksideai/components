-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local clock = require("clock")
local fixture = require("fixture")
local json = require("json")
local operations = require("operations")
local scoped = require("scoped")
local sql = require("sql")
local retention = require("retention")
local steps = require("steps")
local time = require("time")
local uuid = require("uuid")

local function define()
    test.describe("retention board discovery", function()
        local fleet_ids: { string }?
        local function fleet(): { string }
            if fleet_ids then return fleet_ids end
            local admin = scoped.admin()
            local ids: { string } = {}
            for i = 1, 60 do ids[i] = scoped.board(admin, fixture.declaration(fixture.fresh_prefix())).id end
            table.sort(ids)
            fleet_ids = ids
            return ids
        end

        test.it("visits sixty command-created boards in bounded keyset pages", function()
            local ids = fleet()
            local position = {
                board_after = ids[1], board_through = ids[#ids], inclusive = 1, board_scan = "all",
                discovery_turn = 0, pending_page_budget = 0,
            }
            local db = assert(sql.get("app:db"))
            local index = 1
            while index <= #ids do
                local page = assert(retention.boards(db, position, 7))
                test.is_true(#page > 0)
                test.is_true(#page <= 7)
                for _, row in ipairs(page) do
                    local id = row.board_id :: string
                    if id == ids[index] then index = index + 1 end
                    test.is_true(id > position.board_after or position.inclusive == 1 and id == position.board_after)
                    position.board_after, position.inclusive = id, 0
                end
            end
            test.eq(#assert(retention.boards(db, position, 7)), 0)
            db:release()
        end)

        test.it("asks Core only for the boards that a sweep serves", function()
            local ids = fleet()
            local due: { [string]: boolean } = {}
            for _, id in ipairs(ids) do due[id] = true end
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local captured = assert(json.encode({ captured_at = clock.timestamp(time.now()) }))
            for _, id in ipairs(ids) do
                local operation = uuid.v4()
                assert(operations.insert(tx, id, operation, "bulk", "expires", "hash", "retention-fleet", captured, {}))
                assert(operations.cancel(tx, id, operation))
            end
            assert(tx:commit())
            db:release()

            local future = time.now():add(366 * 24 * time.HOUR)
            local retired, reads, sweeps = 0, 0, 0
            steps.retention_sweep(function(): boolean
                retired = 0
                for _, id in ipairs(ids) do
                    if steps.count_rows("kickside_work_operation", id) == 0 then retired = retired + 1 end
                end
                return retired == #ids
            end, function()
                local result = steps.retention_run(future)
                sweeps = sweeps + 1
                for _, id in ipairs(result.boundary_reads) do if due[id] then reads = reads + 1 end end
                return result
            end)
            test.is_true(sweeps > 1, "the backlog exceeds one sweep")
            test.is_true(reads < 3 * #ids, sweeps .. " sweeps read " .. reads .. " boundaries for " .. #ids .. " boards")
        end)

        test.it("passes over all idle boards in one sweep", function()
            local ids = fleet()
            local widest = 0
            -- The installed sweeper shares the scan position, so one of a few sweeps leads the scan.
            for _ = 1, 10 do
                widest = math.max(widest, #(steps.retention_run(time.now()).boundary_reads))
                if widest >= #ids then break end
            end
            test.is_true(widest >= #ids, "the widest sweep passes " .. widest .. " boards")
        end)
    end)
end

return { run = test.run_cases(define) }
