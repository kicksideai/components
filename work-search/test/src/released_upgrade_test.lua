-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_runner = require("migration_runner")
local sql = require("sql")
local test = require("test")

local DB = "app:search_db"
local MIGRATION_01 = "kickside.work.search.migrations:01_search"
local LEGACY_01 = "kickside.work_search:01_search"
local LEGACY_02 = "kickside.work_search:02_streaming_matches"

local function exec(db: any, statement: string, params: { any }?)
    local _, err = db:execute(statement, params)
    assert(not err, tostring(err))
end

local function query(db: any, statement: string, params: { any }?): { any }
    local rows, err = db:query(statement, params)
    assert(rows, tostring(err))
    return rows
end

local function drop_search_tables(db: any, sqlite: boolean)
    if sqlite then
        exec(db, "DROP TABLE IF EXISTS kickside_work_search_fts")
    end
    exec(db, "DROP TABLE IF EXISTS kickside_work_search_row")
    exec(db, "DROP TABLE IF EXISTS kickside_work_search_state")
    exec(db, "DELETE FROM _migrations WHERE id LIKE 'kickside.work.search.migrations:%' OR id LIKE 'kickside.work_search:%'")
end

local function seed_legacy_search(db: any, sqlite: boolean, pg_method: string)
    drop_search_tables(db, sqlite)
    exec(db, [[CREATE TABLE kickside_work_search_state (
        attachment_id TEXT PRIMARY KEY,
        board_id TEXT NOT NULL,
        state TEXT NOT NULL
    )]])
    local id = sqlite and "INTEGER PRIMARY KEY" or "BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY"
    local vector = sqlite and "" or [=[, search_vector tsvector GENERATED ALWAYS AS
        (setweight(to_tsvector('simple', regexp_replace(content, '[^[:alnum:]]+', ' ', 'g')), 'A') ||
         setweight(to_tsvector('simple', 'p' || encode(generation_id::bytea, 'hex') || '@scope.invalid'), 'D')) STORED]=]
    exec(db, "CREATE TABLE kickside_work_search_row (row_id " .. id .. [[,
        generation_id TEXT NOT NULL, item_id TEXT NOT NULL, item_key TEXT NOT NULL,
        source_seq BIGINT NOT NULL, content TEXT NOT NULL,
        UNIQUE (generation_id, item_id), UNIQUE (generation_id, item_key)]] .. vector .. ")")
    if sqlite then
        exec(db, [[CREATE VIRTUAL TABLE kickside_work_search_fts USING fts5(content, scope_token, tokenize='unicode61 remove_diacritics 2')]])
    else
        exec(db, "CREATE INDEX kickside_work_search_fts ON kickside_work_search_row USING " .. pg_method .. " (search_vector)")
    end
    exec(db, "INSERT INTO _migrations (id, description) VALUES ($1, $2)", { LEGACY_01, "01 create Work Search tables" })
    if pg_method == "gist" then
        exec(db, "INSERT INTO _migrations (id, description) VALUES ($1, $2)", { LEGACY_02, "02 stream Work Search matches" })
    end
    exec(db, "INSERT INTO kickside_work_search_state (attachment_id, board_id, state) VALUES ($1, $2, $3)",
        { "att-legacy-1", "board-legacy-1", '{"generation":"gen-1"}' })
    exec(db, [[INSERT INTO kickside_work_search_row (generation_id, item_id, item_key, source_seq, content)
        VALUES ($1, $2, $3, $4, $5)]],
        { "gen-1", "item-1", "WRK-1", 7, "Legacy search document" })
end

local function cleanup_fixture_rows(db: any)
    exec(db, "DELETE FROM kickside_work_search_row WHERE generation_id = $1", { "gen-1" })
    exec(db, "DELETE FROM kickside_work_search_state WHERE attachment_id = $1", { "att-legacy-1" })
    exec(db, "DELETE FROM _migrations WHERE id LIKE 'kickside.work_search:%'")
end

