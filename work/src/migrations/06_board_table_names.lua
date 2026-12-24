-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Boards created by Work 0.1.56 or older hold their index tables as work_<hash>_item and work_<hash>_set. This gives
-- the tables and their indexes the names Work reads. The names are written out here and stay as released.
local hash = require("hash")
local json = require("json")
local logger = require("logger"):named("kickside.work.migrations")

local ITEM = { "item_id", "type", "state", "category", "path", "rank", "number", "life", "version", "created_seq", "updated_seq",
    "created_at", "updated_at" }
local SET = { "item_id", "col", "value_key" }
local NAME_LIMIT = 63

local CATALOG = {
    sqlite = {
        tables = "SELECT name FROM sqlite_master WHERE type = 'table'",
        columns = "SELECT name FROM pragma_table_info('%s')",
        indexes = "SELECT name, sql FROM sqlite_master WHERE type = 'index' AND sql IS NOT NULL AND tbl_name = '%s'",
    },
    postgres = {
        tables = "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema()",
        columns = "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = '%s'",
        indexes = "SELECT indexname AS name FROM pg_indexes WHERE schemaname = current_schema() AND tablename = '%s'",
    },
}

local function check(value, err)
    if err then error(errors.wrap(err, "Work board table rename failed")) end
    return value
end

local function names(db, statement)
    local out = {}
    for _, row in ipairs(check(db:query(statement))) do out[row.name] = true end
    return out
end

local function same(columns, expected)
    local count = 0
    for _ in pairs(columns) do count = count + 1 end
    for _, name in ipairs(expected) do
        if not columns[name] then return false end
    end
    return count == #expected
end

-- item_columns lists the columns the stored layout gives the item table.
local function item_columns(stored)
    local layout = type(stored) == "string" and json.decode(stored) or nil
    if type(layout) ~= "table" or type(layout.columns) ~= "table" then return nil end
    local out = { table.unpack(ITEM) }
    for _, column in ipairs(layout.columns) do out[#out + 1] = column.column end
    return out
end

-- renames pairs every index of the old table with its current name; a descending index drops the number suffix.
local function renames(db, engine, table_name, old, new)
    local out = {}
    for _, index in ipairs(check(db:query(CATALOG[engine].indexes:format(table_name)))) do
        if index.name:sub(1, #old) == old then
            local name = new .. index.name:sub(#old + 1):gsub("_number_desc$", "_desc")
            if #name > NAME_LIMIT then return nil end
            out[#out + 1] = { from = index.name, to = name }
        end
    end
    return out
end

local function rename(db, engine, from, to, indexes)
    check(db:execute("ALTER TABLE " .. from .. " RENAME TO " .. to))
    if engine == "postgres" then
        for _, index in ipairs(indexes) do check(db:execute("ALTER INDEX " .. index.from .. " RENAME TO " .. index.to)) end
        return
    end
    -- SQLite has no index rename; the catalog holds each statement with the new table name.
    local statements = {}
    for _, row in ipairs(check(db:query(CATALOG.sqlite.indexes:format(to)))) do statements[row.name] = row.sql end
    for _, index in ipairs(indexes) do
        local head = "CREATE INDEX " .. index.from
        check(db:execute("DROP INDEX " .. index.from))
        check(db:execute("CREATE INDEX " .. index.to .. statements[index.from]:sub(#head + 1)))
    end
end

local function move(db, engine, tables, board)
    local token = check(hash.sha256(board.board_id)):sub(1, 16)
    local old, new = "work_" .. token, "kickside_work_" .. token
    local item, set = tables[old .. "_item"], tables[old .. "_set"]
    if not item and not set then return end
    local expected = item_columns(board.layout)
    local movable = item and set and expected and not tables[new .. "_item"] and not tables[new .. "_set"]
        and same(names(db, CATALOG[engine].columns:format(old .. "_item")), expected)
        and same(names(db, CATALOG[engine].columns:format(old .. "_set")), SET)
    local item_indexes = movable and renames(db, engine, old .. "_item", old, new)
    local set_indexes = item_indexes and renames(db, engine, old .. "_set", old, new)
    if not set_indexes then
        logger:warn("Work board keeps its old index tables: their shape is not the released one or both sets exist",
            { board_id = board.board_id, tables = old })
        return
    end
    rename(db, engine, old .. "_item", new .. "_item", item_indexes)
    rename(db, engine, old .. "_set", new .. "_set", set_indexes)
end

local function configure(engine)
    up(function(db)
        local tables, held = names(db, CATALOG[engine].tables), false
        for name in pairs(tables) do held = held or name:match("^work_%x+_item$") ~= nil or name:match("^work_%x+_set$") ~= nil end
        if not held then return end
        for _, board in ipairs(check(db:query("SELECT board_id, layout FROM kickside_work_board ORDER BY board_id"))) do
            move(db, engine, tables, board)
        end
    end)
    -- Every released version from 0.1.57 on reads the current names, so a rollback keeps them.
    down(function() end)
end

return require("migration").define(function()
    migration("06 board table names", function()
        database("postgres", function() configure("postgres") end)
        database("sqlite", function() configure("sqlite") end)
    end)
end)
