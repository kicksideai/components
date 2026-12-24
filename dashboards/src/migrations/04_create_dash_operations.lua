-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Create dash_operations table", function()
        -- One row per slow result (data point contract section 4.4). The token is the
        -- engine's own token; binding_token is the token of the function that runs the work.
        -- The token is bound to the viewer, the page, the point, the argument values
        -- (args_hash) and the page's publish counter (revision in dash_pages, which every publish
        -- increments); a new publication ends the operations of the old one.
        -- Times are unix seconds from the engine clock; the code writes them, no default.
        database("sqlite", function()
            up(function(db)
                run(db, {
                    [[CREATE TABLE IF NOT EXISTS dash_operations (
                        token         TEXT PRIMARY KEY,
                        viewer        TEXT NOT NULL,
                        page_id       TEXT NOT NULL,
                        revision      INTEGER NOT NULL,
                        point         TEXT NOT NULL,
                        args_hash     TEXT NOT NULL,
                        binding_token TEXT NOT NULL,
                        state         TEXT NOT NULL,
                        result        TEXT,
                        created_at    INTEGER NOT NULL,
                        finished_at   INTEGER,
                        expires_at    INTEGER NOT NULL
                    )]],
                    "CREATE INDEX IF NOT EXISTS dash_operations_expires ON dash_operations (expires_at)",
                }, "create dash_operations")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_operations" }, "drop dash_operations")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, {
                    [[CREATE TABLE IF NOT EXISTS dash_operations (
                        token         TEXT PRIMARY KEY,
                        viewer        TEXT NOT NULL,
                        page_id       TEXT NOT NULL,
                        revision      BIGINT NOT NULL,
                        point         TEXT NOT NULL,
                        args_hash     TEXT NOT NULL,
                        binding_token TEXT NOT NULL,
                        state         TEXT NOT NULL,
                        result        TEXT,
                        created_at    BIGINT NOT NULL,
                        finished_at   BIGINT,
                        expires_at    BIGINT NOT NULL
                    )]],
                    "CREATE INDEX IF NOT EXISTS dash_operations_expires ON dash_operations (expires_at)",
                }, "create dash_operations")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_operations" }, "drop dash_operations")
            end)
        end)
    end)
end)
