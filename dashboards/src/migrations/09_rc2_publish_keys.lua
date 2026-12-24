-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add the idempotency keys of publish (RC2-02) and the fields of an intent that the revision check needs (RC2-01)", function()
        -- dash_publish_keys: one row for each (viewer, key) in use. state is applying until the page service
        -- writes the final answer (status and answer, the JSON of the body), then done. created_at is the engine
        -- clock at the first use and is never moved: the key is free again 86400 seconds after it.
        -- dash_page_intents: base_revision is what the caller read; idem_viewer and idem_key name the key row
        -- that the service finishes; extra is the JSON of { unavailable, warnings } for the answer; build_id
        -- marks an intent that stages a page for a build.
        database("sqlite", function()
            up(function(db)
                run(db, {
                    [[
                        CREATE TABLE IF NOT EXISTS dash_publish_keys (
                            viewer       TEXT NOT NULL,
                            idem_key     TEXT NOT NULL,
                            request_hash TEXT NOT NULL,
                            state        TEXT NOT NULL,
                            status       INTEGER,
                            answer       TEXT,
                            server_made  INTEGER NOT NULL DEFAULT 0,
                            created_at   INTEGER NOT NULL,
                            PRIMARY KEY (viewer, idem_key)
                        )
                    ]],
                    "ALTER TABLE dash_page_intents ADD COLUMN base_revision INTEGER",
                    "ALTER TABLE dash_page_intents ADD COLUMN idem_viewer TEXT",
                    "ALTER TABLE dash_page_intents ADD COLUMN idem_key TEXT",
                    "ALTER TABLE dash_page_intents ADD COLUMN extra TEXT",
                    "ALTER TABLE dash_page_intents ADD COLUMN build_id TEXT",
                }, "add the publish keys")
            end)

            down(function(db)
                run(db, {
                    "ALTER TABLE dash_page_intents DROP COLUMN build_id",
                    "ALTER TABLE dash_page_intents DROP COLUMN extra",
                    "ALTER TABLE dash_page_intents DROP COLUMN idem_key",
                    "ALTER TABLE dash_page_intents DROP COLUMN idem_viewer",
                    "ALTER TABLE dash_page_intents DROP COLUMN base_revision",
                    "DROP TABLE IF EXISTS dash_publish_keys",
                }, "remove the publish keys")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, {
                    [[
                        CREATE TABLE IF NOT EXISTS dash_publish_keys (
                            viewer       TEXT NOT NULL,
                            idem_key     TEXT NOT NULL,
                            request_hash TEXT NOT NULL,
                            state        TEXT NOT NULL,
                            status       INTEGER,
                            answer       TEXT,
                            server_made  INTEGER NOT NULL DEFAULT 0,
                            created_at   BIGINT NOT NULL,
                            PRIMARY KEY (viewer, idem_key)
                        )
                    ]],
                    "ALTER TABLE dash_page_intents ADD COLUMN base_revision BIGINT",
                    "ALTER TABLE dash_page_intents ADD COLUMN idem_viewer TEXT",
                    "ALTER TABLE dash_page_intents ADD COLUMN idem_key TEXT",
                    "ALTER TABLE dash_page_intents ADD COLUMN extra TEXT",
                    "ALTER TABLE dash_page_intents ADD COLUMN build_id TEXT",
                }, "add the publish keys")
            end)

            down(function(db)
                run(db, {
                    "ALTER TABLE dash_page_intents DROP COLUMN build_id",
                    "ALTER TABLE dash_page_intents DROP COLUMN extra",
                    "ALTER TABLE dash_page_intents DROP COLUMN idem_key",
                    "ALTER TABLE dash_page_intents DROP COLUMN idem_viewer",
                    "ALTER TABLE dash_page_intents DROP COLUMN base_revision",
                    "DROP TABLE IF EXISTS dash_publish_keys",
                }, "remove the publish keys")
            end)
        end)
    end)
end)
