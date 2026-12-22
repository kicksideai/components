-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function exec(db, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work Time released stage migration")) end
end

local function query(db, statement: string, params: { string })
    local rows, err = db:query(statement, params)
    if err then error(errors.wrap(err, "Work Time released stage migration")) end
    return rows or {}
end

local function has_table(db, sqlite: boolean, name: string): boolean
    local sql_text = sqlite
        and "SELECT name FROM sqlite_master WHERE type = 'table' AND name = $1"
        or "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1"
    return #query(db, sql_text, { name }) > 0
end

local function has_column(db, sqlite: boolean, table_name: string, col_name: string): boolean
    local sql_text = sqlite
        and "SELECT name FROM pragma_table_info($1) WHERE name = $2"
        or "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = $1 AND column_name = $2"
    return #query(db, sql_text, { table_name, col_name }) > 0
end

local function stage(db, sqlite: boolean)
    if not has_table(db, sqlite, "kickside_work_time_attachment") then return end
    if not has_column(db, sqlite, "kickside_work_time_attachment", "drained") then return end

    local int_type = sqlite and "INTEGER" or "BIGINT"
    exec(db, "DROP VIEW IF EXISTS kickside_work_time_active_total")

    exec(db, [[CREATE TABLE kickside_work_time_legacy_attachment (
        attachment_id TEXT NOT NULL,
        board_id TEXT NOT NULL
    )]])
    exec(db, [[INSERT INTO kickside_work_time_legacy_attachment (attachment_id, board_id)
        SELECT attachment_id, board_id FROM kickside_work_time_attachment]])

    exec(db, [[CREATE TABLE kickside_work_time_legacy_item (
        attachment_id TEXT NOT NULL,
        item_id TEXT NOT NULL,
        retired_at_ms ]] .. int_type .. [[
    )]])
    if has_table(db, sqlite, "kickside_work_time_item") then
        exec(db, [[INSERT INTO kickside_work_time_legacy_item (attachment_id, item_id, retired_at_ms)
            SELECT attachment_id, item_id, retired_at_ms FROM kickside_work_time_item]])
    end

    exec(db, [[CREATE TABLE kickside_work_time_legacy_worklog (
        attachment_id TEXT NOT NULL,
        board_id TEXT NOT NULL,
        item_id TEXT NOT NULL,
        person_id TEXT NOT NULL,
        entry_id TEXT NOT NULL,
        version ]] .. int_type .. [[ NOT NULL,
        minutes ]] .. int_type .. [[ NOT NULL,
        work_date TEXT NOT NULL,
        sprint_id TEXT,
        note TEXT,
        request_hash TEXT NOT NULL,
        created_on TEXT NOT NULL
    )]])
    if has_table(db, sqlite, "kickside_work_time_worklog") then
        if has_table(db, sqlite, "kickside_work_time_receipt") then
            exec(db, [[INSERT INTO kickside_work_time_legacy_worklog
                (attachment_id, board_id, item_id, person_id, entry_id, version, minutes, work_date, sprint_id, note,
                 request_hash, created_on)
                SELECT w.attachment_id, w.board_id, w.item_id, w.person_id, w.entry_id, w.version, w.minutes, w.work_date,
                       w.sprint_id, w.note, COALESCE(r.request_hash, ''), COALESCE(r.created_on, w.work_date)
                FROM kickside_work_time_worklog w
                LEFT JOIN kickside_work_time_receipt r
                  ON r.attachment_id = w.attachment_id AND r.entry_id = w.entry_id]])
        else
            exec(db, [[INSERT INTO kickside_work_time_legacy_worklog
                (attachment_id, board_id, item_id, person_id, entry_id, version, minutes, work_date, sprint_id, note,
                 request_hash, created_on)
                SELECT attachment_id, board_id, item_id, person_id, entry_id, version, minutes, work_date,
                       sprint_id, note, '', work_date
                FROM kickside_work_time_worklog]])
        end
    end

    exec(db, [[CREATE TABLE kickside_work_time_legacy_total (
        attachment_id TEXT NOT NULL,
        board_id TEXT NOT NULL,
        item_id TEXT NOT NULL,
        minutes ]] .. int_type .. [[ NOT NULL,
        entry_count ]] .. int_type .. [[ NOT NULL,
        over_estimate INTEGER NOT NULL
    )]])
    if has_table(db, sqlite, "kickside_work_time_total") then
        exec(db, [[INSERT INTO kickside_work_time_legacy_total (attachment_id, board_id, item_id, minutes, entry_count, over_estimate)
            SELECT attachment_id, board_id, item_id, minutes, entry_count, over_estimate FROM kickside_work_time_total]])
    end

    exec(db, [[CREATE TABLE kickside_work_time_legacy_daily (
        attachment_id TEXT NOT NULL,
        item_id TEXT NOT NULL,
        person_id TEXT NOT NULL,
        sprint_id TEXT NOT NULL,
        work_date TEXT NOT NULL,
        minutes ]] .. int_type .. [[ NOT NULL,
        entry_count ]] .. int_type .. [[ NOT NULL
    )]])
    if has_table(db, sqlite, "kickside_work_time_daily") then
        exec(db, [[INSERT INTO kickside_work_time_legacy_daily (attachment_id, item_id, person_id, sprint_id, work_date, minutes, entry_count)
            SELECT attachment_id, item_id, person_id, sprint_id, work_date, minutes, entry_count FROM kickside_work_time_daily]])
    end

    for _, name in ipairs({ "daily", "total", "receipt", "worklog", "item", "attachment" }) do
        exec(db, "DROP TABLE IF EXISTS kickside_work_time_" .. name)
    end
end

return migration_api.define(function()
    migration("00 stage released Work Time tables", function()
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
