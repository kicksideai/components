-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Boards with the index table names Work 0.1.1 to 0.1.56 used: prepared on the released install, checked on the upgraded one.
local hash = require("hash")
local json = require("json")
local security = require("security")
local sql = require("sql")
local test = require("test")
local time = require("time")
local actors = require("actors")
local fixture = require("fixture")
local migrations = require("migrations")
local scoped = require("scoped")
local steps = require("steps")

local M = {}

type Map = { [string]: any }

M.MIGRATION = "kickside.work.migrations:06_board_table_names"

-- Each board's title says what the migration meets.
local CHANGED, QUIET = "Old names, changed", "Old names"
local BOTH, OTHER = "Old and current names", "Old names, other columns"

local function base(prefix: string, board_id: string): string
    return prefix .. assert(hash.sha256(board_id)):sub(1, 16)
end

local function catalog(db: sql.DB, sqlite: string, postgres: string): { Map }
    return assert(db:query(assert(db:type()) == sql.type.SQLITE and sqlite or postgres, {}))
end

local function run(db: sql.DB, statement: string)
    assert(db:execute(statement, {}))
end

-- indexes lists the names and statements of a table's indexes, as the database holds them.
local function indexes(db: sql.DB, table_name: string): { Map }
    return catalog(db, "SELECT name, sql FROM sqlite_master WHERE type = 'index' AND tbl_name = '" .. table_name .. "' ORDER BY name",
        "SELECT indexname AS name, indexdef AS sql FROM pg_indexes WHERE schemaname = current_schema() AND tablename = '" .. table_name .. "' ORDER BY indexname")
end

local function columns(db: sql.DB, table_name: string): { Map }
    return catalog(db, "SELECT name, type, \"notnull\" AS required, pk FROM pragma_table_info('" .. table_name .. "') ORDER BY name",
        "SELECT column_name AS name, data_type AS type, is_nullable AS required, collation_name AS pk FROM information_schema.columns "
        .. "WHERE table_schema = current_schema() AND table_name = '" .. table_name .. "' ORDER BY column_name")
end

