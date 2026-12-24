-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local inv = require("inv")
local store = require("store")
local ledger = require("ledger")
local clock = require("clock")
local funcs = require("funcs")
local persist_types = require("persist_types")
local types = require("types")
type Map = { [string]: unknown }
local SKU = "RDG-moss-40"
local TABLES = { "movement", "reservation", "stock", "location", "attachment" }
local function counts(catalog_id: string): Map
    local db = assert(store.open())
    local out: Map = {}
    for _, name in ipairs(TABLES) do
        local rows = assert(db:query("SELECT COUNT(*) AS n FROM kickside_pim_inventory_" .. name .. " WHERE catalog_id=$1", { catalog_id }))
        out[name] = tonumber(rows[1].n)
    end
    db:release()
    return out
end
local function total(values: Map): integer
    local n = 0
    for _, name in ipairs(TABLES) do n = n + (values[name] :: integer) end
    return n
end
local function seed_holds(h)
    local product_id = inv.product(h, SKU)
    assert(store.transaction("seed holds", function(tx: persist_types.Executor, dialect: string): (boolean?, error?)
        local location = assert(store.location_by_code(tx, h.id, "wh1"))
        for i = 1, 201 do
            local _, err = ledger.reserve({ tx = tx, dialect = dialect, catalog_id = h.id, actor = h.actor:id(), now = clock.utc_now() }, "hold-" .. i,
                product_id, location.location_id, 1, clock.offset(3600), 3600, nil)
            if err then return nil, err end
        end
        return true, nil
    end))
    local db = assert(store.open())
    assert(db:execute("UPDATE kickside_pim_inventory_reservation SET expires_at='2000-01-01T00:00:00Z' WHERE catalog_id=$1", { h.id }))
    db:release()
    return product_id
end

local function seed_many(h, count: integer, expired: boolean): string
    inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = count + 10 })
    local held = inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
    local db = assert(store.open())
    assert(db:execute([[WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<$1)
        INSERT INTO kickside_pim_inventory_reservation
        (catalog_id,reservation_id,key,product_id,location_id,qty,state,expires_at,ttl_seconds,actor,created_at,updated_at)
        SELECT catalog_id,'bulk-' || CAST(n.i AS TEXT),'bulk-' || CAST(n.i AS TEXT),product_id,location_id,1,'held',
            expires_at,ttl_seconds,actor,created_at,updated_at
        FROM kickside_pim_inventory_reservation CROSS JOIN n WHERE catalog_id=$2 AND reservation_id=$3]], { count - 1, h.id, held.reservation.reservation_id }))
    assert(db:execute([[INSERT INTO kickside_pim_inventory_movement
        (catalog_id,movement_id,product_id,location_id,kind,delta_on_hand,delta_reserved,on_hand,reserved,product_available,actor,at,published_at)
        SELECT catalog_id,'bulk-opening',product_id,location_id,'reserve',0,$1,on_hand,$2,on_hand-$3,actor,at,at
        FROM kickside_pim_inventory_movement WHERE catalog_id=$4 AND reservation_id=$5]],
        { count - 1, count, count, h.id, held.reservation.reservation_id }))
    assert(db:execute("UPDATE kickside_pim_inventory_stock SET reserved=$1,available=on_hand-$2 WHERE catalog_id=$3", { count, count, h.id }))
    if expired then assert(db:execute("UPDATE kickside_pim_inventory_reservation SET expires_at='2000-01-01T00:00:00Z' WHERE catalog_id=$1", { h.id })) end
    db:release()
    return held.reservation.product_id
end

