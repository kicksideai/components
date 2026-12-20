-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local test = require("test")

-- Mail service entries list the runtime policies they hold; they name no composed group.
-- Each BEFORE_* list is what the entry held before: its own policies, and the policies of
-- the composed group it joined (resolved by Security, includes expanded). The entry now
-- holds exactly their union.

local JOBS_GROUP = {
    "kickside.core.jobs.security:jobs_endpoint_access",
    "kickside.core.jobs.security:module_access",
    "kickside.core.jobs.security:module_runtime",
}

local CORE_GROUP = {
    "kickside.core.security:core_endpoint_access",
    "kickside.core.security:module_access",
    "kickside.core.security:module_runtime",
    "kickside.core.threads:user_workspace_spawn",
}

local WRITE_FRAME = {
    "kickside.mail.security:library_output_publish",
    "kickside.mail.security:attachment_provider",
    "kickside.mail.security:attachment_methods",
    "kickside.mail.security:library_component_read",
    "kickside.component.security:module_access",
    "kickside.mail.security:library_component_registry",
    "kickside.mail.security:mail_db",
    "kickside.mail.security:mail_config",
    "kickside.mail.security:template_access",
    "kickside.mail.security:realtime_calls",
    "kickside.mail.security:realtime_binding_open",
    "kickside.mail.security:realtime_topics",
    "kickside.mail.security:site_url",
    "kickside.mail.security:settings_read",
    "kickside.mail.security:scratch_sets",
    "kickside.mail.security:library_threads",
    "kickside.mail.security:library_threads_caller",
    "kickside.mail.security:job_notify",
    "kickside.core.security:module_access",
    "kickside.mail.security:library_projection_wait",
    "kickside.core.threads:emit_update_access",
    "kickside.mail.security:overlay_originals",
    "kickside.mail.security:scratch_entries",
    "kickside.mail.security:asset_adoption",
    "kickside.mail.security:asset_adoption_action",
    "kickside.core.retention:notify_access",
}

local OBSERVE_HEAD = {
    "kickside.mail.security:mail_db",
    "kickside.mail.security:library_threads",
    "kickside.mail.security:library_threads_caller",
}

local WRITE_ENTRIES = {
    "library_create", "library_update", "library_save", "library_set_base",
    "library_reset", "library_restore", "library_delete", "library_add_asset",
}

local REMOVED_GROUPS = {
    "kickside.mail.security:jobs_consumer",
    "kickside.mail.security:core_consumer",
}

local function union(...)
    local seen, out = {}, {}
    for _, list in ipairs({...}) do
        for _, id in ipairs(list) do
            if not seen[id] then
                seen[id] = true
                out[#out + 1] = id
            end
        end
    end
    table.sort(out)
    return out
end

local function entry(id)
    return assert(registry.get(id), id)
end

local function sorted(list)
    local out = {}
    for i, id in ipairs(list) do out[i] = id end
    table.sort(out)
    return out
end

local function same(expected, actual, label)
    test.eq(#expected, #actual, label .. " policy count")
    for i, id in ipairs(expected) do
        test.eq(id, actual[i], label .. " policy " .. i)
    end
end

local function includes_of(policy)
    local meta = policy.meta or {}
    return meta.includes or {}
end

local function closure(roots)
    local seen, out = {}, {}
    local function visit(id)
        if seen[id] then return end
        seen[id] = true
        out[#out + 1] = id
        for _, included in ipairs(includes_of(entry(id))) do visit(included) end
    end
    for _, id in ipairs(roots) do visit(id) end
    return out
end

local function holds(security, expected, label)
    test.is_nil(security.groups, label .. " joins no composed group")
    local actual = sorted(security.policies)
    for i = 2, #actual do test.neq(actual[i - 1], actual[i], label .. " lists " .. actual[i] .. " twice") end
    same(expected, actual, label)
end

local function cases()
    test.it("holds the Jobs runtime policies directly in every library write entry", function()
        local expected = union(WRITE_FRAME, JOBS_GROUP)
        for _, name in ipairs(WRITE_ENTRIES) do
            local id = "kickside.mail.binding:" .. name
            holds(entry(id).data.security, expected, id)
        end
    end)

    test.it("holds the Core runtime policies directly in the head observer", function()
        local id = "kickside.mail.command:observe_head"
        holds(entry(id).data.security, union(OBSERVE_HEAD, CORE_GROUP), id)
    end)

    test.it("lists every policy the Jobs and Core module_access policies include", function()
        for _, case in ipairs({
            {roots = {"kickside.core.jobs.security:module_access"}, expected = JOBS_GROUP},
            {roots = {"kickside.core.security:module_access"}, expected = CORE_GROUP},
        }) do
            same(sorted(case.expected), sorted(closure(case.roots)), case.roots[1] .. " closure")
        end
    end)

    test.it("declares no Jobs or Core service group", function()
        for _, id in ipairs(REMOVED_GROUPS) do
            test.is_nil(registry.get(id), id)
            test.is_nil(registry.get(id .. "_composition"), id .. "_composition")
        end
        for _, declaration in ipairs(assert(registry.find({[".kind"] = "function.lua"}))) do
            local frame = declaration.data.security
            for _, group in ipairs(frame and frame.groups or {}) do
                for _, removed in ipairs(REMOVED_GROUPS) do
                    test.neq(removed, group, tostring(declaration.id))
                end
            end
        end
    end)
end

return {run = test.run_cases(function()
    test.describe("Mail service entry policies", cases)
end)}
