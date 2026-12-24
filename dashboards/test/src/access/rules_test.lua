-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The rules of the access binding with fake ports: each row of the access table, and the fail-closed cases.
local test = require("test")
local access = require("access")
local fakes = require("fakes")

local OWNER = "user-owner"
local OTHER = "user-other"
local PAGE_ID = "t5_sales"
local CREATION = "11111111-2222-4333-8444-555555555555"

local function page(extra)
    local value = {
        page_id = PAGE_ID, entry_id = "kickside.dashboards.pages:" .. PAGE_ID,
        created_by = OWNER, creation_id = CREATION, created_at = 1, revision = 3,
    }
    for key, item in pairs(extra or {}) do value[key] = item end
    return value
end

-- A binding for one actor over fake ports. levels sets the grants of a record, nil sets no record.
local function binding(actor, levels, rights, extra)
    local state = { actor = actor, rights = rights or {}, records = {} }
    for key, value in pairs(extra or {}) do state[key] = value end
    if levels then
        state.records[access.component_id(PAGE_ID, CREATION)] = { owner = OWNER, levels = levels }
    end
    return access.new(fakes.ports(state)), state
end

local function can(action, actor, levels, rights, snapshot, extra)
    local api = binding(actor, levels, rights, extra)
    return api.can({ action = action, page = snapshot or page() }).allowed
end

