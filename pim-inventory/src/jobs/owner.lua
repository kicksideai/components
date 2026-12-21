-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Retention advances bounded discovery past blocked catalogs and resolves each owner's identity.
local funcs = require("funcs")
local time = require("time")
local clock = require("clock")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")
local retention_rows = require("retention_rows")
local M = {}
type Blocked = { component_id: string, error: error }
type Expiry = { expired: integer, reclaimed: integer, history_more: boolean, deadline_ms: integer?, rearm: string? }
type Result = { success: boolean, deleted: integer?, catalogs: integer?, needs_continue: boolean?, sweep_complete: boolean?, deadline_ms: integer?, blocked: { Blocked }?, error: error? }
local CATALOGS = 20

function M.run(_input: unknown): Result
    local position, poserr = store.read(function(db: persist_types.Executor): (retention_rows.Position?, error?)
        return retention_rows.position(db)
    end)
    if poserr or not position then return { success = false, error = poserr } end
    local catalogs, err = store.read(function(db: persist_types.Executor): ({ string }?, error?)
        return retention_rows.catalogs(db, position.catalog_after, CATALOGS + 1)
    end)
    if err or not catalogs then return { success = false, error = err } end
    local expired, reclaimed = 0, 0
    local deadline_ms = position.deadline_ms
    local blocked: { Blocked } = {}
    local visited = 0
    local complete = #catalogs <= CATALOGS
    local after = position.catalog_after
    for i = 1, math.min(#catalogs, CATALOGS) do
        local id = catalogs[i]
        visited = visited + 1
        local called, rerr = funcs.call("kickside.pim.inventory.jobs:expiry", { payload = { catalog_id = id } })
        local result = called :: Expiry
        if rerr then
            blocked[#blocked + 1] = { component_id = id, error = errors.wrap(rerr :: error, "inventory retention catalog " .. id) }
        else
            expired = expired + result.expired
            reclaimed = reclaimed + result.reclaimed
            if result.deadline_ms then deadline_ms = deadline_ms and math.min(deadline_ms,result.deadline_ms) or result.deadline_ms end
            if result.history_more or (result.rearm ~= nil and result.rearm <= clock.utc_now()) then
                complete = false
                break
            end
        end
        after = id
    end
    local deadline, derr = store.read(function(db: persist_types.Executor): (string?, error?)
        return store.retention_deadline(db, clock.utc_now())
    end)
    if derr then return { success = false, deleted = expired + reclaimed, error = derr } end
    if deadline then
        local instant, ierr = time.parse(time.RFC3339, deadline)
        if ierr then return { success = false, deleted = expired, error = ierr } end
        local held_ms = math.floor(instant:unix_nano() / 1000000)
        deadline_ms = deadline_ms and math.min(deadline_ms,held_ms) or held_ms
    end
    local saved, serr = store.transaction("inventory retention position", function(tx: persist_types.Executor, _dialect: string): (boolean?, error?)
        local aerr = retention_rows.advance(tx, { catalog_after = complete and "" or after, deadline_ms = not complete and deadline_ms or nil })
        if aerr then return nil, aerr end
        return true, nil
    end)
    if serr or not saved then return { success = false, deleted = expired + reclaimed, error = serr } end
    return { success = true, deleted = expired + reclaimed, catalogs = visited, blocked = blocked,
        needs_continue = not complete, sweep_complete = complete, deadline_ms = deadline_ms }
end
return M
