-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- from: 0.1.25
-- covers: kickside.work.planning.migrations:00_released_stage kickside.work.planning.migrations:02_released_restore

local sql = require("sql")
local test = require("test")

local function exec(db, statement, params)
    local _, err = db:execute(statement, params)
    assert(not err, tostring(err))
end

local function query(db, statement, params)
    local rows, err = db:query(statement, params)
    assert(rows, tostring(err))
    return rows
end

local function has_table(db, sqlite, name)
    local sql_text = sqlite
        and "SELECT name FROM sqlite_master WHERE type = 'table' AND name = $1"
        or "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name = $1"
    return #query(db, sql_text, { name }) > 0
end

return {
    seed = function(db)
        exec(db, [[INSERT INTO kickside_work_planning_attachment (attachment_id, board_id)
            VALUES ($1, $2)]], { "att-plan-upgrade-1", "board-plan-upgrade-1" })
        exec(db, [[INSERT INTO kickside_work_planning_capacity_sprint (attachment_id, board_id, sprint_id, unit, version)
            VALUES ($1, $2, $3, 'points', 2)]], { "att-plan-upgrade-1", "board-plan-upgrade-1", "sprint-1" })
        exec(db, [[INSERT INTO kickside_work_planning_capacity (attachment_id, sprint_id, person, amount)
            VALUES ($1, $2, 'alice', 24)]], { "att-plan-upgrade-1", "sprint-1" })
    end,

    check = function(db)
        local attachments = query(db, [[SELECT board_id FROM kickside_work_planning_attachment
            WHERE attachment_id = $1]], { "att-plan-upgrade-1" })
        test.eq(#attachments, 1)
        test.eq(attachments[1].board_id, "board-plan-upgrade-1")

        local sprints = query(db, [[SELECT board_id, unit, version FROM kickside_work_planning_capacity_sprint
            WHERE attachment_id = $1 AND sprint_id = $2]], { "att-plan-upgrade-1", "sprint-1" })
        test.eq(#sprints, 1)
        test.eq(sprints[1].board_id, "board-plan-upgrade-1")
        test.eq(sprints[1].unit, "points")
        test.eq(sprints[1].version, 2)

        local caps = query(db, [[SELECT person, amount FROM kickside_work_planning_capacity
            WHERE attachment_id = $1 AND sprint_id = $2]], { "att-plan-upgrade-1", "sprint-1" })
        test.eq(#caps, 1)
        test.eq(caps[1].person, "alice")
        test.eq(caps[1].amount, 24)
    end,

    upgraded = function(db)
        local sqlite = db:type() == sql.type.SQLITE
        test.is_false(has_table(db, sqlite, "kickside_work_planning_legacy_sprint"))
        test.is_false(has_table(db, sqlite, "kickside_work_planning_legacy_capacity"))
    end,
}
