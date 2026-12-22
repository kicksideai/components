-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_runner = require("migration_runner")
local registry = require("registry")
local sql = require("sql")
local estimate = require("estimate")
local test = require("test")

local MIGRATION_00 = "kickside.work.time.migrations:00_released_stage"
local MIGRATION = "kickside.work.time.migrations:01_time"
local MIGRATION_02 = "kickside.work.time.migrations:02_released_restore"
local LEGACY = "kickside.work.time.storage:create_tables"

local function exec(db: any, statement: string, params: { any }?)
    local _, err = db:execute(statement, params)
    assert(not err, tostring(err))
end

local function query(db: any, statement: string, params: { any }?): { any }
    local rows, err = db:query(statement, params)
    assert(rows, tostring(err))
    return rows
end

local function seed_legacy_time(db: any, sqlite: boolean)
    exec(db, "DROP VIEW IF EXISTS kickside_work_time_active_total")
    for _, name in ipairs({ "daily", "total", "mark", "receipt", "worklog", "item", "attachment" }) do
        exec(db, "DROP TABLE IF EXISTS kickside_work_time_" .. name)
    end
    exec(db, "DELETE FROM _migrations WHERE id LIKE 'kickside.work.time.migrations:%' OR id = $1", { LEGACY })

    local statements = {
        [[CREATE TABLE kickside_work_time_attachment (
            attachment_id TEXT NOT NULL PRIMARY KEY,
            board_id TEXT NOT NULL,
            retired_at_ms BIGINT,
            drained INTEGER NOT NULL DEFAULT 0 CHECK (drained IN (0, 1))
        )]],
        [[CREATE INDEX kickside_work_time_attachment_retired ON kickside_work_time_attachment (retired_at_ms, attachment_id)
            WHERE retired_at_ms IS NOT NULL AND drained = 0]],
        [[CREATE TABLE kickside_work_time_item (
            attachment_id TEXT NOT NULL,
            item_id TEXT NOT NULL,
            retired_at_ms BIGINT,
            drained INTEGER NOT NULL DEFAULT 0 CHECK (drained IN (0, 1)),
            PRIMARY KEY (attachment_id, item_id)
        )]],
        [[CREATE INDEX kickside_work_time_item_retired ON kickside_work_time_item (retired_at_ms, attachment_id, item_id)
            WHERE retired_at_ms IS NOT NULL AND drained = 0]],
        [[CREATE TABLE kickside_work_time_worklog (
            attachment_id TEXT NOT NULL,
            board_id TEXT NOT NULL,
            item_id TEXT NOT NULL,
            person_id TEXT NOT NULL,
            entry_id TEXT NOT NULL,
            version BIGINT NOT NULL CHECK (version > 0),
            minutes BIGINT NOT NULL CHECK (minutes > 0),
            work_date TEXT NOT NULL,
            sprint_id TEXT,
            note TEXT,
            PRIMARY KEY (attachment_id, entry_id)
        )]],
        [[CREATE INDEX kickside_work_time_worklog_item_date ON kickside_work_time_worklog (attachment_id, item_id, work_date, entry_id)]],
        [[CREATE INDEX kickside_work_time_worklog_person_date ON kickside_work_time_worklog (attachment_id, person_id, work_date, entry_id)]],
        [[CREATE INDEX kickside_work_time_worklog_board_date ON kickside_work_time_worklog (attachment_id, work_date, entry_id)]],
        [[CREATE INDEX kickside_work_time_worklog_expiry ON kickside_work_time_worklog (work_date, attachment_id, entry_id)]],
        [[CREATE TABLE kickside_work_time_receipt (
            attachment_id TEXT NOT NULL,
            person_id TEXT NOT NULL,
            request_key TEXT NOT NULL,
            request_hash TEXT NOT NULL,
            item_id TEXT NOT NULL,
            entry_id TEXT NOT NULL,
            creation_version BIGINT NOT NULL CHECK (creation_version > 0),
            created_on TEXT NOT NULL,
            expires_on TEXT,
            PRIMARY KEY (attachment_id, person_id, request_key),
            UNIQUE (attachment_id, entry_id)
        )]],
        [[CREATE INDEX kickside_work_time_receipt_item ON kickside_work_time_receipt (attachment_id, item_id, entry_id)]],
        [[CREATE INDEX kickside_work_time_receipt_expiry ON kickside_work_time_receipt (expires_on, attachment_id, entry_id)
            WHERE expires_on IS NOT NULL]],
        [[CREATE TABLE kickside_work_time_total (
            attachment_id TEXT NOT NULL,
            board_id TEXT NOT NULL,
            item_id TEXT NOT NULL,
            minutes BIGINT NOT NULL CHECK (minutes > 0),
            entry_count BIGINT NOT NULL CHECK (entry_count > 0),
            over_estimate INTEGER NOT NULL DEFAULT 0 CHECK (over_estimate IN (0, 1)),
            PRIMARY KEY (attachment_id, item_id)
        )]],
        [[CREATE VIEW kickside_work_time_active_total AS
            SELECT t.board_id, t.item_id, t.minutes, t.entry_count, t.over_estimate
            FROM kickside_work_plugin p JOIN kickside_work_time_total t
              ON t.attachment_id = p.attachment_id AND t.board_id = p.board_id
            WHERE p.plugin = 'kickside.work.time:plugin' AND p.active = 1]],
        [[CREATE TABLE kickside_work_time_daily (
            attachment_id TEXT NOT NULL,
            item_id TEXT NOT NULL,
            person_id TEXT NOT NULL,
            sprint_id TEXT NOT NULL DEFAULT '',
            work_date TEXT NOT NULL,
            minutes BIGINT NOT NULL CHECK (minutes > 0),
            entry_count BIGINT NOT NULL CHECK (entry_count > 0),
            PRIMARY KEY (attachment_id, item_id, work_date, person_id, sprint_id)
        )]],
        [[CREATE INDEX kickside_work_time_daily_person_date ON kickside_work_time_daily (attachment_id, person_id, work_date, item_id, sprint_id)]],
        [[CREATE INDEX kickside_work_time_daily_sprint_date ON kickside_work_time_daily (attachment_id, sprint_id, work_date, item_id, person_id)]],
        [[CREATE INDEX kickside_work_time_daily_board_date ON kickside_work_time_daily (attachment_id, work_date, item_id, person_id, sprint_id)]],
    }
    for _, statement in ipairs(statements) do
        if sqlite and statement:find("^CREATE TABLE ") then
            exec(db, statement:gsub("BIGINT", "INTEGER") .. " STRICT")
        else
            exec(db, statement)
        end
    end
    exec(db, "INSERT INTO _migrations (id, description) VALUES ($1, $2)", { LEGACY, "01 create Work Time tables" })
    exec(db, "INSERT INTO kickside_work_time_attachment (attachment_id, board_id) VALUES ($1, $2)", { "att-time-1", "board-time-1" })
    exec(db, "INSERT INTO kickside_work_time_item (attachment_id, item_id, retired_at_ms) VALUES ($1, $2, $3)", { "att-time-1", "item-1", 12345 })
    exec(db, [[INSERT INTO kickside_work_time_worklog
        (attachment_id, board_id, item_id, person_id, entry_id, version, minutes, work_date, sprint_id, note)
        VALUES ($1, $2, $3, 'p1', 'e1', 1, 45, '2026-11-20', 'sp-1', 'legacy entry')]],
        { "att-time-1", "board-time-1", "item-1" })
    exec(db, [[INSERT INTO kickside_work_time_receipt
        (attachment_id, person_id, request_key, request_hash, item_id, entry_id, creation_version, created_on)
        VALUES ($1, 'p1', 'k1', 'hash-1', 'item-1', 'e1', 1, '2026-11-20')]],
        { "att-time-1" })
    exec(db, [[INSERT INTO kickside_work_time_total (attachment_id, board_id, item_id, minutes, entry_count, over_estimate)
        VALUES ($1, $2, 'item-1', 45, 1, 0)]], { "att-time-1", "board-time-1" })
    exec(db, [[INSERT INTO kickside_work_time_daily (attachment_id, item_id, person_id, sprint_id, work_date, minutes, entry_count)
        VALUES ($1, 'item-1', 'p1', 'sp-1', '2026-11-20', 45, 1)]], { "att-time-1" })
