-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local security = require("security")

local M = {}
local STORE = "kickside.dashboards:kept_store"
local RESULTS = "kickside.dashboards:kept_results"
local DENY_STORE = "kickside.dashboards:module_no_kept"
local DENY_SECURITY = "kickside.dashboards:module_no_scope_override"

-- Return a copy so the wiring test checks the same IDs used to narrow calls.
function M.removed_policies()
    return {
        "kickside.dashboards:kept_client_policy",
        "kickside.dashboards:module_call_policy",
        "kickside.dashboards:module_scope_policy",
        "kickside.dashboards:module_policy_lookup",
        "kickside.dashboards:module_contract_lookup",
        "kickside.dashboards:module_fallback_policy",
        "kickside.dashboards:page_drop_policy",
        "kickside.dashboards.agent:polish_consent_policy",
        "kickside.dashboards.agent:polish_notice_policy",
    }
end

local function has_store_access()
    return security.can("dashboards.kept", STORE) or security.can("store.get", RESULTS)
        or security.can("dashboards.kept", "kickside.dashboards:read_pages")
        or security.can("dashboards.kept", "kickside.dashboards:read_limit")
        or security.can("store.get", "kickside.dashboards:page_cache")
        or security.can("store.get", "kickside.dashboards:read_buckets")
        or security.can("store.get", "kickside.dashboards.agent:polish_consent_cache")
        or security.can("store.get", "kickside.dashboards.agent:polish_notice_cache")
end

-- Used only when a narrowed scope cannot be built: the ambient scope is then safe only if it holds no store
-- access and no right to change the security of a call (the core's own grant may be in it).
local function ambient_safe()
    return not has_store_access()
        and not security.can("funcs.security", "security")
        and not security.can("contract.security", "security")
        and not security.can("process.security", "security")
end

-- The scope for host and module code: the caller's scope without the core's own policies, plus a deny of
-- the kept store. It adds no other deny, so host code keeps its own grants, including an entry policy that
-- lets it call with a scope of its own (a host's record lookup does that). false means the ambient scope
-- can be used. nil means a call cannot proceed.
-- Trust note: host code that holds its own grant to call with a scope of its own (funcs.security from its own
-- entry policy) can build a scope without the kept-store deny. That is the host's grant, not the core's, and
-- the kept store still checks dashboards.kept, which the host's new scope must then grant itself.
function M.scope()
    local ok, narrowed, err = pcall(function()
        local scope, scope_err = security.scope()
        if not scope then return nil, scope_err end
        -- The fallback read_uncached carries both denies on its entry: its ambient scope is already safe, and
        -- it may not replace the scope.
        if scope:contains(DENY_STORE) and scope:contains(DENY_SECURITY) and ambient_safe() then return false end
        local changed = false
        for _, id in ipairs(M.removed_policies()) do
            if scope:contains(id) then
                scope = assert(scope:without(id))
                changed = true
            end
        end
        if not changed and not has_store_access() then return false end
        -- A viewer may have other grants, including a host's wildcard policy.
        return scope:with(assert(security.policy(DENY_STORE)))
    end)
    if ok and narrowed ~= nil then return narrowed end
    local checked, safe = pcall(ambient_safe)
    if checked and safe then return false end
    return nil, tostring((ok and err) or narrowed or "Cannot narrow the module call scope")
end

function M.executor()
    local scope, err = M.scope()
    if scope == nil then return nil, err end
    local ok, executor, setup_err = pcall(function()
        local caller = funcs.new()
        if scope == false then return caller end
        return caller:with_scope(scope)
    end)
    if not ok then return nil, tostring(executor) end
    return executor, setup_err
end

function M.call(id, input)
    local executor, err = M.executor()
    if not executor then return nil, err end
    return executor:call(id, input)
end

return M
