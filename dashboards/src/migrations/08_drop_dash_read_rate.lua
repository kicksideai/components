-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Drop dash_read_rate, which nothing reads: the read limit is the token bucket dash_read_bucket", function()
        -- Migration 05 created dash_read_rate for a per-second counter. The read limit became a token bucket
        -- (dash_read_bucket, migration 06) before RC1, and no code reads or writes dash_read_rate.
        database("sqlite", function()
            up(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_read_rate" }, "drop dash_read_rate")
            end)

            down(function(db)
                run(db, { [[CREATE TABLE IF NOT EXISTS dash_read_rate (
                    viewer  TEXT NOT NULL,
                    page_id TEXT NOT NULL,
                    bucket  INTEGER NOT NULL,
                    n       INTEGER NOT NULL,
                    PRIMARY KEY (viewer, page_id, bucket)
                )]] }, "recreate dash_read_rate")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_read_rate" }, "drop dash_read_rate")
            end)

            down(function(db)
                run(db, { [[CREATE TABLE IF NOT EXISTS dash_read_rate (
                    viewer  TEXT NOT NULL,
                    page_id TEXT NOT NULL,
                    bucket  BIGINT NOT NULL,
                    n       BIGINT NOT NULL,
                    PRIMARY KEY (viewer, page_id, bucket)
                )]] }, "recreate dash_read_rate")
            end)
        end)
    end)
end)
