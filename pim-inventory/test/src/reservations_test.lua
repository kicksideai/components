-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reservations: a hold takes available units until it is committed, released or
-- expires; keys replay; concurrent holds never oversell; the feed consumer
-- releases the holds of deleted products.
local test = require("test")
local fixture = require("fixture")
local inv = require("inv")
local json = require("json")
local time = require("time")
local channel = require("channel")
local funcs = require("funcs")

type Map = { [string]: unknown }

local SKU = "RDG-moss-40"

local function stocked(qty: integer, config: Map?): fixture.Handle
    local h = inv.catalog({ "wh1" }, config)
    inv.must(h, "receive", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = qty })
    return h
end

local function hold(h: fixture.Handle, qty: integer, key: string?): Map
    return inv.must(h, "reserve", { key = key or inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = qty })
end

local function code(err: error?): string
    assert(err, "expected an error")
    return tostring(((err :: error):details() :: Map).code)
end

-- together runs reserve requests concurrently and answers each result.
local function together(h: fixture.Handle, n: integer, qty: integer): { { out: Map?, err: error? } }
    local pending: { unknown } = {}
    for i = 1, n do
        local cmd, err = inv.async(h, "reserve", { key = "order-" .. i, product = { sku = SKU }, location = { code = "wh1" }, qty = qty })
        assert(not err, tostring(err))
        pending[i] = cmd
    end
    local results: { { out: Map?, err: error? } } = {}
    for i, cmd in ipairs(pending) do
        local deadline = time.after("60s")
        local selected = channel.select({ cmd:response():case_receive(), deadline:case_receive() })
        assert(selected.channel ~= deadline, "reserve timed out")
        local payload, err = cmd:result()
        if err then results[i] = { err = err } else results[i] = { out = payload:data() :: Map } end
    end
    return results
end

