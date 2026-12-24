-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function create_users(db)
    local _, err = db:execute("CREATE TABLE app_users (user_id TEXT PRIMARY KEY NOT NULL)")
    if err then error(err) end
end

local function drop_users(db)
    local _, err = db:execute("DROP TABLE app_users")
    if err then error(err) end
end

-- The session module references this host table. The dashboard harness does not run user management.
return require("migration").define(function()
    migration("Create harness session users fixture", function()
        database("sqlite", function()
            up(create_users)
            down(drop_users)
        end)
        database("postgres", function()
            up(create_users)
            down(drop_users)
        end)
    end)
end)
