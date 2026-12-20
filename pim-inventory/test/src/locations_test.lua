-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Locations, the catalog attachment and the inventory.location link kind:
-- products link to locations through PIM, which
-- resolves and labels them through the plugin's binding.
local test = require("test")
local time = require("time")
local fixture = require("fixture")
local inv = require("inv")
local component = require("component")
local json = require("json")
local store = require("store")

type Map = { [string]: unknown }

local function loc(id: string): Map return { ref = { "inventory.location", id } } end

local function define()
    test.describe("inventory installation scopes", function()
        test.it("checks discovery, HTTP and catalog ACL under resolved member and outsider scopes", function()
            local h = inv.catalog({ "wh1" })
            local member = inv.session(true)
            local outsider = inv.session(false)
            for _, entry in ipairs({ "kickside.pim.inventory:inventory", "kickside.pim.inventory.binding:attachment", "kickside.pim.inventory:panel_view" }) do
                test.eq(member.allows("registry.get", entry), true)
                test.eq(outsider.allows("registry.get", entry), false)
            end
            local path = "/pim-inventory/catalogs/" .. h.id .. "/locations"
            local outside = outsider.get(path)
            test.eq(outside.status, 403, "outsider: " .. json.encode(outside.body))
            local denied_http = member.get(path)
            test.eq(denied_http.status, 403, "ungranted member: " .. json.encode(denied_http.body))
            local _, denied = member.executor:call("app:inv_call", { op = "list_locations", catalog_id = h.id })
            test.eq(denied:kind(), errors.PERMISSION_DENIED)
            assert(h.call("grant", { subject_id = member.actor:id(), mask = 1 }))
            test.eq(member.get(path).status, 200)
            local _, write = member.executor:call("app:inv_call", { op = "upsert_location", catalog_id = h.id,
                request = { location = { code = "wh2", title = "WH2" } } })
            test.eq(write:kind(), errors.PERMISSION_DENIED)
        end)
    end)

    test.describe("attachment authorization", function()
        test.it("authorizes every product in a multi-product stock read on the named catalog", function()
            local own, foreign = inv.catalog(), inv.catalog()
            local foreign_id = inv.product(foreign, "RDG-moss-40")
            local value, err = inv.call(own, "get_stock", { products = { inv.product(own, "RDG-moss-40"), foreign_id } })
            test.is_nil(value)
            test.not_nil(err)
            test.eq(err:kind(), errors.NOT_FOUND)
        end)

        test.it("admits an active plugin through the host context without plugin provisioning", function()
            local h = fixture.catalog()
            local _, err = h.call("apply_schema", { declaration = { plugins = { { use = inv.PLUGIN } } } })
            test.is_nil(err, tostring(err))
            local out, lerr = inv.call(h, "list_locations", {})
            test.is_nil(lerr, tostring(lerr))
            test.eq(#out.locations, 0)
        end)

        test.it("admits a real catalog writer's durable reservation without granting worker invocation", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 5 })
            local member = inv.session(true)
            assert(h.call("grant", { subject_id = member.actor:id(), mask = 3 }))
            local held, err = member.executor:call("app:inv_call", { op = "reserve", catalog_id = h.id,
                request = { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 1 } })
            test.is_nil(err, tostring(err))
            test.eq(held.reservation.state, "held")
            test.eq(member.allows("funcs.call", "kickside.pim.inventory.jobs:expiry"), false)
        end)

        test.it("registers one catalog-owned attachment when the catalog activates the plugin", function()
            local h = inv.catalog({ "wh1" })
            local attached = inv.context(h)
            test.eq(attached.lifecycle.state, "ready")
            local rows = assert(component.list_system({ component_ids = { attached.attachment_id }, include = { meta = true }, limit = 1 }))
            test.eq(rows[1].meta.owner, h.id)
        end)

        test.it("reuses one catalog-owned attachment for two catalog administrators", function()
            local h = inv.catalog({ "wh1" })
            local first = inv.context(h)
            local admin = inv.member(h, component.ACCESS.READ + component.ACCESS.WRITE + component.ACCESS.ADMIN)
            local reused, err = h.call("plugin_context", { plugin = inv.PLUGIN })
            test.is_nil(err, tostring(err))
            test.eq((reused :: Map).attachment_id, first.attachment_id)
            test.eq((reused :: Map).lifecycle.state, "ready")
            local attachments, aerr = component.list_system({ impl_ids = { "kickside.pim.inventory.binding:attachment" }, meta = { owner = h.id }, limit = 2 })
            test.is_nil(aerr, tostring(aerr))
            test.eq(#(attachments or {}), 1)
            local location, lerr = admin("upsert_location", { location = { code = "wh2", title = "WH2" } })
            test.is_nil(lerr, tostring(lerr))
            test.eq((location :: Map).created, true)
        end)
    end)

    test.describe("locations and the attachment", function()
        test.it("creates and updates locations by code and id, and refuses bad codes", function()
            local h = inv.catalog({})
            local created = inv.must(h, "upsert_location", { location = { code = "wh-1", title = "Main warehouse" } })
            test.eq(created.created, true)
            local id = (created.location :: Map).location_id :: string
            local again = inv.must(h, "upsert_location", { location = { code = "wh-1", title = "Main warehouse, renamed" } })
            test.eq(again.created, false)
            test.eq((again.location :: Map).location_id, id)
            test.eq((again.location :: Map).title, "Main warehouse, renamed")
            local recoded = inv.must(h, "upsert_location", { location = { id = id, code = "wh-main", title = "Main", active = false } })
            test.eq((recoded.location :: Map).code, "wh-main")
            test.eq((recoded.location :: Map).active, false)
            local listed = inv.must(h, "list_locations", {}).locations :: { Map }
            test.eq(#listed, 1)
            local active = inv.must(h, "list_locations", { active = true }).locations :: { Map }
            test.eq(#active, 0)
            for _, bad in ipairs({ "Bad Code", "", "-x", string.rep("a", 70) }) do
                local _, err = inv.call(h, "upsert_location", { location = { code = bad, title = "x" } })
                test.not_nil(err, "code " .. bad)
                test.eq((err :: error):kind(), errors.INVALID)
            end
            local _, missing = inv.call(h, "upsert_location", { location = { id = "nope", code = "z", title = "z" } })
            test.eq((missing :: error):kind(), errors.NOT_FOUND)
            local other = inv.must(h, "upsert_location", { location = { code = "wh-2", title = "Second" } })
            local _, taken = inv.call(h, "upsert_location", { location = { id = (other.location :: Map).location_id, code = "wh-main", title = "Second" } })
            test.eq((taken :: error):kind(), errors.CONFLICT)
        end)

        test.it("uses the catalog-owned attachment provisioned by plugin activation, once", function()
            local h = inv.catalog({})
            local provisioned = assert(component.list_system({ impl_ids = { "kickside.pim.inventory.binding:attachment" }, meta = { owner = h.id }, limit = 2 }))
            test.eq(#provisioned, 1)
            local attached = inv.context(h)
            test.eq(attached.lifecycle.state, "ready")
            test.eq(attached.attachment_id, provisioned[1].component_id)
            local again = inv.context(h)
            test.eq(again.lifecycle.state, "ready")
            test.eq(again.attachment_id, attached.attachment_id)
            inv.must(h, "upsert_location", { location = { code = "wh1", title = "WH1" } })
            local rows = assert(component.list_system({ component_ids = { attached.attachment_id :: string }, include = { meta = true }, limit = 1 }))
            test.eq(#rows, 1)
            local row = rows[1] :: Map
            test.eq(row.impl_id, "kickside.pim.inventory.binding:attachment")
            test.eq((row.meta :: Map).owner, h.id)
        end)

        test.it("deletes a catalog that carries the attachment through the plain component delete, and the attachment follows it", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 5 })
            local product_id = inv.product(h, "RDG-moss-40")
            local attached = inv.context(h)
            local deleting, derr = inv.call(h, "delete_component", { component_id = h.id })
            test.is_nil(derr, tostring(derr))
            test.is_true((deleting :: Map).success == true, json.encode(deleting))
            local deadline = time.now():add(60 * time.SECOND)
            local gone = false
            while time.now():before(deadline) do
                local remaining = assert(component.list_system({ component_ids = { attached.attachment_id :: string }, limit = 1 }))
                if #(remaining :: { Map }) == 0 then gone = true; break end
                time.sleep("100ms")
            end
            test.is_true(gone, "the owned attachment is reaped with its catalog")
            test.eq(inv.stock_count(h, product_id), 0, "inventory rows of the deleted catalog are gone")
        end)

        test.it("drops every inventory row of the catalog when the attachment is deleted", function()
            local h = inv.catalog({ "wh1" })
            inv.must(h, "receive", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 5 })
            inv.must(h, "reserve", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 2 })
            local attached = inv.context(h)
            local deleting, derr = inv.call(h, "delete_component", { component_id = attached.attachment_id })
            test.is_nil(derr)
            test.is_true((deleting :: Map).success == true)
            local listed = inv.must(h, "list_locations", {}).locations :: { Map }
            -- Component deletion finishes on its cleanup job.
            local deadline = time.now():add(30 * time.SECOND)
            while #listed > 0 and time.now():before(deadline) do
                time.sleep("50ms")
                listed = inv.must(h, "list_locations", {}).locations :: { Map }
            end
            test.eq(#listed, 0)
            local stock = inv.must(h, "get_stock", { product = { sku = "RDG-moss-40" } })
            test.eq(#(stock.stock :: { Map }), 0)
            test.eq(#(stock.held :: { Map }), 0)
        end)

        test.it("needs ADMIN for locations, WRITE for stock and READ for reads", function()
            local h = inv.catalog({ "wh1" })
            local reader_call, reader_id = fixture.user(h)
            local writer_call, writer_id = fixture.user(h)
            assert(h.call("grant", { subject_id = reader_id, mask = 1 }))
            assert(h.call("grant", { subject_id = writer_id, mask = 3 }))
            local reader = inv.using(h, fixture.actor(reader_id))
            local writer = inv.using(h, fixture.actor(writer_id))
            local _, lerr = reader("list_locations", {})
            test.is_nil(lerr)
            local _, uerr = reader("upsert_location", { location = { code = "wh2", title = "WH2" } })
            test.eq((uerr :: error):kind(), errors.PERMISSION_DENIED)
            local _, rerr = reader("receive", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 1 })
            test.eq((rerr :: error):kind(), errors.PERMISSION_DENIED)
            local _, werr = writer("receive", { key = inv.key(), product = { sku = "RDG-moss-40" }, location = { code = "wh1" }, qty = 1 })
            test.is_nil(werr)
            local _, wuerr = writer("upsert_location", { location = { code = "wh2", title = "WH2" } })
            test.eq((wuerr :: error):kind(), errors.PERMISSION_DENIED)
            local stranger = inv.using(h, fixture.actor(require("uuid").v4()))
            local _, serr = stranger("list_locations", {})
            test.eq((serr :: error):kind(), errors.PERMISSION_DENIED)
        end)
    end)

    test.describe("the inventory.location link kind", function()
        test.it("resolves requested location ids beyond the first discovery page", function()
            local h = inv.catalog({ "wh1" })
            local db = assert(store.open())
            assert(db:execute([[WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<201)
                INSERT INTO kickside_pim_inventory_location (catalog_id,location_id,code,title,active,created_at,updated_at)
                SELECT catalog_id,'link-' || CAST(n.i AS TEXT),'a-' || CAST(n.i AS TEXT),title,active,created_at,updated_at
                FROM kickside_pim_inventory_location CROSS JOIN n WHERE catalog_id=$1 AND code='wh1']], { h.id }))
            db:release()
            local page = inv.must(h, "list_locations", { after = "a-999" })
            local id = page.locations[1].location_id
            local resolved = inv.must(h, "link", { method = "resolve", ids = { id } })
            test.eq(#resolved.ids, 1)
            test.eq(resolved.ids[1], id)
        end)

        test.it("accepts active locations the catalog owns and rejects the rest", function()
            local h = inv.catalog({ "wh1", "wh2" })
            local other = inv.catalog({ "wh1" })
            local mine = inv.must(h, "list_locations", {}).locations :: { Map }
            local theirs = inv.must(other, "list_locations", {}).locations :: { Map }
            local resolved = inv.must(h, "link", { method = "resolve", ids = { mine[1].location_id, mine[2].location_id, theirs[1].location_id, "ghost" } })
            test.eq(#(resolved.ids :: { string }), 2)
            local ok = h.call("apply", { items = {
                { product = { sku = "RDG" }, expect_version = "any", set = { { attr = "inventory.ships_from", value = loc(mine[1].location_id :: string) } } },
            } }) :: Map
            test.eq(((ok.outcomes :: { Map })[1]).outcome, "updated", json.encode(ok))
            local bad = h.call("apply", { items = {
                { product = { sku = "RDG" }, expect_version = "any", set = { { attr = "inventory.ships_from", value = loc(theirs[1].location_id :: string) } } },
            } }) :: Map
            local outcome = ((bad.outcomes :: { Map })[1])
            test.eq(outcome.outcome, "invalid", json.encode(bad))
            test.eq(((outcome.findings :: { Map })[1]).code, "invalid_reference")
            inv.must(h, "upsert_location", { location = { id = mine[2].location_id, code = "wh2", title = "WH2", active = false } })
            local _, ierr = inv.call(h, "link", { method = "resolve", ids = { mine[2].location_id } })
            test.is_nil(ierr)
            local inactive = inv.must(h, "link", { method = "resolve", ids = { mine[2].location_id } })
            test.eq(#(inactive.ids :: { string }), 0)
        end)

        test.it("labels locations in describe and in release snapshots, and lists the products linking a location", function()
            local h = inv.catalog({ "wh1" })
            local l = (inv.must(h, "list_locations", {}).locations :: { Map })[1]
            local described = inv.must(h, "link", { method = "describe", ids = { l.location_id } })
            local target = (described.targets :: { [string]: Map })[l.location_id :: string]
            test.eq(target.label, "WH1")
            test.eq((target.data :: Map).code, "wh1")
            local set = h.call("apply", { items = { { product = { sku = "RDG" }, expect_version = "any", set = { { attr = "inventory.ships_from", value = loc(l.location_id :: string) } } } } }) :: Map
            test.eq(set.applied, true)
            local links = h.call("list_links", { kind = "inventory.location", target = l.location_id }) :: Map
            test.eq(#(links.items :: { Map }), 1)
            local item = h.call("get", { product = { sku = "RDG-moss-40" } }) :: Map
            local released = h.call("release", { items = { { product = { sku = "RDG-moss-40" }, expect_version = (item.product :: Map).version } } }) :: Map
            local outcome = (released.outcomes :: { Map })[1]
            test.eq(outcome.outcome, "released", json.encode(outcome))
            local snapshot = h.call("get_release", { release_id = outcome.release_id }) :: Map
            local embedded = ((snapshot.release :: Map).snapshot :: Map).links :: { [string]: Map }
            test.eq(embedded["inventory.location:" .. (l.location_id :: string)].label, "WH1")
        end)
    end)
end

return { run = test.run_cases(define) }
