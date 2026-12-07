-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function execute(db, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work operation retention migration")) end
end

local function configure(captured: string)
    up(function(db)
        execute(db, "CREATE INDEX kickside_work_operation_unresolved ON kickside_work_operation (board_id, " ..
            "(substr(" .. captured .. ", 1, 19) || '.000000000Z'), operation_id) WHERE status IN ('pending', 'running')")
    end)
    down(function(db) execute(db, "DROP INDEX kickside_work_operation_unresolved") end)
end

return migration_api.define(function()
    migration("03 operation retention", function()
        database("postgres", function() configure("(actor_context::jsonb ->> 'captured_at')") end)
        database("sqlite", function() configure("json_extract(actor_context, '$.captured_at')") end)
    end)
end)
