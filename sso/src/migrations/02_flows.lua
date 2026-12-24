-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return require("migration").define(function()
    migration("Create app_sso_flows table for cluster-safe in-flight SSO state", function()
        database("postgres", function()
            up(function(db)
                local _, err = db:execute([[
                    CREATE TABLE IF NOT EXISTS app_sso_flows (
                        state TEXT PRIMARY KEY,
                        payload TEXT NOT NULL,
                        expires_at BIGINT NOT NULL
                    )
                ]])
                if err then error("Failed to create app_sso_flows table: " .. err) end

                _, err = db:execute("CREATE INDEX IF NOT EXISTS idx_app_sso_flows_expires_at ON app_sso_flows(expires_at)")
                if err then error("Failed to create app_sso_flows expires_at index: " .. err) end
            end)

            down(function(db)
                local _, err = db:execute("DROP INDEX IF EXISTS idx_app_sso_flows_expires_at")
                if err then error("Failed to drop app_sso_flows expires_at index: " .. err) end

                _, err = db:execute("DROP TABLE IF EXISTS app_sso_flows")
                if err then error("Failed to drop app_sso_flows table: " .. err) end
            end)
        end)

        database("sqlite", function()
            up(function(db)
                local _, err = db:execute([[
                    CREATE TABLE IF NOT EXISTS app_sso_flows (
                        state TEXT PRIMARY KEY,
                        payload TEXT NOT NULL,
                        expires_at INTEGER NOT NULL
                    )
                ]])
                if err then error("Failed to create app_sso_flows table: " .. err) end

                _, err = db:execute("CREATE INDEX IF NOT EXISTS idx_app_sso_flows_expires_at ON app_sso_flows(expires_at)")
                if err then error("Failed to create app_sso_flows expires_at index: " .. err) end
            end)

            down(function(db)
                local _, err = db:execute("DROP INDEX IF EXISTS idx_app_sso_flows_expires_at")
                if err then error("Failed to drop app_sso_flows expires_at index: " .. err) end

                _, err = db:execute("DROP TABLE IF EXISTS app_sso_flows")
                if err then error("Failed to drop app_sso_flows table: " .. err) end
            end)
        end)
    end)
end)
