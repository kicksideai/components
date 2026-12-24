-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Create dash_page_intents table", function()
        -- One row per publication that the engine has checked and stored but the page service has not
        -- applied yet. The engine writes it as the user who may publish; the page service reads it by
        -- (page_id, token), applies it and deletes it. The token is single-use. Rows that are never
        -- applied are removed after a time (reconcile.INTENT_TTL, from the engine clock).
        -- spec is the validated spec as JSON text; author, published_at and tile_versions are what the
        -- page row records. created_at is unix seconds from the engine clock.
        database("sqlite", function()
            up(function(db)
                run(db, { [[
                    CREATE TABLE IF NOT EXISTS dash_page_intents (
                        token         TEXT PRIMARY KEY,
                        page_id       TEXT NOT NULL,
                        spec          TEXT NOT NULL,
                        author        TEXT,
                        published_at  TEXT NOT NULL,
                        tile_versions TEXT NOT NULL,
                        created_at    INTEGER NOT NULL
                    )
                ]] }, "create dash_page_intents")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_page_intents" }, "drop dash_page_intents")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { [[
                    CREATE TABLE IF NOT EXISTS dash_page_intents (
                        token         TEXT PRIMARY KEY,
                        page_id       TEXT NOT NULL,
                        spec          TEXT NOT NULL,
                        author        TEXT,
                        published_at  TEXT NOT NULL,
                        tile_versions TEXT NOT NULL,
                        created_at    BIGINT NOT NULL
                    )
                ]] }, "create dash_page_intents")
            end)

            down(function(db)
                run(db, { "DROP TABLE IF EXISTS dash_page_intents" }, "drop dash_page_intents")
            end)
        end)
    end)
end)
