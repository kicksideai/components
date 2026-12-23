-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- from: 0.1.9
-- covers: kickside.work.time.migrations:00_released_stage kickside.work.time.migrations:02_released_restore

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
        exec(db, [[INSERT INTO kickside_work_time_attachment
            (attachment_id, board_id, feed_epoch, item_retirement_seq, scope_revision)
            VALUES ($1, $2, 1, 2, 3)]], { "att-time-upgrade-1", "board-time-upgrade-1" })
        exec(db, [[INSERT INTO kickside_work_time_item
            (attachment_id, item_id, original_minutes, estimate_seq, feed_epoch, retired_at_ms)
            VALUES ($1, 'item-1', 120, 4, 1, NULL)]], { "att-time-upgrade-1" })
        exec(db, [[INSERT INTO kickside_work_time_worklog
            (attachment_id, board_id, item_id, person_id, entry_id, version, minutes, work_date, sprint_id, note,
             request_hash, created_on, last_seq)
            VALUES ($1, $2, 'item-1', 'p1', 'e1', 1, 45, '2026-11-20', 'sp-1', 'preserved note',
                    'hash-1', '2026-11-20', 5)]], { "att-time-upgrade-1", "board-time-upgrade-1" })
        exec(db, [[INSERT INTO kickside_work_time_mark (attachment_id, seq)
            VALUES ($1, 5)]], { "att-time-upgrade-1" })
        exec(db, [[INSERT INTO kickside_work_time_total
            (attachment_id, board_id, item_id, minutes, entry_count, over_estimate)
            VALUES ($1, $2, 'item-1', 45, 1, 0)]], { "att-time-upgrade-1", "board-time-upgrade-1" })
        exec(db, [[INSERT INTO kickside_work_time_daily
            (attachment_id, item_id, person_id, sprint_id, work_date, minutes, entry_count)
            VALUES ($1, 'item-1', 'p1', 'sp-1', '2026-11-20', 45, 1)]], { "att-time-upgrade-1" })
    end,

    check = function(db)
        local att = query(db, [[SELECT board_id, feed_epoch, item_retirement_seq, scope_revision
            FROM kickside_work_time_attachment WHERE attachment_id = $1]], { "att-time-upgrade-1" })
        test.eq(#att, 1)
        test.eq(att[1].board_id, "board-time-upgrade-1")
        test.eq(att[1].feed_epoch, 1)
        test.eq(att[1].item_retirement_seq, 2)
        test.eq(att[1].scope_revision, 3)

        local items = query(db, [[SELECT original_minutes, estimate_seq, feed_epoch
            FROM kickside_work_time_item WHERE attachment_id = $1 AND item_id = 'item-1']], { "att-time-upgrade-1" })
        test.eq(#items, 1)
        test.eq(items[1].original_minutes, 120)
        test.eq(items[1].feed_epoch, 1)

        local logs = query(db, [[SELECT minutes, request_hash, created_on, last_seq
            FROM kickside_work_time_worklog WHERE attachment_id = $1 AND entry_id = 'e1']], { "att-time-upgrade-1" })
        test.eq(#logs, 1)
        test.eq(logs[1].minutes, 45)
        test.eq(logs[1].request_hash, "hash-1")
        test.eq(logs[1].last_seq, 5)

        local marks = query(db, "SELECT seq FROM kickside_work_time_mark WHERE attachment_id = $1", { "att-time-upgrade-1" })
        test.eq(#marks, 1)
        test.eq(marks[1].seq, 5)

        local totals = query(db, "SELECT minutes, entry_count FROM kickside_work_time_total WHERE attachment_id = $1",
            { "att-time-upgrade-1" })
        test.eq(#totals, 1)
        test.eq(totals[1].minutes, 45)

        local daily = query(db, "SELECT minutes FROM kickside_work_time_daily WHERE attachment_id = $1",
            { "att-time-upgrade-1" })
        test.eq(#daily, 1)
        test.eq(daily[1].minutes, 45)
    end,

    upgraded = function(db)
        local sqlite = db:type() == sql.type.SQLITE
        for _, name in ipairs({ "attachment", "item", "worklog", "total", "daily" }) do
            test.is_false(has_table(db, sqlite, "kickside_work_time_legacy_" .. name))
        end
    end,
}
