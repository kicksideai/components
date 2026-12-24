-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add author, published_at, tile_versions and the publish counter to dash_pages", function()
        -- author: id of the actor that published the page. Rows from 0.0.1 keep NULL.
        -- published_at: RFC 3339 UTC time of the last publication, from the engine clock.
        -- tile_versions: JSON map of tile id to the claim the page was published with.
        -- The publish counter: dash_pages.revision grows with every publish, but a page that is
        -- removed and published again loses its row, so the counter lives in a table of its own
        -- that no removal touches. A publication is identified by (page_id, revision).
        database("sqlite", function()
            up(function(db)
                run(db, {
                    "ALTER TABLE dash_pages ADD COLUMN author TEXT",
                    "ALTER TABLE dash_pages ADD COLUMN published_at TEXT",
                    "ALTER TABLE dash_pages ADD COLUMN tile_versions TEXT",
                    -- Rows from 0.0.1: the last change is the best known publication time.
                    "UPDATE dash_pages SET published_at = strftime('%Y-%m-%dT%H:%M:%SZ', updated_at, 'unixepoch') WHERE published = 1",
                    "UPDATE dash_pages SET tile_versions = '{}' WHERE tile_versions IS NULL",
                    [[CREATE TABLE IF NOT EXISTS dash_page_revisions (
                        page_id  TEXT PRIMARY KEY,
                        revision INTEGER NOT NULL
                    )]],
                    -- WHERE 1 = 1: without a WHERE, SQLite reads ON as the join clause of the SELECT.
                    "INSERT INTO dash_page_revisions (page_id, revision) SELECT page_id, revision FROM dash_pages WHERE 1 = 1 ON CONFLICT (page_id) DO NOTHING",
                }, "extend dash_pages")
            end)

            down(function(db)
                run(db, {
                    "DROP TABLE IF EXISTS dash_page_revisions",
                    "ALTER TABLE dash_pages DROP COLUMN tile_versions",
                    "ALTER TABLE dash_pages DROP COLUMN published_at",
                    "ALTER TABLE dash_pages DROP COLUMN author",
                }, "revert dash_pages")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, {
                    "ALTER TABLE dash_pages ADD COLUMN author TEXT",
                    "ALTER TABLE dash_pages ADD COLUMN published_at TEXT",
                    "ALTER TABLE dash_pages ADD COLUMN tile_versions TEXT",
                    [[UPDATE dash_pages
                      SET published_at = to_char(to_timestamp(updated_at) AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')
                      WHERE published = 1]],
                    "UPDATE dash_pages SET tile_versions = '{}' WHERE tile_versions IS NULL",
                    [[CREATE TABLE IF NOT EXISTS dash_page_revisions (
                        page_id  TEXT PRIMARY KEY,
                        revision BIGINT NOT NULL
                    )]],
                    "INSERT INTO dash_page_revisions (page_id, revision) SELECT page_id, revision FROM dash_pages ON CONFLICT (page_id) DO NOTHING",
                }, "extend dash_pages")
            end)

            down(function(db)
                run(db, {
                    "DROP TABLE IF EXISTS dash_page_revisions",
                    "ALTER TABLE dash_pages DROP COLUMN tile_versions",
                    "ALTER TABLE dash_pages DROP COLUMN published_at",
                    "ALTER TABLE dash_pages DROP COLUMN author",
                }, "revert dash_pages")
            end)
        end)
    end)
end)
