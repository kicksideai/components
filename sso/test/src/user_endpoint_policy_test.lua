local test = require("test")
local registry = require("registry")
local security = require("security")
local function define_tests()
    test.describe("Canonical member endpoint declarations", function()
        test.it("loads the module policy and each member endpoint without aliases", function()
            local policy, err = security.policy("kickside.sso.security:module_access")
            test.is_nil(err)
            test.not_nil(policy)
            local baseline, baseline_err = security.policy("kickside.contract.http:user_endpoint_access")
            test.is_nil(baseline_err)
            test.not_nil(baseline)
            local actor = security.new_actor("module-member", {})
            for _, id in ipairs({
                "kickside.sso.api:link_start.endpoint",
                "kickside.sso.api:list_connections.endpoint",
                "kickside.sso.api:unlink.endpoint",
            }) do
                local entry, entry_err = registry.get(id)
                test.is_nil(entry_err, id)
                test.not_nil(entry, id)
                test.eq(entry.kind, "http.endpoint", id)
                test.eq(policy:evaluate(actor, "access", id, nil), "allow", id)
                test.eq(policy:evaluate(actor, "funcs.call", id, nil), "undefined", id)
                test.eq(baseline:evaluate(actor, "access", id, nil), "undefined", id)
                local unmarked = id .. ".unlisted"
                local legacy = registry.get(unmarked)
                test.is_nil(legacy, unmarked)
                test.eq(policy:evaluate(actor, "access", unmarked, nil), "undefined", unmarked)
            end
        end)

        test.it("scopes public_reader_policy and keeps provider requests on HTTPS", function()
            local pub, perr = security.policy("kickside.sso.api:public_reader_policy")
            test.is_nil(perr)
            test.not_nil(pub)
            local reader = security.new_actor("kickside.sso.api:public_reader", {})
            test.eq(pub:evaluate(reader, "registry.find", "kickside.sso.providers:x", nil), "allow")
            test.eq(pub:evaluate(reader, "contract.call", "arbitrary.contract:method", nil), "undefined")
            local http_deny, hderr = security.policy("kickside.sso.api:deny_plaintext_provider")
            test.is_nil(hderr)
            test.not_nil(http_deny)
            test.eq(http_deny:evaluate(reader, "http_client.request", "http://example.com/token", nil), "deny")
        end)

        test.it("lets only the sign-in functions reach a provider on a private address", function()
            local person = security.new_actor("module-member", {})
            for name, decision in pairs({
                start = "allow", link_start = "allow", callback = "allow",
                list_providers = "undefined", unlink = "undefined",
            }) do
                local policies = {}
                for _, id in ipairs(assert(registry.get("kickside.sso.api:" .. name)).data.security.policies) do
                    policies[#policies + 1] = assert(security.policy(id))
                end
                local scope = assert(security.new_scope(policies))
                for _, address in ipairs({"10.0.0.5", "192.168.1.20", "127.0.0.1", "fd00::5"}) do
                    test.eq(scope:evaluate(person, "http_client.private_ip", address, nil), decision, name .. " " .. address)
                end
                if decision == "allow" then
                    test.eq(scope:evaluate(person, "http_client.request", "https://sso.company.test/token", nil), "allow", name)
                    test.eq(scope:evaluate(person, "http_client.request", "http://sso.company.test/token", nil), "deny", name)
                end
            end
        end)

        test.it("keeps the published deny_private_provider entry without attaching it", function()
            local id = "kickside.sso.api:deny_private_provider"
            test.eq(assert(registry.get(id)).kind, "security.policy")
            for _, entry in ipairs(assert(registry.find({ [".kind"] = "function.lua" }))) do
                local declared = entry.data and entry.data.security
                for _, policy in ipairs(declared and declared.policies or {}) do test.neq(policy, id, entry.id) end
            end
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return {run = function(options) return run_cases(options) end}
