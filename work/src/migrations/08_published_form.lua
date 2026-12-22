-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function execute(db, statement)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work published form migration failed")) end
end

local function configure()
    up(function(db)
        execute(db, "ALTER TABLE kickside_work_board ADD COLUMN published_form integer NOT NULL DEFAULT 0")
        execute(db, "CREATE INDEX kickside_work_board_published_form ON kickside_work_board (published_form, board_id)")
    end)
    down(function(db)
        execute(db, "DROP INDEX kickside_work_board_published_form")
        execute(db, "ALTER TABLE kickside_work_board DROP COLUMN published_form")
    end)
end

return require("migration").define(function()
    migration("08 published form", function()
        database("postgres", configure)
        database("sqlite", configure)
    end)
end)
