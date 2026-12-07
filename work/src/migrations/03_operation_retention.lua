-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function index(db, captured: string, filter: string)
    local _, drop_err = db:execute("DROP INDEX kickside_work_operation_expiry")
    if drop_err then error(errors.wrap(drop_err, "Work operation retention migration")) end
    local _, create_err = db:execute("CREATE INDEX kickside_work_operation_expiry ON kickside_work_operation (board_id, " ..
        "(substr(" .. captured .. ", 1, 19) || '.000000000Z'), operation_id)" .. filter)
    if create_err then error(errors.wrap(create_err, "Work operation retention migration")) end
end

local function configure(captured: string)
    up(function(db) index(db, captured, "") end)
    down(function(db) index(db, captured, " WHERE status IN ('done', 'cancelled', 'failed')") end)
end

return migration_api.define(function()
    migration("03 operation retention", function()
        database("postgres", function() configure("(actor_context::jsonb ->> 'captured_at')") end)
        database("sqlite", function() configure("json_extract(actor_context, '$.captured_at')") end)
    end)
end)
