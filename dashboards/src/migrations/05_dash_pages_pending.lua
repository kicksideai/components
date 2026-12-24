-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add pending_reason to dash_pages", function()
        -- pending_reason: why the page has no registry entry. NULL means the page is live.
        -- Reconcile sets it when another view.page entry holds the page's route (RC1-12), and the
        -- page props endpoint answers the state "pending" with this text instead of the page.
        database("sqlite", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_pages ADD COLUMN pending_reason TEXT" }, "add pending_reason to dash_pages")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_pages DROP COLUMN pending_reason" }, "drop pending_reason from dash_pages")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_pages ADD COLUMN pending_reason TEXT" }, "add pending_reason to dash_pages")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_pages DROP COLUMN pending_reason" }, "drop pending_reason from dash_pages")
            end)
        end)
    end)
end)
