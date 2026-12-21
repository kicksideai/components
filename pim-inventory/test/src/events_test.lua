-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Inventory events on the inventory attachment's thread: the attachment kind
-- declares them as its outputs and the plugin publishes one port per event;
-- every movement publishes stock.changed with the balances after it,
-- reservations publish their state changes, a product falling under its reorder
-- point publishes stock.low, publication converges after a failed append, and a
-- platform member publishes through the module's own grants.
local test = require("test")
local registry = require("registry")
local json = require("json")
local fixture = require("fixture")
local inv = require("inv")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")
local claim = require("claim")
local funcs = require("funcs")
local sql = require("sql")

type Map = { [string]: unknown }
type List = { Map }

local SKU = "RDG-moss-40"
local NS = "kickside.pim.inventory.events:"
local OUTPUTS = "kickside.pim.inventory.binding:attachment"
local SOURCE = "kickside.pim.inventory"
local EVENT_TYPES = { "stock.changed", "stock.low", "reservation.held", "reservation.committed", "reservation.released", "reservation.expired" }

local function body_of(e: Map): Map return e.body :: Map end

-- with_movement answers the events of event_type whose body names movement_id.
local function with_movement(h: fixture.Handle, event_type: string, movement_id: string): List
    local out: List = {}
    for _, e in ipairs(inv.events(h, NS .. event_type)) do
        if body_of(e).movement_id == movement_id then out[#out + 1] = e end
    end
    return out
end

-- valid asserts that an event body is accepted by the schema its type declares.
local function valid(e: Map)
    local entry = assert(registry.get(e.type :: string))
    local ok, err = json.validate((entry :: Map).data.schema, e.body)
    test.is_true(ok == true, tostring(e.type) .. " body breaks its schema: " .. tostring(err) .. " " .. json.encode(e.body))
end

local function reserve(h: fixture.Handle, qty: integer, code: string?): Map
    return inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = code or "wh1" }, qty = qty })
end

-- reorder_point sets the point on the model; the variant under test inherits it.
local function reorder_point(h: fixture.Handle, value: integer)
    local out, err = h.call("apply", { items = { { product = { sku = "RDG" }, expect_version = "any", set = { { attr = "inventory.reorder_point", value = value } } } } })
    assert(not err, tostring(err))
    local outcome = ((out :: Map).outcomes :: { Map })[1]
    test.eq(outcome.outcome, "updated", json.encode(outcome))
    local got = assert(h.call("get", { product = { sku = SKU } })) :: Map
    local cell = (got.values :: Map)["inventory.reorder_point"] :: Map?
    assert(cell, "the product resolves inventory.reorder_point: " .. json.encode(got.values))
    test.eq(cell.value, value)
    test.eq(math.type(cell.value), "integer")
end

