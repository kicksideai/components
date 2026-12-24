-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local access = require("access")
local test = require("test")
local provider = require("provider")
local registry = require("registry")
local security = require("security")
local funcs = require("funcs")
local contract = require("contract")
local time = require("time")
local http_client = require("http_client")
local json = require("json")
local sql = require("sql")
local uuid = require("uuid")
local spec = require("spec")

local function page(id, title, order)
    return { id = "kickside.dashboards.pages:" .. id, meta = {
        type = "view.page", managed_by = "kickside.dashboards", title = title,
        mountRoute = spec.mount_route("/dash/" .. id), icon = "tabler:chart-bar", order = order,
    } }
end

-- The real tests need a stored page, because the plugin binding reads the creator from the page table.
local function store_pages(rows)
    local db, derr = sql.get("app:db")
    test.is_nil(derr)
    if not db then return end
    for id, creator in pairs(rows) do
        local creation_id = uuid.v4()
        local _, err = sql.builder.insert("dash_pages")
            :columns("page_id", "route", "title", "spec", "revision", "published", "entry_id", "author", "created_by", "creation_id")
            :values(id, "/p6b/" .. id, id, "{}", 1, 1, "kickside.dashboards.pages:" .. id, creator, creator, creation_id)
            :run_with(db):exec()
        test.is_nil(err)
    end
    db:release()
end

local function drop_pages(ids)
    local db = sql.get("app:db")
    if not db then return end
    for _, id in ipairs(ids) do
        sql.builder.delete("dash_pages"):where(sql.builder.eq({ page_id = id })):run_with(db):exec()
    end
    db:release()
end

