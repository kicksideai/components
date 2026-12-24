-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add creation_id to dash_pages", function()
        -- creation_id names one creation of a page. A page id that is removed and created again gets a new
        -- value, which created_at (whole seconds) cannot promise. NULL marks pages that existed before this migration.
        database("sqlite", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_pages ADD COLUMN creation_id TEXT" }, "add creation_id to dash_pages")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_pages DROP COLUMN creation_id" }, "drop creation_id from dash_pages")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_pages ADD COLUMN creation_id TEXT" }, "add creation_id to dash_pages")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_pages DROP COLUMN creation_id" }, "drop creation_id from dash_pages")
            end)
        end)
    end)
end)
