-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local database_shape = require("database_shape")
local registry = require("registry")
local database = require("database")
local funcs = require("funcs")
local sql = require("sql")
local time = require("time")
local release_job_repo = require("release_job_repo")
local maintenance_repo = require("maintenance_repo")

local INITIAL = "kickside.pim.migrations:01_catalog"
local IMPORT_EXPIRY = "kickside.pim.migrations:02_import_expiry"

local function migrate(id, direction, applied)
    local result = assert(funcs.call(id, { database_id = "app:migration_db", id = id, direction = direction }))
    local migration = result.migrations and result.migrations[1]
    test.eq(result.status, "complete", tostring(result.error or (migration and migration.error)))
    test.eq(result.applied, applied)
end

local function lineage_column(db)
    local statement = db:type() == "postgres" and [[SELECT column_name AS name FROM information_schema.columns
        WHERE table_schema = current_schema() AND table_name = 'kickside_pim_release_job' AND column_name = 'lineage']]
        or "SELECT name FROM pragma_table_info('kickside_pim_release_job') WHERE name = 'lineage'"
    return #assert(db:query(statement, {})) == 1
end

local function indexes_stale_jobs(db)
    local statement = db:type() == "postgres" and [[SELECT indexdef AS definition FROM pg_indexes
        WHERE schemaname = current_schema() AND indexname = 'kickside_pim_release_job_abandoned']]
        or "SELECT sql AS definition FROM sqlite_master WHERE type = 'index' AND name = 'kickside_pim_release_job_abandoned'"
    local rows = assert(db:query(statement, {}))
    test.eq(#rows, 1)
    local definition = rows[1].definition
    test.not_nil(definition:find("'failed'", 1, true))
    test.not_nil(definition:find("'cancelled'", 1, true))
    return definition:find("'stale'", 1, true) ~= nil
end

local function exercise_release_jobs(db)
    local request = assert(release_job_repo.get(db, "catalog", "existing"))
    test.eq(request.version, 4)
    test.eq(request.job_id, "migration-job")
    test.eq(request.status, "queued")
    test.eq(request.after_product, "saved-page")
    test.is_nil(next(request.lineage))
    test.eq(assert(db:query("SELECT lineage FROM kickside_pim_release_job WHERE request_id = 'existing'", {}))[1].lineage, "{}")

    test.is_true(assert(release_job_repo.advance(db, "catalog", "existing", "saved-page", "next-page")))
    local advanced, err = release_job_repo.advance(db, "catalog", "existing", "saved-page", "wrong-page")
    test.is_nil(err, tostring(err))
    test.is_false(advanced)
    test.is_true(assert(release_job_repo.finish(db, "catalog", "existing", "next-page", "stale")))
    local finished = assert(release_job_repo.get(db, "catalog", "existing"))
    test.eq(finished.status, "stale")
    test.eq(finished.after_product, "next-page")

    assert(release_job_repo.insert(db, "catalog", { request_id = "unversioned-lineage", product_id = "model",
        version = 4, root = true, identity = {} }, "replayed-job"))
    local replayed = assert(release_job_repo.get(db, "catalog", "unversioned-lineage"))
    test.is_nil(next(replayed.lineage))
    test.is_true(assert(release_job_repo.finish(db, "catalog", "unversioned-lineage", "", "done")))

    local pruned = assert(maintenance_repo.prune_class(db, "catalog", "release_abandoned", "2001-01-01T00:00:00Z", 10))
    test.eq(pruned.removed, 1)
    local remaining = assert(db:query("SELECT request_id, status FROM kickside_pim_release_job", {}))
    test.eq(#remaining, 1)
    test.eq(remaining[1].request_id, "unversioned-lineage")
    test.eq(remaining[1].status, "done")
end

local function define()
    test.describe("initial catalog schema", function()
        test.it("registers the initial migration and targets the application database for every PIM migration", function()
            local entries = assert(registry.find({ ["meta.type"] = "migration" }))
            local found_initial = false
            for _, entry in ipairs(entries) do
                local id = tostring(entry.id)
                if id:match("^kickside%.pim%.migrations:") then
                    test.eq(entry.meta.target_db, "app:db", id)
                    if id == INITIAL then found_initial = true end
                end
            end
            test.eq(found_initial, true, INITIAL)
        end)
        test.it("creates the complete catalog schema in the initial migration", function()
            local live = assert(database.open())
            local dialect = live:type()
            if dialect == "postgres" then assert(live:execute("CREATE SCHEMA pim_migration")) end
            assert(live:release())

            migrate(INITIAL, "up", 1)

            local db = assert(sql.get("app:migration_db"))
            for _, name in ipairs({ "merge", "release_job", "schema_work", "retention", "asset" }) do
                local exists, err = database_shape.table_exists(db, dialect, "kickside_pim_" .. name)
                test.is_nil(err, tostring(err))
                test.is_true(exists, name)
            end
            local cleanup_exists, cleanup_err = database_shape.table_exists(db, dialect, "kickside_pim_cleanup")
            test.is_nil(cleanup_err, tostring(cleanup_err))
            test.is_false(cleanup_exists)
            local rows = assert(db:query("SELECT owner_id FROM kickside_pim_retention", {}))
            test.eq(#rows, 0)
            test.is_true(lineage_column(db))
            test.is_true(indexes_stale_jobs(db))
            assert(db:execute([[INSERT INTO kickside_pim_release_job
                (catalog_id, request_id, model_id, version, root, identity, job_id, created_at, after_product, status)
                VALUES ('catalog', 'existing', 'model', 4, 1, '{}', 'migration-job', '2000-01-01T00:00:00Z', 'saved-page', 'queued')]]))
            assert(db:release())

            migrate(INITIAL, "up", 0)
            db = assert(sql.get("app:migration_db"))
            exercise_release_jobs(db)
            assert(db:release())

            migrate(INITIAL, "down", 1)
            db = assert(sql.get("app:migration_db"))
            local exists, err = database_shape.table_exists(db, dialect, "kickside_pim_release_job")
            test.is_nil(err, tostring(err))
            test.is_false(exists)
            assert(db:release())
            if dialect == "postgres" then
                live = assert(database.open())
                assert(live:execute("DROP SCHEMA pim_migration CASCADE"))
                assert(live:release())
            end
        end)
        test.it("creates the release lineage column and index on a fresh boot", function()
            local db = assert(database.open())
            local rows = assert(db:query("SELECT id FROM _migrations WHERE id = $1", { INITIAL }))
            test.eq(#rows, 1)
            test.is_true(lineage_column(db))
            test.is_true(indexes_stale_jobs(db))
            assert(db:release())
        end)
        test.it("gives existing unfinished imports a resume window on upgrade", function()
            local live = assert(database.open())
            local postgres = live:type() == "postgres"
            if postgres then assert(live:execute("CREATE SCHEMA pim_migration")) end
            assert(live:release())
            migrate(INITIAL, "up", 1)
            local db = assert(sql.get("app:migration_db"))
            assert(db:execute([[INSERT INTO kickside_pim_import_work
                (catalog_id, request_id, position, done) VALUES ('active', 'a', '{}', 0), ('complete', 'c', '{}', 1)]]))
            assert(db:release())
            local before = time.now():unix_nano() // 1000000
            migrate(IMPORT_EXPIRY, "up", 1)
            db = assert(sql.get("app:migration_db"))
            local rows = assert(db:query([[SELECT catalog_id, expires_at FROM kickside_pim_import_work
                WHERE expires_at IS NOT NULL ORDER BY catalog_id]]))
            assert(db:release())
            test.eq(#rows, 1)
            test.eq(rows[1].catalog_id, "active")
            test.is_true(tonumber(rows[1].expires_at) >= before + 180 * 86400000)
            if postgres then
                live = assert(database.open())
                assert(live:execute("DROP SCHEMA pim_migration CASCADE"))
                assert(live:release())
            end
        end)
        test.it("accepts release request events without lineage pins", function()
            local schema = assert(registry.get("kickside.pim.events:model.release_requested")).data.schema
            test.not_nil(schema.properties.lineage)
            test.eq(table.concat(schema.required, ","), "request_id,product_id,version,root,identity")
        end)
        test.it("requires a captured generation in proposal storage", function()
            local db = assert(database.open())
            local statement = db:type() == "postgres" and
                "SELECT column_name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'kickside_pim_proposal' AND column_name = 'generation' AND is_nullable = 'NO'" or
                "SELECT name FROM pragma_table_info('kickside_pim_proposal') WHERE name = 'generation' AND \"notnull\" = 1"
            local rows = assert(db:query(statement, {}))
            assert(db:release())
            test.eq(#rows, 1)
        end)
        test.it("indexes retired product eligibility by catalog, state and time", function()
            local db = assert(database.open())
            local statement = db:type() == "postgres" and
                "SELECT indexdef AS definition FROM pg_indexes WHERE indexname='kickside_pim_product_retention'" or
                "SELECT sql AS definition FROM sqlite_master WHERE type='index' AND name='kickside_pim_product_retention'"
            local rows = assert(db:query(statement, {}))
            db:release()
            test.eq(#rows, 1)
            local definition = rows[1].definition
            test.not_nil(definition:find("catalog_id, state, state_at", 1, true))
            test.not_nil(definition:find("state <> 'live'", 1, true))
        end)
        test.it("resumes release jobs from a product cursor without a stored page", function()
            local db = assert(database.open())
            local statement = db:type() == "postgres" and
                "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'kickside_pim_release_job'" or
                "PRAGMA table_info(kickside_pim_release_job)"
            local columns = assert(db:query(statement, {}))
            assert(db:release())
            local names: { [string]: boolean } = {}
            for _, column in ipairs(columns) do names[column.name] = true end
            test.is_nil(names.batch)
            test.is_true(names.after_product)
            test.is_nil(names.batch_after)
        end)
    end)
end
return { run = test.run_cases(define) }
