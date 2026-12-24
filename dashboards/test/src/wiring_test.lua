-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Verifies unified kickside/dashboards wiring: definition, page_access_kickside binding,
-- closed dashboard component kind, member policies, data layer, and endpoints.
local test = require("test")
local registry = require("registry")
local security = require("security")
local core_access = require("core_access")

local MEMBER_POLICIES = { "module_access", "module_runtime", "module_core_functions", "module_functions", "contract_methods",
    "endpoint_access", "create_permission", "process_lookup" }

local function define_tests()
    test.describe("kickside/dashboards wiring", function()
        test.it("loads its unified definition and has no _plugin or wippy.dashboards entries", function()
            local entry, err = registry.get("kickside.dashboards:definition")
            test.is_nil(err)
            test.not_nil(entry, "kickside.dashboards:definition is missing")
            local legacy = registry.find({ [".id"] = "wippy.dashboards:definition" })
            test.eq(#(legacy or {}), 0)
        end)

        test.it("binds KickSide page_access by default", function()
            test.eq(core_access.binding_id(), "kickside.dashboards:page_access_kickside")
            local entry = registry.get("kickside.dashboards:page_access_kickside")
            test.eq(entry.kind, "contract.binding")
            test.eq(entry.data.contracts[1].contract, "kickside.dashboards:page_access")
            test.eq(entry.data.contracts[1].methods.can, "kickside.dashboards:page_access_can")
            test.eq(entry.data.contracts[1].methods.published, "kickside.dashboards:page_access_published")
        end)

        test.it("declares the dashboard kind closed with component and deletable contracts", function()
            local entry = registry.get("kickside.dashboards:dashboard")
            test.eq(entry.kind, "contract.binding")
            test.eq(entry.meta.mutation, "closed")
            test.eq(entry.meta.announced, false)
            local seen = {}
            for _, item in ipairs(entry.data.contracts) do seen[item.contract] = item.methods end
            test.not_nil(seen["kickside.contract:component"].get_status)
            test.not_nil(seen["kickside.contract:deletable"].delete)
        end)

        test.it("gives kind_admission only to write functions and cleanup_policy only to component_delete", function()
            local policy = registry.get("kickside.dashboards:kind_admission")
            test.eq(policy.data.policy.resources, "kickside.dashboards:dashboard")
            test.is_nil(policy.data.groups)

            local del = registry.get("kickside.dashboards:component_delete")
            local found = false
            for _, id in ipairs(del.data.security.policies) do
                if id == "kickside.dashboards:cleanup_policy" then found = true end
            end
            test.is_true(found)
            for _, id in ipairs({ "page_access_can", "page_access_published", "page_share", "page_delete", "page_actions" }) do
                local other = registry.get("kickside.dashboards:" .. id)
                local policies = other.data.security and other.data.security.policies or {}
                for _, p in ipairs(policies) do
                    test.neq(p, "kickside.dashboards:cleanup_policy", id)
                end
            end
        end)

        test.it("attaches member group to all security and data policies", function()
            local requirement = registry.get("kickside.dashboards:user_security_scope")
            test.eq(requirement.data.default, "kickside.security.groups:members")
            for _, name in ipairs(MEMBER_POLICIES) do
                local policy = registry.get("kickside.dashboards.security:" .. name)
                test.not_nil(policy, name)
                test.eq(policy.data.groups[1], "app:dashboards_member", name)
            end
            for _, id in ipairs({ "kickside.dashboards.data:reader", "kickside.dashboards.data:http_fetch" }) do
                local policy = registry.get(id)
                test.not_nil(policy, id)
                test.eq(policy.data.groups[1], "app:dashboards_member", id)
            end
        end)

        test.it("lets members call rows, mappers, discovery, readable, store_rows, and http functions", function()
            local actor = security.new_actor("member-1", {})
            local scope, scope_err = security.named_scope("app:dashboards_member")
            test.is_nil(scope_err)
            for _, id in ipairs({
                "rows_read", "rows_version", "list_data_sources", "describe_source",
                "store_rows", "project_series_func", "readable_list", "readable_describe",
                "readable_read", "readable_version", "http_read", "http_describe",
            }) do
                test.eq(scope:evaluate(actor, "funcs.call", "kickside.dashboards.data:" .. id), "allow", id)
            end
            test.neq(scope:evaluate(actor, "funcs.call", "kickside.dashboards.data:http_fetch"), "allow")
        end)

        test.it("denies members direct calls to privileged teardown, broadcast, and internal store functions", function()
            local actor = security.new_actor("member-1", {})
            local scope, scope_err = security.named_scope("app:dashboards_member")
            test.is_nil(scope_err)
            for _, id in ipairs({
                "kickside.dashboards:component_delete",
                "kickside.dashboards:nav_changed",
                "kickside.dashboards:read_pages",
                "kickside.dashboards:read_limit",
                "kickside.dashboards:kept_store",
                "kickside.dashboards:read_uncached",
                "kickside.dashboards:publish_page",
                "kickside.dashboards:unpublish",
                "kickside.dashboards.agent:polish_notice",
            }) do
                test.neq(scope:evaluate(actor, "funcs.call", id), "allow", "funcs.call must be denied for " .. id)
                test.neq(scope:evaluate(actor, "funcs.security", id), "allow", "funcs.security must be denied for " .. id)
            end
            for _, id in ipairs({
                "kickside.dashboards.agent:list_dashboards",
                "kickside.dashboards.agent:share_dashboard",
                "kickside.dashboards.agent:delete_dashboard",
                "kickside.dashboards:catalogue_get",
            }) do
                test.eq(scope:evaluate(actor, "funcs.call", id), "allow", "funcs.call must be allowed for " .. id)
            end
        end)

        test.it("grants header, catalogue, page, and polish endpoints to members", function()
            local policy = registry.get("kickside.dashboards.security:endpoint_access")
            local granted = {}
            for _, id in ipairs(policy.data.policy.resources) do granted[id] = true end
            for _, id in ipairs({
                "kickside.dashboards:catalogue.endpoint",
                "kickside.dashboards:page_actions.endpoint", "kickside.dashboards:page_share.endpoint",
                "kickside.dashboards:page_delete.endpoint", "kickside.dashboards:page_props.endpoint",
                "kickside.dashboards:run_action.endpoint", "kickside.dashboards:read_point.endpoint",
                "kickside.dashboards:polish_page_read.endpoint", "kickside.dashboards:polish_page_show.endpoint",
                "kickside.dashboards:polish_page_stop.endpoint", "kickside.dashboards:polish_page_automatic.endpoint",
            }) do
                test.is_true(granted[id], id)
                test.not_nil(registry.get(id), id)
            end
        end)

        test.it("registers kickside-dashboard-page, dashboard-page-view, dashboard-layout, and all 8 built-in tiles", function()
            for _, name in ipairs({
                "page_view", "dashboard-page-view", "dashboard-layout",
                "dash-text", "dash-kpi", "dash-stats", "dash-select",
                "dash-chart", "dash-echarts", "dash-table", "dash-artifact",
            }) do
                local entry = registry.get("kickside.dashboards.components:" .. name)
                test.not_nil(entry, name .. " missing")
                test.eq(entry.meta.type, "view.component")
            end
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
