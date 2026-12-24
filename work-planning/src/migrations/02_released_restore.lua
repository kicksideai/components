-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function exec(db, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work Planning released restore migration")) end
end

local function query(db, statement: string, params: { string })
    local rows, err = db:query(statement, params)
    if err then error(errors.wrap(err, "Work Planning released restore migration")) end
    return rows or {}
end

local function has_table(db, sqlite: boolean, name: string): boolean
    local sql_text = sqlite
        and "SELECT name FROM sqlite_master WHERE type = 'table' AND name = $1"
        or "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1"
    return #query(db, sql_text, { name }) > 0
end

local function restore(db, sqlite: boolean)
    if not has_table(db, sqlite, "kickside_work_planning_legacy_sprint") then return end

    exec(db, [[INSERT INTO kickside_work_planning_capacity_sprint (attachment_id, board_id, sprint_id, unit, version)
        SELECT attachment_id, board_id, sprint_id, unit, version FROM kickside_work_planning_legacy_sprint
        WHERE 1 = 1
        ON CONFLICT (attachment_id, sprint_id) DO NOTHING]])

    if has_table(db, sqlite, "kickside_work_planning_legacy_capacity") then
        exec(db, [[INSERT INTO kickside_work_planning_capacity (attachment_id, sprint_id, person, amount)
            SELECT attachment_id, sprint_id, person, amount FROM kickside_work_planning_legacy_capacity
            WHERE 1 = 1
            ON CONFLICT (attachment_id, sprint_id, person) DO NOTHING]])
        exec(db, "DROP TABLE kickside_work_planning_legacy_capacity")
    end

    exec(db, [[INSERT INTO kickside_work_planning_attachment (attachment_id, board_id)
        SELECT DISTINCT attachment_id, board_id FROM kickside_work_planning_capacity_sprint
        WHERE 1 = 1
        ON CONFLICT (attachment_id) DO NOTHING]])

    exec(db, "DROP TABLE kickside_work_planning_legacy_sprint")
end

return migration_api.define(function()
    migration("02 restore released Work Planning data", function()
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