local function port(pages, base, denied)
    local checks = {}
    local entries = {
        get = function(id)
            test.eq(id, "kickside.dashboards:nav_config")
            return { meta = { base = base or "/dashboards" } }
        end,
        find = function(filter)
            test.eq(filter[".kind"], "registry.entry")
            test.eq(filter["meta.type"], "view.page")
            test.eq(filter["meta.managed_by"], "kickside.dashboards")
            return pages
        end,
    }
    local state = { rows = {}, exists = 0, queries = 0, creator = "other" }
    for _, entry in ipairs(pages) do
        local id = entry.id:match(":(.+)$")
        if id ~= denied then
            state.rows[#state.rows + 1] = { component_id = access.component_id(id, "creation") }
        end
    end
    local ports = {
        actor_id = function() return "viewer" end,
        query = function(filter)
            state.queries = state.queries + 1
            state.filter = filter
            return state.rows, state.query_error
        end,
        snapshot = function(id)
            checks[#checks + 1] = id
            if state.deleted then return nil end
            return { page_id = id, entry_id = "kickside.dashboards.pages:" .. id,
                creation_id = state.creation or "creation", created_by = state.creator }
        end,
        exists = function(id)
            state.exists = state.exists + 1
            state.checked = id
            return state.registered == true, state.exists_error
        end,
        security = { can = function(action, resource)
            return state.legacy and action == "view" and resource == "page:kickside.dashboards.pages:sales"
        end },
    }
    return provider.new(entries, ports), checks, state
end

local function define_tests()
    test.describe("dashboard navigation provider", function()
        test.it("returns the exact component item and category fields", function()
            local nav, checks = port({ page("sales", "Sales", 12) })
            local result, err = nav.list({ locale = "en" })
            test.is_nil(err)
            test.eq(#result.items, 1)
            local item = result.items[1]
            test.eq(item.id, "kickside.dashboards.pages:sales")
            test.eq(item.label, "Sales")
            test.eq(item.icon, "tabler:chart-bar")
            test.eq(item.order, 12)
            test.eq(item.path, "/dashboards/dash/sales")
            test.eq(item.route_name, item.id)
            test.eq(item.category, "dashboards")
            test.eq(item.render, "component")
            test.eq(item.component_tag, "kickside-dashboard-page")
            test.eq(checks[1], "sales")
            test.eq(#result.categories, 1)
            test.eq(result.categories[1].key, "dashboards")
            test.eq(result.categories[1].label, "Dashboards")
            test.eq(result.categories[1].icon, "tabler:layout-dashboard")
            test.eq(result.categories[1].order, 50)
            test.eq(result.categories[1].collapsed, false)
        end)

        test.it("joins a custom nav base and keeps item IDs stable across edits", function()
            local pages = { page("sales", "Sales", 12) }
            local nav = port(pages, "/reports/")
            local first = nav.list({})
            pages[1].meta.title = "Renamed"
            pages[1].meta.mountRoute = spec.mount_route("/dash/new-route")
            local second = nav.list({})
            test.eq(second.items[1].id, first.items[1].id)
            test.eq(second.items[1].label, "Renamed")
            test.eq(second.items[1].path, "/reports/dash/new-route")
            test.eq(port(pages, "/").list({}).items[1].path, "/dash/new-route")
        end)

        test.it("lists pages with a route and no mount pattern", function()
            local fixture = page("sales", "Sales", 1)
            fixture.meta.route = "/reports/monthly-sales"
            fixture.meta.mountRoute = nil
            fixture.meta.announced = false
            local nav = port({ fixture })
            test.eq(nav.list({}).items[1].path, "/dashboards/reports/monthly-sales")
        end)

        test.it("prefers a valid route and falls back when it is invalid", function()
            local fixture = page("sales", "Sales", 1)
            fixture.meta.route = "/reports/monthly-sales"
            local nav = port({ fixture })
            test.eq(nav.list({}).items[1].path, "/dashboards/reports/monthly-sales")
            fixture.meta.route = "//invalid"
            test.eq(nav.list({}).items[1].path, "/dashboards/dash/sales")
        end)

        test.it("uses literal spec routes from generated mount patterns", function()
            local fixture = page("sales", "Sales", 1)
            local route = "/reports/monthly-sales"
            fixture.meta.mountRoute = spec.mount_route(route)
            test.eq(fixture.meta.mountRoute, route .. "/:part(.*)*")
            local nav = port({ fixture })
            test.eq(nav.list({}).items[1].path, "/dashboards" .. route)
        end)

        test.it("omits a page the caller may not view even in management mode", function()
            local nav = port({ page("sales", "Sales", 12), page("blocked", "Private", 1) }, nil,
                "blocked")
            local result = nav.list({ manage = true })
            test.eq(#result.items, 1)
            test.eq(result.items[1].label, "Sales")
        end)

        test.it("returns no items or categories when there are no pages", function()
            local nav, checks = port({})
            local result, err = nav.list({})
            test.is_nil(err)
            test.eq(#result.items, 0)
            test.eq(#result.categories, 0)
            test.eq(#checks, 0)
        end)

        test.it("returns no items or categories when the caller may not view any page", function()
            local nav, checks = port({ page("blocked", "Private", 1) }, nil,
                "blocked")
            local result, err = nav.list({})
            test.is_nil(err)
            test.eq(#result.items, 0)
            test.eq(#result.categories, 0)
            test.eq(#checks, 1)
            test.eq(checks[1], "blocked")
        end)

        test.it("excludes foreign pages and orders pages deterministically", function()
            local foreign = page("foreign", "Other", 0)
            foreign.meta.managed_by = "other"
            local nav = port({ page("pz", "Z", 2), foreign, page("pb", "B", 1), page("pa", "A", 1) })
            local result = nav.list({})
            test.eq(#result.items, 3)
            test.eq(result.items[1].label, "A")
            test.eq(result.items[2].label, "B")
        end)

        test.it("returns configuration and registry errors instead of partial navigation", function()
            local nav = port({}, "https://other")
            local result, err = nav.list({})
            test.is_nil(result)
            test.not_nil(err)
            local broken = provider.new({ get = function() return nil, "lookup failed" end }, {})
            result, err = broken.list({})
            test.is_nil(result)
            test.eq(err, "lookup failed")
            broken = provider.new({ get = function() return { meta = { base = "/dashboards" } } end,
                find = function() return nil, "scan failed" end }, {})
            result, err = broken.list({})
            test.is_nil(result)
            test.eq(err, "scan failed")
        end)

        test.it("lists an own page without a record but hides it after access is revoked", function()
            local nav, _, state = port({ page("sales", "Sales") }, nil, "sales")
            state.creator = "viewer"
            test.eq(#nav.list({}).items, 1)
            test.eq(state.checked, access.component_id("sales", "creation"))
            state.registered = true
            test.eq(#nav.list({}).items, 0)
            test.eq(state.exists, 2)
        end)

        test.it("never probes a foreign page and sees a share and its removal on the next request", function()
            local nav, _, state = port({ page("sales", "Sales") }, nil, "sales")
            test.eq(#nav.list({}).items, 0)
            state.rows = { { component_id = access.component_id("sales", "creation") } }
            test.eq(#nav.list({}).items, 1)
            state.rows = {}
            test.eq(#nav.list({}).items, 0)
            test.eq(state.queries, 3)
            test.eq(state.exists, 0)
        end)

        test.it("shows each page of the caller's READ query without an owner check", function()
            local nav, _, state = port({ page("sales", "Sales") })
            test.eq(#nav.list({}).items, 1)
            test.eq(state.filter.impl_ids[1], access.KIND)
            test.eq(state.filter.access_mask, access.READ)
            test.is_nil(state.filter.actor_id)
            test.is_nil(state.filter.scope)
            test.eq(state.exists, 0)
        end)

        test.it("requires static view and no component for a page without a creator", function()
            local nav, _, state = port({ page("sales", "Sales") }, nil, "sales")
            state.creator = nil
            test.eq(#nav.list({}).items, 0)
            state.legacy = true
            test.eq(#nav.list({}).items, 1)
            state.registered = true
            test.eq(#nav.list({}).items, 0)
            test.eq(state.exists, 3)
        end)

        test.it("hides a deleted page and ignores its old grant after recreation", function()
            local nav, _, state = port({ page("sales", "Sales") })
            test.eq(#nav.list({}).items, 1)
            state.deleted = true
            test.eq(#nav.list({}).items, 0)
            state.deleted = false
            state.creation = "new"
            test.eq(#nav.list({}).items, 0)
        end)

        test.it("hides pages on query and existence errors", function()
            local nav, _, state = port({ page("sales", "Sales") })
            state.creator = "viewer"
            state.query_error = "unavailable"
            test.eq(#nav.list({}).items, 0)
            test.eq(state.exists, 0)
            state.rows, state.query_error, state.exists_error = {}, nil, "unavailable"
            test.eq(#nav.list({}).items, 0)
            test.eq(state.exists, 1)
        end)

        test.it("serves five concurrent menus of 20 pages in under 150 ms each with one 50 ms query", function()
            local futures = {}
            for i = 1, 5 do
                local future, err = funcs.new():async("app.nav:slow_request", {})
                test.is_nil(err)
                futures[i] = future
            end
            for _, future in ipairs(futures) do
                local response = future:response():receive()
                local result, err = response:data()
                test.is_nil(err)
                test.eq(result.count, 20)
                test.eq(result.queries, 1)
                test.eq(result.exists, 0)
                test.ok(result.ms >= 50 and result.ms < 150, tostring(result.ms) .. " ms")
            end
        end)

        test.it("reads the stored rows of 200 pages of other users inside the time limit of the menu", function()
            local store = require("store")
            local pages, ids = {}, {}
            for i = 1, 200 do
                local id = "many_" .. uuid.v4():sub(1, 8) .. "_" .. i
                store.insert(id, "someone-else", uuid.v4())
                ids[i], pages[i] = id, page(id, id, i)
            end
            local ports = access.real_ports()
            ports.actor_id = function() return "nav-viewer" end
            ports.query = function() return {} end
            local reads = 0
            ports.snapshot = function(id)
                reads = reads + 1
                return require("core_access").snapshot(id)
            end
            local nav = provider.new({
                get = function() return { meta = { base = "/dashboards" } } end,
                find = function() return pages end,
            }, ports)
            local start = time.now():unix_nano()
            local result, err = nav.list({})
            local ms = (time.now():unix_nano() - start) / 1e6
            for _, id in ipairs(ids) do store.drop(id) end
            test.is_nil(err)
            test.eq(#result.items, 0)
            test.eq(reads, 200)
            test.ok(ms < 500, tostring(ms))
        end)

        test.it("lists a registered page for its owner, a direct reader and a group member only", function()
            local id = "shared_" .. uuid.v4():sub(1, 8)
            local creation = uuid.v4()
            local fixture = page(id, "Shared", 1)
            fixture.kind = "registry.entry"
            local scope = security.new_scope():with(security.policy("app.access:member_runtime"))
            local function caller(actor, groups)
                return funcs.new():with_actor(security.new_actor(actor, { security_groups = groups or {} })):with_scope(scope)
            end
            local function listed(actor, groups)
                local result, err = caller(actor, groups):call("kickside.dashboards:nav_list", {})
                test.is_nil(err)
                for _, item in ipairs(result.items) do
                    if item.id == fixture.id then return true end
                end
                return false
            end
            local store = require("store")
            store.insert(id, "nav-owner", creation)
            local owner = caller("nav-owner")
            local hook, err = owner:call("kickside.dashboards:page_access_published",
                { pages = { { page_id = id, creation_id = creation } } })
            test.is_nil(err)
            test.eq(#hook.warnings, 0)
            local changes = registry.snapshot():changes()
            changes:create(fixture)
            local _, apply_err = changes:apply()
            test.is_nil(apply_err)
            local before = listed("nav-reader")
            for kind, subject in pairs({ user = "nav-reader", group = "nav-team" }) do
                local grant, grant_err = owner:call("app.access:share_grant", {
                    id = access.component_id(id, creation), subject = subject, subject_type = kind, mask = 1,
                })
                test.is_nil(grant_err)
                test.is_true(grant.result.success, tostring(grant.result.error))
            end
            local own = listed("nav-owner")
            local direct = listed("nav-reader")
            local group = listed("nav-colleague", { "nav-team" })
            local foreign = listed("nav-colleague")
            local cleanup = registry.snapshot():changes()
            cleanup:delete(fixture.id)
            local _, cleanup_err = cleanup:apply()
            store.drop(id)
            test.is_nil(cleanup_err)
            test.is_false(before)
            test.is_true(own)
            test.is_true(direct)
            test.is_true(group)
            test.is_false(foreign)
        end)

        test.it("runs the bound provider with the actual caller scope", function()
            store_pages({ p6b_visible = "nav-viewer", p6b_blocked = "someone-else" })
            local snapshot, snapshot_err = registry.snapshot()
            test.is_nil(snapshot_err)
            local changes = snapshot:changes()
            for _, fixture in ipairs({ page("p6b_visible", "Visible", 21), page("p6b_blocked", "Blocked", 22) }) do
                fixture.kind = "registry.entry"
                local _, create_err = changes:create(fixture)
                test.is_nil(create_err)
            end
            local _, apply_err = changes:apply()
            test.is_nil(apply_err)
            local scope = security.new_scope():with(security.policy("app:user"))
            local result, err = funcs.new():with_actor(security.new_actor("nav-viewer")):with_scope(scope)
                :call("kickside.dashboards:nav_list", {})
            local cleanup = registry.snapshot():changes()
            cleanup:delete("kickside.dashboards.pages:p6b_visible")
            cleanup:delete("kickside.dashboards.pages:p6b_blocked")
            local _, cleanup_err = cleanup:apply()
            drop_pages({ "p6b_visible", "p6b_blocked" })
            test.is_nil(cleanup_err)
            test.is_nil(err)
            local visible = {}
            for _, item in ipairs(result.items) do visible[item.id] = item end
            test.not_nil(visible["kickside.dashboards.pages:p6b_visible"], "the caller may view the visible fixture")
            test.is_nil(visible["kickside.dashboards.pages:p6b_blocked"])
        end)

        test.it("keeps the page entries of other members hidden and still lists the member's own pages", function()
            store_pages({ p6b_visible = "nav-member", p6b_blocked = "someone-else" })
            local changes = registry.snapshot():changes()
            for _, fixture in ipairs({ page("p6b_visible", "Visible", 21), page("p6b_blocked", "Blocked", 22) }) do
                fixture.kind = "registry.entry"
                local _, err = changes:create(fixture)
                test.is_nil(err)
            end
            local _, apply_err = changes:apply()
            test.is_nil(apply_err)
            -- The scope is the plugin member group and the base rights of a member. It has no registry grant
            -- on the page entries.
            local group = security.named_scope("app:dashboards_member")
            local scope = group:with(security.policy("app.access:member_base"))
                :with(security.policy("app.access:member_component"))
                :with(security.policy("app.access:member_component_registry"))
                :with(security.policy("app.access:member_contract_methods"))
            local caller = funcs.new():with_actor(security.new_actor("nav-member", {})):with_scope(scope)
            local direct, direct_err = caller:call("app.access:read_entry", { id = "kickside.dashboards.pages:p6b_blocked" })
            local found, found_err = caller:call("app.access:find_pages", {})
            local own, own_err = caller:call("app.access:read_entry", { id = "kickside.dashboards.pages:p6b_visible" })
            local result, err = caller:call("kickside.dashboards:nav_list", {})
            local cleanup = registry.snapshot():changes()
            cleanup:delete("kickside.dashboards.pages:p6b_visible")
            cleanup:delete("kickside.dashboards.pages:p6b_blocked")
            local _, cleanup_err = cleanup:apply()
            drop_pages({ "p6b_visible", "p6b_blocked" })
            test.is_nil(cleanup_err)
            test.is_nil(direct_err)
            test.is_false(direct.found, "a member cannot read the entry of another member's page")
            test.is_nil(found_err)
            for _, id in ipairs(found.ids) do
                test.neq(id, "kickside.dashboards.pages:p6b_blocked")
            end
            test.is_nil(own_err)
            test.is_false(own.found, "a member has no direct read of any page entry")
            test.is_nil(err)
            local listed = {}
            for _, item in ipairs(result.items) do listed[item.id] = true end
            test.is_true(listed["kickside.dashboards.pages:p6b_visible"], "the member's own page is listed")
            test.is_nil(listed["kickside.dashboards.pages:p6b_blocked"])
        end)

        test.it("completes the real async nav contract before the request deadline", function()
            store_pages({ p6b_visible = "nav-async-viewer", p6b_blocked = "someone-else" })
            local changes = registry.snapshot():changes()
            for _, fixture in ipairs({ page("p6b_visible", "Visible", 21), page("p6b_blocked", "Blocked", 22) }) do
                fixture.kind = "registry.entry"
                local _, err = changes:create(fixture)
                test.is_nil(err)
            end
            local _, apply_err = changes:apply()
            test.is_nil(apply_err)
            local actor = security.new_actor("nav-async-viewer")
            local scope = security.new_scope():with(security.policy("app:user"))
            local def, def_err = contract.get("kickside.ui:nav_provider")
            test.is_nil(def_err)
            local inst, open_err = def:with_actor(actor):with_scope(scope):open("kickside.dashboards:nav_provider")
            test.is_nil(open_err)
            local future, start_err = inst:list_async({ locale = "en", timeout_ms = 250 })
            test.is_nil(start_err)
            local response = future:response()
            local deadline = time.after("250ms")
            local selected = channel.select({ response:case_receive(), deadline:case_receive() })
            if selected.channel == deadline then future:cancel() end
            local cleanup = registry.snapshot():changes()
            cleanup:delete("kickside.dashboards.pages:p6b_visible")
            cleanup:delete("kickside.dashboards.pages:p6b_blocked")
            local _, cleanup_err = cleanup:apply()
            drop_pages({ "p6b_visible", "p6b_blocked" })
            test.is_nil(cleanup_err)
            test.neq(selected.channel, deadline, "nav provider exceeded the 250ms request deadline")
            test.eq(selected.channel, response, "native future selection must identify its response channel")
            test.eq(selected.ok, true)
            local result, result_err = selected.value:data()
            test.is_nil(result_err)
            local drained = channel.select({ response:case_receive(), time.after("10ms"):case_receive() })
            test.eq(drained.channel, response, "a consumed native future response is closed")
            test.eq(drained.ok, false)
            local other = channel.new(1)
            other:send(true)
            for _ = 1, 16 do
                local ready = channel.select({ response:case_receive(), other:case_receive() })
                test.eq(ready.channel, response, "the closed response is selected ahead of another ready channel")
                test.eq(ready.ok, false)
            end
            local visible = {}
            for _, item in ipairs(result.items) do visible[item.id] = item end
            test.not_nil(visible["kickside.dashboards.pages:p6b_visible"])
            test.is_nil(visible["kickside.dashboards.pages:p6b_blocked"])
        end)

        test.it("collects both real providers before the request deadline", function()
            local scope = security.new_scope():with(security.policy("app:user"))
            local future, err = funcs.new():with_actor(security.new_actor("nav-collector-viewer")):with_scope(scope)
                :async("app.nav:collect_request", { locale = "en", manage = false })
            test.is_nil(err)
            local response = future:response()
            local deadline = time.after("1s")
            local selected = channel.select({ response:case_receive(), deadline:case_receive() })
            if selected.channel == deadline then future:cancel() end
            test.neq(selected.channel, deadline, "navigation fan-out exceeded its 250ms provider budget and 1s test deadline")
            test.eq(selected.ok, true)
            local result, result_err = selected.value:data()
            test.is_nil(result_err)
            test.not_nil(result)
        end)

        test.it("the real HTTP endpoint rejects missing caller context promptly", function()
            local addr = registry.get("app:gateway").data.addr
            local port = tostring(addr):match(":(%d+)$")
            test.not_nil(port)
            local response, err = http_client.get("http://127.0.0.1:" .. port .. "/api/v1/nav/list", { timeout = 1 })
            test.is_nil(err)
            test.eq(response.status_code, 503)
            test.eq(json.decode(tostring(response.body)).error, "nav_unavailable")
        end)

        test.it("the real HTTP handler completes under the harness caller", function()
            -- Clone the loaded handler, including its imports, so the harness can
            -- supply an actor without changing the UI module or installing auth.
            local original = registry.get("kickside.ui.api:list_nav")
            local handler = { id = "app.nav:http_probe", kind = "function.lua", data = original.data }
            handler.data.security = { actor = { id = "nav-http-viewer" }, policies = { "app:user" } }
            local changes = registry.snapshot():changes()
            local _, create_err = changes:create(handler)
            test.is_nil(create_err)
            local _, endpoint_err = changes:create({ id = "app.nav:http_probe.endpoint", kind = "http.endpoint",
                meta = { router = "app:api" }, data = { method = "GET", path = "/probe/nav/list", func = handler.id } })
            test.is_nil(endpoint_err)
            local _, apply_err = changes:apply()
            test.is_nil(apply_err)
            local addr = registry.get("app:gateway").data.addr
            local port = tostring(addr):match(":(%d+)$")
            test.not_nil(port)
            local response, err = http_client.get("http://127.0.0.1:" .. port .. "/api/v1/probe/nav/list", { timeout = 1 })
            local cleanup = registry.snapshot():changes()
            cleanup:delete("app.nav:http_probe.endpoint")
            cleanup:delete(handler.id)
            local _, cleanup_err = cleanup:apply()
            test.is_nil(cleanup_err)
            test.is_nil(err, "GET /nav/list exceeded the 1s HTTP deadline under the harness actor")
            test.eq(response.status_code, 200, "HTTP response: " .. tostring(response.body))
            test.eq(json.decode(tostring(response.body)).success, true)
        end)

        test.it("declares the provider priority and the served component", function()
            local binding = registry.get("kickside.dashboards:nav_provider")
            test.eq(binding.meta.priority, 100)
            test.eq(binding.data.contracts[1].contract, "kickside.ui:nav_provider")
            test.eq(binding.data.contracts[1].methods.list, "kickside.dashboards:nav_list")
            local view = registry.get("kickside.dashboards.components:page_view")
            test.eq(view.meta.tag_name, "kickside-dashboard-page")
            test.eq(view.meta.auto_register, true)
            test.eq(view.meta.announced, true)
            test.eq(view.meta.props.properties["base-path"].type, "string")
        end)
    end)
end
return { run = test.run_cases(define_tests) }
