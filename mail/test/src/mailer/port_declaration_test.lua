-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local binding_validation = require("binding_validation")
local registry = require("registry")
local test = require("test")

return {run = test.run_cases(function()
    test.describe("Mail automation destination", function()
        test.it("resolves the Mail runtime's bare method names to owned handlers", function()
            local policy = assert(registry.get("kickside.mail.security:module_runtime"))
            local mailer = assert(registry.get("kickside.mail:mailer_binding")).data.contracts[1]
            local writable = assert(registry.get("kickside.mail.sink:writable")).data.contracts[1]
            for _, name in ipairs(policy.data.policy.resources) do
                if not name:find(":", 1, true) then
                    local target = mailer.methods[name] or writable.methods[name]
                    test.not_nil(target, name)
                    test.not_nil(target:match("^kickside%.mail%."), name)
                    test.not_nil(registry.get(target))
                end
            end
        end)

        test.it("accepts the Mail port in Automation's declaration validator", function()
            local port = assert(registry.get("kickside.mail.sink:send_email"))
            test.not_nil(port.data.operations.upsert)
            test.not_nil(port.data.operations.delete)
            local count = 0
            for _ in pairs(port.data.operations) do count = count + 1 end
            test.eq(2, count)
            local binding = assert(registry.get(port.data.binding))
            local failures = binding_validation.validate_bindings({port, binding})
            test.eq(0, #failures, table.concat(failures, "; "))
        end)
    end)
end)}
