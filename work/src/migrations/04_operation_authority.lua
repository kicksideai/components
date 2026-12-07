-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local legacy = require("legacy_workload")
local rows = {
    table_name = "kickside_work_operation",
    keys = {"board_id", "operation_id"},
    identity = "actor_context",
    db_config = "kickside.work.persist:config",
    actor = "actor_id",
    active = "status IN ('pending','running')",
}

return require("migration").define(function()
    migration("04 operation authority", function()
        for _, dialect in ipairs({"postgres", "sqlite"}) do
            database(dialect, function()
                up(function(tx, after)
                    return legacy.restore_rows(tx, dialect, after, rows)
                end, "batch")
                -- Keep the migrated identities when rolling back this data-only step.
                down(function() end)
            end)
        end
    end)
end)
