-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add staged pages and the build records of an agent build (RC2-03)", function()
        -- dash_pages: a staged page is a row with published = 0 and a build_id. staged_at is the engine clock
        -- when it was staged (NULL after the commit); staged_extra is the JSON of { unavailable, warnings } that
        -- the stage answer carried, kept until the commit so that the build's stored result has them.
        -- dash_builds: one row for each build id. token is made by the engine, never chosen by the caller.
        -- state is staging or committed; result is the JSON of the build's pages, set in the commit transaction.
        database("sqlite", function()
            up(function(db)
                run(db, {
                    "ALTER TABLE dash_pages ADD COLUMN build_id TEXT",
                    "ALTER TABLE dash_pages ADD COLUMN staged_at INTEGER",
                    "ALTER TABLE dash_pages ADD COLUMN staged_extra TEXT",
                    "CREATE INDEX IF NOT EXISTS dash_pages_build ON dash_pages (build_id)",
                    [[
                        CREATE TABLE IF NOT EXISTS dash_builds (
                            build_id     TEXT PRIMARY KEY,
                            viewer       TEXT NOT NULL,
                            token        TEXT NOT NULL,
                            request_hash TEXT NOT NULL,
                            page_count   INTEGER NOT NULL,
                            state        TEXT NOT NULL,
                            result       TEXT,
                            created_at   INTEGER NOT NULL,
                            committed_at INTEGER
                        )
                    ]],
                }, "add staged builds")
            end)

            down(function(db)
                run(db, {
                    "DROP TABLE IF EXISTS dash_builds",
                    "DROP INDEX IF EXISTS dash_pages_build",
                    "ALTER TABLE dash_pages DROP COLUMN staged_extra",
                    "ALTER TABLE dash_pages DROP COLUMN staged_at",
                    "ALTER TABLE dash_pages DROP COLUMN build_id",
                }, "remove staged builds")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, {
                    "ALTER TABLE dash_pages ADD COLUMN build_id TEXT",
                    "ALTER TABLE dash_pages ADD COLUMN staged_at BIGINT",
                    "ALTER TABLE dash_pages ADD COLUMN staged_extra TEXT",
                    "CREATE INDEX IF NOT EXISTS dash_pages_build ON dash_pages (build_id)",
                    [[
                        CREATE TABLE IF NOT EXISTS dash_builds (
                            build_id     TEXT PRIMARY KEY,
                            viewer       TEXT NOT NULL,
                            token        TEXT NOT NULL,
                            request_hash TEXT NOT NULL,
                            page_count   INTEGER NOT NULL,
                            state        TEXT NOT NULL,
                            result       TEXT,
                            created_at   BIGINT NOT NULL,
                            committed_at BIGINT
                        )
                    ]],
                }, "add staged builds")
            end)

            down(function(db)
                run(db, {
                    "DROP TABLE IF EXISTS dash_builds",
                    "DROP INDEX IF EXISTS dash_pages_build",
                    "ALTER TABLE dash_pages DROP COLUMN staged_extra",
                    "ALTER TABLE dash_pages DROP COLUMN staged_at",
                    "ALTER TABLE dash_pages DROP COLUMN build_id",
                }, "remove staged builds")
            end)
        end)
    end)
end)
