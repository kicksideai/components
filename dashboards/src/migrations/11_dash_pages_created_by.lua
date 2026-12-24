-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add created_by to dash_pages", function()
        -- NULL marks pages that already existed when this migration ran.
        database("sqlite", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_pages ADD COLUMN created_by TEXT" }, "add created_by to dash_pages")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_pages DROP COLUMN created_by" }, "drop created_by from dash_pages")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_pages ADD COLUMN created_by TEXT" }, "add created_by to dash_pages")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_pages DROP COLUMN created_by" }, "drop created_by from dash_pages")
            end)
        end)
    end)
end)
