-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")
local time = require("time")

local function execute(db, statement: string, args: { integer }?)
    local _, err = db:execute(statement, args or {})
    if err then error(errors.wrap(err, "Work Templates request expiry migration")) end
end

local function configure(integer_type: string)
    up(function(db)
        execute(db, "ALTER TABLE kickside_work_templates_request ADD COLUMN expires_at " .. integer_type .. " NOT NULL DEFAULT 0")
        local now = time.now():unix_nano() // 1000000
        execute(db, [[UPDATE kickside_work_templates_request
            SET expires_at = COALESCE(claimed_at, $1) + 60000 WHERE seq IS NULL]], { now })
        execute(db, "DROP INDEX kickside_work_templates_claim_expiry")
        execute(db, [[CREATE INDEX kickside_work_templates_claim_expiry ON kickside_work_templates_request
            (expires_at, board_id, actor_id, key) WHERE seq IS NULL]])
    end)
    down(function(db)
        execute(db, "DROP INDEX kickside_work_templates_claim_expiry")
        execute(db, "ALTER TABLE kickside_work_templates_request DROP COLUMN expires_at")
        execute(db, [[CREATE INDEX kickside_work_templates_claim_expiry ON kickside_work_templates_request
            (claimed_at, board_id, actor_id, key) WHERE seq IS NULL AND claimed_at IS NOT NULL]])
    end)
end

return migration_api.define(function()
    migration("02 expire Work Templates requests", function()
        database("sqlite", function() configure("integer") end)
        database("postgres", function() configure("bigint") end)
    end)
end)
