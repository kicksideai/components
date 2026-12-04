-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")

local function execute(db: sql.DB, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "model release lineage migration")) end
end

local function replace_index(db: sql.DB, statuses: string)
    execute(db, "DROP INDEX IF EXISTS kickside_pim_release_job_abandoned")
    execute(db, "CREATE INDEX kickside_pim_release_job_abandoned"
        .. " ON kickside_pim_release_job(catalog_id,created_at,request_id) WHERE status IN (" .. statuses .. ")")
end

local function rollback(db: sql.DB)
    replace_index(db, "'failed', 'cancelled'")
    execute(db, "ALTER TABLE kickside_pim_release_job DROP COLUMN lineage")
end

return require("migration").define(function()
    migration("02 release job lineage", function()
        database("postgres", function()
            up(function(db: sql.DB)
                execute(db, "ALTER TABLE kickside_pim_release_job ADD COLUMN IF NOT EXISTS lineage TEXT NOT NULL DEFAULT '{}'")
                replace_index(db, "'failed', 'cancelled', 'stale'")
            end)
            down(rollback)
        end)
        database("sqlite", function()
            up(function(db: sql.DB)
                local columns, err = db:query("SELECT name FROM pragma_table_info('kickside_pim_release_job') WHERE name = 'lineage'", {})
                if err then error(errors.wrap(err, "inspect model release job columns")) end
                if #columns == 0 then
                    execute(db, "ALTER TABLE kickside_pim_release_job ADD COLUMN lineage TEXT NOT NULL DEFAULT '{}'")
                end
                replace_index(db, "'failed', 'cancelled', 'stale'")
            end)
            down(rollback)
        end)
    end)
end)
