-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

-- browser_message: the sentence of the page opener that tells why there is no server browser.
-- lease_count: the pages that the opener opened for the present round.
local ADD = {
    "ALTER TABLE dash_polish_runs ADD COLUMN browser_message TEXT",
    "ALTER TABLE dash_polish_runs ADD COLUMN lease_count INTEGER NOT NULL DEFAULT 0",
}
local DROP = {
    "ALTER TABLE dash_polish_runs DROP COLUMN lease_count",
    "ALTER TABLE dash_polish_runs DROP COLUMN browser_message",
}

return require("migration").define(function()
    migration("Add the message of the page opener and the number of leases to the polish runs", function()
        database("sqlite", function()
            up(function(db) run(db, ADD, "add the lease columns to dash_polish_runs") end)
            down(function(db) run(db, DROP, "drop the lease columns from dash_polish_runs") end)
        end)

        database("postgres", function()
            up(function(db) run(db, ADD, "add the lease columns to dash_polish_runs") end)
            down(function(db) run(db, DROP, "drop the lease columns from dash_polish_runs") end)
        end)
    end)
end)
