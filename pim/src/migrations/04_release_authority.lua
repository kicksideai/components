-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local legacy = require("legacy_workload")
local rows = {
    table_name = "kickside_pim_release_job",
    keys = {"catalog_id", "request_id"},
    identity = "identity",
    db_config = "kickside.pim.persist:config",
    active = "status = 'queued'",
}

return require("migration").define(function()
    migration("04 release authority", function()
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