-- shape describes a board's index tables without the part of their names that belongs to the board.
local function shape(db: sql.DB, prefix: string, board_id: string): string
    local name = base(prefix, board_id)
    local out: { Map } = {}
    for _, suffix in ipairs({ "_item", "_set" }) do
        out[#out + 1] = { columns = columns(db, name .. suffix), indexes = indexes(db, name .. suffix) }
    end
    local text = assert(json.encode(out)):gsub(name, "BOARD"):gsub('\\"', "")
    return text
end

-- old_names gives a board's index tables the names of Work 0.1.56.
local function old_names(db: sql.DB, board_id: string)
    local current, old = base("kickside_work_", board_id), base("work_", board_id)
    for _, suffix in ipairs({ "_item", "_set" }) do
        run(db, "ALTER TABLE " .. current .. suffix .. " RENAME TO " .. old .. suffix)
        for _, index in ipairs(indexes(db, old .. suffix)) do
            local name = old .. (index.name :: string):sub(#current + 1):gsub("(_item_f%d+)_desc$", "%1_number_desc")
            if assert(db:type()) == sql.type.POSTGRES then
                run(db, "ALTER INDEX " .. index.name .. " RENAME TO " .. name)
            elseif index.sql then
                run(db, "DROP INDEX " .. index.name)
                run(db, "CREATE INDEX " .. name .. (index.sql :: string):sub(#("CREATE INDEX " .. index.name) + 1))
            end
        end
    end
end

-- waiting counts the stored events the board has not applied.
local function waiting(board: fixture.Handle): integer
    local db = assert(sql.get("app:db"))
    local row = assert(db:query("SELECT applied_seq FROM kickside_work_board WHERE board_id = $1", { board.id }))[1]
    db:release()
    return #steps.events(board, (row.applied_seq :: integer) + 1)
end

function M.prepare()
    local owner = scoped.admin()
    local boards: { [string]: fixture.Handle } = {}
    local items: { string } = {}
    for _, title in ipairs({ CHANGED, QUIET, BOTH, OTHER }) do
        local board = scoped.board(owner, fixture.workflow(fixture.fresh_prefix()))
        assert(board.call("update", { title = title, description = owner.id }))
        for n = 1, 4 do
            local id = steps.create(board, "task", { title = title .. " " .. n, estimate = n, labels = { "old" } })
            if title == CHANGED then items[n] = id end
        end
        boards[title] = board
    end

    local db = assert(sql.get("app:db"))
    for _, board in pairs(boards) do old_names(db, board.id) end
    run(db, "CREATE TABLE " .. base("kickside_work_", boards[BOTH].id) .. "_item (item_id text NOT NULL PRIMARY KEY)")
    run(db, "ALTER TABLE " .. base("work_", boards[OTHER].id) .. "_item ADD COLUMN other text")
    db:release()

    -- The board stores a new item, an edit and a new state without projecting them. A delete reads the index first and stores nothing.
    for _, op in ipairs({
        { op = "create", type = "task", values = { title = "Created meanwhile" } },
        { op = "set", item = items[1], values = { title = "Edited meanwhile", estimate = 40 } },
        { op = "transition", item = items[2], transition = "cancel" },
        { op = "delete", item = items[3] },
    }) do
        local result, err = boards[CHANGED].call("apply", { ops = { op } })
        if op.op == "delete" then
            test.is_nil(result)
            test.eq(assert(err):kind(), errors.CONFLICT)
            test.eq(err:details().code, "head_changed")
        else
            assert(result, steps.detail(err))
            test.is_true(result.applied)
            test.not_nil(result.seq)
            test.eq(type(result.token), "string")
            test.is_nil(result.as_of)
            local outcome = result.outcomes[1]
            test.eq(outcome.status, "applied")
            test.is_nil(outcome.item)
            test.is_nil(outcome.key)
            test.is_nil(outcome.version)
        end
    end
    test.eq(waiting(boards[CHANGED]), 3)
end

-- held opens a board of the released install as its owner.
function M.held(title: string): fixture.Handle
    local db = assert(sql.get("app:db"))
    local rows = assert(db:query([[SELECT m.board_id, m.description, b.key_prefix FROM kickside_work_board_meta m
        JOIN kickside_work_board b ON b.board_id = m.board_id WHERE m.title = $1]], { title }))
    db:release()
    test.eq(#rows, 1)
    local id, user = rows[1].board_id :: string, rows[1].description :: string
    local owner = assert(security.new_actor(user, { user_id = user, status = "active", security_groups = { actors.MEMBERS, actors.ADMIN } }))
    local executor = actors.executor(owner, actors.scope(owner))
    return { id = id, prefix = rows[1].key_prefix :: string, actor = owner, executor = executor,
        call = function(op: string, request: unknown): (unknown, error?)
            return executor:call("app:work_call", { op = op, board_id = id, request = request })
        end }
end

local function by_key(board: fixture.Handle, number: integer): Map
    return steps.call(board, "get", { item = { key = board.prefix .. "-" .. number } }).item
end

-- agrees compares the board's index rows, list and count with its items.
local function agrees(board: fixture.Handle, live: integer)
    local db = assert(sql.get("app:db"))
    local fields = "item_id, type, state, category, life, version, updated_seq, number, rank"
    local rows = assert(db:query("SELECT " .. fields .. " FROM kickside_work_item WHERE board_id = $1 ORDER BY number", { board.id }))
    local indexed = assert(db:query("SELECT " .. fields .. " FROM " .. base("kickside_work_", board.id) .. "_item ORDER BY number", {}))
    db:release()
    test.eq(json.encode(indexed), json.encode(rows))
    local expected: { [string]: Map } = {}
    local total = 0
    for _, row in ipairs(rows) do
        if row.life == "live" then expected[row.item_id] = row; total = total + 1 end
    end
    test.eq(total, live)
    local listed = steps.call(board, "query", {}).items
    test.eq(#listed, live)
    for _, item in ipairs(listed) do test.eq(item.state, assert(expected[item.id]).state) end
    test.eq(steps.call(board, "count", {}).total, live)
end

local function edits(board: fixture.Handle, live: integer)
    local first = by_key(board, 1).id
    test.eq(steps.one(board, { op = "set", item = first, values = { title = "Edited after", estimate = 90, labels = { "new" } } }).status, "applied")
    steps.create(board, "task", { title = "Created after", estimate = 91 })
    agrees(board, live + 1)
end

local function tables(db: sql.DB, board: fixture.Handle): string
    local rows = catalog(db, "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name",
        "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() ORDER BY table_name")
    local token, out = base("", board.id), {}
    for _, row in ipairs(rows) do
        if (row.name :: string):find(token, 1, true) then out[#out + 1] = (row.name :: string):gsub(token, "") end
    end
    table.sort(out)
    return table.concat(out, " ")
end

function M.verify()
    local db = assert(sql.get("app:db"))
    local changed, quiet, both, other = M.held(CHANGED), M.held(QUIET), M.held(BOTH), M.held(OTHER)

    -- A board of today with the same schema gives the expected columns and index names.
    local today = fixture.workflow_board()
    local expected = shape(db, "kickside_work_", today.id)
    test.eq(shape(db, "kickside_work_", changed.id), expected)
    test.eq(shape(db, "kickside_work_", quiet.id), expected)
    test.eq(tables(db, changed), "kickside_work__item kickside_work__set")
    test.eq(tables(db, both), "kickside_work__item work__item work__set")
    test.eq(tables(db, other), "work__item work__set")

    db:release()

    assert(steps.await_projection(changed, "kickside.work:board_model", nil, time.now():add(60 * time.SECOND)))
    test.eq(waiting(changed), 0)
    agrees(quiet, 4)
    edits(quiet, 4)
    agrees(changed, 5)
    test.eq(by_key(changed, 1).values.title, "Edited meanwhile")
    test.eq(by_key(changed, 2).state, "canceled")
    test.eq(by_key(changed, 5).values.title, "Created meanwhile")
    edits(changed, 5)
    test.eq(steps.one(changed, { op = "delete", item = by_key(changed, 3).id }).status, "applied")
    agrees(changed, 5)

    -- A schema change drops and adds columns with their indexes.
    local declaration = fixture.workflow(changed.prefix)
    for _, field in ipairs(declaration.fields :: { Map }) do
        if field.code == "estimate" then field.index = nil end
        if field.code == "note" then field.index = "key" end
    end
    steps.call(changed, "apply_schema", { declaration = declaration })

    -- The next run repairs what it left alone and keeps what it repaired.
    db = assert(sql.get("app:db"))
    local kept = shape(db, "kickside_work_", quiet.id)
    run(db, "DROP TABLE " .. base("kickside_work_", both.id) .. "_item")
    run(db, "ALTER TABLE " .. base("work_", other.id) .. "_item DROP COLUMN other")
    db:release()
    for _, direction in ipairs({ "rollback", "run" }) do
        local runner = migrations.setup("app:db")
        local result = runner[direction](runner, { allowed_ids = { M.MIGRATION } })
        test.eq(result.status, "complete", result.error)
    end
    db = assert(sql.get("app:db"))
    test.eq(shape(db, "kickside_work_", quiet.id), kept)
    for _, board in ipairs({ both, other }) do test.eq(shape(db, "kickside_work_", board.id), expected) end
    db:release()
    for _, board in ipairs({ both, other }) do edits(board, 4) end
end

return M
