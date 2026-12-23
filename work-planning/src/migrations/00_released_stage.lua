-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function exec(db, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work Planning released stage migration")) end
end

local function query(db, statement: string, params: { string })
    local rows, err = db:query(statement, params)
    if err then error(errors.wrap(err, "Work Planning released stage migration")) end
    return rows or {}
end

local function has_table(db, sqlite: boolean, name: string): boolean
    local sql_text = sqlite
        and "SELECT name FROM sqlite_master WHERE type = 'table' AND name = $1"
        or "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1"
    return #query(db, sql_text, { name }) > 0
end

local function stage(db, sqlite: boolean)
    if not has_table(db, sqlite, "kickside_work_planning_sprint") then return end

    local version = sqlite and "INTEGER" or "BIGINT"
    local amount = sqlite and "REAL" or "DOUBLE PRECISION"

    exec(db, [[CREATE TABLE kickside_work_planning_legacy_sprint (
        attachment_id TEXT NOT NULL,
        board_id TEXT NOT NULL,
        sprint_id TEXT NOT NULL,
        unit TEXT NOT NULL,
        version ]] .. version .. [[ NOT NULL
    )]])
    exec(db, [[INSERT INTO kickside_work_planning_legacy_sprint (attachment_id, board_id, sprint_id, unit, version)
        SELECT attachment_id, board_id, sprint_id, unit, version FROM kickside_work_planning_sprint]])

    exec(db, [[CREATE TABLE kickside_work_planning_legacy_capacity (
        attachment_id TEXT NOT NULL,
        sprint_id TEXT NOT NULL,
        person TEXT NOT NULL,
        amount ]] .. amount .. [[ NOT NULL
    )]])
    if has_table(db, sqlite, "kickside_work_planning_capacity") then
        exec(db, [[INSERT INTO kickside_work_planning_legacy_capacity (attachment_id, sprint_id, person, amount)
            SELECT attachment_id, sprint_id, person, amount FROM kickside_work_planning_capacity]])
        exec(db, "DROP TABLE kickside_work_planning_capacity")
    end

    exec(db, "DROP TABLE kickside_work_planning_sprint")
end

return migration_api.define(function()
    migration("00 stage released Work Planning tables", function()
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
