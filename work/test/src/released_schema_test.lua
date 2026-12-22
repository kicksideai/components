-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Every database a released Work created ends with the tables of a new install once the later migrations ran.
local funcs = require("funcs")
local registry = require("registry")
local sql = require("sql")
local test = require("test")

type Map = { [string]: any }

local DB, SCHEMA = "app:released_db", "work_released"
local CURRENT = "kickside.work.migrations:"

local function released(version: string, names: { string }): { string }
    local out: { string } = {}
    for _, name in ipairs(names) do out[#out + 1] = "app.released:v0_1_" .. version .. "_" .. name end
    return out
end

-- Releases that are not listed hold the same migrations as one of these.
local SETS: { { name: string, migrations: { string } } } = {
    { name = "0.1.30 to 0.1.50", migrations = released("55", { "01_work", "02_board_ui_app", "03_move_alias_indexes" }) },
    { name = "0.1.51", migrations = released("55", { "01_work", "02_board_ui_app", "03_move_alias_indexes", "04_plugin_attachments" }) },
    { name = "0.1.52 to 0.1.55", migrations = released("55",
        { "01_work", "02_board_ui_app", "03_move_alias_indexes", "04_plugin_attachments", "05_snapshot_seq" }) },
    { name = "0.1.56", migrations = released("56", { "01_work" }) },
}

local function with_db(id: string, run: (sql.DB, boolean) -> any): any
    local db = assert(sql.get(id))
    local out = run(db, assert(db:type()) == sql.type.SQLITE)
    db:release()
    return out
end

local function query(db: sql.DB, statement: string): { Map }
    return assert(db:query(statement, {}))
end

local function execute(db: sql.DB, statement: string)
    assert(db:execute(statement, {}))
end

local function empty()
    local sqlite = with_db(DB, function(db: sql.DB, sqlite: boolean): any
        if sqlite then
            for _, row in ipairs(query(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")) do
                execute(db, 'DROP TABLE "' .. row.name .. '"')
            end
        end
        return sqlite
    end)
    if sqlite then return end
    with_db("app:db", function(db: sql.DB): any
        execute(db, "DROP SCHEMA IF EXISTS " .. SCHEMA .. " CASCADE")
        execute(db, "CREATE SCHEMA " .. SCHEMA)
        -- The migration library looks for its ledger in the public schema only.
        execute(db, "CREATE TABLE " .. SCHEMA .. "._migrations (id VARCHAR(512) PRIMARY KEY, applied_at TIMESTAMP NOT NULL DEFAULT NOW(), description TEXT)")
        return nil
    end)
end

local function migrate(ids: { string })
    for _, id in ipairs(ids) do
        local result = assert(funcs.new():call(id, { database_id = DB, direction = "up", id = id })) :: Map
        test.eq(result.status, "complete", id .. ": " .. tostring(result.error))
        test.eq(result.applied, 1, id)
    end
end

-- current lists the installed migrations in the order the platform applies them; later ones without first.
local function current(first: boolean): { string }
    local entries = assert(registry.find({ [".kind"] = "function.lua", ["meta.type"] = "migration" }))
    local found: { Map } = {}
    for _, entry in ipairs(entries) do
        local id = entry.id :: string
        if id:sub(1, #CURRENT) == CURRENT and (first or id ~= CURRENT .. "01_work") then found[#found + 1] = entry end
    end
    table.sort(found, function(a: Map, b: Map): boolean return a.meta.timestamp < b.meta.timestamp end)
    local ids: { string } = {}
    for _, entry in ipairs(found) do ids[#ids + 1] = entry.id end
    return ids
end

local function plain(statement: string): string
    return (statement:gsub("%s+", ""):gsub('"', ""):lower())
end

-- shape maps every column, constraint and index to its definition.
local function shape(): { [string]: string }
    return with_db(DB, function(db: sql.DB, sqlite: boolean): any
        local out: { [string]: string } = {}
        if sqlite then
            for _, row in ipairs(query(db, "SELECT type, name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name LIKE 'kickside_work%'")) do
                local text = row.sql :: string
                if row.type == "table" then
                    for _, column in ipairs(query(db, "SELECT name, type, \"notnull\" AS required, dflt_value, pk FROM pragma_table_info('" .. row.name .. "')")) do
                        out[row.name .. " " .. column.name] = table.concat({ column.type, tostring(column.required),
                            tostring(column.dflt_value), tostring(column.pk) }, " ")
                    end
                    local checks: { string } = { text:find("STRICT%s*$") and "strict" or "" }
                    for check in text:gmatch("CHECK%s*(%b())") do checks[#checks + 1] = plain(check) end
                    table.sort(checks)
                    out[row.name .. " check"] = table.concat(checks, " ")
                else
                    out["index " .. row.name] = plain(text)
                end
            end
            return out
        end
        for _, row in ipairs(query(db, [[SELECT c.relname || ' ' || a.attname AS name, format_type(a.atttypid, a.atttypmod) || ' ' || a.attnotnull::text
                || ' ' || COALESCE(l.collname, '') || ' ' || COALESCE(pg_get_expr(d.adbin, d.adrelid), '') AS shape
            FROM pg_attribute a JOIN pg_class c ON c.oid = a.attrelid AND c.relkind = 'r' AND c.relnamespace = current_schema()::regnamespace
            LEFT JOIN pg_attrdef d ON d.adrelid = a.attrelid AND d.adnum = a.attnum LEFT JOIN pg_collation l ON l.oid = a.attcollation
            WHERE a.attnum > 0 AND NOT a.attisdropped AND c.relname LIKE 'kickside_work%'
            UNION ALL SELECT 'constraint ' || conname, pg_get_constraintdef(oid) FROM pg_constraint WHERE connamespace = current_schema()::regnamespace
                AND conrelid::regclass::text LIKE 'kickside_work%'
            UNION ALL SELECT 'index ' || indexname, indexdef FROM pg_indexes WHERE schemaname = current_schema() AND tablename LIKE 'kickside_work%']])) do
            out[row.name] = row.shape
        end
        return out
    end) :: { [string]: string }
end

local function differences(held: { [string]: string }, expected: { [string]: string }): string
    local names: { [string]: boolean } = {}
    for name in pairs(held) do names[name] = true end
    for name in pairs(expected) do names[name] = true end
    local out: { string } = {}
    for name in pairs(names) do
        if held[name] ~= expected[name] then
            out[#out + 1] = name .. ": " .. tostring(held[name]) .. " instead of " .. tostring(expected[name])
        end
    end
    table.sort(out)
    return table.concat(out, "\n")
end

local function define()
    test.describe("released Work databases", function()
        local fresh: { [string]: string } = {}

        test.it("creates the tables of a new install", function()
            empty()
            migrate(current(true))
            fresh = shape()
            test.not_nil(fresh["index kickside_work_plugin_cleanup"])
        end)

        for _, set in ipairs(SETS) do
            test.it("gives a database of Work " .. set.name .. " the tables of a new install", function()
                empty()
                migrate(set.migrations)
                migrate(current(false))
                test.eq(differences(shape(), fresh), "")
            end)
        end

        test.it("keeps a table part of an unknown shape and repairs the others", function()
            empty()
            migrate(SETS[3].migrations)
            with_db(DB, function(db: sql.DB): any
                execute(db, "DROP INDEX kickside_work_item_expiry")
                execute(db, "CREATE INDEX kickside_work_item_expiry ON kickside_work_item (board_id, life)")
                return nil
            end)
            migrate(current(false))
            local held = shape()
            test.contains(held["index kickside_work_item_expiry"]:gsub("%s", ""), "(board_id,life)")
            held["index kickside_work_item_expiry"] = fresh["index kickside_work_item_expiry"]
            test.eq(differences(held, fresh), "")
        end)

        test.it("completes on a database without the tables", function()
            empty()
            migrate({ CURRENT .. "07_released_shapes" })
            test.is_nil(next(shape()))
        end)
    end)
end

return { run = test.run_cases(define) }
