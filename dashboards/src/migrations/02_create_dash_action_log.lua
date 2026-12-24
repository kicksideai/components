-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Create dash_action_log table", function()
        -- One row per action call, stored before the action runs (contracts section 10).
        -- The pair (viewer_id, key) is unique, so two calls with one key cannot both insert.
        database("sqlite", function()
            up(function(db)
                run(db, { [[
                    CREATE TABLE IF NOT EXISTS dash_action_log (
                        "key"         TEXT NOT NULL,
                        viewer_id     TEXT NOT NULL,
                        page_id       TEXT NOT NULL,
                        revision      INTEGER NOT NULL,
                        action        TEXT NOT NULL,
                        args_hash     TEXT NOT NULL,
                        args_redacted TEXT NOT NULL,
                        state         TEXT NOT NULL,
                        result        TEXT,
                        created_at    INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
                        updated_at    INTEGER NOT NULL DEFAULT (strftime('%s', 'now')),
                        PRIMARY KEY (viewer_id, "key")
                    )
                ]] }, "create dash_action_log")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_action_log" }, "drop dash_action_log")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { [[
                    CREATE TABLE IF NOT EXISTS dash_action_log (
                        "key"         TEXT NOT NULL,
                        viewer_id     TEXT NOT NULL,
                        page_id       TEXT NOT NULL,
                        revision      BIGINT NOT NULL,
                        action        TEXT NOT NULL,
                        args_hash     TEXT NOT NULL,
                        args_redacted TEXT NOT NULL,
                        state         TEXT NOT NULL,
                        result        TEXT,
                        created_at    BIGINT NOT NULL DEFAULT (CAST(EXTRACT(EPOCH FROM now()) AS BIGINT)),
                        updated_at    BIGINT NOT NULL DEFAULT (CAST(EXTRACT(EPOCH FROM now()) AS BIGINT)),
                        PRIMARY KEY (viewer_id, "key")
                    )
                ]] }, "create dash_action_log")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_action_log" }, "drop dash_action_log")
            end)
        end)
    end)
end)
