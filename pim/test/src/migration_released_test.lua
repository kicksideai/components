-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Upgrades tables that a published release created. app.released holds the migration texts of those releases.
local test = require("test")
local database = require("database")
local funcs = require("funcs")
local sql = require("sql")
local json = require("json")
local events = require("events")
local channel = require("channel")
local time = require("time")

local CATALOG = "10000000-0000-4000-8000-000000000001"
local VERSIONS = "kickside.pim.migrations:05_released_tables"

local function up(id)
    local result = assert(funcs.call(id, { database_id = "app:migration_db", id = id, direction = "up" }))
    local migration = result.migrations and result.migrations[1]
    test.eq(result.status, "complete", id .. " " .. tostring(result.error or (migration and migration.error)))
    test.eq(result.applied, 1, id)
end

local function rows(db, statement, params) return assert(db:query(statement, params or {})) end
local function run(db, statement, params) assert(db:execute(statement, params or {})) end

-- The tables, columns and indexes of the PIM schema, without the order of the columns.
local function shape(db)
    local out = {}
    if db:type() == "postgres" then
        for _, c in ipairs(rows(db, [[SELECT table_name, column_name, data_type, is_nullable, column_default FROM information_schema.columns
            WHERE table_schema = current_schema() AND table_name LIKE 'kickside_pim_%']])) do
            out[#out + 1] = table.concat({ c.table_name, c.column_name, c.data_type, c.is_nullable, tostring(c.column_default) }, " ")
        end
        for _, i in ipairs(rows(db, "SELECT indexdef FROM pg_indexes WHERE schemaname = current_schema() AND tablename LIKE 'kickside_pim_%'")) do
            out[#out + 1] = i.indexdef
        end
    else
        for _, t in ipairs(rows(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name LIKE 'kickside_pim_%'")) do
            for _, c in ipairs(rows(db, 'SELECT name, type, "notnull" AS required, dflt_value, pk FROM pragma_table_info($1)', { t.name })) do
                out[#out + 1] = table.concat({ t.name, c.name, c.type, tostring(c.required), tostring(c.dflt_value), tostring(c.pk) }, " ")
            end
        end
        for _, i in ipairs(rows(db, "SELECT sql FROM sqlite_master WHERE type = 'index' AND name LIKE 'kickside_pim_%' AND sql IS NOT NULL")) do
            out[#out + 1] = i.sql:gsub("%s+", " "):gsub(" ?([(),]) ?", "%1")
        end
    end
    table.sort(out)
    return out
end

-- same compares two shapes and names the first line that differs.
local function same(actual, expected)
    for i = 1, math.max(#actual, #expected) do test.eq(actual[i], expected[i]) end
end

-- Every row of every PIM table.
local function contents(db)
    local names = db:type() == "postgres"
        and rows(db, "SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name LIKE 'kickside_pim_%' ORDER BY 1")
        or rows(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name LIKE 'kickside_pim_%' ORDER BY 1")
    local out = {}
    for _, t in ipairs(names) do out[#out + 1] = t.name .. json.encode(rows(db, "SELECT * FROM " .. t.name)) end
    return table.concat(out, "\n")
end

local function clear(db)
    if db:type() == "postgres" then
        run(db, "DROP SCHEMA IF EXISTS pim_migration CASCADE")
    else
        for _, t in ipairs(rows(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")) do
            run(db, "DROP TABLE " .. t.name)
        end
    end
end

-- schema(body) runs body on an empty migration schema.
local function schema(body)
    local live = assert(database.open())
    local postgres = live:type() == "postgres"
    if postgres then
        clear(live)
        run(live, "CREATE SCHEMA pim_migration")
    end
    assert(live:release())
    local db = assert(sql.get("app:migration_db"))
    if not postgres then clear(db) end
    body(db, function(...)
        assert(db:release())
        for _, id in ipairs({ ... }) do up(id) end
        db = assert(sql.get("app:migration_db"))
        return db
    end)
    if not postgres then clear(db) end
    assert(db:release())
    if postgres then
        live = assert(database.open())
        clear(live)
        assert(live:release())
    end
end

-- warnings(body) runs body and returns what PIM warns about until the log is quiet for a moment.
local function warnings(body)
    local subscription = assert(events.subscribe("logs", "logs.entry"))
    local logs = subscription:channel()
    body()
    local out = {}
    local quiet = time.after("1s")
    while true do
        local selected = channel.select({ logs:case_receive(), quiet:case_receive() })
        if selected.channel ~= logs then break end
        local message = selected.value.data.entry.message
        if message:find("^PIM cannot") then out[#out + 1] = message end
    end
    assert(subscription:close())
    return out
end

local PUBLISHED = { "kickside.pim.migrations:02_import_expiry", "kickside.pim.migrations:03_merge_authority",
    "kickside.pim.migrations:04_release_authority" }

local function seed(db)
    run(db, [[INSERT INTO kickside_pim_catalog (catalog_id, generation, compiled, digest, layout_digest, item_table, applied_seq,
        product_count, item_count, trashed_count, tombstone_floor_seq, created_at, updated_at)
        VALUES ($1, 1, '{}', 'd', 'l', 'i', 20, 2, 2, 0, 0, 'then', 'then')]], { CATALOG })
    for _, id in ipairs({ "released", "plain" }) do
        run(db, [[INSERT INTO kickside_pim_product (catalog_id, product_id, sku, root_id, family, level, is_item, state, status, version,
            document, source_seq, created_seq, updated_seq) VALUES ($1, $2, $2, $2, 'f', 0, 1, 'live', 'active', 3, '{"kept":true}', '{}', 1, 1)]],
            { CATALOG, id })
    end
    run(db, [[INSERT INTO kickside_pim_proposal (catalog_id, proposal_id, origin, items, base, generation, status, created_by, created_at)
        VALUES ($1, 'waiting', '{}', '[]', '{}', 1, 'pending', 'someone', 'then')]], { CATALOG })
end

-- The history of the seeded catalog: two releases and a withdrawal of one product, and two requests for its model.
local function history(db)
    for seq, row in ipairs({ { "schema", "schema" }, { "p:released", "created" }, { "p:plain", "created" }, { "p:released", "released" },
        { "p:released", "set" }, { "p:released", "withdrawn" }, { "p:released", "released" }, { "p:released", "release_requested" },
        { "p:released", "release_requested" } }) do
        run(db, "INSERT INTO kickside_pim_change (catalog_id, seq, n, subject, kind, actor, at) VALUES ($1, $2, 1, $3, $4, 'someone', 'then')",
            { CATALOG, seq, row[1], row[2] })
    end
end

local function today()
    local expected
    schema(function(_, migrate)
        local db = migrate("kickside.pim.migrations:01_catalog", table.unpack(PUBLISHED))
        expected = shape(db)
    end)
    return expected
end

local function define()
    test.describe("tables of a published release", function()
        for _, start in ipairs({
            { name = "0.1.32", ids = { "app.released:catalog_0_1_32" } },
            { name = "0.1.32 updated through 0.2.0", ids = { "app.released:catalog_0_1_32", "app.released:lineage_0_2_0" } },
            { name = "0.2.0", ids = { "app.released:catalog_0_2_0", "app.released:lineage_0_2_0" } },
            { name = "0.2.0 without its second migration", ids = { "app.released:catalog_0_2_0" } },
        }) do
            test.it("gives a database of " .. start.name .. " the tables of a new one and keeps its rows", function()
                local expected = today()
                schema(function(_, migrate)
                    local db = migrate(table.unpack(start.ids))
                    seed(db)
                    history(db)
                    db = migrate(table.unpack(PUBLISHED))
                    db = migrate(VERSIONS)
                    same(shape(db), expected)
                    test.eq(rows(db, "SELECT document FROM kickside_pim_product WHERE product_id = 'released'")[1].document, '{"kept":true}')
                    test.eq(#rows(db, "SELECT product_id FROM kickside_pim_product"), 2)
                    test.eq(rows(db, "SELECT applied_seq FROM kickside_pim_catalog")[1].applied_seq, 20)
                    test.eq(rows(db, "SELECT status FROM kickside_pim_proposal")[1].status, "pending")
                end)
            end)
        end

        test.it("counts the versions of 0.1.32 products from change history", function()
            schema(function(_, migrate)
                local db = migrate("app.released:catalog_0_1_32")
                seed(db)
                history(db)
                db = migrate(table.unpack(PUBLISHED))
                db = migrate(VERSIONS)
                local products = rows(db, "SELECT product_id, version, release_version, model_release_version FROM kickside_pim_product ORDER BY product_id")
                test.eq(products[1].product_id, "plain")
                test.eq(products[1].release_version, 0)
                test.eq(products[1].model_release_version, 0)
                test.eq(products[2].version, 3)
                test.eq(products[2].release_version, 3)
                test.eq(products[2].model_release_version, 2)
                local catalog = rows(db, "SELECT plugins_version, assets_reap_version, terms_version, term_labels_version FROM kickside_pim_catalog")[1]
                for _, column in ipairs({ "plugins_version", "assets_reap_version", "terms_version", "term_labels_version" }) do test.eq(catalog[column], 0, column) end
                test.eq(rows(db, "SELECT version FROM kickside_pim_proposal")[1].version, 0)
            end)
        end)

        test.it("changes nothing on a new database", function()
            schema(function(_, migrate)
                local db = migrate("kickside.pim.migrations:01_catalog", table.unpack(PUBLISHED))
                seed(db)
                history(db)
                local before, data = shape(db), contents(db)
                local logged = warnings(function() db = migrate(VERSIONS) end)
                test.eq(#logged, 0)
                same(shape(db), before)
                test.eq(contents(db), data)
            end)
        end)

        test.it("changes nothing on tables it does not know and finishes", function()
            schema(function(_, migrate)
                local db = migrate("app.released:catalog_0_1_28")
                seed(db)
                history(db)
                local before, data = shape(db), contents(db)
                local logged = warnings(function() db = migrate(VERSIONS) end)
                test.eq(#logged, 1)
                test.is_true(logged[1]:find("from 0.1.29 on", 1, true) ~= nil, logged[1])
                same(shape(db), before)
                test.eq(contents(db), data)
            end)
        end)

        test.it("changes nothing when change history has expired", function()
            schema(function(_, migrate)
                local db = migrate("app.released:catalog_0_1_32", table.unpack(PUBLISHED))
                seed(db)
                history(db)
                run(db, "DELETE FROM kickside_pim_change WHERE seq < 5")
                local before, data = shape(db), contents(db)
                local logged = warnings(function() db = migrate(VERSIONS) end)
                test.eq(#logged, 1)
                test.is_true(logged[1]:find("has already expired", 1, true) ~= nil, logged[1])
                same(shape(db), before)
                test.eq(contents(db), data)
            end)
        end)

        test.it("changes nothing when one known column more is missing", function()
            schema(function(_, migrate)
                local db = migrate("app.released:catalog_0_1_32", table.unpack(PUBLISHED))
                run(db, "ALTER TABLE kickside_pim_term DROP COLUMN labels")
                local before = shape(db)
                local logged = warnings(function() db = migrate(VERSIONS) end)
                test.eq(#logged, 1)
                test.is_true(logged[1]:find("from 0.1.29 on", 1, true) ~= nil, logged[1])
                same(shape(db), before)
            end)
        end)
    end)
end
return { run = test.run_cases(define) }