return { run = test.run_cases(function()
    test.describe("Work Search upgrade from 0.1.55-era installs", function()
        test.it("adopts 0.1.7 tables without relation-already-exists and preserves data", function()
            local db = assert(sql.get(DB))
            local sqlite = db:type() == sql.type.SQLITE
            seed_legacy_search(db, sqlite, "gist")
            assert(db:release())

            local result = migration_runner.setup(DB):run()
            test.eq(result.status, "complete", tostring(result.error))
            test.eq(result.migrations_failed, 0)

            -- Re-running migrations is an idempotent no-op.
            local rerun = migration_runner.setup(DB):run()
            test.eq(rerun.status, "complete", tostring(rerun.error))
            test.eq(rerun.migrations_applied, 0)

            db = assert(sql.get(DB))
            local states = query(db, "SELECT board_id, state FROM kickside_work_search_state WHERE attachment_id = $1", { "att-legacy-1" })
            test.eq(#states, 1)
            test.eq(states[1].board_id, "board-legacy-1")
            local rows = query(db, "SELECT item_key, content FROM kickside_work_search_row WHERE generation_id = $1", { "gen-1" })
            test.eq(#rows, 1)
            test.eq(rows[1].item_key, "WRK-1")
            local applied = query(db, "SELECT id FROM _migrations WHERE id = $1", { MIGRATION_01 })
            test.eq(#applied, 1)
            cleanup_fixture_rows(db)
            assert(db:release())
        end)

        test.it("upgrades a 0.1.6 PostgreSQL gin index to gist during adoption", function()
            local db = assert(sql.get(DB))
            local sqlite = db:type() == sql.type.SQLITE
            if sqlite then
                assert(db:release())
                return
            end
            seed_legacy_search(db, false, "gin")
            assert(db:release())

            local result = migration_runner.setup(DB):run()
            test.eq(result.status, "complete", tostring(result.error))
            test.eq(result.migrations_failed, 0)

            db = assert(sql.get(DB))
            local idx = query(db, [[SELECT indexdef FROM pg_indexes
                WHERE schemaname = current_schema() AND indexname = 'kickside_work_search_fts']])
            test.eq(#idx, 1)
            test.is_true(tostring(idx[1].indexdef):lower():find("using gist", 1, true) ~= nil, tostring(idx[1].indexdef))
            cleanup_fixture_rows(db)
            assert(db:release())
        end)

        test.it("preserves existing 0.1.8+ tables when 01_search is already applied", function()
            local db = assert(sql.get(DB))
            local sqlite = db:type() == sql.type.SQLITE
            -- Simulate an already-upgraded 0.1.8..0.1.16 database: 01_search is in _migrations, 00/02 are not.
            exec(db, "DELETE FROM _migrations WHERE id IN ('kickside.work.search.migrations:00_released_stage', 'kickside.work.search.migrations:02_released_restore')")
            exec(db, "INSERT INTO kickside_work_search_state (attachment_id, board_id, state) VALUES ($1, $2, $3)",
                { "att-legacy-1", "board-legacy-1", '{"generation":"gen-1"}' })
            exec(db, [[INSERT INTO kickside_work_search_row (generation_id, item_id, item_key, source_seq, content)
                VALUES ($1, $2, $3, $4, $5)]],
                { "gen-1", "item-1", "WRK-1", 9, "Current search document" })
            if sqlite then
                local row = query(db, "SELECT row_id FROM kickside_work_search_row WHERE generation_id = 'gen-1'")[1]
                exec(db, "INSERT INTO kickside_work_search_fts (rowid, content, scope_token) VALUES ($1, $2, $3)",
                    { row.row_id, "Current search document", "gen-1" })
            end
            assert(db:release())

            local result = migration_runner.setup(DB):run()
            test.eq(result.status, "complete", tostring(result.error))
            test.eq(result.migrations_failed, 0)

            db = assert(sql.get(DB))
            local states = query(db, "SELECT board_id FROM kickside_work_search_state WHERE attachment_id = $1", { "att-legacy-1" })
            test.eq(#states, 1)
            local rows = query(db, "SELECT item_key, row_id FROM kickside_work_search_row WHERE generation_id = 'gen-1'")
            test.eq(#rows, 1)
            test.eq(rows[1].item_key, "WRK-1")
            if sqlite then
                local fts = query(db, "SELECT rowid FROM kickside_work_search_fts WHERE rowid = $1", { rows[1].row_id })
                test.eq(#fts, 1)
                exec(db, "DELETE FROM kickside_work_search_fts WHERE rowid = $1", { rows[1].row_id })
            end
            cleanup_fixture_rows(db)
            assert(db:release())
        end)
    end)
end) }
