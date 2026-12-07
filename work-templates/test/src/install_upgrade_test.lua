-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local requests = require("requests")
local sql = require("sql")
local test = require("test")
local time = require("time")

local DATABASE = "app:templates_upgrade_db"
local LEASE_MS = 60000
local PAGE = 250

local function now_ms(): integer
    return time.now():unix_nano() // 1000000
end

local function migrate(name: string)
    local id = "kickside.work.templates.migrations:" .. name
    local result = assert(funcs.call(id, { database_id = DATABASE, direction = "up", id = id }))
    test.eq(result.status, "complete", result.error or (result.migrations and result.migrations[1].error))
end

return { run = test.run_cases(function()
    test.describe("Work Templates installation", function()
        test.it("upgrades released request rows and drains the pending backlog in pages", function()
            local shared = assert(sql.get("app:db"))
            if shared:type() == sql.type.POSTGRES then
                assert(shared:execute("DROP SCHEMA IF EXISTS templates_upgrade_test CASCADE"))
                assert(shared:execute("CREATE SCHEMA templates_upgrade_test"))
            end
            assert(shared:release())
            migrate("01_templates")

            local db = assert(sql.get(DATABASE))
            local _, missing = db:query("SELECT expires_at FROM kickside_work_templates_request", {})
            test.not_nil(missing)
            local claim = now_ms() - 10000
            local tx = assert(db:begin())
            for i = 1, PAGE + 1 do
                assert(tx:execute([[INSERT INTO kickside_work_templates_request (board_id, actor_id, key, request)
                    VALUES ('board', 'actor', $1, '{}')]], { "released-" .. i }))
            end
            assert(tx:execute([[INSERT INTO kickside_work_templates_request (board_id, actor_id, key, request, claimed_at, seq)
                VALUES ('board', 'actor', 'pending', '{}', $1, NULL), ('board', 'actor', 'active', '{}', $2, NULL),
                       ('board', 'actor', 'submitted', '{}', $1, 1)]], { claim, claim + 2 * LEASE_MS }))
            assert(tx:commit())
            assert(db:release())

            local before = now_ms()
            migrate("02_request_expiry")
            local after = now_ms()

            db = assert(sql.get(DATABASE))
            tx = assert(db:begin())
            local pending_deadline = claim + LEASE_MS
            test.eq(assert(requests.next_claim_deadline(tx)), pending_deadline)
            test.eq(assert(requests.retire_claims(tx, pending_deadline - 1, PAGE)), 0)
            test.eq(assert(requests.retire_claims(tx, pending_deadline, PAGE)), 1)
            local released_deadline = assert(requests.next_claim_deadline(tx))
            test.is_true(released_deadline >= before + LEASE_MS)
            test.is_true(released_deadline <= after + LEASE_MS)
            test.eq(assert(requests.retire_claims(tx, released_deadline - 1, PAGE)), 0)
            test.eq(assert(requests.retire_claims(tx, released_deadline, PAGE)), PAGE)
            test.eq(assert(requests.retire_claims(tx, released_deadline, PAGE)), 1)
            test.eq(assert(requests.retire_claims(tx, released_deadline, PAGE)), 0)
            assert(tx:commit())
            local remaining = assert(db:query("SELECT key, seq, expires_at FROM kickside_work_templates_request ORDER BY key"))
            assert(db:release())
            test.eq(#remaining, 2)
            test.eq(remaining[1].key, "active")
            test.eq(remaining[1].expires_at, claim + 3 * LEASE_MS)
            test.eq(remaining[2].key, "submitted")
            test.eq(remaining[2].seq, 1)
        end)
    end)
end) }
