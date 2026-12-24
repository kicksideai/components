-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- ensure() and the published hook: first registration, second call, a lost race, refusals and forged input.
-- The first groups use fake ports. The later groups use the real Kickside component service, the real stored
-- pages and the real core publish.
local test = require("test")
local security = require("security")
local funcs = require("funcs")
local uuid = require("uuid")
local json = require("json")
local registry = require("registry")
local access = require("access")
local fakes = require("fakes")
local store = require("store")

local OWNER = "user-owner"
local OTHER = "user-other"
local CREATION = "11111111-2222-4333-8444-555555555555"

local function page(id, extra)
    local value = {
        page_id = id, entry_id = "kickside.dashboards.pages:" .. id, title = "Page " .. id,
        created_by = OWNER, creation_id = CREATION, created_at = 1, revision = 1,
    }
    for key, item in pairs(extra or {}) do value[key] = item end
    return value
end

-- A stored legacy page: no creator and no creation id.
local function legacy(id)
    local value = page(id)
    value.created_by = nil
    value.creation_id = nil
    return value
end

-- The binding for one actor over fake ports. The pages are the stored pages.
local function api_for(actor, stored, state)
    state = state or {}
    state.actor = actor
    state.pages = {}
    for _, item in ipairs(stored or {}) do state.pages[item.page_id] = item end
    return access.new(fakes.ports(state)), state
end

local function count(state, name)
    local n = 0
    for _, call in ipairs(state.calls) do if call == name then n = n + 1 end end
    return n
end

local function records(state)
    local n = 0
    for _ in pairs(state.records) do n = n + 1 end
    return n
end

-- Real calls: the actor, the scope and a function id.
local function scope_of(...)
    local scope = security.new_scope()
    for _, id in ipairs({ ... }) do scope = scope:with(assert(security.policy(id))) end
    return scope
end
local function member_scope() return scope_of("app.access:member_runtime", "app.access:member_create") end
local function run_as(actor, scope)
    return funcs.new():with_actor(assert(security.new_actor(actor, {}))):with_scope(scope or member_scope())
end
local function call(actor, id, args, scope)
    local result, err = run_as(actor, scope):call(id, args)
    test.is_nil(err)
    return result
end
local function can(actor, action, snapshot, scope)
    return call(actor, "kickside.dashboards:page_access_kickside_can", { action = action, page = snapshot }, scope).allowed
end
local function has_record(page_id, creation_id)
    return call(OWNER, "kickside.component.system:exists", access.component_id(page_id, creation_id)) == true
end
local function hook(actor, items)
    return call(actor, "kickside.dashboards:page_access_kickside_published", { pages = items })
end

