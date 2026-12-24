-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add action tokens and indexes to dash_action_log, and create dash_read_rate", function()
        -- operation: the token a slow or concurrent call hands to the tile; binding_token: the token of
        -- the function that runs a slow action's work; retry_after_ms: the wait it asked for.
        -- Retention removes rows by age; the call limit counts rows of one user and action by age.
        -- dash_read_rate: reads of one viewer on one page in one second (the limit of 10 reads per second).
        -- bucket is the engine clock in unix seconds. Migration 08 drops it again.
        database("sqlite", function()
            up(function(db)
                run(db, {
                    "ALTER TABLE dash_action_log ADD COLUMN operation TEXT",
                    "ALTER TABLE dash_action_log ADD COLUMN binding_token TEXT",
                    "ALTER TABLE dash_action_log ADD COLUMN retry_after_ms INTEGER",
                    "CREATE INDEX IF NOT EXISTS dash_action_log_created ON dash_action_log (created_at)",
                    "CREATE INDEX IF NOT EXISTS dash_action_log_rate ON dash_action_log (viewer_id, action, created_at)",
                    [[CREATE TABLE IF NOT EXISTS dash_read_rate (
                        viewer  TEXT NOT NULL,
                        page_id TEXT NOT NULL,
                        bucket  INTEGER NOT NULL,
                        n       INTEGER NOT NULL,
                        PRIMARY KEY (viewer, page_id, bucket)
                    )]],
                }, "extend the read and action tables")
            end)

            down(function(db)
                run(db, {
                    "DROP TABLE IF EXISTS dash_read_rate",
                    "DROP INDEX IF EXISTS dash_action_log_rate",
                    "DROP INDEX IF EXISTS dash_action_log_created",
                    "ALTER TABLE dash_action_log DROP COLUMN retry_after_ms",
                    "ALTER TABLE dash_action_log DROP COLUMN binding_token",
                    "ALTER TABLE dash_action_log DROP COLUMN operation",
                }, "revert the read and action tables")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, {
                    "ALTER TABLE dash_action_log ADD COLUMN operation TEXT",
                    "ALTER TABLE dash_action_log ADD COLUMN binding_token TEXT",
                    "ALTER TABLE dash_action_log ADD COLUMN retry_after_ms BIGINT",
                    "CREATE INDEX IF NOT EXISTS dash_action_log_created ON dash_action_log (created_at)",
                    "CREATE INDEX IF NOT EXISTS dash_action_log_rate ON dash_action_log (viewer_id, action, created_at)",
                    [[CREATE TABLE IF NOT EXISTS dash_read_rate (
                        viewer  TEXT NOT NULL,
                        page_id TEXT NOT NULL,
                        bucket  BIGINT NOT NULL,
                        n       BIGINT NOT NULL,
                        PRIMARY KEY (viewer, page_id, bucket)
                    )]],
                }, "extend the read and action tables")
            end)

            down(function(db)
                run(db, {
                    "DROP TABLE IF EXISTS dash_read_rate",
                    "DROP INDEX IF EXISTS dash_action_log_rate",
                    "DROP INDEX IF EXISTS dash_action_log_created",
                    "ALTER TABLE dash_action_log DROP COLUMN retry_after_ms",
                    "ALTER TABLE dash_action_log DROP COLUMN binding_token",
                    "ALTER TABLE dash_action_log DROP COLUMN operation",
                }, "revert the read and action tables")
            end)
        end)
    end)
end)