local function define_tests()
    test.describe("page access component id", function()
        test.it("derives one UUID for one page and creation", function()
            local first = access.component_id(PAGE_ID, CREATION)
            test.not_nil(first)
            test.eq(#first, 36)
            test.not_nil(first:match("^%x%x%x%x%x%x%x%x%-%x%x%x%x%-5%x%x%x%-8%x%x%x%-%x%x%x%x%x%x%x%x%x%x%x%x$"))
            test.eq(access.component_id(PAGE_ID, CREATION), first)
        end)

        test.it("gives a new creation of the same page id a new component id", function()
            local first = access.component_id(PAGE_ID, CREATION)
            test.neq(access.component_id(PAGE_ID, "99999999-2222-4333-8444-555555555555"), first)
            test.neq(access.component_id("t5_other", CREATION), first)
        end)

        test.it("keeps one id for a legacy page and refuses a bad page id", function()
            local legacy = access.component_id(PAGE_ID, nil)
            test.not_nil(legacy)
            test.eq(access.component_id(PAGE_ID, ""), legacy)
            test.neq(legacy, access.component_id(PAGE_ID, CREATION))
            test.is_nil(access.component_id(nil, CREATION))
            test.is_nil(access.component_id("", CREATION))
        end)

        test.it("tells a user id from a service or framework id", function()
            test.is_true(access.is_user_id("5b0b4a2c-1111-4222-8333-444444444444"))
            test.is_false(access.is_user_id("principal:service:ci"))
            test.is_false(access.is_user_id("principal:group:g1"))
            test.is_false(access.is_user_id("system:kickside.component.retention"))
            test.is_false(access.is_user_id(""))
            test.is_false(access.is_user_id(nil))
        end)
    end)

    test.describe("create", function()
        test.it("uses the plugin permission", function()
            test.is_true(can("create", OWNER, nil, { ["dashboards.create:kickside.dashboards:dashboards"] = true }, { page_id = PAGE_ID }))
        end)

        test.it("is refused without the plugin permission, also for dashboards.publish", function()
            test.is_false(can("create", OWNER, nil, {}))
            test.is_false(can("create", OWNER, nil, { ["dashboards.publish:kickside.dashboards:pages"] = true }))
        end)

        test.it("asks no page", function()
            local api = binding(OWNER, nil, { ["dashboards.create:kickside.dashboards:dashboards"] = true })
            test.is_true(api.can({ action = "create" }).allowed)
        end)
    end)

    test.describe("a page with a record", function()
        test.it("allows view with READ and edit with WRITE", function()
            test.is_true(can("view", OTHER, { [OTHER] = 1 }))
            test.is_false(can("edit", OTHER, { [OTHER] = 1 }))
            test.is_true(can("edit", OTHER, { [OTHER] = 3 }))
            test.is_true(can("view", OTHER, { [OTHER] = 3 }))
        end)

        test.it("refuses a caller without a grant, whatever the page creator is", function()
            test.is_false(can("view", OTHER, { [OWNER] = 15 }))
            test.is_false(can("edit", OTHER, { [OWNER] = 15 }))
        end)

        test.it("does not let the creator back in when the grants no longer name the creator", function()
            test.is_false(can("view", OWNER, { [OTHER] = 15 }))
            test.is_false(can("edit", OWNER, { [OTHER] = 15 }))
        end)

        test.it("answers false for remove, also for the owner with every right", function()
            test.is_false(can("remove", OWNER, { [OWNER] = 15 }))
            test.is_false(can("remove", OTHER, { [OTHER] = 15 }))
        end)

        test.it("gives an administrator with a wildcard right nothing", function()
            local rights = { ["view:page:kickside.dashboards.pages:" .. PAGE_ID] = true, ["dashboards.publish:kickside.dashboards:pages"] = true }
            test.is_false(can("view", "admin-1", { [OWNER] = 15 }, rights))
            test.is_false(can("edit", "admin-1", { [OWNER] = 15 }, rights))
            test.is_false(can("remove", "admin-1", { [OWNER] = 15 }, rights))
        end)

        test.it("reads nothing else than the existence and the level", function()
            local api, state = binding(OTHER, { [OTHER] = 1 })
            api.can({ action = "view", page = page() })
            test.eq(table.concat(state.calls, ","), "exists,level")
        end)
    end)

    test.describe("a page with no record and a creator", function()
        test.it("lets only the creator view, edit and remove", function()
            for _, action in ipairs({ "view", "edit", "remove" }) do
                test.is_true(can(action, OWNER, nil, {}), action)
                test.is_false(can(action, OTHER, nil, {}), action)
            end
        end)

        test.it("gives an administrator with a wildcard right nothing", function()
            local rights = { ["view:page:kickside.dashboards.pages:" .. PAGE_ID] = true, ["dashboards.publish:kickside.dashboards:pages"] = true }
            for _, action in ipairs({ "view", "edit", "remove" }) do
                test.is_false(can(action, "admin-1", nil, rights), action)
            end
        end)

        test.it("writes nothing on a read", function()
            local api, state = binding(OWNER, nil)
            api.can({ action = "view", page = page() })
            for _, call in ipairs(state.calls) do test.neq(call, "register") end
            test.is_nil(next(state.records))
        end)
    end)

    test.describe("a legacy page with no record and no creator", function()
        local function snapshot()
            local value = page()
            value.created_by = nil
            value.creation_id = nil
            return value
        end

        test.it("allows view with the static view right on the page entry", function()
            local rights = { ["view:page:kickside.dashboards.pages:" .. PAGE_ID] = true }
            test.is_true(can("view", OTHER, nil, rights, snapshot()))
            test.is_false(can("view", OTHER, nil, {}, snapshot()))
        end)

        test.it("allows edit and remove with dashboards.publish", function()
            local rights = { ["dashboards.publish:kickside.dashboards:pages"] = true }
            test.is_true(can("edit", "admin-1", nil, rights, snapshot()))
            test.is_true(can("remove", "admin-1", nil, rights, snapshot()))
            test.is_false(can("edit", OTHER, nil, {}, snapshot()))
            test.is_false(can("remove", OTHER, nil, {}, snapshot()))
        end)

        test.it("does not let a view right grant edit", function()
            local rights = { ["view:page:kickside.dashboards.pages:" .. PAGE_ID] = true }
            test.is_false(can("edit", OTHER, nil, rights, snapshot()))
        end)
    end)

    test.describe("fail closed", function()
        test.it("refuses when the existence check fails", function()
            for _, action in ipairs({ "view", "edit", "remove" }) do
                test.is_false(can(action, OWNER, nil, {}, nil, { exists_err = true }), action)
            end
        end)

        test.it("refuses when the level read fails", function()
            test.is_false(can("view", OTHER, { [OTHER] = 15 }, {}, nil, { level_err = true }))
            test.is_false(can("edit", OTHER, { [OTHER] = 15 }, {}, nil, { level_err = true }))
        end)

        test.it("refuses an unknown action, a missing page and a malformed input", function()
            local api = binding(OWNER, { [OWNER] = 15 })
            test.is_false(api.can({ action = "share", page = page() }).allowed)
            test.is_false(api.can({ action = "view" }).allowed)
            test.is_false(api.can({ action = "view", page = {} }).allowed)
            test.is_false(api.can({ action = "view", page = { page_id = "" } }).allowed)
            test.is_false(api.can(nil).allowed)
            test.is_false(api.can("view").allowed)
        end)

        test.it("refuses when there is no actor", function()
            test.is_false(can("view", nil, { [OWNER] = 15 }))
        end)

        test.it("refuses when a port raises an error", function()
            local state = { actor = OWNER, rights = {}, records = {} }
            local ports = fakes.ports(state)
            ports.exists = function() error("boom") end
            test.is_false(access.new(ports).can({ action = "view", page = page() }).allowed)
        end)

        test.it("answers the shape the core needs: a table with a boolean", function()
            local api = binding(OWNER, nil)
            local answer = api.can({ action = "view", page = page() })
            test.eq(type(answer), "table")
            test.eq(type(answer.allowed), "boolean")
        end)
    end)

    test.describe("a service principal", function()
        local SERVICE = "principal:service:automation"

        test.it("has no creator rights on a page that a user created", function()
            test.is_false(can("view", SERVICE, nil, {}))
            test.is_false(can("edit", SERVICE, nil, {}))
        end)

        test.it("follows the grants of a record like any actor", function()
            test.is_true(can("view", SERVICE, { [SERVICE] = 1 }))
            test.is_false(can("edit", SERVICE, { [SERVICE] = 1 }))
        end)

        test.it("cannot make a record", function()
            local api, state = binding(SERVICE, nil)
            local result, err = api.ensure(page({ created_by = SERVICE }))
            test.is_nil(result)
            test.eq(err.code, "service_principal")
            test.is_nil(next(state.records))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
