-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local inv = require("inv")
local faults = require("faults")
local store = require("store")
local types = require("types")
local funcs = require("funcs")
local sql = require("sql")
local channel = require("channel")
local time = require("time")
local ledger = require("ledger")
local clock = require("clock")
local job_clock = require("job_clock")
local contract = require("contract")
local security = require("security")
local registry = require("registry")
local component = require("component")
type Map = { [string]: unknown }
local SKU = "RDG-moss-40"
local NS = "kickside.pim.inventory.events:"

local function receive(h, key)
    return inv.call(h, "receive", { key = key, product = { sku = SKU }, location = { code = "wh1" }, qty = 5 })
end

local function pending(h): { types.Movement }
    local db = assert(store.open())
    local rows = assert(store.unpublished_movements(db, h.id, 5000))
    db:release()
    return rows
end

local function await(command): (unknown, error?)
    local deadline = time.after("60s")
    local selected = channel.select({ command:response():case_receive(), deadline:case_receive() })
    assert(selected.channel ~= deadline, "command completes")
    local result, err = command:result()
    return result and result:data(), err
end

local function publication_pending(err: error, boundary: string?)
    test.eq(err:kind(), errors.UNAVAILABLE)
    test.is_true(err:retryable())
    test.eq(err:details().code, "publication_pending")
    test.eq(err:details().committed, true)
    if boundary then
        local cause = err:details().cause
        test.eq(cause.kind, errors.UNAVAILABLE)
        test.eq(cause.details.code, "publication_test_refusal")
        test.eq(cause.details.boundary, boundary)
    end
end

