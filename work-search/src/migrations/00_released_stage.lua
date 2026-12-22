-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function exec(db, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work Search released stage migration")) end
end

local function query(db, statement: string, params: { string })
    local rows, err = db:query(statement, params)
    if err then error(errors.wrap(err, "Work Search released stage migration")) end
    return rows or {}
end

local function has_table(db, sqlite: boolean, name: string): boolean
    local sql_text = sqlite
        and "SELECT name FROM sqlite_master WHERE type = 'table' AND name = $1"
        or "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1"
    return #query(db, sql_text, { name }) > 0
end

local function stage(db, sqlite: boolean)
    if not has_table(db, sqlite, "kickside_work_search_state") then return end

    local int_type = sqlite and "INTEGER" or "BIGINT"
    exec(db, [[CREATE TABLE kickside_work_search_legacy_state (
        attachment_id TEXT NOT NULL,
        board_id TEXT NOT NULL,
        state TEXT NOT NULL
    )]])
    exec(db, [[INSERT INTO kickside_work_search_legacy_state (attachment_id, board_id, state)
        SELECT attachment_id, board_id, state FROM kickside_work_search_state]])
    exec(db, "DROP TABLE kickside_work_search_state")

    exec(db, "CREATE TABLE kickside_work_search_legacy_row (row_id " .. int_type .. [[ NOT NULL,
        generation_id TEXT NOT NULL, item_id TEXT NOT NULL, item_key TEXT NOT NULL,
        source_seq ]] .. int_type .. [[ NOT NULL, content TEXT NOT NULL)]])
    if has_table(db, sqlite, "kickside_work_search_row") then
        exec(db, [[INSERT INTO kickside_work_search_legacy_row (row_id, generation_id, item_id, item_key, source_seq, content)
            SELECT row_id, generation_id, item_id, item_key, source_seq, content FROM kickside_work_search_row]])
        exec(db, "DROP TABLE kickside_work_search_row")
    end

    if sqlite and has_table(db, true, "kickside_work_search_fts") then
        exec(db, [[CREATE TABLE kickside_work_search_legacy_fts (
            row_id INTEGER NOT NULL,
            content TEXT NOT NULL,
            scope_token TEXT NOT NULL
        )]])
        exec(db, [[INSERT INTO kickside_work_search_legacy_fts (row_id, content, scope_token)
            SELECT rowid, content, scope_token FROM kickside_work_search_fts]])
        exec(db, "DROP TABLE kickside_work_search_fts")
    end
end

return migration_api.define(function()
    migration("00 stage released Work Search tables", function()
        database("sqlite", function()
            up(function(db) stage(db, true) end)
            down(function() end)
        end)
        database("postgres", function()
            up(function(db) stage(db, false) end)
            down(function() end)
        end)
    end)
end)
