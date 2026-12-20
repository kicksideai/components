-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Receive and adjust: idempotent per key, refused below the units held, every
-- row equal to its ledger, filterable through the stock scope.
local test = require("test")
local fixture = require("fixture")
local inv = require("inv")
local json = require("json")
local component = require("component")
local time = require("time")

type Map = { [string]: unknown }

local SKU = "RDG-moss-40"

local function skus(h: fixture.Handle, request: Map): { string }
    local out, err = h.call("query", request)
    assert(not err, tostring(err))
    local list: { string } = {}
    for _, item in ipairs((out :: Map).items :: { Map }) do list[#list + 1] = item.sku :: string end
    table.sort(list)
    return list
end

local function define()
    test.describe("normalized command replay", function()
        test.it("rejects changes to receive notes and adjustment counts or notes", function()
            local h = inv.catalog({ "wh1" })
            local receive = { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 5, note = " delivery " }
            inv.must(h, "receive", receive)
            receive.note = "delivery"
            test.eq(inv.must(h, "receive", receive).replayed, true)
            receive.note = "other delivery"
            local _, changed_note = inv.call(h, "receive", receive)
            test.not_nil(changed_note)
            test.eq(changed_note:kind(), errors.CONFLICT)
            test.eq(changed_note:details().code, "idempotency_mismatch")
            local adjust = { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, on_hand = 4, note = "count" }
            inv.must(h, "adjust", adjust)
            adjust.on_hand = 3
            local _, changed_count = inv.call(h, "adjust", adjust)
            test.not_nil(changed_count)
            test.eq(changed_count:kind(), errors.CONFLICT)
            test.eq(changed_count:details().code, "idempotency_mismatch")
            adjust.on_hand, adjust.note = 4, "recount"
            local _, changed_adjust_note = inv.call(h, "adjust", adjust)
            test.not_nil(changed_adjust_note)
            test.eq(changed_adjust_note:details().code, "idempotency_mismatch")
            inv.invariant(h, "RDG-moss-40", "wh1")
        end)
    end)

    test.describe("stock", function()
        test.it("receives units into a row it creates and replays the same key without a second movement", function()
            local h = inv.catalog({ "wh1" })
            local key = inv.key()
            local first = inv.must(h, "receive", { key = key, product = { sku = SKU }, location = { code = "wh1" }, qty = 5, note = "delivery 1" })
            test.eq(first.replayed, false)
            test.eq((first.stock :: Map).on_hand, 5)
            test.eq((first.stock :: Map).available, 5)
            test.eq((first.movement :: Map).kind, "receive")
            local again = inv.must(h, "receive", { key = key, product = { sku = SKU }, location = { code = "wh1" }, qty = 5, note = "delivery 1" })
            test.eq(again.replayed, true)
            test.eq((again.stock :: Map).on_hand, 5)
            test.eq((again.movement :: Map).movement_id, (first.movement :: Map).movement_id)
            local _, mismatch = inv.call(h, "receive", { key = key, product = { sku = SKU }, location = { code = "wh1" }, qty = 6 })
            test.eq((mismatch :: error):kind(), errors.CONFLICT)
            test.eq(((mismatch :: error):details() :: Map).code, "idempotency_mismatch")
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 3 })
            inv.invariant(h, SKU, "wh1")
            test.eq(assert(inv.row(h, SKU, "wh1").stock).on_hand, 8)
        end)

        test.it("adjusts to a counted quantity, records the delta, and never below the units held", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 10 })
            inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 4 })
            local counted = inv.must(h, "adjust", { key = "count-1", product = { sku = SKU }, location = { code = "wh1" }, on_hand = 7, note = "cycle count" })
            test.eq((counted.movement :: Map).delta_on_hand, -3)
            test.eq((counted.stock :: Map).on_hand, 7)
            test.eq((counted.stock :: Map).available, 3)
            local replay = inv.must(h, "adjust", { key = "count-1", product = { sku = SKU }, location = { code = "wh1" }, on_hand = 7, note = "cycle count" })
            test.eq(replay.replayed, true)
            local _, low = inv.call(h, "adjust", { key = "count-2", product = { sku = SKU }, location = { code = "wh1" }, on_hand = 3 })
            test.eq((low :: error):kind(), errors.INVALID)
            test.eq(((low :: error):details() :: Map).code, "reserved_exceeds")
            inv.invariant(h, SKU, "wh1")
        end)

        test.it("refuses invalid stock writes and removes locations when the plugin deactivates", function()
            local h = inv.catalog({ "wh1", "wh2" })
            for _, qty in ipairs({ 0, -1, 1.5, 10000000000 }) do
                local _, err = inv.call(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = qty })
                test.not_nil(err, "qty " .. tostring(qty))
            end
            local _, unknown = inv.call(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "nowhere" }, qty = 1 })
            test.eq(((unknown :: error):details() :: Map).code, "unknown_location")
            local l2 = (inv.must(h, "list_locations", {}).locations :: { Map })[2]
            inv.must(h, "upsert_location", { location = { id = l2.location_id, code = "wh2", title = "WH2", active = false } })
            local _, inactive = inv.call(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh2" }, qty = 1 })
            test.eq(((inactive :: error):details() :: Map).code, "unknown_location")
            local _, nope = inv.call(h, "receive", { key = inv.key(), product = { sku = "NOPE" }, location = { code = "wh1" }, qty = 1 })
            test.eq((nope :: error):kind(), errors.NOT_FOUND)
            test.eq(#(inv.must(h, "list_locations", {}).locations :: { Map }), 2)
            local attachment = inv.context(h).attachment_id
            local current = assert(h.call("get_schema", {}))
            local family = current.declaration.families[1]
            local aspects = {}
            for _,aspect in ipairs(family.aspects) do if aspect ~= "inventory" then aspects[#aspects+1]=aspect end end
            family.aspects=aspects
            local _, derr = h.call("apply_schema", { declaration = { remove = { plugins = { inv.PLUGIN }, scopes = { inv.SCOPE } }, families = { family } } })
            test.is_nil(derr)
            local _, disabled = inv.call(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            test.eq(((disabled :: error):details() :: Map).code, "plugin_inactive")
            local _, inactive_read = inv.call(h, "list_locations", {})
            test.eq((inactive_read :: error):kind(), errors.NOT_FOUND)
            test.eq((inactive_read :: error):details().code, "plugin_inactive")
            local deadline = time.now():add(30 * time.SECOND)
            repeat
                local rows = assert(component.list_system({component_ids={attachment},limit=1}))
                if #rows == 0 then break end
                time.sleep("10ms")
            until not time.now():before(deadline)
            test.eq(#assert(component.list_system({component_ids={attachment},limit=1})),0)
            assert(h.call("apply_schema", { declaration = { plugins = { { use = inv.PLUGIN } } } }))
            inv.context(h)
            local listed = inv.must(h, "list_locations", {}).locations :: { Map }
            test.eq(#listed, 0)
        end)

        test.it("answers stock per product and location with the holds in flight", function()
            local h = inv.catalog({ "wh1", "wh2" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 5 })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh2" }, qty = 2 })
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-41" }, location = { code = "wh1" }, qty = 1 })
            inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 2 })
            local one = inv.must(h, "get_stock", { product = { sku = SKU } })
            test.eq(#(one.stock :: { Map }), 2)
            test.eq(#(one.held :: { Map }), 1)
            local at = inv.must(h, "get_stock", { product = { sku = SKU }, location = { code = "wh2" } })
            test.eq(#(at.stock :: { Map }), 1)
            test.eq(((at.stock :: { Map })[1]).available, 2)
            local many = inv.must(h, "get_stock", { products = { inv.product(h, SKU), inv.product(h, "RDG-moss-41") } })
            test.eq(#(many.stock :: { Map }), 3)
            local _, none = inv.call(h, "get_stock", {})
            test.eq((none :: error):kind(), errors.INVALID)
        end)

        test.it("filters the product grid by the stock scope", function()
            local h = inv.catalog({ "wh1", "wh2" })
            local wh1 = (inv.must(h, "list_locations", {}).locations :: { Map })[1].location_id :: string
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 5 })
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-41" }, location = { code = "wh2" }, qty = 3 })
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-slate-40" }, location = { code = "wh1" }, qty = 1 })
            inv.must(h, "reserve", { key = inv.key(), product = { sku = "RDG-slate-40" }, location = { code = "wh1" }, qty = 1 })
            local available = skus(h, { scopes = { { id = inv.SCOPE, where = { available = { gt = 0 } } } } })
            test.eq(#available, 2, json.encode(available))
            test.eq(available[1], "RDG-moss-40")
            test.eq(available[2], "RDG-moss-41")
            local at_wh1 = skus(h, { scopes = { { id = inv.SCOPE, where = { location = { eq = wh1 }, on_hand = { gte = 1 } } } } })
            test.eq(#at_wh1, 2)
            local reserved = skus(h, { scopes = { { id = inv.SCOPE, where = { reserved = { gt = 0 } } } } })
            test.eq(#reserved, 1)
            test.eq(reserved[1], "RDG-slate-40")
        end)
    end)
end

return { run = test.run_cases(define) }
