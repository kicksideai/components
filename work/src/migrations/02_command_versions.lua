-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function execute(db, statement)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work command versions migration failed")) end
end

local TABLES = { "kickside_work_board_meta", "kickside_work_board" }

local function configure(engine)
    up(function(db)
        for _, table_name in ipairs(TABLES) do
            local query = engine == "sqlite" and "PRAGMA table_info(" .. table_name .. ")"
                or "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = '" .. table_name .. "'"
            local columns, err = db:query(query)
            if err then error(errors.wrap(err, "Work command versions migration failed")) end
            local present = false
            for _, column in ipairs(columns or {}) do
                if column.name == "command_versions" then
                    present = true
                    break
                end
            end
            if not present then
                execute(db, "ALTER TABLE " .. table_name .. " ADD COLUMN command_versions text NOT NULL DEFAULT '{}'")
            end
        end
    end)
    down(function(db)
        for _, table_name in ipairs(TABLES) do
            execute(db, "ALTER TABLE " .. table_name .. " DROP COLUMN command_versions")
        end
    end)
end

return require("migration").define(function()
    migration("02 command versions", function()
        database("postgres", function() configure("postgres") end)
        database("sqlite", function() configure("sqlite") end)
    end)
end)
