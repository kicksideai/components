-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function execute(db, statement)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work command versions migration failed")) end
end

local function configure()
    up(function(db)
        execute(db, "ALTER TABLE kickside_work_board_meta ADD COLUMN command_versions text NOT NULL DEFAULT '{}'")
        execute(db, "ALTER TABLE kickside_work_board ADD COLUMN command_versions text NOT NULL DEFAULT '{}'")
    end)
    down(function(db)
        execute(db, "ALTER TABLE kickside_work_board_meta DROP COLUMN command_versions")
        execute(db, "ALTER TABLE kickside_work_board DROP COLUMN command_versions")
    end)
end

return require("migration").define(function()
    migration("02 command versions", function()
        database("postgres", configure)
        database("sqlite", configure)
    end)
end)
