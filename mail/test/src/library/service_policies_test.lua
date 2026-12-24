-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local test = require("test")

-- Each BEFORE list is the effective policy set the entry held while it joined a Mail
-- composed group: its own policies and the group's resolved policies, as recorded from
-- kickside.security.runtime:resolve_groups on an installation. An entry now declares the
-- owners' consumer groups and public policies; its effective set is its policies and
-- the policies each declared group carries.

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

local ASSET_GROUP = {
    "app:uploads_storage_access",
    "kickside.component.security:component_endpoint_access",
    "kickside.component.security:module_access",
    "kickside.component.security:module_runtime",
    "kickside.contract.security:module_access",
    "kickside.contract.security:module_runtime",
    "kickside.convert.doc2md.security:module_access",
    "kickside.convert.doc2md.security:module_runtime",
    "kickside.uploads.security:module_access",
    "kickside.uploads.security:module_runtime",
    "kickside.uploads.security:uploads_endpoint_access",
    "kickside.uploads.security:uploads_resource_access",
}

-- Held through the Uploads functions an asset call reaches, not by the Mail entry:
-- the installation's storage policy (the Uploads storage_runtime_policy requirement)
-- and Document conversion, which only document processing reaches.
local ASSET_TRANSFERRED = {
    "app:uploads_storage_access",
    "kickside.convert.doc2md.security:module_access",
    "kickside.convert.doc2md.security:module_runtime",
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

local REAP_ASSET = {
    "kickside.mail.security:mail_db",
    "kickside.mail.security:asset_reap_call",
    "kickside.mail.security:asset_reap_action",
}

local READ_ASSET_FILE = {
    "kickside.mail.security:packaged_assets",
    "kickside.mail.security:asset_provider_calls",
    "kickside.mail.security:mail_db",
}

local WRITE_ENTRIES = {
    "library_create", "library_update", "library_save", "library_set_base",
    "library_reset", "library_restore", "library_delete", "library_add_asset",
}

local REMOVED = {
    "kickside.mail.security:jobs_consumer",
    "kickside.mail.security:core_consumer",
    "kickside.mail.security:asset_service",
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

local function minus(list, removed)
    local drop, out = {}, {}
    for _, id in ipairs(removed) do drop[id] = true end
    for _, id in ipairs(list) do
        if not drop[id] then out[#out + 1] = id end
    end
    return out
end

local function entry(id)
    return assert(registry.get(id), id)
end

local policies_by_group
local function carried(group)
    if not policies_by_group then
        policies_by_group = {}
        for _, policy in ipairs(assert(registry.find({[".kind"] = "security.policy"}))) do
            for _, id in ipairs(policy.data.groups or {}) do
                policies_by_group[id] = policies_by_group[id] or {}
                table.insert(policies_by_group[id], tostring(policy.id))
            end
        end
    end
    return policies_by_group[group] or {}
end

local function effective(security)
    local lists = {security.policies or {}}
    for _, group in ipairs(security.groups or {}) do lists[#lists + 1] = carried(group) end
    return union(table.unpack(lists))
end

local function same(expected, actual, label)
    local want, got = union(expected), union(actual)
    local missing, extra = {}, {}
    local held = {}
    for _, id in ipairs(got) do held[id] = true end
    for _, id in ipairs(want) do
        if not held[id] then missing[#missing + 1] = id end
        held[id] = nil
    end
    for id in pairs(held) do extra[#extra + 1] = id end
    table.sort(extra)
    test.eq(table.concat(missing, ","), "", label .. " lacks")
    test.eq(table.concat(extra, ","), "", label .. " adds")
end

local function names_only_public(security, label)
    for _, id in ipairs(security.policies or {}) do
        if not id:match("^kickside%.mail[.:]") then
            local declaration = entry(id)
            test.neq(declaration.meta and declaration.meta.private, true, label .. " names private " .. id)
            test.neq(declaration.meta and declaration.meta.service_only, true, label .. " names service-only " .. id)
        end
    end
    for _, id in ipairs(security.groups or {}) do
        if not id:match("^kickside%.mail[.:]") then
            local group = entry(id)
            test.eq(group.kind, "security.scope", id)
            test.eq(group.meta.internal, true, id)
        end
    end
end

local function cases()
    test.it("holds the same effective policies in every library write entry", function()
        local expected = union(WRITE_FRAME, JOBS_GROUP)
        for _, name in ipairs(WRITE_ENTRIES) do
            local id = "kickside.mail.binding:" .. name
            local security = entry(id).data.security
            same(expected, effective(security), id)
            test.eq(security.groups[1], "kickside.core.jobs.security:consumer", id)
            test.eq(#security.groups, 1, id)
            names_only_public(security, id)
        end
    end)

    test.it("holds the same effective policies in the head observer", function()
        local id = "kickside.mail.command:observe_head"
        local security = entry(id).data.security
        same(union(OBSERVE_HEAD, CORE_GROUP), effective(security), id)
        test.eq(security.groups[1], "kickside.core.security:consumer")
        test.eq(#security.groups, 1)
        names_only_public(security, id)
    end)

    for id, own in pairs({
        ["kickside.mail.command:reap_asset"] = REAP_ASSET,
        ["kickside.mail.read:read_asset_file"] = READ_ASSET_FILE,
    }) do
        test.it(id .. " holds the Contract, Component and Uploads policies it held, less what their functions hold", function()
            local security = entry(id).data.security
            same(minus(union(own, ASSET_GROUP), ASSET_TRANSFERRED), effective(security), id)
            test.eq(#security.groups, 3, id)
            names_only_public(security, id)
        end)
    end

    test.it("declares no Mail service group for Jobs, Core, Contract, Component or Uploads", function()
        for _, id in ipairs(REMOVED) do
            test.is_nil(registry.get(id), id)
            test.is_nil(registry.get(id .. "_composition"), id .. "_composition")
        end
        for _, declaration in ipairs(assert(registry.find({[".kind"] = "function.lua"}))) do
            local frame = declaration.data.security
            for _, group in ipairs(frame and frame.groups or {}) do
                for _, removed in ipairs(REMOVED) do test.neq(removed, group, tostring(declaration.id)) end
            end
        end
    end)
end

return {run = test.run_cases(function()
    test.describe("Mail service entry policies", cases)
end)}