local function define()
    test.describe("bounded inventory batches", function()
        test.it("sweeps every overdue hold beyond the feed-page budget", function()
            local h = inv.catalog({ "wh1" })
            seed_many(h, 4001, true)
            local result, err = inv.call(h, "sweep", {})
            local db = assert(store.open())
            local rows = assert(db:query("SELECT COUNT(*) AS n FROM kickside_pim_inventory_reservation WHERE catalog_id=$1 AND state='held'", { h.id }))
            db:release()
            test.eq(tonumber(rows[1].n), 0)
            test.not_nil(result)
            test.is_nil(err, tostring(err))
            test.eq(result.expired, 4001)
            inv.invariant(h, SKU, "wh1")
        end)

        test.it("pages location discovery without truncation", function()
            local h = inv.catalog({ "wh1" })
            local db = assert(store.open())
            assert(db:execute([[WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<201)
                INSERT INTO kickside_pim_inventory_location (catalog_id,location_id,code,title,active,created_at,updated_at)
                SELECT catalog_id,'page-' || CAST(n.i AS TEXT),'page-' || CAST(n.i AS TEXT),title,active,created_at,updated_at
                FROM kickside_pim_inventory_location CROSS JOIN n WHERE catalog_id=$1 AND code='wh1']], { h.id }))
            db:release()
            local seen: { [string]: boolean } = {}
            local after: string? = nil
            local count = 0
            repeat
                local page = inv.must(h, "list_locations", { after = after })
                test.is_true(#page.locations <= 200)
                for _, row in ipairs(page.locations) do
                    test.is_nil(seen[row.location_id])
                    seen[row.location_id] = true
                    count = count + 1
                end
                after = page.next :: string?
            until not after
            test.eq(count, 202)
        end)

        test.it("pages stock and held reservations under one read budget", function()
            local h = inv.catalog({ "wh1" })
            seed_many(h, 201, false)
            local seen: { [string]: boolean } = {}
            local after = nil
            local count = 0
            repeat
                local page = inv.must(h, "get_stock", { product = { sku = SKU }, after = after })
                test.is_true(#page.stock + #page.held <= 200)
                for _, row in ipairs(page.held) do
                    test.is_nil(seen[row.reservation_id])
                    seen[row.reservation_id] = true
                    count = count + 1
                end
                after = page.next
            until not after
            test.eq(count, 201)
        end)

        test.it("settles at most 200 holds per supplied state envelope and resumes until complete", function()
            local h = inv.catalog({ "wh1" })
            local product_id = seed_many(h, 4201, false)
            local changes = { { product_id = product_id, op = "delete" } }
            local count, done = 0, false
            for _ = 1, 22 do
                local result = inv.project(h, changes)
                test.is_true(result.released <= 200)
                count = count + result.released
                if not result.needs_continue then done = true; break end
            end
            test.is_true(done)
            test.eq(count, 4201)
            local db = assert(store.open())
            local rows = assert(db:query("SELECT COUNT(*) AS n FROM kickside_pim_inventory_reservation WHERE catalog_id=$1 AND state='held'", { h.id }))
            db:release()
            test.eq(tonumber(rows[1].n), 0)
        end)

        test.it("bounds expiry by reservations on one stock row and resumes to completion", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 300 })
            local product_id = seed_holds(h)
            local expired = assert(store.transaction("bounded expiry", function(tx: persist_types.Executor, dialect: string): (integer?, error?)
                local rows = assert(store.expired_rows(tx, h.id, clock.utc_now(), 200))
                return ledger.expire_rows({ tx = tx, dialect = dialect, catalog_id = h.id, actor = h.actor:id(), now = clock.utc_now() }, rows)
            end))
            test.eq(expired, 200)
            local rest = inv.must(h, "sweep", {})
            test.eq(rest.expired, 1)
            test.eq(#inv.must(h, "get_stock", { products = { product_id } }).held, 0)
        end)

        test.it("re-arms the expiry worker after bounded expiry and publication pages", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 300 })
            seed_holds(h)
            local first, err = funcs.call("kickside.pim.inventory.jobs:expiry", { payload = { catalog_id = h.id } })
            test.is_nil(err, tostring(err))
            test.not_nil(first.rearm)
            test.eq(#inv.must(h, "get_stock", { product = { sku = SKU } }).held, 1)
            local second, serr = funcs.call("kickside.pim.inventory.jobs:expiry", { payload = { catalog_id = h.id } })
            test.is_nil(serr, tostring(serr))
            test.not_nil(second.rearm, "publication still has a page")
            test.eq(#inv.must(h, "get_stock", { product = { sku = SKU } }).held, 0)
            local final, ferr = funcs.call("kickside.pim.inventory.jobs:expiry", { payload = { catalog_id = h.id } })
            test.is_nil(ferr, tostring(ferr))
            test.is_nil(final.rearm, "no holds or pending publication remain")
            inv.invariant(h, SKU, "wh1")
        end)

        test.it("commits at most 200 cleanup rows per page across every inventory table", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 300 })
            inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            inv.project(h, {})
            local db = assert(store.open())
            local seeds = {
                [[INSERT INTO kickside_pim_inventory_location (catalog_id,location_id,code,title,active,created_at,updated_at)
                    SELECT catalog_id,'seed-' || CAST(n.i AS TEXT),'seed-' || CAST(n.i AS TEXT),title,active,created_at,updated_at FROM kickside_pim_inventory_location CROSS JOIN n WHERE catalog_id=$1 AND code='wh1']],
                [[INSERT INTO kickside_pim_inventory_stock (catalog_id,product_id,location_id,on_hand,reserved,available,updated_at)
                    SELECT catalog_id,'seed-' || CAST(n.i AS TEXT),location_id,0,0,0,updated_at FROM kickside_pim_inventory_stock CROSS JOIN n WHERE catalog_id=$1]],
                [[INSERT INTO kickside_pim_inventory_reservation (catalog_id,reservation_id,key,product_id,location_id,qty,state,expires_at,ttl_seconds,actor,created_at,updated_at)
                    SELECT catalog_id,'seed-' || CAST(n.i AS TEXT),'seed-' || CAST(n.i AS TEXT),product_id,location_id,qty,'released',expires_at,ttl_seconds,actor,created_at,updated_at FROM kickside_pim_inventory_reservation CROSS JOIN n WHERE catalog_id=$1]],
                [[INSERT INTO kickside_pim_inventory_movement (catalog_id,movement_id,product_id,location_id,kind,delta_on_hand,delta_reserved,on_hand,reserved,product_available,actor,at)
                    SELECT catalog_id,'seed-' || CAST(n.i AS TEXT),product_id,location_id,'adjust',0,0,on_hand,reserved,product_available,actor,at FROM kickside_pim_inventory_movement CROSS JOIN n WHERE catalog_id=$1 AND kind='receive']],
            }
            for _, statement in ipairs(seeds) do
                local _, err = db:execute("WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<210) " .. statement, { h.id })
                test.is_nil(err, tostring(err))
            end
            db:release()
            local before = counts(h.id)
            local previous = total(before)
            local saw_more = false
            for _ = 1, 10 do
                local done = assert(store.transaction("cleanup page", function(tx: persist_types.Executor, _dialect: string): (Map?, error?)
                    local complete, err = store.delete_catalog_rows(tx, h.id, 200)
                    if err then return nil, err end
                    return { complete = complete }, nil
                end))
                local after = counts(h.id)
                local remaining = total(after)
                test.is_true(previous - remaining <= 200, "cleanup commits no more than its row budget")
                if done.complete then test.eq(remaining, 0); break end
                saw_more = true
                test.is_true(remaining < previous)
                previous = remaining
            end
            test.eq(saw_more, true)
            local final = counts(h.id)
            for _, name in ipairs(TABLES) do test.eq(final[name], 0, name .. " cleanup completes") end
        end)
    end)
end
return { run = test.run_cases(define) }