local function define()
    test.describe("reservation request identity", function()
        test.it("rejects a changed normalized hold duration", function()
            local h = stocked(5)
            local request = { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1, ttl_seconds = 120 }
            inv.must(h, "reserve", request)
            request.ttl_seconds = 180
            local _, err = inv.call(h, "reserve", request)
            test.not_nil(err)
            test.eq(err:kind(), errors.CONFLICT)
            test.eq(err:details().code, "idempotency_mismatch")
        end)
    end)

    test.describe("reservations", function()
        test.it("holds, commits and releases against available units", function()
            local h = stocked(5)
            local a = hold(h, 2)
            test.eq((a.reservation :: Map).state, "held")
            test.eq((a.stock :: Map).reserved, 2)
            test.eq((a.stock :: Map).available, 3)
            local b = hold(h, 3)
            test.eq((b.stock :: Map).available, 0)
            local _, full = inv.call(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1 })
            test.eq((full :: error):kind(), errors.INVALID)
            test.eq(code(full), "insufficient_stock")
            test.eq(((full :: error):details() :: Map).available, 0)
            local committed = inv.must(h, "commit", { reservation_id = (a.reservation :: Map).reservation_id })
            test.eq((committed.reservation :: Map).state, "committed")
            test.eq((committed.stock :: Map).on_hand, 3)
            test.eq((committed.stock :: Map).reserved, 3)
            local released = inv.must(h, "release", { key = (b.reservation :: Map).key })
            test.eq((released.reservation :: Map).state, "released")
            test.eq((released.stock :: Map).available, 3)
            inv.invariant(h, SKU, "wh1")
            local listed = inv.must(h, "list_reservations", { product = { sku = SKU } }).reservations :: { Map }
            test.eq(#listed, 2)
            local held = inv.must(h, "list_reservations", { state = "held" }).reservations :: { Map }
            test.eq(#held, 0)
        end)

        test.it("replays a key with the same body, refuses a different one, and settles idempotently", function()
            local h = stocked(5)
            local first = hold(h, 2, "order-1")
            local again = hold(h, 2, "order-1")
            test.eq(again.replayed, true)
            test.eq((again.reservation :: Map).reservation_id, (first.reservation :: Map).reservation_id)
            test.eq((again.stock :: Map).reserved, 2)
            local _, other = inv.call(h, "reserve", { key = "order-1", product = { sku = SKU }, location = { code = "wh1" }, qty = 3 })
            test.eq((other :: error):kind(), errors.CONFLICT)
            test.eq(code(other), "idempotency_mismatch")
            local c1 = inv.must(h, "commit", { key = "order-1" })
            local c2 = inv.must(h, "commit", { key = "order-1" })
            test.eq(c1.replayed, false)
            test.eq(c2.replayed, true)
            test.eq((c2.stock :: Map).on_hand, 3)
            local _, settled = inv.call(h, "release", { key = "order-1" })
            test.eq((settled :: error):kind(), errors.CONFLICT)
            test.eq(code(settled), "reservation_settled")
            local _, missing = inv.call(h, "commit", { key = "order-9" })
            test.eq((missing :: error):kind(), errors.NOT_FOUND)
            local _, blank = inv.call(h, "commit", {})
            test.eq((blank :: error):kind(), errors.INVALID)
            local got = inv.must(h, "get_reservation", { key = "order-1" })
            test.eq((got.reservation :: Map).state, "committed")
            inv.invariant(h, SKU, "wh1")
        end)

        test.it("expires a hold past its time before any decision on its row, and the sweep expires the rest", function()
            local h = stocked(5)
            local a = hold(h, 3, "order-1")
            local b = hold(h, 2, "order-2")
            inv.backdate(h, (a.reservation :: Map).reservation_id :: string)
            local c = hold(h, 3, "order-3")
            test.eq((c.stock :: Map).reserved, 5)
            local expired = inv.must(h, "get_reservation", { key = "order-1" })
            test.eq((expired.reservation :: Map).state, "expired")
            local _, late = inv.call(h, "commit", { key = "order-1" })
            test.eq((late :: error):kind(), errors.INVALID)
            test.eq(code(late), "reservation_expired")
            local freed = inv.must(h, "release", { key = "order-1" })
            test.eq(freed.replayed, true)
            inv.backdate(h, (b.reservation :: Map).reservation_id :: string)
            inv.backdate(h, (c.reservation :: Map).reservation_id :: string)
            local swept = inv.must(h, "sweep", {})
            test.eq(swept.expired, 2)
            test.eq(assert(inv.row(h, SKU, "wh1").stock).available, 5)
            inv.invariant(h, SKU, "wh1")
            local again = inv.must(h, "sweep", {})
            test.eq(again.expired, 0)
        end)

        test.it("expires stale holds of every attached catalog through the retention owner", function()
            local h = stocked(5)
            local other = stocked(2)
            local a = hold(h, 3, "order-1")
            local b = inv.must(other, "reserve", { key = "order-9", product = { sku = SKU }, location = { code = "wh1" }, qty = 2 })
            inv.backdate(h, (a.reservation :: Map).reservation_id :: string)
            inv.backdate(other, (b.reservation :: Map).reservation_id :: string)
            local result, err = inv.retain()
            test.is_nil(err)
            test.eq(result.success, true, json.encode(result))
            test.is_true((result.deleted :: integer) >= 2, "expired at least the two backdated holds")
            test.eq((inv.must(h, "get_reservation", { key = "order-1" }).reservation :: Map).state, "expired")
            test.eq((inv.must(other, "get_reservation", { key = "order-9" }).reservation :: Map).state, "expired")
            test.eq(assert(inv.row(h, SKU, "wh1").stock).available, 5)
            inv.invariant(h, SKU, "wh1")
            inv.invariant(other, SKU, "wh1")
        end)

        test.it("takes the hold length from the catalog's configuration and caps the request", function()
            local h = stocked(5, { hold_seconds = 120 })
            local a = hold(h, 1)
            local delta = inv.seconds((a.reservation :: Map).expires_at :: string) - inv.seconds(clock.utc_now())
            test.is_true(delta >= 118 and delta <= 122, "expires about 120s from now: " .. tostring(delta))
            local _, long = inv.call(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1, ttl_seconds = 600 })
            test.eq((long :: error):kind(), errors.INVALID)
            local _, short = inv.call(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1, ttl_seconds = 10 })
            test.eq((short :: error):kind(), errors.INVALID)
            local ok = inv.must(h, "reserve", { key = inv.key(), product = { sku = SKU }, location = { code = "wh1" }, qty = 1, ttl_seconds = 90 })
            test.eq((ok.reservation :: Map).state, "held")
        end)

        test.it("never oversells under concurrent holds", function()
            local h = stocked(5)
            local results = together(h, 12, 1)
            local held, refused = 0, 0
            for _, r in ipairs(results) do
                if r.err then
                    test.eq(code(r.err), "insufficient_stock")
                    refused = refused + 1
                else
                    held = held + 1
                end
            end
            test.eq(held, 5, "held " .. held .. " refused " .. refused)
            test.eq(refused, 7)
            inv.invariant(h, SKU, "wh1")
            test.eq(assert(inv.row(h, SKU, "wh1").stock).available, 0)
        end)

        test.it("releases the holds of a product the catalog deletes, through the host state projection", function()
            local h = stocked(5)
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-41" }, location = { code = "wh1" }, qty = 2 })
            hold(h, 2, "order-1")
            inv.must(h, "reserve", { key = "order-2", product = { sku = "RDG-moss-41" }, location = { code = "wh1" }, qty = 1 })
            local item = h.call("get", { product = { sku = SKU } }) :: Map
            local deleted = h.call("apply", { items = { { product = { sku = SKU }, expect_version = (item.product :: Map).version, delete = true } } }) :: Map
            test.eq(deleted.applied, true)
            local deadline = time.now():add(30 * time.SECOND)
            repeat
                if inv.must(h, "get_reservation", {key="order-1"}).reservation.state == "released" then break end
                time.sleep("10ms")
            until not time.now():before(deadline)
            test.eq((inv.must(h, "get_reservation", { key = "order-1" }).reservation :: Map).state, "released")
            test.eq((inv.must(h, "get_reservation", { key = "order-2" }).reservation :: Map).state, "held")
            local deleted_id = inv.product_id_of(h, "order-1")
            test.eq(assert(inv.row_of(h, deleted_id, "wh1").stock).available, 5)
            inv.invariant_of(h, deleted_id, "wh1")
        end)
    end)
end

return { run = test.run_cases(define) }
