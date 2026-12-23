-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function exec(db, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work Time released restore migration")) end
end

local function query(db, statement: string, params: { string })
    local rows, err = db:query(statement, params)
    if err then error(errors.wrap(err, "Work Time released restore migration")) end
    return rows or {}
end

local function has_table(db, sqlite: boolean, name: string): boolean
    local sql_text = sqlite
        and "SELECT name FROM sqlite_master WHERE type = 'table' AND name = $1"
        or "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1"
    return #query(db, sql_text, { name }) > 0
end

local function restore(db, sqlite: boolean)
    if not has_table(db, sqlite, "kickside_work_time_legacy_attachment") then return end

    exec(db, [[INSERT INTO kickside_work_time_attachment (attachment_id, board_id)
        SELECT attachment_id, board_id FROM kickside_work_time_legacy_attachment
        WHERE 1 = 1
        ON CONFLICT (attachment_id) DO NOTHING]])

    if has_table(db, sqlite, "kickside_work_time_legacy_item") then
        exec(db, [[INSERT INTO kickside_work_time_item (attachment_id, item_id, retired_at_ms)
            SELECT attachment_id, item_id, retired_at_ms FROM kickside_work_time_legacy_item
            WHERE 1 = 1
            ON CONFLICT (attachment_id, item_id) DO NOTHING]])
    end

    if has_table(db, sqlite, "kickside_work_time_legacy_worklog") then
        exec(db, [[INSERT INTO kickside_work_time_worklog
            (attachment_id, board_id, item_id, person_id, entry_id, version, minutes, work_date, sprint_id, note,
             request_hash, created_on, last_seq)
            SELECT attachment_id, board_id, item_id, person_id, entry_id, version, minutes, work_date, sprint_id, note,
                   request_hash, created_on, 0
            FROM kickside_work_time_legacy_worklog
            WHERE 1 = 1
            ON CONFLICT (attachment_id, entry_id) DO NOTHING]])
    end

    if has_table(db, sqlite, "kickside_work_time_legacy_total") then
        exec(db, [[INSERT INTO kickside_work_time_total (attachment_id, board_id, item_id, minutes, entry_count, over_estimate)
            SELECT attachment_id, board_id, item_id, minutes, entry_count, over_estimate FROM kickside_work_time_legacy_total
            WHERE 1 = 1
            ON CONFLICT (attachment_id, item_id) DO NOTHING]])
    end

    if has_table(db, sqlite, "kickside_work_time_legacy_daily") then
        exec(db, [[INSERT INTO kickside_work_time_daily (attachment_id, item_id, person_id, sprint_id, work_date, minutes, entry_count)
            SELECT attachment_id, item_id, person_id, sprint_id, work_date, minutes, entry_count FROM kickside_work_time_legacy_daily
            WHERE 1 = 1
            ON CONFLICT (attachment_id, item_id, work_date, person_id, sprint_id) DO NOTHING]])
    end

    for _, name in ipairs({ "daily", "total", "worklog", "item", "attachment" }) do
        exec(db, "DROP TABLE IF EXISTS kickside_work_time_legacy_" .. name)
    end
end

return migration_api.define(function()
    migration("02 restore released Work Time data", function()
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
