-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local database = require("database")
local registry = require("registry")
local time = require("time")

local function validate(args)
    local n = args and args.value
    if type(n) == "number" and n % 1 == 0 and n >= 1 and n <= 100 then return { valid = true } end
    return { valid = false, error = "Enter a whole number from 1 to 100." }
end

local function change(tx, op, run, lease, limit)
    if not database.lock(tx, "dashboard_browser_runs", "installation") then return "failed" end
    local now = math.floor(time.now():unix_nano() / 1e9)
    local day = os.date("!%Y-%m-%d", now)
    if op == "cancel" then
        local _, err = tx:execute("DELETE FROM dashboard_browser_runs WHERE first_run_id = ? AND pending = ?", { run, lease })
        return err and "failed" or nil
    end
    local _, err = tx:execute("DELETE FROM dashboard_browser_runs WHERE deadline <= ?", { now })
    if err then return "failed" end
    -- Keep only the id for continuations. A run can resume after any number of midnights.
    _, err = tx:execute("UPDATE dashboard_browser_runs SET day = NULL WHERE day < ? AND pending IS NULL", { day })
    if err then return "failed" end
    local rows = tx:query("SELECT pending FROM dashboard_browser_runs WHERE first_run_id = ?", { run })
    if not rows then return "failed" end
    if rows[1] then
        if not rows[1].pending then return end
        if rows[1].pending ~= lease or op ~= "start" then return "busy" end
        _, err = tx:execute("UPDATE dashboard_browser_runs SET day = ?, pending = NULL, deadline = NULL WHERE first_run_id = ?", { day, run })
    else
        if op == "start" then return "failed" end
        local counts = tx:query("SELECT COUNT(*) AS n FROM dashboard_browser_runs WHERE day = ? OR pending IS NOT NULL", { day })
        if not counts then return "failed" end
        if tonumber(counts[1].n) >= limit then return "daily_limit" end
        _, err = tx:execute("INSERT INTO dashboard_browser_runs (first_run_id, day, pending, deadline) VALUES (?, ?, ?, ?)",
            { run, day, lease, now + 120 })
    end
    if err then return "failed" end
end

-- "reserve" keeps a place of the day for two minutes, "start" counts it, and "cancel" frees it. Gives the code of a refusal.
local function update(op, args, limit)
    local db = database.open(registry.get("kickside.dashboards.server_browser:runs").meta.target_db)
    if not db then return "failed" end
    local tx = db:begin()
    if not tx then db:release() return "failed" end
    local ok, code = pcall(change, tx, op, args.first_run_id, args.lease_id, limit)
    if not ok or code then
        tx:rollback()
    else
        local _, err = tx:commit()
        if err then code = "failed" end
    end
    db:release()
    if not ok then return "failed" end
    return code
end

return { validate = validate, update = update }
