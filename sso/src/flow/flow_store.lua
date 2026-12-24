-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Cluster-safe server-side storage for in-flight SSO login flows, keyed by the
-- random state. Persisted in the module's configured SQL database (SQLite on
-- single-box, shared PostgreSQL in multi-node clusters) so a flow initiated on
-- one node completes cleanly when the provider redirects back to any peer node.
-- Consumption via take() is atomic (DELETE ... RETURNING) and TTL-enforced, so
-- a replayed, concurrent, or expired state can never complete a login twice.

local sql = require("sql")
local json = require("json")
local time = require("time")
local consts = require("sso_consts")

local M = {}

local function now_unix()
    return math.floor(time.now():unix())
end

local function get_db()
    local db, err = sql.get(consts.db_id())
    if err or not db then
        return nil, "flow store unavailable"
    end
    return db
end

-- put persists a flow payload under its state for up to ttl seconds, and prunes
-- expired rows opportunistically so the table stays bounded.
function M.put(state, payload, ttl)
    if type(state) ~= "string" or state == "" then
        return false, "state is required"
    end
    local encoded, jerr = json.encode(payload)
    if jerr or type(encoded) ~= "string" then
        return false, "failed to encode flow payload"
    end
    local db, err = get_db()
    if err or not db then return false, err end

    local now = now_unix()
    local ttl_sec = tonumber(ttl) or consts.FLOW_TTL_SECONDS
    local expires_at = now + math.floor(ttl_sec)
    local is_sqlite = db:type() == sql.type.SQLITE

    -- Opportunistic cleanup of expired rows; ignore cleanup errors so a write succeeds.
    if is_sqlite then
        pcall(db.execute, db, "DELETE FROM " .. consts.FLOW_TABLE .. " WHERE expires_at <= ?", { now })
    else
        pcall(db.execute, db, "DELETE FROM " .. consts.FLOW_TABLE .. " WHERE expires_at <= $1", { now })
    end

    local _, werr
    if is_sqlite then
        _, werr = db:execute(
            "INSERT OR REPLACE INTO " .. consts.FLOW_TABLE .. " (state, payload, expires_at) VALUES (?, ?, ?)",
            { state, encoded, expires_at }
        )
    else
        _, werr = db:execute(
            "INSERT INTO " .. consts.FLOW_TABLE .. " (state, payload, expires_at) VALUES ($1, $2, $3)"
                .. " ON CONFLICT (state) DO UPDATE SET payload = EXCLUDED.payload, expires_at = EXCLUDED.expires_at",
            { state, encoded, expires_at }
        )
    end
    db:release()

    if werr then
        return false, "failed to store flow: " .. tostring(werr)
    end
    return true
end

-- take atomically consumes and returns the flow payload for a state (one-time
-- use across all cluster nodes), or nil when absent/expired.
function M.take(state)
    if type(state) ~= "string" or state == "" then return nil end
    local db, err = get_db()
    if err or not db then return nil, err end

    local now = now_unix()
    local rows, qerr
    if db:type() == sql.type.SQLITE then
        rows, qerr = db:query(
            "DELETE FROM " .. consts.FLOW_TABLE .. " WHERE state = ? AND expires_at > ? RETURNING payload",
            { state, now }
        )
    else
        rows, qerr = db:query(
            "DELETE FROM " .. consts.FLOW_TABLE .. " WHERE state = $1 AND expires_at > $2 RETURNING payload",
            { state, now }
        )
    end
    db:release()

    if qerr then
        return nil, "flow store query failed: " .. tostring(qerr)
    end
    if type(rows) ~= "table" or #rows == 0 then
        return nil
    end
    local raw = rows[1] and rows[1].payload
    if raw == nil then return nil end
    local payload, derr = json.decode(tostring(raw))
    if derr or type(payload) ~= "table" then
        return nil, "corrupt flow payload"
    end
    return payload
end

return M