local function define()
    test.describe("inventory events", function()
        test.it("declares its events as outputs of the attachment kind and one port per event", function()
            local kind = assert(registry.get(OUTPUTS)) :: Map
            test.eq(kind.kind, "contract.binding")
            local classes: { [string]: boolean } = {}
            for _, c in ipairs((kind.meta :: Map).class :: { string }) do classes[c] = true end
            test.is_true(classes["pim_inventory_attachment"] == true, "the attachment kind owns the inventory thread class")
            local outputs: { [string]: boolean } = {}
            for _, o in ipairs(((kind.meta :: Map).events :: Map).output :: List) do
                test.eq(o.system_only, true, tostring(o.type))
                outputs[o.type :: string] = true
            end
            for _, name in ipairs(EVENT_TYPES) do
                local id = NS .. name
                test.is_true(outputs[id] == true, id .. " is an output of the attachment kind")
                local event = assert(registry.get(id)) :: Map
                test.eq((event.meta :: Map).type, "kickside.core.threads.event")
                test.eq((event.meta :: Map).output_kind, OUTPUTS)
                test.eq(((event.data :: Map).schema :: Map).additionalProperties, false, id .. " closes its body")
            end
            local ports = assert(registry.find({ [".kind"] = "registry.entry", ["meta.type"] = "kickside.automation.port" })) :: List
            local seen: { [string]: boolean } = {}
            for _, p in ipairs(ports) do
                if tostring(p.id):find("^kickside%.pim%.inventory%.events:") then
                    local data = p.data :: Map
                    test.eq(data.binding, OUTPUTS, tostring(p.id))
                    test.is_true(outputs[data.event :: string] == true, tostring(p.id) .. " names a declared output")
                    local picker = (data.config_schema :: Map).thread_id :: Map
                    test.eq(picker.picker, "wc-component-picker")
                    test.eq(picker.class, "pim_inventory_attachment")
                    test.eq(picker.role, "primary")
                    test.eq(picker.required, true)
                    seen[data.event :: string] = true
                end
            end
            for id in pairs(outputs) do test.is_true(seen[id] == true, id .. " has a port") end
        end)

        test.it("publishes stock.changed for every movement with the balances after it, once", function()
            local h = inv.catalog({ "wh1" })
            local key = inv.key()
            local first = inv.must(h, "receive", { key = key, product = { sku = SKU }, location = { code = "wh1" }, qty = 5, note = "delivery 1" })
            local movement_id = (first.movement :: Map).movement_id :: string
            local changed = with_movement(h, "stock.changed", movement_id)
            test.eq(#changed, 1)
            local e = changed[1]
            valid(e)
            test.eq(e.external_source, SOURCE)
            test.eq(e.external_id, movement_id)
            local body = body_of(e)
            test.eq(body.kind, "receive")
            test.eq(body.key, key)
            test.eq(body.product_id, inv.product(h, SKU))
            test.eq(body.delta_on_hand, 5)
            test.eq(body.delta_reserved, 0)
            test.eq(body.on_hand, 5)
            test.eq(body.reserved, 0)
            test.eq(body.available, 5)
            test.eq(body.note, "delivery 1")
            test.not_nil(inv.published(h, movement_id))
            inv.must(h, "receive", { key = key, product = { sku = SKU }, location = { code = "wh1" }, qty = 5, note = "delivery 1" })
            test.eq(#with_movement(h, "stock.changed", movement_id), 1, "a replay publishes nothing")
            local second = inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 3 })
            local after = with_movement(h, "stock.changed", (second.movement :: Map).movement_id :: string)
            test.eq(#after, 1)
            test.eq(body_of(after[1]).on_hand, 8)
            test.eq(#inv.events(h, NS .. "stock.changed"), 2)
            test.eq(#inv.events(h, NS .. "stock.low"), 0, "no reorder point, no low stock")
        end)

        test.it("publishes a reservation's states as it is held, committed, released and expired", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 10 })
            local a = reserve(h, 2)
            local a_id = (a.reservation :: Map).reservation_id :: string
            local held = inv.events(h, NS .. "reservation.held")
            test.eq(#held, 1)
            valid(held[1])
            local hb = body_of(held[1])
            test.eq(hb.reservation_id, a_id)
            test.eq(hb.qty, 2)
            test.eq(hb.state, "held")
            test.eq(hb.key, (a.reservation :: Map).key)
            test.eq(hb.expires_at, (a.reservation :: Map).expires_at)
            test.eq(held[1].external_id, tostring(hb.movement_id) .. "/reservation")
            local reserve_changes = inv.events(h, NS .. "stock.changed")
            test.eq(body_of(reserve_changes[#reserve_changes]).kind, "reserve")
            test.eq(body_of(reserve_changes[#reserve_changes]).reserved, 2)

            inv.must(h, "commit", { reservation_id = a_id })
            local committed = inv.events(h, NS .. "reservation.committed")
            test.eq(#committed, 1)
            valid(committed[1])
            test.eq(body_of(committed[1]).reservation_id, a_id)
            test.eq(body_of(committed[1]).state, "committed")
            inv.must(h, "commit", { reservation_id = a_id })
            test.eq(#inv.events(h, NS .. "reservation.committed"), 1, "a replayed commit publishes nothing")

            local b = reserve(h, 3)
            inv.must(h, "release", { reservation_id = (b.reservation :: Map).reservation_id })
            local released = inv.events(h, NS .. "reservation.released")
            test.eq(#released, 1)
            valid(released[1])
            test.eq(body_of(released[1]).reservation_id, (b.reservation :: Map).reservation_id)
            test.eq(body_of(released[1]).qty, 3)

            local c = reserve(h, 1)
            inv.backdate(h, (c.reservation :: Map).reservation_id :: string)
            test.eq(inv.must(h, "sweep", {}).expired, 1)
            local expired = inv.events(h, NS .. "reservation.expired")
            test.eq(#expired, 1)
            valid(expired[1])
            test.eq(body_of(expired[1]).reservation_id, (c.reservation :: Map).reservation_id)
            test.eq(body_of(expired[1]).state, "expired")
            local changes = inv.events(h, NS .. "stock.changed")
            test.eq(body_of(changes[#changes]).kind, "expire")
            test.eq(body_of(changes[#changes]).reserved, 0)
            for _, e in ipairs(changes) do valid(e) end
            inv.invariant(h, SKU, "wh1")
        end)

        test.it("keeps a backdated hold for explicit sweep when a deadline publisher attempts to claim it", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            local held = reserve(h, 1)
            local reservation_id = (held.reservation :: Map).reservation_id :: string
            local db = assert(store.open())
            local jobs = assert(db:query("SELECT id FROM kickside_job WHERE owner_id=$1 AND job_type=$2", { h.id, "kickside.pim.inventory.jobs:expiry" }))
            db:release()
            test.eq(#jobs, 1)
            inv.backdate(h, reservation_id)
            -- The worker attempts its claim between fixture preparation and sweep.
            local leased = assert(store.transaction("deadline claim", function(tx: persist_types.Executor, dialect: string): (Map?, error?)
                local row, err = claim.lease_row(tx :: sql.Transaction, dialect, jobs[1].id :: string, inv.key(), "2100-01-01T00:00:00Z", "2000-01-01T00:00:00Z")
                if err then return nil, err end
                return { claimed = row ~= nil }, nil
            end))
            if leased.claimed then
                local _, err = funcs.call("kickside.pim.inventory.jobs:expiry", { payload = { catalog_id = h.id } })
                test.is_nil(err, tostring(err))
            end
            test.eq(inv.must(h, "sweep", {}).expired, 1, "the explicit sweep owns the backdated hold")
            local expired = inv.events(h, NS .. "reservation.expired")
            test.eq(#expired, 1)
            test.eq(body_of(expired[1]).reservation_id, reservation_id)
            test.not_nil(inv.published(h, body_of(expired[1]).movement_id :: string))
            inv.invariant(h, SKU, "wh1")
        end)

        test.it("publishes stock.low when the product's available units fall under its reorder point, once per crossing", function()
            local h = inv.catalog({ "wh1", "wh2" })
            reorder_point(h, 3)
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 2 })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh2" }, qty = 2 })
            test.eq(#inv.events(h, NS .. "stock.low"), 0, "four units over a reorder point of three")
            local crossing = reserve(h, 2, "wh1")
            local low = inv.events(h, NS .. "stock.low")
            test.eq(#low, 1)
            valid(low[1])
            local body = body_of(low[1])
            test.eq(body.product_id, inv.product(h, SKU))
            test.eq(body.reorder_point, 3)
            test.eq(body.available, 2, "available counts every location")
            test.eq(body.location_id, (crossing.stock :: Map).location_id)
            test.eq(low[1].external_id, tostring(body.movement_id) .. "/low")
            reserve(h, 1, "wh2")
            test.eq(#inv.events(h, NS .. "stock.low"), 1, "staying under the point publishes nothing")
            inv.must(h, "release", { reservation_id = (crossing.reservation :: Map).reservation_id })
            test.eq(#inv.events(h, NS .. "stock.low"), 1, "recovering publishes nothing")
            inv.must(h, "adjust", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, on_hand = 0 })
            local again = inv.events(h, NS .. "stock.low")
            test.eq(#again, 2, "a count under the point after a recovery is a new crossing")
            test.eq(body_of(again[2]).available, 1)
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            test.eq(#inv.events(h, NS .. "stock.low"), 2, "receiving while under the point publishes nothing")
        end)

        test.it("publishes what a failed append left behind on the next command without a duplicate", function()
            local h = inv.catalog({ "wh1" })
            local first = inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 4 })
            local movement_id = (first.movement :: Map).movement_id :: string
            inv.unpublish(h, movement_id)
            test.is_nil(inv.published(h, movement_id))
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            test.eq(#with_movement(h, "stock.changed", movement_id), 1, "the writer holds one event per external identity")
            test.not_nil(inv.published(h, movement_id))
            test.eq(#inv.events(h, NS .. "stock.changed"), 2)
        end)

        test.it("lets a platform member with catalog WRITE publish through the module's own grants", function()
            local h = inv.catalog({ "wh1" })
            local call, member_id = inv.member(h, inv.READ + inv.WRITE)
            local out, err = call("receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 2 })
            assert(not err, "member receive: " .. tostring(err) .. " " .. json.encode(err and err:details() or {}))
            local movement_id = ((out :: Map).movement :: Map).movement_id :: string
            local changed = with_movement(h, "stock.changed", movement_id)
            test.eq(#changed, 1)
            test.eq(body_of(changed[1]).actor, member_id)
        end)

        test.it("grants members discovery of events, ports and the attachment kind without duplicate Block grants", function()
            local policy = assert(registry.get("kickside.pim.inventory.security:module_access")) :: Map
            local resources: { [string]: boolean } = {}
            for _, r in ipairs(((policy.data :: Map).policy :: Map).resources :: { string }) do resources[r] = true end
            test.is_true(resources[OUTPUTS] == true, OUTPUTS)
            for _, name in ipairs(EVENT_TYPES) do
                test.is_true(resources[NS .. name] == true, NS .. name)
                test.is_true(resources["kickside.pim.inventory.events:" .. name:gsub("%.", "_") .. "_port"] == true, "port of " .. name)
            end
            for _, name in ipairs({ "get_stock", "receive", "adjust", "reserve", "commit", "release" }) do
                test.is_nil(resources["kickside.pim.inventory.blocks:" .. name], "no duplicate block grant")
                test.eq(assert(registry.get("kickside.pim.inventory.traits:" .. name)).meta.type, "tool")
            end
        end)
    end)
end

return { run = test.run_cases(define) }
