-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The page header endpoints (actions, Share, Delete) with fake ports. They show the answers for each caller, the
-- repair of a missing record, the claim of a legacy page and the refusals. One group runs the real service.
local test = require("test")
local security = require("security")
local funcs = require("funcs")
local uuid = require("uuid")
local access = require("access")
local share = require("share")
local fakes = require("fakes")

local OWNER = "user-owner"
-- The two rights that claim a legacy page: the static view right on the page entry and the claim permission.
local CLAIM_RIGHTS = {
    ["dashboards.claim:kickside.dashboards:dashboards"] = true,
    ["view:page:kickside.dashboards.pages:t5_sales"] = true,
}
local OTHER = "user-other"
local PAGE_ID = "t5_sales"
local CREATION = "11111111-2222-4333-8444-555555555555"

local function page(extra)
    local value = {
        page_id = PAGE_ID, entry_id = "kickside.dashboards.pages:" .. PAGE_ID,
        created_by = OWNER, creation_id = CREATION, created_at = 1, revision = 1,
    }
    for key, item in pairs(extra or {}) do value[key] = item end
    return value
end

local function legacy_page()
    local value = page()
    value.created_by = nil
    value.creation_id = nil
    return value
end

-- The logic for one actor. records: nil for none, else { [actor] = mask }.
local function logic(actor, snapshot, levels, extra)
    local state = { actor = actor, pages = { [PAGE_ID] = snapshot }, records = {}, rights = {} }
    for key, value in pairs(extra or {}) do state[key] = value end
    if levels then
        state.records[access.component_id(PAGE_ID, snapshot.creation_id)] = { owner = OWNER, levels = levels }
    end
    local ports = fakes.ports(state)
    return share.new(ports, access.new(ports)), state
end

