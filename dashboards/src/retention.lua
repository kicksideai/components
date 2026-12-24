-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Removes what has outlived its keep time: action log rows (90 days), slow results, last good
-- results, read buckets and ended polish runs (90 days). The cleanup process calls it on a timer, and the action log also
-- removes old rows as calls come in. Owner: WP2 (RC1).
local action_log = require("action_log")
local operations = require("operations")

local M = {}

-- Read buckets idle this long are dropped (a full bucket is the same as none).
M.BUCKET_IDLE = 3600
M.POLISH_KEEP = 90 * 86400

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
    return true
end

return M
