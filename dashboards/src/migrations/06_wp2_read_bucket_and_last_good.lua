-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add the read bucket, the last good results, and the declaration id of an action call", function()
        -- dash_read_bucket: a token bucket per viewer and page (the read limit): tokens refill at 10 per
        -- second up to 30. refilled_at is the engine clock in unix seconds.
        -- dash_last_good: the last good result of each point for each viewer, page publication and argument
        -- values: a `computing` answer carries it, marked stale. result is JSON; empty cells stay as
        -- { "$null": true }.
        -- action_ref: the call limit counts by declaration id, so aliases of one action on any page share it.
        database("sqlite", function()
            up(function(db)
                run(db, {
                    [[CREATE TABLE IF NOT EXISTS dash_read_bucket (
                        viewer      TEXT NOT NULL,
                        page_id     TEXT NOT NULL,
                        tokens      REAL NOT NULL,
                        refilled_at INTEGER NOT NULL,
                        PRIMARY KEY (viewer, page_id)
                    )]],
                    [[CREATE TABLE IF NOT EXISTS dash_last_good (
                        viewer    TEXT NOT NULL,
                        page_id   TEXT NOT NULL,
                        revision  INTEGER NOT NULL,
                        point     TEXT NOT NULL,
                        args_hash TEXT NOT NULL,
                        result    TEXT NOT NULL,
                        saved_at  INTEGER NOT NULL,
                        PRIMARY KEY (viewer, page_id, revision, point, args_hash)
                    )]],
                    "ALTER TABLE dash_action_log ADD COLUMN action_ref TEXT",
                    "CREATE INDEX IF NOT EXISTS dash_action_log_ref ON dash_action_log (viewer_id, action_ref, created_at)",
                }, "extend the read and action tables")
            end)

            down(function(db)
                run(db, {
                    "DROP INDEX IF EXISTS dash_action_log_ref",
                    "ALTER TABLE dash_action_log DROP COLUMN action_ref",
                    "DROP TABLE IF EXISTS dash_last_good",
                    "DROP TABLE IF EXISTS dash_read_bucket",
                }, "revert the read and action tables")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, {
                    [[CREATE TABLE IF NOT EXISTS dash_read_bucket (
                        viewer      TEXT NOT NULL,
                        page_id     TEXT NOT NULL,
                        tokens      DOUBLE PRECISION NOT NULL,
                        refilled_at BIGINT NOT NULL,
                        PRIMARY KEY (viewer, page_id)
                    )]],
                    [[CREATE TABLE IF NOT EXISTS dash_last_good (
                        viewer    TEXT NOT NULL,
                        page_id   TEXT NOT NULL,
                        revision  BIGINT NOT NULL,
                        point     TEXT NOT NULL,
                        args_hash TEXT NOT NULL,
                        result    TEXT NOT NULL,
                        saved_at  BIGINT NOT NULL,
                        PRIMARY KEY (viewer, page_id, revision, point, args_hash)
                    )]],
                    "ALTER TABLE dash_action_log ADD COLUMN action_ref TEXT",
                    "CREATE INDEX IF NOT EXISTS dash_action_log_ref ON dash_action_log (viewer_id, action_ref, created_at)",
                }, "extend the read and action tables")
            end)

            down(function(db)
                run(db, {
                    "DROP INDEX IF EXISTS dash_action_log_ref",
                    "ALTER TABLE dash_action_log DROP COLUMN action_ref",
                    "DROP TABLE IF EXISTS dash_last_good",
                    "DROP TABLE IF EXISTS dash_read_bucket",
                }, "revert the read and action tables")
            end)
        end)
    end)
end)
