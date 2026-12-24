-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local inv = require("inv")
local funcs = require("funcs")
local security = require("security")
local member_scope = require("member_scope")
local function define()
    test.describe("inventory invocation authority", function()
        for _, id in ipairs({ "kickside.pim.inventory.jobs:expiry", "kickside.pim.inventory.retention:owner", "kickside.pim.inventory.binding:attachment_delete", "kickside.pim.migrations:01_catalog", "kickside.pim.inventory.migrations:01_inventory", "kickside.pim.inventory.jobs:expiry_batch" }) do
            test.it("reserves " .. id .. " for platform dispatch", function()
                local member = inv.session(true)
                test.is_false(member.allows("funcs.call", id))
                local result, err = member.executor:call("app:inv_call", { op = "direct", request = { id = id, input = {} } })
                test.is_nil(result)
                test.not_nil(err)
                test.eq(err:kind(), errors.PERMISSION_DENIED)
            end)
        end
        test.it("grants tools independently of contract and HTTP access", function()
            local h = inv.catalog({ "wh1" })
            local call, _, executor = inv.member(h, 1)
            local result, err = call("list_locations", {})
            test.is_nil(err, tostring(err))
            test.eq(#result.locations, 1)
            local id = "kickside.pim.inventory.traits:list_locations"
            local out, denied = executor:call("app:inv_call", { op = "direct", request = { id = id, input = { catalog_id = h.id } } })
            test.is_nil(out)
            test.eq(denied:kind(), errors.PERMISSION_DENIED)
            local member = inv.session(true)
            for _, action in ipairs({ "registry.get", "registry.find", "funcs.call" }) do
                test.is_false(member.allows(action, id))
            end
            assert(h.call("grant", { subject_id = member.actor:id(), mask = 1 }))
            local scope = assert(member_scope.resolve(member.actor)):with(assert(security.policy("kickside.pim.inventory.security:tool_access")))
            local granted = funcs.new():with_actor(member.actor):with_scope(scope:with(assert(security.policy("app:caller_only"))))
            local allowed, aerr = granted:call("app:inv_call", { op = "direct", request = { id = id, input = { catalog_id = h.id } } })
            test.is_nil(aerr, tostring(aerr))
            test.eq(#allowed.locations, 1)
        end)
    end)
end
return { run = test.run_cases(define) }
