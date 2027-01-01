-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The cleanup service: removes expired rows (retention.run) and finished polish workflows
-- (polish_flows.expire) on a timer, so an installation that nobody uses still drops log rows older
-- than 90 days. A message with the topic "run" runs it at
-- once; the tests use that. Owner: WP2 (RC1).
local process = require("process")
local time = require("time")
local channel = require("channel")
local logger = require("logger")
local database = require("database")
local clock = require("clock")
local retention = require("retention")
local polish_flows = require("polish_flows")
local registry_scope = require("registry_scope")

local NAME = "kickside.dashboards.cleanup"
local INTERVAL = "10m"

local function run_once()
    local db, derr = database.get()
    if derr then
        logger:debug("dashboards: cleanup waits for the database", { error = tostring(derr) })
        return
    end
    local ok, err = retention.run(db, clock.now())
    db:release()
    if not ok then
        -- The tables may not exist yet on a fresh database; the next run tries again.
        logger:debug("dashboards: cleanup did not run", { error = tostring(err) })
        return
    end
    local _, flow_err = polish_flows.expire(clock.now() - retention.POLISH_KEEP)
    if flow_err then
        logger:warn("dashboards: cannot delete finished polish workflows", { error = tostring(flow_err) })
    end
end

local function main()
    -- The stop of the service arrives as a CANCEL event. Without this channel the loop never sees it,
    -- and every shutdown waits for the stop timeout of the service.
    local events = process.events()
    local claimed, stop_reason, rerr = registry_scope.claim_singleton(NAME, events)
    if not claimed then
        if stop_reason then return true end
        logger:warn("dashboards: cleanup cannot register its name", { error = tostring(rerr) })
        return nil, rerr
    end
    local inbox = process.inbox()
    local ticker, terr = time.ticker(INTERVAL)
    if terr then
        registry_scope.release_singleton(NAME)
        return nil, terr
    end
    local tick = ticker:channel()
    while true do
        local result = channel.select({ inbox:case_receive(), tick:case_receive(), events:case_receive() })
        if not result.ok then
            break
        elseif result.channel == events then
            if not result.value or result.value.kind == process.event.CANCEL then
                break
            end
        elseif result.channel == inbox then
            if result.value:topic() == "run" then
                run_once()
            end
        else
            run_once()
        end
    end
    ticker:stop()
    registry_scope.release_singleton(NAME)
end

return { main = main }
