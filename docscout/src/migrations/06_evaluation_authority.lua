-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local legacy = require("legacy_workload")
local rows = {
    table_name = "kickside_docscout_evals",
    keys = {"id"},
    identity = "actor_context",
    db_config = "kickside.docscout:db_config",
    actor = "actor_id",
    active = "status IN ('queued','running')",
}

return require("migration").define(function()
    migration("06 evaluation authority", function()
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
