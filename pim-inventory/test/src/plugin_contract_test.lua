-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")
local time = require("time")
local registry = require("registry")
local test = require("test")
local inv = require("inv")
local function define()
    test.describe("inventory plugin contract", function()
        test.it("releases deleted product holds through native dispatch on a member-owned catalog", function()
            local member = inv.session(true)
            local created, cerr = member.executor:call("app:pim_call", {op="create",request={idempotency_key="member-feed",title="Member inventory",declaration=fixture.DECLARATION}})
            test.is_nil(cerr, tostring(cerr))
            local h: fixture.Handle = {id=created.catalog_id,actor=member.actor,executor=member.executor,
                call=function(op: string, request: unknown): (unknown,error?)
                    return member.executor:call("app:pim_call", {op=op,catalog_id=created.catalog_id,request=request})
                end, async=function(_: string, _: unknown): (unknown,error?) return nil,nil end}
            assert(h.call("apply", {items={{product={sku="MEMBER-STOCK"},create={family="footwear"}}}}))
            assert(h.call("apply_schema", {declaration={plugins={{use=inv.PLUGIN}}},plugin_configs={[inv.PLUGIN]={}}}))
            inv.context(h)
            inv.must(h,"upsert_location",{location={code="member",title="Member"}})
            inv.must(h,"receive",{key="receive",product={sku="MEMBER-STOCK"},location={code="member"},qty=5})
            inv.must(h,"reserve",{key="hold",product={sku="MEMBER-STOCK"},location={code="member"},qty=2})
            assert(h.call("apply",{items={{product={sku="MEMBER-STOCK"},expect_version="any",delete=true}}}))
            local deadline=time.now():add(30*time.SECOND)
            repeat
                if inv.must(h,"get_reservation",{key="hold"}).reservation.state=="released" then break end
                time.sleep("10ms")
            until not time.now():before(deadline)
            test.eq(inv.must(h,"get_reservation",{key="hold"}).reservation.state,"released")
        end)

        test.it("describes its seams, state projection and placements to PIM", function()
            local h = inv.catalog({ "wh1" })
            local view = assert(h.call("get_schema", {})) :: { [string]: unknown }
            local found: { [string]: unknown }? = nil
            for _, plugin in ipairs(view.plugins :: { { [string]: unknown } }) do
                if plugin.plugin == inv.PLUGIN then found = plugin end
            end
            assert(found, "inventory plugin is reported")
            test.is_true(found.active == true)
            test.is_nil(found.problem)
            local slots: { [string]: boolean } = {}
            for _, placement in ipairs(found.placements :: { { [string]: unknown } }) do slots[tostring(placement.slot) .. ":" .. tostring(placement.tag)] = true end
            for _, key in ipairs({ "panel:kickside-pim-inventory-panel", "column:kickside-pim-inventory-cell", "action:kickside-pim-inventory-locations",
                "link:kickside-pim-inventory-location-picker", "link:kickside-pim-inventory-location-detail" }) do
                test.is_true(slots[key] == true, key)
            end
            local projections = (found.projections :: { [string]: unknown })["kickside.pim.inventory.binding:stock_state"]
            test.not_nil(projections)
        end)
        test.it("uses platform time and native errors at the inventory service boundary", function()
            local entry = assert(registry.get("kickside.pim.inventory.command:inventory"))
            test.eq(entry.data.imports.clock,"kickside.pim.inventory.domain:clock")
            test.is_nil(entry.data.imports.failure)
            local requests=assert(registry.get("kickside.pim.inventory.read:requests"))
            test.is_nil(requests.data.imports.shape)
        end)
        test.it("keeps attachment cleanup behind native platform dispatch without host implementation imports", function()
            local entry=assert(registry.get("kickside.pim.inventory.binding:attachment_delete"))
            for _,id in pairs(entry.data.imports) do
                test.is_true(id:sub(1,#"kickside.pim.binding:")~="kickside.pim.binding:")
                test.is_true(id:sub(1,#"kickside.pim.extensions:")~="kickside.pim.extensions:")
            end
        end)
        test.it("reserves state mapping for platform dispatch", function()
            local member=inv.session(true)
            test.is_false(member.allows("funcs.call","kickside.pim.inventory.binding:stock_worker"))
            local out,err=member.executor:call("app:inv_call",{op="direct",request={id="kickside.pim.inventory.binding:stock_worker",input={}}})
            test.is_nil(out)
            test.eq(err:kind(),errors.PERMISSION_DENIED)
        end)
        test.it("contributes tools without duplicate Blocks", function()
            local entries = assert(registry.find({ [".ns"] = "kickside.pim.inventory.blocks", ["meta.type"] = "kickside.block" }))
            test.eq(#entries, 0)
        end)
    end)
end
return { run = test.run_cases(define) }
