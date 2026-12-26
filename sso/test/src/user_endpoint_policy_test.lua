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

        test.it("scopes public_reader_policy and attaches private/plaintext egress deny policies", function()
            local pub, perr = security.policy("kickside.sso.api:public_reader_policy")
            test.is_nil(perr)
            test.not_nil(pub)
            local reader = security.new_actor("kickside.sso.api:public_reader", {})
            test.eq(pub:evaluate(reader, "registry.find", "kickside.sso.providers:x", nil), "allow")
            test.eq(pub:evaluate(reader, "contract.call", "arbitrary.contract:method", nil), "undefined")
            local priv_deny, pderr = security.policy("kickside.sso.api:deny_private_provider")
            test.is_nil(pderr)
            test.not_nil(priv_deny)
            test.eq(priv_deny:evaluate(reader, "http_client.private_ip", "169.254.169.254", nil), "deny")
            local http_deny, hderr = security.policy("kickside.sso.api:deny_plaintext_provider")
            test.is_nil(hderr)
            test.not_nil(http_deny)
            test.eq(http_deny:evaluate(reader, "http_client.request", "http://example.com/token", nil), "deny")
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return {run = function(options) return run_cases(options) end}
