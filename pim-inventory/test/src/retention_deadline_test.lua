-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local inv = require("inv")
local store = require("store")
local clock = require("clock")
local retention_service = require("retention_service")
local function define()
    test.describe("inventory retention deadlines", function()
        test.it("reclaims published and settled history at its future deadline without another write", function()
            local h = inv.catalog({ "wh1" })
            local product = {sku="RDG-moss-40"}
            inv.must(h,"receive",{key=inv.key(),product=product,location={code="wh1"},qty=5})
            local settled=inv.must(h,"reserve",{key=inv.key(),product=product,location={code="wh1"},qty=1})
            inv.must(h,"release",{reservation_id=settled.reservation.reservation_id})
            local live=inv.must(h,"reserve",{key=inv.key(),product=product,location={code="wh1"},qty=2})
            local context=assert(h.call("plugin_context",{plugin=inv.PLUGIN}))
            local at=clock.offset(-context.retention.event_days*86400+2)
            local db=assert(store.open())
            assert(db:execute("UPDATE kickside_pim_inventory_movement SET at=$1,published_at=$1 WHERE catalog_id=$2",{at,h.id}))
            assert(db:execute("UPDATE kickside_pim_inventory_reservation SET updated_at=$1 WHERE catalog_id=$2",{at,h.id}))
            db:release()
            local reclaimed,err=retention_service.observe(function(): (boolean?,error?)
                local connection,derr=store.open()
                if derr then return nil,derr end
                local movements,merr=connection:query("SELECT COUNT(*) AS n FROM kickside_pim_inventory_movement WHERE catalog_id=$1",{h.id})
                local reservations,rerr=connection:query("SELECT COUNT(*) AS n FROM kickside_pim_inventory_reservation WHERE catalog_id=$1 AND state<>'held'",{h.id})
                connection:release()
                if merr or rerr then return nil,merr or rerr end
                return tonumber(movements[1].n)==0 and tonumber(reservations[1].n)==0,nil
            end)
            test.is_nil(err,tostring(err))
            test.is_true(reclaimed)
            test.eq(inv.must(h,"get_reservation",{reservation_id=live.reservation.reservation_id}).reservation.state,"held")
            local stock=inv.must(h,"get_stock",{product=product}).stock[1]
            test.eq(stock.on_hand,5)
            test.eq(stock.reserved,2)
            inv.invariant(h,"RDG-moss-40","wh1")
        end)
        test.it("expires future holds through retention without another write or test wake", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 2 })
            local held = inv.must(h, "reserve", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 1 })
            local db = assert(store.open())
            assert(db:execute("UPDATE kickside_pim_inventory_reservation SET expires_at=$1 WHERE catalog_id=$2 AND reservation_id=$3",
                { clock.offset(2), h.id, held.reservation.reservation_id }))
            db:release()
            local expired, err = retention_service.observe(function(): (boolean?, error?)
                local db, derr = store.open()
                if derr then return nil, derr end
                local row, rerr = store.reservation(db, h.id, held.reservation.reservation_id :: string)
                db:release()
                if rerr then return nil, rerr end
                return row.state == "expired", nil
            end)
            test.is_nil(err, tostring(err))
            test.is_true(expired)
        end)
    end)
end
return { run = test.run_cases(define) }