local function define_tests()
    test.describe("ensure with fake ports", function()
        test.it("makes the caller the owner with a record of the right kind", function()
            local api, state = api_for(OWNER, { page("t5_sales") })
            local result, err = api.ensure({ page_id = "t5_sales" })
            test.is_nil(err)
            test.eq(result.owner, OWNER)
            test.is_true(result.created)
            test.eq(result.component_id, access.component_id("t5_sales", CREATION))
            local request = state.records[result.component_id].request
            test.eq(request.impl_id, "kickside.dashboards:dashboard")
            test.eq(request.component_id, result.component_id)
            test.eq(request.meta.page_id, "t5_sales")
            test.eq(request.meta.title, "Page t5_sales")
            test.eq(request.private_context.page_id, "t5_sales")
            test.eq(request.private_context.creation_id, CREATION)
            test.is_nil(request.private_context.legacy)
            test.is_nil(request.additional_access)
        end)

        test.it("uses the page id as the title when the stored page has none", function()
            local stored = page("t5_sales")
            stored.title = nil
            local api, state = api_for(OWNER, { stored })
            local result = api.ensure({ page_id = "t5_sales" })
            test.eq(state.records[result.component_id].request.meta.title, "t5_sales")
        end)

        test.it("reads the creator and the creation id from the stored page, not from the input", function()
            local api, state = api_for(OWNER, { page("t5_sales") })
            local result, err = api.ensure({ page_id = "t5_sales", created_by = OTHER, creation_id = "99999999-2222-4333-8444-555555555555" })
            test.is_nil(err)
            test.eq(result.component_id, access.component_id("t5_sales", CREATION))
            test.eq(state.records[result.component_id].request.private_context.creation_id, CREATION)
        end)

        test.it("refuses a forged creator on a stored page of another user", function()
            local api, state = api_for(OTHER, { page("t5_sales") })
            local result, err = api.ensure({ page_id = "t5_sales", created_by = OTHER })
            test.is_nil(result)
            test.eq(err.code, "not_creator")
            test.eq(records(state), 0)
        end)

        test.it("refuses a page that is not stored", function()
            local api, state = api_for(OWNER, {})
            local result, err = api.ensure({ page_id = "t5_gone", created_by = OWNER })
            test.is_nil(result)
            test.eq(err.code, "bad_page")
            test.eq(records(state), 0)
        end)

        test.it("returns the stored owner on a second call and registers once", function()
            local api, state = api_for(OWNER, { page("t5_sales") })
            local first = api.ensure({ page_id = "t5_sales" })
            local second, err = api.ensure({ page_id = "t5_sales" })
            test.is_nil(err)
            test.is_false(second.created)
            test.eq(second.owner, OWNER)
            test.eq(second.component_id, first.component_id)
            test.eq(count(state, "register"), 2)
            test.eq(records(state), 1)
        end)

        test.it("returns the stored owner after a lost race", function()
            local state = { actor = OWNER, pages = { t5_sales = page("t5_sales") } }
            local made = access.new(fakes.ports(state)).ensure({ page_id = "t5_sales" })
            -- The same page is stored for the loser too, so the loser is the creator in the stored data. The
            -- stored owner of the record stays the first one.
            state.actor = OWNER
            local loser, err = access.new(fakes.ports(state)).ensure({ page_id = "t5_sales" })
            test.is_nil(err)
            test.eq(loser.component_id, made.component_id)
            test.eq(loser.owner, OWNER)
            test.is_false(loser.created)
        end)

        test.it("refuses a legacy page without a claim and registers it with a claim", function()
            local api, state = api_for(OTHER, { legacy("t5_old") })
            local refused, err = api.ensure({ page_id = "t5_old" })
            test.is_nil(refused)
            test.eq(err.code, "not_creator")
            local forged, ferr = api.ensure({ page_id = "t5_old", created_by = OTHER })
            test.is_nil(forged)
            test.eq(ferr.code, "not_creator")
            test.eq(records(state), 0)
            local claimed, cerr = api.ensure({ page_id = "t5_old" }, { claim = true })
            test.is_nil(cerr)
            test.eq(claimed.owner, OTHER)
            test.eq(claimed.component_id, access.component_id("t5_old", nil))
            local request = state.records[claimed.component_id].request
            test.is_true(request.private_context.legacy)
            test.is_nil(request.private_context.creation_id)
        end)

        test.it("refuses a service principal with a fixed error", function()
            local service = "principal:service:automation"
            local api, state = api_for(service, { page("t5_sales", { created_by = service }) })
            local result, err = api.ensure({ page_id = "t5_sales" })
            test.is_nil(result)
            test.eq(err.code, "service_principal")
            test.eq(records(state), 0)
            local sys = api_for("system:kickside.component.retention", { page("t5_sales", { created_by = "system:kickside.component.retention" }) })
            local _, serr = sys.ensure({ page_id = "t5_sales" })
            test.eq(serr.code, "service_principal")
        end)

        test.it("refuses a caller with no actor and a page with no id", function()
            local nobody = api_for(nil, { page("t5_sales") })
            local _, err = nobody.ensure({ page_id = "t5_sales" })
            test.eq(err.code, "denied")
            local api = api_for(OWNER, {})
            local _, bad = api.ensure({ created_by = OWNER })
            test.eq(bad.code, "bad_page")
        end)

        test.it("fails with a fixed error when the registration fails", function()
            local api = api_for(OWNER, { page("t5_sales") }, { register_err = true })
            local result, err = api.ensure({ page_id = "t5_sales" })
            test.is_nil(result)
            test.eq(err.code, "register_failed")
        end)

        test.it("fails when a lost race leaves no readable owner", function()
            local state = { actor = OWNER, pages = { t5_sales = page("t5_sales") } }
            local ports = fakes.ports(state)
            local api = access.new(ports)
            api.ensure({ page_id = "t5_sales" })
            ports.owner = function() return nil end
            local result, err = api.ensure({ page_id = "t5_sales" })
            test.is_nil(result)
            test.eq(err.code, "register_failed")
        end)
    end)

    test.describe("published with fake ports", function()
        local function item(id, creation) return { page_id = id, creation_id = creation or CREATION } end

        test.it("registers a new page of the caller once", function()
            local api, state = api_for(OWNER, { page("t5_sales") })
            local answer = api.published({ pages = { item("t5_sales") } })
            test.eq(#answer.warnings, 0)
            test.eq(count(state, "register"), 1)
        end)

        test.it("is safe to run twice", function()
            local api, state = api_for(OWNER, { page("t5_sales") })
            api.published({ pages = { item("t5_sales") } })
            local answer = api.published({ pages = { item("t5_sales") } })
            test.eq(#answer.warnings, 0)
            test.eq(count(state, "register"), 1)
            test.eq(records(state), 1)
        end)

        test.it("skips a page whose stored creator is another user, whatever the input says", function()
            local api, state = api_for(OWNER, { page("t5_sales", { created_by = OTHER }) })
            local forged = item("t5_sales")
            forged.created_by = OWNER
            local answer = api.published({ pages = { forged } })
            test.eq(#answer.warnings, 0)
            test.eq(count(state, "register"), 0)
        end)

        test.it("skips a page whose stored creation id differs from the item", function()
            local api, state = api_for(OWNER, { page("t5_sales") })
            api.published({ pages = { item("t5_sales", "99999999-2222-4333-8444-555555555555") } })
            test.eq(count(state, "register"), 0)
        end)

        test.it("never registers a stored legacy page, also with a forged creator and creation id", function()
            local api, state = api_for(OWNER, { legacy("t5_old") })
            local forged = item("t5_old")
            forged.created_by = OWNER
            local answer = api.published({ pages = { forged, { page_id = "t5_old", created_by = OWNER } } })
            test.eq(#answer.warnings, 0)
            test.eq(count(state, "register"), 0)
            test.eq(records(state), 0)
        end)

        test.it("skips a page that is not stored", function()
            local api, state = api_for(OWNER, {})
            local answer = api.published({ pages = { item("t5_gone") } })
            test.eq(#answer.warnings, 0)
            test.eq(count(state, "register"), 0)
        end)

        test.it("turns each failure into a warning and keeps going", function()
            local api = api_for(OWNER, { page("t5_a1"), page("t5_b2") }, { register_err = true })
            local answer = api.published({ pages = { item("t5_a1"), item("t5_b2") } })
            test.eq(#answer.warnings, 2)
            test.contains(answer.warnings[1], "t5_a1")
            test.contains(answer.warnings[1], "Press Share")
            test.contains(answer.warnings[2], "t5_b2")
        end)

        test.it("warns when the existence check fails", function()
            local api = api_for(OWNER, { page("t5_sales") }, { exists_err = true })
            local answer = api.published({ pages = { item("t5_sales") } })
            test.eq(#answer.warnings, 1)
        end)

        test.it("makes no record for a service principal", function()
            local service = "principal:service:automation"
            local api, state = api_for(service, { page("t5_sales", { created_by = service }) })
            local answer = api.published({ pages = { item("t5_sales") } })
            test.eq(count(state, "register"), 0)
            test.eq(#answer.warnings, 0)
        end)

        test.it("tolerates a malformed input", function()
            local api = api_for(OWNER, {})
            test.eq(#api.published(nil).warnings, 0)
            test.eq(#api.published({}).warnings, 0)
            test.eq(#api.published({ pages = { "x", 3, { page_id = 4 } } }).warnings, 0)
        end)
    end)

    test.describe("the real component service and the stored pages", function()
        local ids = {}
        local function stored(creator, creation)
            local id = store.new_id()
            ids[#ids + 1] = id
            store.insert(id, creator, creation)
            return id
        end
        test.after_all(function() for _, id in ipairs(ids) do store.drop(id) end end)

        test.it("makes the creator the owner through the published hook, and nobody else gets a grant", function()
            local id = stored(OWNER, CREATION)
            local answer = hook(OWNER, { { page_id = id, creation_id = CREATION } })
            test.eq(#answer.warnings, 0)
            test.is_true(has_record(id, CREATION))
            local snapshot = page(id)
            test.is_true(can(OWNER, "view", snapshot))
            test.is_true(can(OWNER, "edit", snapshot))
            test.is_false(can(OWNER, "remove", snapshot))
            test.is_false(can(OTHER, "view", snapshot))
            test.is_false(can(OTHER, "edit", snapshot))
        end)

        test.it("is safe to run twice", function()
            local id = stored(OWNER, CREATION)
            local first = hook(OWNER, { { page_id = id, creation_id = CREATION } })
            local second = hook(OWNER, { { page_id = id, creation_id = CREATION } })
            test.eq(#first.warnings, 0)
            test.eq(#second.warnings, 0)
            test.is_true(can(OWNER, "view", page(id)))
        end)

        test.it("registers a page after a real publish through the core", function()
            local id = store.new_id()
            ids[#ids + 1] = id
            local body = json.encode({
                spec = "kickside.dashboard_page", id = id, title = "Real " .. id, route = "/" .. id:gsub("_", "-"),
                layout = { layouts = { default = { direction = "vertical", children = {} } } }, publish = true,
            })
            local out = call(OWNER, "app.access:publish_real", { raw = body })
            test.is_nil(out.err, json.encode(out.err or {}))
            test.not_nil(out.result)
            local row = store.row(id)
            test.not_nil(row, "the publish stored the page")
            test.eq(row.created_by, OWNER)
            test.not_nil(row.creation_id)
            test.is_true(has_record(id, row.creation_id), "the hook made the record")
            local owner = call(OWNER, "app.access:owner_of", { id = access.component_id(id, row.creation_id) })
            test.eq(owner.owner, OWNER)
            test.is_false(can(OTHER, "view", page(id, { creation_id = row.creation_id })))
        end)

        test.it("publishes and registers a page for a member whose scope is the plugin member group", function()
            local id = store.new_id()
            ids[#ids + 1] = id
            local body = json.encode({
                spec = "kickside.dashboard_page", id = id, title = "Member " .. id, route = "/" .. id:gsub("_", "-"),
                layout = { layouts = { default = { direction = "vertical", children = {} } } }, publish = true,
            })
            local group = assert(security.named_scope("app:dashboards_member"))
            local scope = group:with(assert(security.policy("app.access:member_base")))
                :with(assert(security.policy("app.access:member_component")))
                :with(assert(security.policy("app.access:member_component_registry")))
            local out = call("group-member", "app.access:publish_real", { raw = body }, scope)
            test.is_nil(out.err, json.encode(out.err or {}))
            test.not_nil(out.result)
            local row = store.row(id)
            test.not_nil(row)

            test.is_true(has_record(id, row.creation_id), "the hook made the record")
        end)

        -- The core subscription service runs kickside.dashboards:live_view_check with the actor and the scope of the
        -- viewer's token (live contract section 5.1.1). It must answer as this binding does in the page endpoints.
        test.it("answers the core live view check through this binding, as the viewer", function()
            local id = store.new_id()
            ids[#ids + 1] = id
            local body = json.encode({
                spec = "kickside.dashboard_page", id = id, title = "Live " .. id, route = "/" .. id:gsub("_", "-"),
                layout = { layouts = { default = { direction = "vertical", children = {} } } }, publish = true,
            })
            local out = call(OWNER, "app.access:publish_real", { raw = body })
            test.is_nil(out.err, json.encode(out.err or {}))
            local row = store.row(id)
            test.not_nil(row)

            -- The scope of a Kickside member: the plugin member group and what Kickside gives every member.
            local scope = assert(security.named_scope("app:dashboards_member"))
                :with(assert(security.policy("app.access:member_base")))
                :with(assert(security.policy("app.access:member_component")))
                :with(assert(security.policy("app.access:member_component_registry")))
                :with(assert(security.policy("app.access:member_contract_methods")))
            local function view_check(actor)
                local answer, err = run_as(actor, scope):call("kickside.dashboards:live_view_check", { page_id = id })
                test.is_nil(err, tostring(err))
                test.eq(answer.user, actor)
                return answer
            end
            test.is_true(view_check(OWNER).view, "the creator may view the page")
            test.is_false(view_check(OTHER).view, "another member may not view a private page")

            local granted = call(OWNER, "app.access:share_grant", { id = access.component_id(id, row.creation_id), subject = OTHER, mask = 1 })
            test.is_nil(granted.err)
            test.is_true(granted.result.success, tostring(granted.result.error))
            test.is_true(view_check(OTHER).view, "a reader of the Share dialog may view the page")
        end)

        test.it("makes no record when a member forges the creator of a legacy page", function()
            local id = stored(nil, nil)
            local forged = hook(OTHER, { { page_id = id, creation_id = CREATION, created_by = OTHER },
                { page_id = id, created_by = OTHER } })
            test.eq(#forged.warnings, 0)
            test.is_false(has_record(id, nil))
            test.is_false(has_record(id, CREATION))
            -- The old audience keeps its access: a viewer with the static view right still sees the page.
            local viewer = scope_of("app.access:member_runtime", "app.access:legacy_view")
            local snapshot = legacy(id)
            test.is_true(can("viewer-1", "view", snapshot, viewer))
        end)

        test.it("makes no record when a member forges the creation id of another member's page", function()
            local id = stored(OWNER, CREATION)
            local forged = hook(OTHER, { { page_id = id, creation_id = CREATION, created_by = OTHER } })
            test.eq(#forged.warnings, 0)
            test.is_false(has_record(id, CREATION))
            test.is_false(can(OTHER, "view", page(id)))
            local wrong = hook(OWNER, { { page_id = id, creation_id = "99999999-2222-4333-8444-555555555555" } })
            test.eq(#wrong.warnings, 0)
            test.is_false(has_record(id, CREATION))
            test.is_false(has_record(id, "99999999-2222-4333-8444-555555555555"))
        end)

        test.it("makes ensure return the stored owner after another request registered first", function()
            local id = stored(nil, nil)
            local snapshot = legacy(id)
            local first = call("admin-one", "app.access:ensure_logic", { page = snapshot, opts = { claim = true } })
            test.is_nil(first.err)
            test.eq(first.result.owner, "admin-one")
            test.is_true(first.result.created)
            local second = call("admin-two", "app.access:ensure_logic", { page = snapshot, opts = { claim = true } })
            test.is_nil(second.err)
            test.eq(second.result.owner, "admin-one")
            test.is_false(second.result.created)
            test.eq(second.result.component_id, first.result.component_id)
        end)

        test.it("refuses a service principal", function()
            local service = "principal:service:automation"
            local id = stored(service, CREATION)
            local answer = call(service, "app.access:ensure_logic", { page = page(id, { created_by = service }) })
            test.is_nil(answer.result)
            test.eq(answer.err.code, "service_principal")
            local result = hook(service, { { page_id = id, creation_id = CREATION } })
            test.eq(#result.warnings, 0)
            test.is_false(has_record(id, CREATION))
            test.is_false(can(service, "view", page(id, { created_by = service })))
        end)

        test.it("gives a new creation of a reused page id a new record with the new owner", function()
            local id = store.new_id()
            ids[#ids + 1] = id
            store.insert(id, OWNER, CREATION)
            hook(OWNER, { { page_id = id, creation_id = CREATION } })
            test.is_true(has_record(id, CREATION))
            store.drop(id)
            local second = "99999999-2222-4333-8444-555555555555"
            store.insert(id, OTHER, second)
            local answer = hook(OTHER, { { page_id = id, creation_id = second } })
            test.eq(#answer.warnings, 0)
            test.is_true(has_record(id, second), "the second component exists")
            local owner = call(OTHER, "app.access:owner_of", { id = access.component_id(id, second) })
            test.eq(owner.owner, OTHER)
            test.neq(access.component_id(id, second), access.component_id(id, CREATION))
            local old_owner = call(OWNER, "app.access:owner_of", { id = access.component_id(id, CREATION) })
            test.eq(old_owner.owner, OWNER)
            -- The old owner has no grant on the new creation: only the new record decides.
            test.is_false(can(OWNER, "view", page(id, { created_by = OTHER, creation_id = second })))
            test.is_true(can(OTHER, "edit", page(id, { created_by = OTHER, creation_id = second })))
        end)
    end)

    test.describe("the closed kind", function()
        test.it("refuses a member who registers a record without the plugin function", function()
            local answer = call(OTHER, "app.access:plain_register", { id = uuid.v4(), page_id = "t5_forged" })
            test.is_nil(answer.err)
            test.is_false(answer.result.success)
            test.eq(answer.result.kind, errors.PERMISSION_DENIED)
            test.eq(answer.result.details.code, "component_kind_mutation_denied")
        end)

        test.it("refuses a member who changes the public metadata of an existing record", function()
            local id = store.new_id()
            store.insert(id, OWNER, CREATION)
            local cid = access.component_id(id, CREATION)
            hook(OWNER, { { page_id = id, creation_id = CREATION } })
            test.is_true(has_record(id, CREATION), "the record exists before the update")
            local answer = call(OWNER, "app.access:plain_update", { id = cid })
            test.is_false(answer.ok)
            test.eq(answer.code, "component_kind_mutation_denied")
            store.drop(id)
        end)

        test.it("carries the admission only on the two functions that need it", function()
            for _, id in ipairs({ "kickside.dashboards:page_access_kickside_published", "kickside.dashboards:page_share" }) do
                local entry = registry.get(id)
                local found = false
                for _, policy in ipairs(entry.data.security.policies) do
                    if policy == "kickside.dashboards:kind_admission" then found = true end
                end
                test.is_true(found, id)
            end
            for _, id in ipairs({ "kickside.dashboards:page_access_kickside_can", "kickside.dashboards:page_actions",
                "kickside.dashboards:page_delete", "kickside.dashboards:component_delete",
                "kickside.dashboards:nav_list" }) do
                local entry = registry.get(id)
                local policies = entry.data.security and entry.data.security.policies or {}
                for _, policy in ipairs(policies) do
                    test.neq(policy, "kickside.dashboards:kind_admission", id)
                end
            end
        end)
    end)

    test.describe("grants of the Share dialog", function()
        test.it("let a reader view but not edit, and a writer edit", function()
            local id = store.new_id()
            store.insert(id, OWNER, CREATION)
            hook(OWNER, { { page_id = id, creation_id = CREATION } })
            local snapshot = page(id)
            local cid = access.component_id(id, CREATION)
            local granted = call(OWNER, "app.access:share_grant", { id = cid, subject = OTHER, mask = 1 })
            test.is_nil(granted.err)
            test.is_true(granted.result.success, tostring(granted.result.error))
            test.is_true(can(OTHER, "view", snapshot))
            test.is_false(can(OTHER, "edit", snapshot))
            test.is_false(can(OTHER, "remove", snapshot))
            local more = call(OWNER, "app.access:share_grant", { id = cid, subject = OTHER, mask = 3 })
            test.is_true(more.result.success, tostring(more.result.error))
            test.is_true(can(OTHER, "edit", snapshot))
            store.drop(id)
        end)

        test.it("give an administrator with every right on the app nothing on a private page", function()
            local id = store.new_id()
            store.insert(id, OWNER, CREATION)
            hook(OWNER, { { page_id = id, creation_id = CREATION } })
            local snapshot = page(id)
            local admin = scope_of("app:user", "app.access:legacy_publish")
            test.is_false(can("admin-one", "view", snapshot, admin))
            test.is_false(can("admin-one", "edit", snapshot, admin))
            test.is_false(can("admin-one", "remove", snapshot, admin))
            store.drop(id)
        end)

        test.it("give the member create permission only through the plugin permission", function()
            test.is_true(can(OTHER, "create", { page_id = "t5_new" }))
            local no_create = scope_of("app.access:member_runtime")
            test.is_false(can(OTHER, "create", { page_id = "t5_new" }, no_create))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