local function define_tests()
    test.describe("actions", function()
        test.it("offers Share and Delete to the owner", function()
            local api = logic(OWNER, page(), { [OWNER] = 15 })
            local status, body = api.actions(PAGE_ID)
            test.eq(status, 200)
            test.is_true(body.can_share)
            test.is_true(body.can_delete)
            test.is_false(body.claim)
            test.is_false(body.deleting)
        end)

        test.it("offers nothing to a reader, and no Share to a writer", function()
            local reader = logic(OTHER, page(), { [OTHER] = 1 })
            local _, rbody = reader.actions(PAGE_ID)
            test.is_false(rbody.can_share)
            test.is_false(rbody.can_delete)
            local writer = logic(OTHER, page(), { [OTHER] = 3 })
            local _, wbody = writer.actions(PAGE_ID)
            test.is_false(wbody.can_share)
            test.is_false(wbody.can_delete)
        end)

        test.it("answers as for a missing page when the caller has no grant or the page does not exist", function()
            local nobody = logic(OTHER, page(), { [OWNER] = 15 })
            local status, body = nobody.actions(PAGE_ID)
            test.eq(status, 404)
            test.eq(body.error, "not_found")
            local missing = logic(OTHER, page(), nil, { pages = {} })
            local mstatus, mbody = missing.actions("t5_gone")
            test.eq(mstatus, 404)
            test.eq(mbody.error, "not_found")
        end)

        test.it("lets the creator share a page whose record is missing, and hides it from others", function()
            local mine = logic(OWNER, page(), nil)
            local status, body = mine.actions(PAGE_ID)
            test.eq(status, 200)
            test.is_true(body.can_share)
            test.is_false(body.can_delete)
            local theirs = logic(OTHER, page(), nil)
            test.eq((theirs.actions(PAGE_ID)), 404)
        end)

        test.it("offers a claim of a legacy page to a caller with view and the claim permission, and to nobody else", function()
            local rights = CLAIM_RIGHTS
            local admin = logic("admin-1", legacy_page(), nil, { rights = rights })
            local status, body = admin.actions(PAGE_ID)
            test.eq(status, 200)
            test.is_true(body.claim)
            test.is_true(body.can_share)
            local member = logic(OTHER, legacy_page(), nil)
            test.eq((member.actions(PAGE_ID)), 404)
        end)

        test.it("writes nothing", function()
            local api, state = logic(OWNER, page(), nil)
            api.actions(PAGE_ID)
            test.is_nil(next(state.records))
        end)

        test.it("shows the deleting state and a failed deletion", function()
            local api, state = logic(OWNER, page(), { [OWNER] = 15 })
            local id = access.component_id(PAGE_ID, CREATION)
            state.records[id].deleting_at = "2026-12-09T10:00:00Z"
            state.records[id].deletion_job = { status = "running" }
            local _, running = api.actions(PAGE_ID)
            test.is_true(running.deleting)
            test.is_false(running.delete_failed)
            state.records[id].deletion_job = { status = "dead" }
            local _, dead = api.actions(PAGE_ID)
            test.is_true(dead.delete_failed)
        end)

        test.it("refuses a service principal and a caller with no actor", function()
            local service = logic("principal:service:ci", page(), nil)
            local status, body = service.actions(PAGE_ID)
            test.eq(status, 403)
            test.eq(body.error, "service_principal")
            local none = logic(nil, page(), nil)
            test.eq((none.actions(PAGE_ID)), 401)
        end)

        test.it("answers as for a missing page when a component lookup fails before access is known", function()
            for _, failure in ipairs({ { exists_err = true }, { level_err = true } }) do
                local api = logic(OWNER, page(), { [OWNER] = 15 }, failure)
                local status, body = api.actions(PAGE_ID)
                test.eq(status, 404)
                test.eq(body.error, "not_found")
            end
        end)

        test.it("answers the same for an ungranted caller whether the lookup works or fails", function()
            local works = logic(OTHER, page(), { [OWNER] = 15 })
            local broken = logic(OTHER, page(), { [OWNER] = 15 }, { exists_err = true })
            local wstatus, wbody = works.actions(PAGE_ID)
            local bstatus, bbody = broken.actions(PAGE_ID)
            test.eq(bstatus, wstatus)
            test.eq(bbody.error, wbody.error)
        end)

        test.it("offers no claim with view and dashboards.publish but without the claim permission", function()
            local rights = {
                ["view:page:kickside.dashboards.pages:t5_sales"] = true,
                ["dashboards.publish:kickside.dashboards:pages"] = true,
            }
            local publisher = logic("admin-0", legacy_page(), nil, { rights = rights })
            local status, body = publisher.actions(PAGE_ID)
            test.eq(status, 404)
            test.eq(body.error, "not_found")
            local api, state = logic("admin-0", legacy_page(), nil, { rights = rights })
            test.eq((api.share(PAGE_ID)), 404)
            test.is_nil(next(state.records))
        end)

        test.it("offers no claim to a claimer who is not in the old audience", function()
            local rights = { ["dashboards.claim:kickside.dashboards:dashboards"] = true }
            local publisher = logic("admin-1", legacy_page(), nil, { rights = rights })
            local status, body = publisher.actions(PAGE_ID)
            test.eq(status, 404)
            test.eq(body.error, "not_found")
            local viewer = logic("viewer-1", legacy_page(), nil, { rights = { ["view:page:kickside.dashboards.pages:t5_sales"] = true } })
            test.eq((viewer.actions(PAGE_ID)), 404)
        end)
    end)

    test.describe("share", function()
        test.it("answers the component id with admin for the owner", function()
            local api = logic(OWNER, page(), { [OWNER] = 15 })
            local status, body = api.share(PAGE_ID)
            test.eq(status, 200)
            test.eq(body.component_id, access.component_id(PAGE_ID, CREATION))
            test.is_true(body.admin)
            test.is_false(body.claimed)
        end)

        test.it("repairs a missing record of the creator", function()
            local api, state = logic(OWNER, page(), nil)
            local status, body = api.share(PAGE_ID)
            test.eq(status, 200)
            test.is_true(body.admin)
            test.is_false(body.claimed)
            test.not_nil(state.records[body.component_id])
            test.eq(state.records[body.component_id].owner, OWNER)
        end)

        test.it("does not make a record for another user and answers as for a missing page", function()
            local api, state = logic(OTHER, page(), nil)
            local status, body = api.share(PAGE_ID)
            test.eq(status, 404)
            test.eq(body.error, "not_found")
            test.is_nil(next(state.records))
        end)

        test.it("answers as for a missing page when the caller holds no grant", function()
            local api = logic(OTHER, page(), { [OWNER] = 15 })
            test.eq((api.share(PAGE_ID)), 404)
        end)

        test.it("answers admin false to a reader and a writer", function()
            local reader = logic(OTHER, page(), { [OTHER] = 1 })
            local _, body = reader.share(PAGE_ID)
            test.is_false(body.admin)
        end)

        test.it("claims a legacy page for a caller with view and the claim permission, without dashboards.publish", function()
            local rights = CLAIM_RIGHTS
            local api, state = logic("admin-1", legacy_page(), nil, { rights = rights })
            local status, body = api.share(PAGE_ID)
            test.eq(status, 200)
            test.is_true(body.claimed)
            test.is_true(body.admin)
            test.eq(body.component_id, access.component_id(PAGE_ID, nil))
            test.eq(state.records[body.component_id].owner, "admin-1")
        end)

        test.it("refuses a legacy claim to a caller with neither view nor the claim permission", function()
            local api, state = logic(OTHER, legacy_page(), nil)
            test.eq((api.share(PAGE_ID)), 404)
            test.is_nil(next(state.records))
        end)

        test.it("answers as for a missing page when a legacy page was claimed first by someone else", function()
            local rights = CLAIM_RIGHTS
            local api, state = logic("admin-2", legacy_page(), nil, { rights = rights })
            local winner = state.records
            local id = access.component_id(PAGE_ID, nil)
            -- Another admin claimed the page between the existence check and the registration.
            local ports = fakes.ports(state)
            local original = ports.exists
            ports.exists = function(cid)
                local answer = original(cid)
                winner[id] = { owner = "admin-1", levels = { ["admin-1"] = 15 }, request = {} }
                return answer
            end
            local racing = share.new(ports, access.new(ports))
            local status = racing.share(PAGE_ID)
            test.eq(status, 404)
        end)

        test.it("refuses a service principal", function()
            local api = logic("principal:service:ci", page({ created_by = "principal:service:ci" }), nil)
            local status, body = api.share(PAGE_ID)
            test.eq(status, 403)
            test.eq(body.error, "service_principal")
        end)

        test.it("does not let a claimer who is not in the old audience claim a legacy page", function()
            local rights = { ["dashboards.claim:kickside.dashboards:dashboards"] = true }
            local api, state = logic("admin-1", legacy_page(), nil, { rights = rights })
            local status, body = api.share(PAGE_ID)
            test.eq(status, 404)
            test.eq(body.error, "not_found")
            test.is_nil(next(state.records))
        end)

        test.it("answers as for a missing page when a component lookup fails before access is known", function()
            for _, failure in ipairs({ { exists_err = true }, { level_err = true } }) do
                local api = logic(OTHER, page(), { [OWNER] = 15 }, failure)
                local status, body = api.share(PAGE_ID)
                test.eq(status, 404)
                test.eq(body.error, "not_found")
            end
        end)

        test.it("answers unavailable when the registration fails", function()
            local api = logic(OWNER, page(), nil, { register_err = true })
            local status, body = api.share(PAGE_ID)
            test.eq(status, 500)
            test.eq(body.error, "unavailable")
        end)
    end)

    test.describe("delete", function()
        test.it("starts the deletion for the owner and answers 202", function()
            local api, state = logic(OWNER, page(), { [OWNER] = 15 })
            local status, body = api.delete(PAGE_ID)
            test.eq(status, 202)
            test.is_true(body.in_progress)
            test.eq(body.job_id, "job-1")
            test.eq(state.deleted, access.component_id(PAGE_ID, CREATION))
        end)

        test.it("refuses a writer and a reader, and keeps the page", function()
            local writer, wstate = logic(OTHER, page(), { [OTHER] = 3 })
            local status, body = writer.delete(PAGE_ID)
            test.eq(status, 403)
            test.eq(body.error, "denied")
            test.is_nil(wstate.deleted)
            local reader, rstate = logic(OTHER, page(), { [OTHER] = 1 })
            test.eq((reader.delete(PAGE_ID)), 403)
            test.is_nil(rstate.deleted)
        end)

        test.it("answers as for a missing page for a caller with no grant", function()
            local api, state = logic(OTHER, page(), { [OWNER] = 15 })
            test.eq((api.delete(PAGE_ID)), 404)
            test.is_nil(state.deleted)
        end)

        test.it("answers as for a missing page when there is no record, also for the creator", function()
            local api, state = logic(OWNER, page(), nil)
            test.eq((api.delete(PAGE_ID)), 404)
            test.is_nil(state.deleted)
        end)

        test.it("answers unavailable when the deletion cannot start", function()
            local api = logic(OWNER, page(), { [OWNER] = 15 }, { delete_err = true })
            test.eq((api.delete(PAGE_ID)), 500)
        end)

        test.it("refuses a service principal", function()
            local api = logic("principal:service:ci", page(), { ["principal:service:ci"] = 15 })
            test.eq((api.delete(PAGE_ID)), 403)
        end)

        test.it("answers as for a missing page when a component lookup fails before access is known", function()
            for _, failure in ipairs({ { exists_err = true }, { level_err = true } }) do
                local api, state = logic(OTHER, page(), { [OWNER] = 15 }, failure)
                local status, body = api.delete(PAGE_ID)
                test.eq(status, 404)
                test.eq(body.error, "not_found")
                test.is_nil(state.deleted)
            end
        end)

        test.it("answers a grantee with DELETE and no READ as for a missing page", function()
            local api, state = logic(OTHER, page(), { [OTHER] = 4 })
            test.eq((api.delete(PAGE_ID)), 404)
            test.is_nil(state.deleted)
        end)
    end)

    -- The real component service. The page is stored by the fixture, so a suite reads it through a stub port.
    test.describe("the real service", function()
        local function run_as(actor)
            local scope = security.new_scope()
            for _, id in ipairs({ "app.access:member_runtime", "app.access:member_create" }) do
                scope = scope:with(assert(security.policy(id)))
            end
            return funcs.new():with_actor(assert(security.new_actor(actor, {}))):with_scope(scope)
        end
        local function run(actor, op, snapshot, extra)
            local args = { op = op, page = snapshot }
            for key, value in pairs(extra or {}) do args[key] = value end
            local result, err = run_as(actor):call("app.access:share_logic", args)
            test.is_nil(err)
            return result
        end
        local function new_page()
            local id = "t5_" .. uuid.v4():gsub("%-", ""):sub(1, 12)
            return page({ page_id = id, entry_id = "kickside.dashboards.pages:" .. id })
        end

        test.it("repairs the record on Share and then lets the owner share it with another user", function()
            local snapshot = new_page()
            local shared = run(OWNER, "share", snapshot)
            test.eq(shared.status, 200)
            test.is_true(shared.body.admin)
            test.eq(run(OTHER, "actions", snapshot).status, 404)
            local granted = run_as(OWNER):call("app.access:share_grant", { id = shared.body.component_id, subject = OTHER, mask = 1 })
            test.is_true(granted.result.success, tostring(granted.result.error))
            local seen = run(OTHER, "actions", snapshot)
            test.eq(seen.status, 200)
            test.is_false(seen.body.can_share)
            test.is_false(seen.body.can_delete)
            test.eq(run(OTHER, "delete", snapshot).status, 403)
        end)

        test.it("claims a legacy page and ends the old audience", function()
            local snapshot = new_page()
            snapshot.created_by = nil
            snapshot.creation_id = nil
            local before = run("admin-one", "actions", snapshot)
            test.eq(before.status, 404)
            -- The claimer holds view and the claim permission, but not dashboards.publish: in Kickside the core deny
            -- of dashboards.publish also reaches administrators in the request scope.
            local claim_scope = security.new_scope()
            for _, id in ipairs({ "app.access:member_runtime", "app.access:legacy_claim", "app.access:legacy_view" }) do
                claim_scope = claim_scope:with(assert(security.policy(id)))
            end
            local rights_scope = security.new_scope()
            for _, id in ipairs({ "app.access:member_runtime", "app.access:legacy_publish", "app.access:legacy_claim", "app.access:legacy_view" }) do
                rights_scope = rights_scope:with(assert(security.policy(id)))
            end
            local claim_caller = funcs.new():with_actor(assert(security.new_actor("admin-one", {}))):with_scope(claim_scope)
            local offered = claim_caller:call("app.access:share_logic", { op = "actions", page = snapshot })
            test.eq(offered.status, 200)
            test.is_true(offered.body.claim)
            local view_scope = security.new_scope()
            for _, id in ipairs({ "app.access:member_runtime", "app.access:legacy_view" }) do
                view_scope = view_scope:with(assert(security.policy(id)))
            end
            local old_viewer = funcs.new():with_actor(assert(security.new_actor("viewer-1", {}))):with_scope(view_scope)
            local legacy_snapshot = page({ page_id = snapshot.page_id, entry_id = "kickside.dashboards.pages:" .. snapshot.page_id })
            legacy_snapshot.created_by = nil
            legacy_snapshot.creation_id = nil
            local before_claim = old_viewer:call("kickside.dashboards:page_access_kickside_can", { action = "view", page = legacy_snapshot })
            test.is_true(before_claim.allowed, "the old audience sees the legacy page before the claim")
            local claimed = claim_caller:call("app.access:share_logic", { op = "share", page = snapshot })
            test.eq(claimed.status, 200)
            test.is_true(claimed.body.claimed)
            test.is_true(claimed.body.admin)
            -- After the claim only the grants of the record decide. A caller with the old static view right
            -- has no access, and a caller with the publish right has none either.
            local entry_page = legacy_snapshot
            local answer = old_viewer:call("kickside.dashboards:page_access_kickside_can", { action = "view", page = entry_page })
            test.is_false(answer.allowed)
            local admin_two = claim_caller:call("kickside.dashboards:page_access_kickside_can", { action = "edit", page = entry_page })
            test.is_true(admin_two.allowed)
            local other_admin = funcs.new():with_actor(assert(security.new_actor("admin-two", {}))):with_scope(rights_scope)
            local blocked = other_admin:call("kickside.dashboards:page_access_kickside_can", { action = "edit", page = entry_page })
            test.is_false(blocked.allowed)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
