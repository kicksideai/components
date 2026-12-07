-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")

local function install(db, dialect)
    local integer = dialect == "sqlite" and "INTEGER" or "BIGINT"
    local _, err = db:execute("ALTER TABLE kickside_pim_import_work ADD COLUMN expires_at " .. integer)
    if err then return nil, err end
    -- Existing checkpoints get the default import window from installation.
    local expires_at = time.now():unix_nano() // 1000000 + 180 * 86400000
    local _, update_err = db:execute("UPDATE kickside_pim_import_work SET expires_at=$1 WHERE done=0", { expires_at })
    if update_err then return nil, update_err end
    return db:execute([[CREATE INDEX kickside_pim_import_abandoned
        ON kickside_pim_import_work(expires_at,catalog_id) WHERE done=0 AND expires_at IS NOT NULL]])
end

return require("migration").define(function()
    migration("02 import expiry", function()
        for _, dialect in ipairs({ "postgres", "sqlite" }) do
            database(dialect, function()
                up(function(db)
                    local _, err = install(db, dialect)
                    -- The migration runner rolls back when its up callback raises.
                    if err then error(err) end
                end)
            end)
        end
    end)
end)
