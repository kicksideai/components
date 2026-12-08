-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local json = require("json")
local funcs = require("funcs")
local uuid = require("uuid")

return {run = test.run_cases(function()
    test.describe("Work operation upgrade", function()
        test.it("restores outstanding operations across composite key pages and preserves completed rows", function()
            local boards = {uuid.v7(), uuid.v7()}
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            assert(tx:execute([[CREATE TABLE IF NOT EXISTS kickside_mcp_credentials
                (credential_id TEXT PRIMARY KEY,actor_id TEXT NOT NULL,whitelist_json TEXT NOT NULL)]]))
            local credential = uuid.v7()
            for _, board in ipairs(boards) do
                local actor = {kind = "user", id = board}
                local prior = assert(json.encode({version = 2, principal = actor, authorized_by = actor,
                    credential_id = credential, captured_at = "2024-01-15T09:30:00Z"}))
                for i = 1, 52 do
                    local op = string.format("%03d", i)
                    local status = i == 52 and "completed" or (i % 2 == 0 and "running" or "pending")
                    assert(tx:execute([[INSERT INTO kickside_work_operation
                        (board_id,operation_id,kind,request_hash,actor_id,actor_context,data,status,job_id)
                        VALUES ($1,$2,'move',$2,$1,$3,'{}',$4,$2)]], {board,op,prior,status}))
                end
            end
            assert(tx:commit())
            db:release()
            for _, direction in ipairs({"up", "down", "up"}) do
                local result = assert(funcs.call("kickside.work.migrations:04_operation_authority",
                    {database_id = "app:db", id = uuid.v7(), direction = direction}))
                test.eq(result.status, "complete", tostring(result.error))
                db = assert(sql.get("app:db"))
                local rows = assert(db:query([[SELECT * FROM kickside_work_operation WHERE board_id IN ($1,$2)]], boards))
                db:release()
                test.eq(#rows, 104)
                for _, row in ipairs(rows) do
                    local context = assert(json.decode(row.actor_context))
                    test.eq(context.principal.id, row.board_id)
                    test.eq(context.authorized_by.id, row.board_id)
                    test.eq(context.credential_id, row.status == "completed" and credential or nil)
                    test.eq(row.job_id, row.operation_id)
                    test.eq(row.request_hash, row.operation_id)
                end
            end
        end)
    end)
end)}
