-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Removes what has outlived its keep time: action log rows (90 days), slow results, last good
-- results, read buckets, ended polish runs (90 days), expired page intents, expired/dead publish
-- idempotency keys, stale/old staged and committed builds, and expired/orphaned server-browser
-- quota rows. The cleanup process calls it on a timer, and the action log also removes old rows
-- as calls come in. Owner: WP2 (RC1).
local action_log = require("action_log")
local operations = require("operations")
local publish_keys = require("publish_keys")
local staging = require("staging")

local M = {}

-- Read buckets idle this long are dropped (a full bucket is the same as none).
M.BUCKET_IDLE = 3600
M.POLISH_KEEP = 90 * 86400
M.INTENT_TTL = 120
M.BUILD_KEEP = 30 * 86400

local function is_missing_table_error(err)
    local text = tostring(err or ""):lower()
    return text:find("no such table", 1, true) ~= nil
        or text:find("does not exist", 1, true) ~= nil
end

-- db: an open database handle; now: unix seconds of the engine clock.
-- Returns true, or nil plus the first error.
function M.run(db, now)
    local _, err = db:execute("DELETE FROM dash_action_log WHERE created_at <= ?", { now - action_log.RETENTION })
    if err then
        return nil, err
    end
    operations.purge(db, now)
    _, err = db:execute("DELETE FROM dash_last_good WHERE saved_at <= ?", { now - operations.KEEP })
    if err then
        return nil, err
    end
    _, err = db:execute("DELETE FROM dash_read_bucket WHERE refilled_at < ?", { now - M.BUCKET_IDLE })
    if err then
        return nil, err
    end
    _, err = db:execute("DELETE FROM dash_polish_runs WHERE state NOT IN ('starting', 'running', 'stopping') AND updated_at <= ?",
        { now - M.POLISH_KEEP })
    if err then
        return nil, err
    end
    _, err = db:execute("DELETE FROM dash_page_intents WHERE created_at < ?", { now - M.INTENT_TTL })
    if err then
        return nil, err
    end
    _, err = publish_keys.sweep(db, now)
    if err then
        return nil, err
    end
    _, err = staging.sweep(db, now)
    if err then
        return nil, err
    end
    _, err = db:execute("DELETE FROM dash_builds WHERE state = 'committed' AND COALESCE(committed_at, created_at) <= ?",
        { now - M.BUILD_KEEP })
    if err then
        return nil, err
    end
    -- Server browser quota table is migrated alongside target_db; tolerate standalone DBs without it.
    _, err = db:execute("DELETE FROM dashboard_browser_runs WHERE deadline IS NOT NULL AND deadline <= ?", { now })
    if err and not is_missing_table_error(err) then
        return nil, err
    end
    if not err then
        _, err = db:execute([[
            DELETE FROM dashboard_browser_runs
            WHERE day IS NULL AND pending IS NULL
              AND NOT EXISTS (
                  SELECT 1 FROM dash_polish_runs r
                  WHERE r.first_run_id = dashboard_browser_runs.first_run_id
                     OR r.id = dashboard_browser_runs.first_run_id
              )
        ]])
        if err and not is_missing_table_error(err) then
            return nil, err
        end
    end
    return true
end

return M
