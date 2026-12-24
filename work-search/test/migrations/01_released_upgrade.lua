-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- from: 0.1.17
-- covers: kickside.work.search.migrations:00_released_stage kickside.work.search.migrations:02_released_restore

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
        local sqlite = db:type() == sql.type.SQLITE
        exec(db, [[INSERT INTO kickside_work_search_state (attachment_id, board_id, state)
            VALUES ($1, $2, $3)]],
            { "att-upgrade-1", "board-upgrade-1", '{"generation":"gen-1"}' })
        exec(db, [[INSERT INTO kickside_work_search_row (generation_id, item_id, item_key, source_seq, content)
            VALUES ($1, $2, $3, $4, $5)]],
            { "gen-1", "item-1", "WRK-1", 11, "Preserved search content" })
        if sqlite then
            local row = query(db, "SELECT row_id FROM kickside_work_search_row WHERE generation_id = $1", { "gen-1" })[1]
            exec(db, [[INSERT INTO kickside_work_search_fts (rowid, content, scope_token)
                VALUES ($1, $2, $3)]],
                { row.row_id, "Preserved search content", "gen-1" })
        end
    end,

    check = function(db)
        local sqlite = db:type() == sql.type.SQLITE
        local states = query(db, [[SELECT board_id, state FROM kickside_work_search_state
            WHERE attachment_id = $1]], { "att-upgrade-1" })
        test.eq(#states, 1)
        test.eq(states[1].board_id, "board-upgrade-1")
        test.eq(states[1].state, '{"generation":"gen-1"}')

        local rows = query(db, [[SELECT row_id, item_id, item_key, source_seq, content FROM kickside_work_search_row
            WHERE generation_id = $1]], { "gen-1" })
        test.eq(#rows, 1)
        test.eq(rows[1].item_id, "item-1")
        test.eq(rows[1].item_key, "WRK-1")
        test.eq(rows[1].content, "Preserved search content")

        if sqlite then
            local fts = query(db, "SELECT content, scope_token FROM kickside_work_search_fts WHERE rowid = $1",
                { rows[1].row_id })
            test.eq(#fts, 1)
            test.eq(fts[1].content, "Preserved search content")
            test.eq(fts[1].scope_token, "gen-1")
        else
            local idx = query(db, [[SELECT indexdef FROM pg_indexes
                WHERE schemaname = current_schema() AND indexname = 'kickside_work_search_fts']])
            test.eq(#idx, 1)
            test.is_true(tostring(idx[1].indexdef):lower():find("using gist", 1, true) ~= nil)
        end
    end,

    upgraded = function(db)
        local sqlite = db:type() == sql.type.SQLITE
        test.is_false(has_table(db, sqlite, "kickside_work_search_legacy_state"))
        test.is_false(has_table(db, sqlite, "kickside_work_search_legacy_row"))
        test.is_false(has_table(db, sqlite, "kickside_work_search_legacy_fts"))
    end,
}
