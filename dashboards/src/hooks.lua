-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Test hooks (RC1-12): a switch that makes a registry write fail, a delay between the registry write and the commit of a
-- publication, and a shorter reconcile interval. They live in the registry entry app:dashboards_test_hooks, which
-- only the test harness declares (test/src/reconcile/_index.yaml); this module never ships it.
-- Without the entry every function answers "off", so an application never sees a hook.
-- A missing or unreadable entry never fails a call.
--   hooks.on(name)      true when meta.<name> of the entry is true
--   hooks.number(name)  meta.<name> when it is a positive number, else nil
local registry = require("registry")

local M = {}

M.ID = "app:dashboards_test_hooks"

local function field(name)
    local ok, entry = pcall(registry.get, M.ID)
    if not ok or type(entry) ~= "table" or type(entry.meta) ~= "table" then
        return nil
    end
    return entry.meta[name]
end

function M.on(name)
    return field(name) == true
end

function M.number(name)
    local v = field(name)
    if type(v) == "number" and v > 0 then
        return v
    end
    return nil
end

return M
