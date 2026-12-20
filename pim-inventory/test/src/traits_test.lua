-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")
local inv = require("inv")
local consts = require("consts")
local conformance = require("conformance")
local plugin_cases = require("plugin_cases")
type Map = { [string]: unknown }
local PREFIX = "kickside.pim.inventory.traits:"
local READS = { PREFIX .. "list_locations", PREFIX .. "get_stock", PREFIX .. "get_reservation", PREFIX .. "list_reservations" }
local WRITES = { PREFIX .. "receive", PREFIX .. "adjust", PREFIX .. "reserve", PREFIX .. "commit", PREFIX .. "release" }
local REQUESTS = {
    upsert_location = { location = { code = "main", title = "Main" } },
    list_locations = {}, get_stock = { products = {} }, get_reservation = { key = "hold" }, list_reservations = {},
    receive = { key = "receive", product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 1 },
    adjust = { key = "adjust", product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, on_hand = 1 },
    reserve = { key = "hold", product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 1 },
    commit = { key = "hold" }, release = { key = "hold" }, sweep = {},
}
local function cases()
    test.describe("inventory agent tools", function()
        test.it("covers contracts with matching schemas and exact tool policies", function() conformance.check(consts.STATES) end)
        test.it("refuses every contract method on an inactive catalog", function()
            local h = fixture.catalog()
            local _, tool_err = h.executor:call(PREFIX .. "list_locations", { catalog_id = h.id })
            test.eq(tool_err:kind(), errors.NOT_FOUND)
            test.eq(tool_err:details().code, "plugin_inactive")
            for method, request in pairs(REQUESTS) do
                local _, err = inv.call(h, method, request)
                test.not_nil(err, method)
                test.eq(err:kind(), errors.NOT_FOUND, method)
                test.eq(err:details().code, "plugin_inactive", method)
            end
        end)
        test.it("contributes active tools by role and calls a compiled plugin tool", function()
            local h = inv.catalog()
            local compiled = plugin_cases.check(h, fixture.catalog(), inv.PLUGIN, READS, WRITES)
            local t = compiled.tools.PIMInventoryLocations
            local out, err = h.executor:with_context(t.context):call(t.registry_id, {})
            test.is_nil(err, tostring(err))
            test.eq(out.locations[1].code, "wh1")
        end)
        test.it("calls every tool through its registry id with contract-visible effects", function()
            local h = inv.catalog()
            local function call(method: string, request: Map): Map
                request.catalog_id = h.id
                local out, err = h.executor:call(PREFIX .. method, request)
                assert(not err, tostring(err))
                test.is_true(out.success)
                return out
            end
            test.eq(call("list_locations", {}).locations[1].code, "wh1")
            call("receive", REQUESTS.receive)
            test.eq(inv.must(h, "get_stock", { product = { sku = "RDG-moss-40" } }).stock[1].on_hand, 1)
            call("adjust", { key = "count", product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, on_hand = 8 })
            test.eq(call("get_stock", { product = { sku = "RDG-moss-40" } }).stock[1].on_hand, 8)
            local hold = call("reserve", REQUESTS.reserve).reservation
            test.eq(call("get_reservation", { key = "hold" }).reservation.reservation_id, hold.reservation_id)
            test.eq(#call("list_reservations", {}).reservations, 1)
            call("commit", { key = "hold" })
            test.eq(inv.must(h, "get_reservation", { key = "hold" }).reservation.state, "committed")
            inv.must(h, "reserve", { key = "second", product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 1 })
            call("release", { key = "second" })
            test.eq(inv.must(h, "get_reservation", { key = "second" }).reservation.state, "released")
            local context = h.executor:with_context({ catalog_id = h.id })
            test.eq(assert(context:call(PREFIX .. "get_stock", { product = { sku = "RDG-moss-40" } })).stock[1].on_hand, 7)
            local other = inv.catalog({ "other" })
            assert(other.call("grant", { subject_id = h.actor:id(), mask = 1 }))
            test.eq(assert(context:call(PREFIX .. "list_locations", { catalog_id = other.id })).locations[1].code, "other")
        end)
    end)
end
return { run = test.run_cases(cases) }
