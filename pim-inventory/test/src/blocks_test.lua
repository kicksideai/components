-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Contributed tools expose inventory capabilities without duplicate Blocks.
local test = require("test")
local registry = require("registry")
local json = require("json")
local funcs = require("funcs")
local fixture = require("fixture")
local inv = require("inv")

type Map = { [string]: unknown }

local SKU = "RDG-moss-40"
local NS = "kickside.pim.inventory.traits:"
local BLOCKS = { "get_stock", "receive", "adjust", "reserve", "commit", "release" }

local function entry(id: string): Map
    local value, err = registry.get(id)
    assert(not err and value, id .. ": " .. tostring(err))
    return value :: Map
end

local function target(method: string): string return NS .. method end

local function run(h: fixture.Handle, block: string, input: Map): (Map?, error?)
    input.catalog_id = h.id
    local out, err = (h.executor :: funcs.Executor):call(target(block), input)
    if err then return nil, err end
    return out :: Map, nil
end

local function must(h: fixture.Handle, block: string, input: Map): Map
    local out, err = run(h, block, input)
    assert(not err, block .. ": " .. tostring(err) .. " " .. json.encode(err and err:details() or {}))
    return out :: Map
end

local function define()
    test.describe("inventory contributed capabilities", function()
        test.it("contributes the command and read tools without parallel Blocks", function()
            local duplicates = assert(registry.find({ [".ns"] = "kickside.pim.inventory.blocks", ["meta.type"] = "kickside.block" }))
            test.eq(#duplicates, 0)
            for _, name in ipairs(BLOCKS) do
                local e = entry(NS .. name)
                test.eq(e.kind, "function.lua", name)
                test.eq(e.meta.type, "tool", name)
                local input = assert(json.decode(e.meta.input_schema))
                test.eq(input.properties.catalog_id.type, "string", name)
                test.eq(input.required[1], "catalog_id", name)
                local output = assert(json.decode(e.meta.output_schema))
                test.eq(output.properties.success.const, true, name)
            end
        end)

        test.it("runs contributed stock tools as the caller over the inventory contract", function()
            local h = inv.catalog({ "wh1" })
            local received = must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 6, note = "block" })
            test.eq((received.movement :: Map).kind, "receive")
            test.eq((received.stock :: Map).on_hand, 6)
            local stock = must(h, "get_stock", { product = { sku = SKU }, location = { code = "wh1" } })
            test.eq(((stock.stock :: { Map })[1]).available, 6)
            local held = must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 2 })
            test.eq((held.reservation :: Map).state, "held")
            local committed = must(h, "commit", { reservation_id = (held.reservation :: Map).reservation_id })
            test.eq((committed.reservation :: Map).state, "committed")
            test.eq((committed.stock :: Map).on_hand, 4)
            local second = must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            local released = must(h, "release", { key = (second.reservation :: Map).key })
            test.eq((released.reservation :: Map).state, "released")
            local counted = must(h, "adjust", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, on_hand = 3, note = "count" })
            test.eq((counted.movement :: Map).delta_on_hand, -1)
            local _, short = run(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 9 })
            test.eq((short :: error):kind(), errors.INVALID)
            test.eq(((short :: error):details() :: Map).code, "insufficient_stock")
            local _, nowhere = run(h, "get_stock", { product = { sku = SKU }, location = { code = "nowhere" } })
            test.eq((nowhere :: error):kind(), errors.INVALID)
            inv.invariant(h, SKU, "wh1")
        end)

        test.it("refuses a tool call without a catalog or by a caller the catalog does not admit", function()
            local h = inv.catalog({ "wh1" })
            local _, err = (h.executor :: funcs.Executor):call(target("get_stock"), { product = { sku = SKU } })
            test.eq((err :: error):kind(), errors.INVALID)
            local other = fixture.catalog()
            local _, denied = (other.executor :: funcs.Executor):call(target("get_stock"), { product = { sku = SKU }, catalog_id = h.id })
            test.eq((denied :: error):kind(), errors.PERMISSION_DENIED)
        end)
    end)
end

return { run = test.run_cases(define) }
