-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The one clock of the engine. Every engine file reads the time here and never
-- calls os.time or os.date, so a test can set the time for every process.
-- Owner: coordinator (after C0).
--
-- Test control: when the app has a registry entry with the id
-- app:dashboards_clock and its meta.frozen is a number (unix seconds), now()
-- returns that number in every process of the app (an HTTP handler, a function,
-- a spawned process): the registry is shared, and registry.get is a lookup in
-- memory. Only the test harness (test/src/_index.yaml) declares the entry, and
-- test/src/support/clock_control.lua changes it with registry.apply. The module
-- itself declares no such entry, so in an app that does not declare it the
-- clock is the wall clock. A missing or unreadable entry never fails a call.
local registry = require("registry")

local M = {}

M.OVERRIDE_ID = "app:dashboards_clock"

-- Unix seconds.
function M.now()
    local ok, entry = pcall(registry.get, M.OVERRIDE_ID)
    local frozen = ok and type(entry) == "table" and type(entry.meta) == "table" and entry.meta.frozen
    if type(frozen) == "number" then
        return frozen
    end
    return os.time()
end

-- UTC time as RFC 3339 text, for example 2026-11-19T12:00:00Z. t defaults to now().
function M.iso(t)
    return os.date("!%Y-%m-%dT%H:%M:%SZ", t or M.now())
end

return M
