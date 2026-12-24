-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

return require("migration").define(function()
    migration("Add the declared function of an action call to dash_action_log", function()
        -- A retry with the same key replays only a call that ran the same function; a row from before
        -- this column has none and is compared by page, publication and declaration only.
        database("sqlite", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_action_log ADD COLUMN action_func TEXT" }, "add action_func to dash_action_log")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_action_log DROP COLUMN action_func" }, "drop action_func from dash_action_log")
            end)
        end)

        database("postgres", function()
            up(function(db)
                run(db, { "ALTER TABLE dash_action_log ADD COLUMN action_func TEXT" }, "add action_func to dash_action_log")
            end)

            down(function(db)
                run(db, { "ALTER TABLE dash_action_log DROP COLUMN action_func" }, "drop action_func from dash_action_log")
            end)
        end)
    end)
end)
