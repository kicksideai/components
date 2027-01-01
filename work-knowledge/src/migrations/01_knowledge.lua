-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migration_api = require("migration")

local function create(db)
    local _, err = db:execute([[CREATE TABLE kickside_work_knowledge_state (
        attachment_id TEXT PRIMARY KEY,
        board_id TEXT NOT NULL,
        state TEXT NOT NULL
    )]])
    if err then error(err) end
end

local function drop(db)
    local _, err = db:execute("DROP TABLE kickside_work_knowledge_state")
    if err then error(err) end
end

return migration_api.define(function()
    migration("01 create Work Knowledge tables", function()
        database("sqlite", function()
            up(create)
            down(drop)
        end)
        database("postgres", function()
            up(create)
            down(drop)
        end)
    end)
end)
