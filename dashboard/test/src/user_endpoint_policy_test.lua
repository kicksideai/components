local test = require("test")
local registry = require("registry")
local security = require("security")
local function define_tests()
    test.describe("Canonical member endpoint declarations", function()
        test.it("loads the module policy and each member endpoint without aliases", function()
            local policy, err = security.policy("kickside.dashboard.security:module_access")
            test.is_nil(err)
            test.not_nil(policy)
            local actor = security.new_actor("module-member", {})
            for _, id in ipairs({
                "kickside.dashboard:overview.endpoint",
            }) do
                local entry, entry_err = registry.get(id)
                test.is_nil(entry_err, id)
                test.not_nil(entry, id)
                test.eq(entry.kind, "http.endpoint", id)
                test.eq(policy:evaluate(actor, "access", id, nil), "allow", id)
                test.eq(policy:evaluate(actor, "funcs.call", id, nil), "undefined", id)
                local unmarked = id .. ".unlisted"
                local legacy = registry.get(unmarked)
                test.is_nil(legacy, unmarked)
                test.eq(policy:evaluate(actor, "access", unmarked, nil), "undefined", unmarked)
            end
        end)

        test.it("denies unauthenticated and non-member actors across overview and dashboard assets", function()
            local empty_scope, empty_err = security.new_scope({})
            test.is_nil(empty_err)
            test.not_nil(empty_scope)

            local unauth_actor = security.new_actor("anonymous-user", {})
            local other_user = security.new_actor("non-member-user", {})
            for _, resource in ipairs({
                "kickside.dashboard:overview.endpoint",
                "kickside.dashboard:dashboard_view",
                "kickside.dashboard:ui_static",
            }) do
                test.eq(empty_scope:evaluate(unauth_actor, "access", resource), "undefined", "unauthenticated " .. resource)
                test.eq(empty_scope:evaluate(other_user, "access", resource), "undefined", "non-member " .. resource)
                test.eq(empty_scope:evaluate(other_user, "funcs.call", resource), "undefined", "funcs.call " .. resource)
            end

            local asset_policy, asset_err = security.policy("kickside.dashboard.security:dashboard_endpoint_access")
            test.is_nil(asset_err)
            test.not_nil(asset_policy)
            test.eq(asset_policy:evaluate(other_user, "access", "kickside.dashboard:dashboard_view"), "allow")
            test.eq(asset_policy:evaluate(other_user, "access", "kickside.dashboard:ui_static"), "allow")
            test.eq(asset_policy:evaluate(other_user, "access", "kickside.dashboard:overview.endpoint"), "undefined")
            test.eq(asset_policy:evaluate(other_user, "funcs.call", "kickside.dashboard:overview"), "undefined")

            local member_policy, member_err = security.policy("kickside.dashboard.security:module_access")
            test.is_nil(member_err)
            test.not_nil(member_policy)
            local member_a = security.new_actor("dashboard-user-a", {})
            local member_b = security.new_actor("dashboard-user-b", {})
            test.eq(member_policy:evaluate(member_a, "access", "kickside.dashboard:overview.endpoint"), "allow")
            test.eq(member_policy:evaluate(member_b, "access", "kickside.dashboard:mutate.endpoint"), "undefined")
            test.eq(member_policy:evaluate(member_b, "funcs.call", "kickside.dashboard:overview"), "undefined")
            test.eq(member_policy:evaluate(member_b, "access", "kickside.users:admin.endpoint"), "undefined")
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return {run = function(options) return run_cases(options) end}
