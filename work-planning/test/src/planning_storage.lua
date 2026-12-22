-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_runner = require("migration_runner")
local registry = require("registry")
local sql = require("sql")
local test = require("test")

local PLANNING = "kickside.work.planning"
local MIGRATION_00 = PLANNING .. ".migrations:00_released_stage"
local MIGRATION = PLANNING .. ".migrations:01_planning"
local MIGRATION_02 = PLANNING .. ".migrations:02_released_restore"
local LEGACY = "kickside.work.planning.capacity:initial_storage"

local function exec(db: any, statement: string, params: { any }?)
    local _, err = db:execute(statement, params)
    assert(not err, tostring(err))
end

local function query(db: any, statement: string, params: { any }?): { any }
    local rows, err = db:query(statement, params)
    assert(rows, tostring(err))
    return rows
end

return { run = test.run_cases(function()
    test.describe("Planning storage installation", function()
        test.it("declares Planning migrations on the database selected by the host", function()
            local ids = {}
            for _, entry in ipairs(assert(registry.find({ ["meta.type"] = "migration" }))) do
                local id = tostring(entry.id)
                if id:sub(1, #PLANNING + 1) == PLANNING .. "." then
                    ids[#ids + 1] = id
                    test.eq(entry.meta.target_db, "app:db")
                end
            end
            table.sort(ids)
            test.eq(#ids, 3)
            test.eq(ids[1], MIGRATION_00)
            test.eq(ids[2], MIGRATION)
            test.eq(ids[3], MIGRATION_02)
        end)

        test.it("upgrades 0.1.11 capacity tables in place without cross-module foreign keys", function()
            local db = assert(sql.get("app:db"))
            local sqlite = db:type() == sql.type.SQLITE
            local strict = sqlite and " STRICT" or ""
            local version = sqlite and "INTEGER" or "BIGINT"
            local amount = sqlite and "REAL" or "DOUBLE PRECISION"

            exec(db, "DROP TABLE IF EXISTS kickside_work_planning_capacity")
            exec(db, "DROP TABLE IF EXISTS kickside_work_planning_capacity_sprint")
            exec(db, "DROP TABLE IF EXISTS kickside_work_planning_sprint")
            exec(db, "DROP TABLE IF EXISTS kickside_work_planning_attachment")
            exec(db, "DELETE FROM _migrations WHERE id LIKE 'kickside.work.planning.migrations:%' OR id = $1", { LEGACY })

            exec(db, [[INSERT INTO kickside_work_item (board_id, item_id, number, type, state, category,
                process_generation, visit, path, version, life, document, created_seq, updated_seq, created_at, updated_at)
                VALUES ($1, $2, 1, 'sprint', 'open', 'started', 1, 1, $2, 1, 'live', '{}', 1, 1,
                '2026-11-20T00:00:00Z', '2026-11-20T00:00:00Z')]],
                { "board-legacy-plan", "sprint-legacy-1" })

            exec(db, [[CREATE TABLE kickside_work_planning_sprint (
                attachment_id TEXT NOT NULL,
                board_id TEXT NOT NULL,
                sprint_id TEXT NOT NULL,
                unit TEXT NOT NULL CHECK (unit IN ('minutes', 'points')),
                version ]] .. version .. [[ NOT NULL CHECK (version > 0),
                PRIMARY KEY (attachment_id, sprint_id),
                FOREIGN KEY (board_id, sprint_id) REFERENCES kickside_work_item (board_id, item_id) ON DELETE CASCADE
            )]] .. strict)
            exec(db, [[CREATE TABLE kickside_work_planning_capacity (
                attachment_id TEXT NOT NULL,
                sprint_id TEXT NOT NULL,
                person TEXT NOT NULL CHECK (person <> ''),
                amount ]] .. amount .. [[ NOT NULL CHECK (amount >= 0),
                PRIMARY KEY (attachment_id, sprint_id, person),
                FOREIGN KEY (attachment_id, sprint_id) REFERENCES kickside_work_planning_sprint (attachment_id, sprint_id) ON DELETE CASCADE
            )]] .. strict)
            exec(db, "CREATE INDEX kickside_work_planning_sprint_item ON kickside_work_planning_sprint (board_id, sprint_id)")
            exec(db, "CREATE INDEX kickside_work_planning_capacity_person ON kickside_work_planning_capacity (attachment_id, person, sprint_id)")
            exec(db, "INSERT INTO _migrations (id, description) VALUES ($1, $2)", { LEGACY, "01 Work Planning capacity" })
            exec(db, [[INSERT INTO kickside_work_planning_sprint (attachment_id, board_id, sprint_id, unit, version)
                VALUES ($1, $2, $3, 'points', 2)]], { "att-plan-1", "board-legacy-plan", "sprint-legacy-1" })
            exec(db, [[INSERT INTO kickside_work_planning_capacity (attachment_id, sprint_id, person, amount)
                VALUES ($1, $2, 'alice', 24)]], { "att-plan-1", "sprint-legacy-1" })
            assert(db:release())

            local result = migration_runner.setup("app:db"):run()
            test.eq(result.status, "complete", tostring(result.error))
            test.eq(result.migrations_failed, 0)

            local rerun = migration_runner.setup("app:db"):run()
            test.eq(rerun.status, "complete", tostring(rerun.error))
            test.eq(rerun.migrations_applied, 0)

            db = assert(sql.get("app:db"))
            local sprints = query(db, [[SELECT board_id, unit, version FROM kickside_work_planning_capacity_sprint
                WHERE attachment_id = $1 AND sprint_id = $2]], { "att-plan-1", "sprint-legacy-1" })
            test.eq(#sprints, 1)
            test.eq(sprints[1].unit, "points")
            test.eq(sprints[1].version, 2)
            local caps = query(db, [[SELECT person, amount FROM kickside_work_planning_capacity
                WHERE attachment_id = $1 AND sprint_id = $2]], { "att-plan-1", "sprint-legacy-1" })
            test.eq(#caps, 1)
            test.eq(caps[1].person, "alice")
            test.eq(caps[1].amount, 24)
            local attachments = query(db, [[SELECT board_id FROM kickside_work_planning_attachment
                WHERE attachment_id = $1]], { "att-plan-1" })
            test.eq(#attachments, 1)
            test.eq(attachments[1].board_id, "board-legacy-plan")

            -- Deleting the Work item no longer cascades into capacity (cross-module FK dropped).
            exec(db, "DELETE FROM kickside_work_item WHERE board_id = $1 AND item_id = $2", { "board-legacy-plan", "sprint-legacy-1" })
            local surviving = query(db, "SELECT version FROM kickside_work_planning_capacity_sprint WHERE attachment_id = $1", { "att-plan-1" })
            test.eq(#surviving, 1)

            exec(db, "DELETE FROM kickside_work_planning_capacity_sprint WHERE attachment_id = $1", { "att-plan-1" })
            exec(db, "DELETE FROM kickside_work_planning_attachment WHERE attachment_id = $1", { "att-plan-1" })
            exec(db, "DELETE FROM _migrations WHERE id = $1", { LEGACY })
            assert(db:release())
        end)

        test.it("uses the app binding for database configuration and access", function()
            local requirement = assert(registry.get(PLANNING .. ":target_db"))
            test.eq(requirement.data.default, "app:db")
            test.eq(assert(registry.get(PLANNING .. ":db_config")).meta.db_id, "app:db")
            local access = assert(registry.get(PLANNING .. ".security:db_access"))
            test.eq(access.data.policy.resources, "app:db")
            local router_req = assert(registry.get(PLANNING .. ":api_router"))
            test.eq(router_req.data.default, "app:api")
            test.eq(assert(registry.get(PLANNING .. ".api:plan_sprint.endpoint")).meta.router, "app:api")
        end)

        test.it("owns its capacity foreign key without a dependency on Work items", function()
            local db = assert(sql.get("app:db"))
            local statement = [[
                SELECT conrelid::regclass::text AS child, confrelid::regclass::text AS parent
                FROM pg_constraint WHERE contype = 'f' AND conrelid IN (
                    to_regclass('kickside_work_planning_sprint'),
                    to_regclass('kickside_work_planning_capacity_sprint'),
                    to_regclass('kickside_work_planning_capacity')
                )
            ]]
            if db:type() == sql.type.SQLITE then
                statement = [[
                    SELECT DISTINCT name AS child, fk."table" AS parent
                    FROM sqlite_schema, pragma_foreign_key_list(name) fk
                    WHERE name IN ('kickside_work_planning_sprint', 'kickside_work_planning_capacity_sprint',
                        'kickside_work_planning_capacity')
                ]]
            end
            local rows, err = db:query(statement)
            assert(db:release())
            assert(rows, tostring(err))
            test.eq(#rows, 1)
            test.eq(rows[1].child, "kickside_work_planning_capacity")
            test.eq(rows[1].parent, "kickside_work_planning_capacity_sprint")
        end)
    end)
end) }
