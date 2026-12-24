-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function create(db)
    db:execute([[CREATE TABLE dashboard_browser_runs (
        first_run_id TEXT PRIMARY KEY NOT NULL,
        day TEXT,
        pending TEXT,
        deadline BIGINT
    )]])
    db:execute("CREATE INDEX dashboard_browser_day ON dashboard_browser_runs (day)")
end

local function drop(db)
    db:execute("DROP TABLE dashboard_browser_runs")
end

return require("migration").define(function()
    migration("Count dashboard server browser runs", function()
        database("sqlite", function() up(create) down(drop) end)
        database("postgres", function() up(create) down(drop) end)
    end)
end)
