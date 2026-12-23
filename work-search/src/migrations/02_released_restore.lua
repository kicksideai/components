-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function exec(db, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work Search released restore migration")) end
end

local function query(db, statement: string, params: { string })
    local rows, err = db:query(statement, params)
    if err then error(errors.wrap(err, "Work Search released restore migration")) end
    return rows or {}
end

local function has_table(db, sqlite: boolean, name: string): boolean
    local sql_text = sqlite
        and "SELECT name FROM sqlite_master WHERE type = 'table' AND name = $1"
        or "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1"
    return #query(db, sql_text, { name }) > 0
end

local function ensure_tables(db, sqlite: boolean)
    if has_table(db, sqlite, "kickside_work_search_state") then return end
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
        exec(db, [[CREATE INDEX kickside_work_search_fts ON kickside_work_search_row USING gist (search_vector)]])
    end
end

local function restore(db, sqlite: boolean)
    if not has_table(db, sqlite, "kickside_work_search_legacy_state") then return end

    -- When upgrading from 0.1.8+, 01_search is already applied and skipped; recreate current tables before restoring.
    ensure_tables(db, sqlite)

    exec(db, [[INSERT INTO kickside_work_search_state (attachment_id, board_id, state)
        SELECT attachment_id, board_id, state FROM kickside_work_search_legacy_state]])
    exec(db, "DROP TABLE kickside_work_search_legacy_state")

    if has_table(db, sqlite, "kickside_work_search_legacy_row") then
        if sqlite then
            exec(db, [[INSERT INTO kickside_work_search_row (row_id, generation_id, item_id, item_key, source_seq, content)
                SELECT row_id, generation_id, item_id, item_key, source_seq, content FROM kickside_work_search_legacy_row]])
        else
            exec(db, [[INSERT INTO kickside_work_search_row (generation_id, item_id, item_key, source_seq, content)
                SELECT generation_id, item_id, item_key, source_seq, content FROM kickside_work_search_legacy_row
                ORDER BY row_id]])
        end
        exec(db, "DROP TABLE kickside_work_search_legacy_row")
    end

    if sqlite and has_table(db, true, "kickside_work_search_legacy_fts") then
        exec(db, [[INSERT INTO kickside_work_search_fts (rowid, content, scope_token)
            SELECT row_id, content, scope_token FROM kickside_work_search_legacy_fts]])
        exec(db, "DROP TABLE kickside_work_search_legacy_fts")
    end
end

return migration_api.define(function()
    migration("02 restore released Work Search data", function()
        database("sqlite", function()
            up(function(db) restore(db, true) end)
            down(function() end)
        end)
        database("postgres", function()
            up(function(db) restore(db, false) end)
            down(function() end)
        end)
    end)
end)