local function define()
    test.describe("publication recovery", function()
        test.it("preserves committed ledger work after a real append failure and publishes it on replay", function()
            local h = inv.catalog({ "wh1" })
            local remove = faults.install(h.id, false)
            local key = inv.key()
            local out, err = receive(h, key)
            remove()
            test.is_nil(out)
            test.not_nil(err)
            publication_pending(err, "append")
            local rows = pending(h)
            test.eq(#rows, 1)
            test.eq(#inv.events(h, NS .. "stock.changed"), 0)
            local replay, rerr = receive(h, key)
            test.is_nil(rerr, tostring(rerr))
            test.eq((replay :: Map).replayed, true)
            test.eq(#inv.events(h, NS .. "stock.changed"), 1)
            test.not_nil(inv.published(h, rows[1].movement_id))
        end)

        test.it("deduplicates append success followed by stamp failure and concurrent publishers", function()
            local h = inv.catalog({ "wh1" })
            local remove = faults.install(h.id, true)
            local key = inv.key()
            local out, err = receive(h, key)
            remove()
            test.is_nil(out)
            test.not_nil(err)
            publication_pending(err, "stamp")
            local rows = pending(h)
            test.eq(#rows, 1)
            test.eq(#inv.events(h, NS .. "stock.changed"), 1)
            local first = assert(inv.async(h, "sweep", {}))
            local second = assert(inv.async(h, "sweep", {}))
            local _, aerr = await(first)
            local _, berr = await(second)
            test.is_nil(aerr, tostring(aerr))
            test.is_nil(berr, tostring(berr))
            test.eq(#inv.events(h, NS .. "stock.changed"), 1)
            test.not_nil(inv.published(h, rows[1].movement_id))
        end)

        test.it("drains a committed expiry after append failure even when no held reservation expires", function()
            local h = inv.catalog({ "wh1" })
            assert(receive(h, inv.key()))
            local held = inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            inv.backdate(h, held.reservation.reservation_id :: string)
            local remove = faults.install(h.id, false)
            local failed, ferr = inv.retain(function(result)
                for _, entry in ipairs(result.blocked or {}) do if entry.component_id == h.id then return true end end
                return false
            end)
            remove()
            test.is_nil(ferr)
            test.eq(failed.success, true)
            local own = nil
            for _, entry in ipairs(failed.blocked) do if entry.component_id == h.id then own = entry end end
            assert(own, "retention reports this catalog as blocked")
            test.eq(type(own.error), "userdata", "retention preserves its native failure")
            test.eq(#pending(h), 1)
            local recovered, rerr = inv.retain(function() return #pending(h) == 0 end)
            test.is_nil(rerr, tostring(rerr))
            test.eq(recovered.success, true)
            test.eq(#pending(h), 0)
            local events = inv.events(h, NS .. "reservation.expired")
            test.eq(#events, 1)
            test.eq(events[1].body.actor, h.actor:id())
        end)

        test.it("continues publication after its page when no reservation expires", function()
            local h = inv.catalog({ "wh1" })
            local first = inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            local db = assert(store.open())
            assert(db:execute([[WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<201)
                INSERT INTO kickside_pim_inventory_movement
                (catalog_id,movement_id,product_id,location_id,kind,delta_on_hand,delta_reserved,on_hand,reserved,product_available,actor,at)
                SELECT m.catalog_id,'retention-' || CAST(n.i AS TEXT),m.product_id,m.location_id,'adjust',0,0,1,0,1,m.actor,'2000-01-01T00:00:00Z'
                FROM kickside_pim_inventory_movement m CROSS JOIN n WHERE m.catalog_id=$1 AND m.movement_id=$2]], { h.id, first.movement.movement_id }))
            db:release()
            local page = assert(inv.retain(function() return #pending(h) == 1 end))
            test.eq(page.success, true)
            test.eq(page.deleted, 0)
            test.eq(page.needs_continue, true)
            test.eq(#pending(h), 1)
            local last = assert(inv.retain(function() return #pending(h) == 0 end))
            test.eq(last.success, true)
            test.eq(#pending(h), 0)
            test.eq(#inv.events(h, NS .. "stock.changed"), 202)
        end)

        test.it("refuses command success when its movement is beyond the publication budget", function()
            local h = inv.catalog({ "wh1" })
            local first = inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            local db = assert(store.open())
            local _, seed_err = db:execute([[WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<4001)
                INSERT INTO kickside_pim_inventory_movement
                (catalog_id,movement_id,product_id,location_id,kind,delta_on_hand,delta_reserved,on_hand,reserved,product_available,actor,at)
                SELECT m.catalog_id,'backlog-' || CAST(n.i AS TEXT),m.product_id,m.location_id,'adjust',0,0,1,0,1,m.actor,'2000-01-01T00:00:00Z'
                FROM kickside_pim_inventory_movement m CROSS JOIN n WHERE m.catalog_id=$1 AND m.movement_id=$2]], { h.id, first.movement.movement_id })
            db:release()
            test.is_nil(seed_err, tostring(seed_err))
            local key = inv.key()
            local out, err = receive(h, key)
            test.is_nil(out)
            test.not_nil(err)
            test.eq(err:kind(), errors.UNAVAILABLE)
            test.eq(err:details().code, "publication_pending")
            test.eq(err:retryable(), true)
            publication_pending(err, nil)
            local replay, rerr = receive(h, key)
            test.is_nil(rerr, tostring(rerr))
            test.eq(replay.replayed, true)
            test.not_nil(inv.published(h, replay.movement.movement_id))
            test.eq(#pending(h), 0)
        end)
    end)

    test.describe("deadline, feed and stock serialization", function()
        test.it("schedules the earliest held deadline and executes expiry without another command", function()
            local h = inv.catalog({ "wh1" })
            assert(receive(h, inv.key()))
            local held = inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1, ttl_seconds = 120 })
            local db = assert(store.open())
            local rows = assert(db:query("SELECT id,scheduled_at FROM kickside_job WHERE owner_id=$1 AND job_type=$2 AND status IN ('pending','running')", { h.id, "kickside.pim.inventory.jobs:expiry" }))
            db:release()
            test.eq(#rows, 1, "one durable deadline job belongs to the catalog")
            inv.backdate(h, held.reservation.reservation_id :: string, true)
            local jobs = require("jobs")
            assert(jobs.wake_job(rows[1].id, { control = true }))
            local deadline = time.now():add(30 * time.SECOND)
            local current = inv.must(h, "get_reservation", { reservation_id = held.reservation.reservation_id })
            while (current.reservation.state == "held" or #pending(h) > 0) and time.now():before(deadline) do
                time.sleep("20ms")
                current = inv.must(h, "get_reservation", { reservation_id = held.reservation.reservation_id })
            end
            test.eq(current.reservation.state, "expired")
            test.eq(#pending(h), 0, "deadline expiry finishes publication")
            local events = inv.events(h, NS .. "reservation.expired")
            test.eq(#events, 1)
            test.eq(events[1].body.actor, h.actor:id(), "deadline work resolves the catalog execution identity")
        end)

        test.it("moves one durable slot to the earliest held deadline", function()
            local h = inv.catalog({ "wh1" })
            assert(receive(h, inv.key()))
            inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1, ttl_seconds = 300 })
            local earlier = inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1, ttl_seconds = 60 })
            local deadline = time.now():add(30 * time.SECOND)
            local matched = false
            while time.now():before(deadline) do
                local db = assert(store.open())
                local rows = assert(db:query("SELECT status,scheduled_at FROM kickside_job WHERE owner_id=$1 AND job_type=$2 AND status IN ('pending','running')", { h.id, "kickside.pim.inventory.jobs:expiry" }))
                db:release()
                test.eq(#rows, 1)
                if rows[1].status == "pending" and assert(job_clock.parse(rows[1].scheduled_at)):unix() == inv.seconds(earlier.reservation.expires_at :: string) then matched = true; break end
                time.sleep("20ms")
            end
            test.eq(matched, true, "the slot sleeps at the earliest held deadline")
        end)

        test.it("accepts repeated bootstrap changes without owning a feed cursor", function()
            local h = inv.catalog({ "wh1" })
            local applied = assert(h.call("apply", { items = { { product = { sku = "gap-added" }, create = { family = "footwear" } } } }))
            test.eq(applied.applied, true)
            local product_id = inv.product(h, "gap-added")
            local first = inv.project(h, { { product_id = product_id, op = "upsert" } })
            local again = inv.project(h, { { product_id = product_id, op = "upsert" } })
            test.eq(first.released, 0)
            test.eq(again.released, 0)
            test.is_false(again.needs_continue)
        end)

        test.it("serializes a controlled cross-location crossing across the whole product", function()
            local h = inv.catalog({ "wh1", "wh2" })
            local view = assert(h.call("apply", { items = { { product = { sku = "RDG" }, expect_version = "any", set = { { attr = "inventory.reorder_point", value = 8 } } } } }))
            test.eq(view.applied, true)
            for _, code in ipairs({ "wh1", "wh2" }) do
                inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = code }, qty = 5 })
            end
            local db = assert(store.open())
            if db:type() == sql.type.POSTGRES then
                local location = assert(store.location_by_code(db, h.id, "wh1"))
                local tx = assert(db:begin())
                local product_id = inv.product(h, SKU)
                local first = assert(ledger.reserve({ tx = tx, dialect = sql.type.POSTGRES, catalog_id = h.id, actor = h.actor:id(), now = clock.utc_now() }, inv.key(), product_id, location.location_id, 2, clock.offset(120), 120, 8))
                local second = assert(inv.async(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh2" }, qty = 2 }))
                local delay = time.after("100ms")
                local selected = channel.select({ second:response():case_receive(), delay:case_receive() })
                local blocked = selected.channel == delay
                assert(tx:commit())
                db:release()
                local _, err = await(second)
                test.is_nil(err, tostring(err))
                test.eq(blocked, true, "the other location waits for the product decision to commit")
                test.eq(first.stock.available, 3)
            else
                db:release()
                inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 2 })
                inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh2" }, qty = 2 })
            end
            local low = inv.events(h, NS .. "stock.low")
            test.eq(#low, 1)
            test.eq(low[1].body.available, 6)
            inv.invariant(h, SKU, "wh1")
            inv.invariant(h, SKU, "wh2")
        end)
    end)

    test.describe("lifecycle and bounded work", function()
        test.it("refuses member direct teardown and forged cross-catalog deletable context", function()
            local h = inv.catalog({ "wh1" })
            local target = inv.catalog({ "wh1" })
            local attachment = inv.context(target)
            local _, _, executor = inv.member(h, inv.READ + inv.WRITE)
            local _, direct = executor:with_context({ component_id = attachment.attachment_id }):call("kickside.pim.inventory.binding:attachment_delete", {})
            test.not_nil(direct)
            test.eq(direct:kind(), errors.PERMISSION_DENIED)
            local _, forged = executor:call("app:inv_call", { op = "teardown", catalog_id = h.id, request = { component_id = attachment.attachment_id, catalog_id = target.id } })
            test.not_nil(forged)
            test.eq(forged:kind(), errors.PERMISSION_DENIED)
            test.eq(#inv.must(target, "list_locations", {}).locations, 1)
        end)

        test.it("admits attachment DELETE holders and framework maintenance identities through one authority rule", function()
            for _, maintenance in ipairs({ false, true }) do
                local h = inv.catalog({ "wh1" })
                local attachment = inv.context(h)
                local executor = h.executor
                if not maintenance then
                    local service = assert(component.get_service())
                    assert(service:grant_subtree({ root_component_id = attachment.attachment_id,
                        subject = { subject_id = h.actor:id(), subject_type = "user" }, access_mask = component.ACCESS.DELETE }))
                end
                if maintenance then
                    local actor = assert(security.new_actor("system:kickside.component.retention"))
                    executor = funcs.new():with_actor(actor):with_scope(assert(security.new_scope({ assert(security.policy("app:user")) })))
                end
                local out, err = executor:with_context({ component_id = attachment.attachment_id }):call("kickside.pim.inventory.binding:attachment_delete", {})
                test.is_nil(err, (maintenance and "maintenance: " or "delete holder: ") .. tostring(err))
                test.is_true(out.success)
                test.eq(#inv.must(h, "list_locations", {}).locations, 0)
            end
        end)

        test.it("refuses an inventory migration whose first DDL statement fails", function()
            local out, err = funcs.call("kickside.pim.inventory.migrations:01_inventory", {
                database_id = "app:db", direction = "up", id = "inventory-ddl-refusal-probe" })
            test.is_nil(err, tostring(err))
            test.eq(out.failed, 1)
            test.eq(out.applied, 0)
            test.eq(out.migrations[1].status, "error")
        end)

        test.it("binds the inventory database grant to the host database", function()
            local entry = assert(registry.get("kickside.pim.inventory.security:storage"))
            test.eq(entry.data.policy.resources, "app:db")
        end)

        test.it("refuses invalid hold durations through the Settings writer", function()
            local def = assert(contract.get("kickside.settings:settings"))
            local settings = assert(def:with_actor(security.actor()):with_scope(security.scope()):open())
            for _, value in ipairs({ 59, 2592001 }) do
                local out = settings:set({ namespace = "kickside.pim.inventory", key = "hold_seconds", value = value })
                test.eq(out.success, false, "invalid duration " .. value)
            end
            local out = settings:set({ namespace = "kickside.pim.inventory", key = "hold_seconds", value = 60 })
            test.eq(out.success, true)
            test.eq(settings:unset({ namespace = "kickside.pim.inventory", key = "hold_seconds" }).success, true)
        end)
    end)
end
return { run = test.run_cases(define) }