end

return { run = test.run_cases(function()
    test.describe("Time storage installation", function()
        test.it("registers Time migrations on the database selected by the host", function()
            local migrations = {}
            for _, entry in ipairs(assert(registry.find({ [".kind"] = "function.lua" }))) do
                if entry.meta.type == "migration" and entry.id:find("kickside.work.time.", 1, true) == 1 then
                    migrations[#migrations + 1] = entry.id
                    test.eq(entry.meta.target_db, "app:db")
                end
            end
            table.sort(migrations)
            test.eq(#migrations, 3)
            test.eq(migrations[1], MIGRATION_00)
            test.eq(migrations[2], MIGRATION)
            test.eq(migrations[3], MIGRATION_02)
            local db_config = assert(registry.get("kickside.work.time:db_config"))
            test.eq(db_config.meta.db_id, "app:db")
            local endpoint = assert(registry.get("kickside.work.time.api:create.endpoint"))
            test.eq(endpoint.meta.router, "app:api")
        end)

        test.it("upgrades 0.1.1 Time tables in place and preserves existing worklogs and totals", function()
            local db = assert(sql.get("app:db"))
            local sqlite = db:type() == sql.type.SQLITE
            seed_legacy_time(db, sqlite)
            assert(db:release())

            local result = migration_runner.setup("app:db"):run()
            test.eq(result.status, "complete", tostring(result.error))
            test.eq(result.migrations_failed, 0)

            local rerun = migration_runner.setup("app:db"):run()
            test.eq(rerun.status, "complete", tostring(rerun.error))
            test.eq(rerun.migrations_applied, 0)

            db = assert(sql.get("app:db"))
            local att = query(db, [[SELECT board_id, feed_epoch, item_retirement_seq, scope_revision
                FROM kickside_work_time_attachment WHERE attachment_id = $1]], { "att-time-1" })
            test.eq(#att, 1)
            test.eq(att[1].board_id, "board-time-1")
            test.eq(att[1].feed_epoch, 0)
            test.eq(att[1].scope_revision, 0)

            local items = query(db, [[SELECT original_minutes, estimate_seq, feed_epoch, retired_at_ms
                FROM kickside_work_time_item WHERE attachment_id = $1 AND item_id = 'item-1']], { "att-time-1" })
            test.eq(#items, 1)
            test.eq(items[1].feed_epoch, 0)
            test.eq(items[1].retired_at_ms, 12345)

            local logs = query(db, [[SELECT minutes, request_hash, created_on, last_seq
                FROM kickside_work_time_worklog WHERE attachment_id = $1 AND entry_id = 'e1']], { "att-time-1" })
            test.eq(#logs, 1)
            test.eq(logs[1].minutes, 45)
            test.eq(logs[1].request_hash, "hash-1")
            test.eq(logs[1].created_on, "2026-11-20")
            test.eq(logs[1].last_seq, 0)

            -- kickside_work_time_mark is ready for inserts.
            exec(db, "INSERT INTO kickside_work_time_mark (attachment_id, seq) VALUES ($1, 1)", { "att-time-1" })

            local totals = query(db, "SELECT minutes, entry_count FROM kickside_work_time_total WHERE attachment_id = $1", { "att-time-1" })
            test.eq(#totals, 1)
            test.eq(totals[1].minutes, 45)
            local daily = query(db, "SELECT minutes FROM kickside_work_time_daily WHERE attachment_id = $1", { "att-time-1" })
            test.eq(#daily, 1)
            test.eq(daily[1].minutes, 45)

            for _, name in ipairs({ "daily", "total", "mark", "worklog", "item", "attachment" }) do
                exec(db, "DELETE FROM kickside_work_time_" .. name .. " WHERE attachment_id = $1", { "att-time-1" })
            end
            exec(db, "DELETE FROM _migrations WHERE id = $1", { LEGACY })
            assert(db:release())
        end)
    end)

    test.describe("Time estimate comparison", function()
        test.it("requires both a worklog and an original estimate", function()
            test.is_false(estimate.over(0, 0, -1))
            test.is_false(estimate.over(60, 1, nil))
        end)

        test.it("compares strictly above the estimate, including a zero estimate", function()
            test.is_false(estimate.over(59, 1, 60))
            test.is_false(estimate.over(60, 1, 60))
            test.is_true(estimate.over(61, 1, 60))
            test.is_true(estimate.over(1, 1, 0))
        end)
    end)
end) }
