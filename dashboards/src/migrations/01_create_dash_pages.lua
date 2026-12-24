-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Every migration of the module has a block for SQLite and a block for PostgreSQL, and both run up and down.
-- The two blocks differ only where the drivers do: BIGINT for unix times and revisions (INTEGER is 32 bits
-- on PostgreSQL), REAL against DOUBLE PRECISION, and the default of a time column (the code writes the
-- time itself wherever it can).
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Create dash_pages table", function()
        database("sqlite", function()
            up(function(db)
                run(db, { [[
                    CREATE TABLE IF NOT EXISTS dash_pages (
                        page_id    TEXT PRIMARY KEY,
                        route      TEXT NOT NULL UNIQUE,
                        title      TEXT NOT NULL,
                        spec       TEXT NOT NULL,
                        revision   INTEGER NOT NULL,
                        published  INTEGER NOT NULL DEFAULT 1,
                        entry_id   TEXT NOT NULL,
                        created_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
                        updated_at INTEGER NOT NULL DEFAULT (strftime('%s', 'now'))
                    )
                ]] }, "create dash_pages")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_pages" }, "drop dash_pages")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { [[
                    CREATE TABLE IF NOT EXISTS dash_pages (
                        page_id    TEXT PRIMARY KEY,
                        route      TEXT NOT NULL UNIQUE,
                        title      TEXT NOT NULL,
                        spec       TEXT NOT NULL,
                        revision   BIGINT NOT NULL,
                        published  INTEGER NOT NULL DEFAULT 1,
                        entry_id   TEXT NOT NULL,
                        created_at BIGINT NOT NULL DEFAULT (CAST(EXTRACT(EPOCH FROM now()) AS BIGINT)),
                        updated_at BIGINT NOT NULL DEFAULT (CAST(EXTRACT(EPOCH FROM now()) AS BIGINT))
                    )
                ]] }, "create dash_pages")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_pages" }, "drop dash_pages")
            end)
        end)
    end)
end)
