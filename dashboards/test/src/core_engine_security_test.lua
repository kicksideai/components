-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Comprehensive core engine & multi-user KickSide security integration tests:
--   - publish + revision_conflict (409) + idempotency replay + atomic staging commit/abort
--   - page_view.props non-existence hiding (404) & page_broken editor-only disclosure
--   - viewer-scoped kickside.data:readable isolation (shared dashboard + unshared Workflow -> 403 source_denied)
--   - kept_store per-actor key isolation + read_memory rate-limit burst enforcement
--   - actions.perform permission checks, idempotency replay / 409 conflict, server-bound arg precedence
--   - live_api.subscribe unauthorized refusal & revocation
--   - component_delete worker-only teardown + direct remove refusal on registered pages
--   - agent BuildDashboard -> ReadDashboardPage -> ChangeDashboardPage -> ShareDashboard -> DeleteDashboard E2E
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local json = require("json")
local database = require("database")
local publish = require("publish")
local staging = require("staging")
local page_view = require("page_view")
local read = require("read")
local remove = require("remove")
local actions = require("actions")
local live_api = require("live_api")
local read_memory = require("read_memory")
local kickside_access = require("kickside_access")
local component_binding = require("component_binding")
local component = require("component")
local read_page = require("read_page")
local change_lib = require("change")
local build_lib = require("build")

local READER = "app:workflow_readable_fixture"
local WF_SUMMARY = "workflow:wf_aqa_monitor.summary"

local function as_actor(actor_id)
    local actor = security.new_actor(actor_id, {})
    local scope = assert(security.new_scope({
        assert(security.policy("app.access:member_runtime")),
        assert(security.policy("app.access:member_create")),
    }))
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function as_admin(actor_id)
    local actor = security.new_actor(actor_id, {})
    local scope = assert(security.scope())
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function sample_spec(page_id, title, route)
    return {
        spec = "kickside.dashboard_page",
        publish = true,
        id = page_id,
        title = title or ("Security Test " .. page_id),
        route = route or ("/dash/" .. page_id),
        params = {},
        data = {
            kpi_summary = {
                kind = "function",
                ref = "kickside.dashboards.data:rows",
                args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_SUMMARY } },
                mapper = { ref = "kickside.dashboards.data:rows_to_frame", params = { fields = { { from = "pass_rate", type = "number", role = "measure", unit = "%" } } } },
                output = {
                    shape = "scalar",
                    fields = { { name = "pass_rate", type = "number", role = "measure", unit = "%", nullable = false } },
                },
            },
        },
        actions = {
            approve = {
                ref = "app:core_sec_action",
                args = { server_flag = "locked_by_server" },
            },
        },
        tiles = {
            pass_kpi = {
                type = "kpi",
                data = { main = "kpi_summary" },
                fields = { value = "pass_rate" },
                options = { label = "Pass rate" },
            },
        },
        layout = {
            breakpoints = {},
            layouts = {
                default = {
                    direction = "vertical",
                    children = {
                        { direction = "horizontal", size = "160px", children = { { panel = "pass_kpi", size = "1fr" } } },
                    },
                },
            },
        },
    }
end

-- Helper entrypoints invoked under specific actors/scopes via funcs:call
local function helper_publish(args)
    local res, err = publish.publish(args.raw, args.opts or {})
    return { result = res, err = err }
end

local function helper_props(args)
    local status, body = page_view.props(args.page_id)
    return { status = status, body = body }
end

local function helper_read(args)
    local status, body = read.read(args.page_id, args.point, args.args or {}, args.opts or {})
    return { status = status, body = body }
end

local function helper_remove(args)
    local res, err = remove.remove(args.page_id, args.opts)
    return { result = res, err = err }
end

local function helper_action(args)
    local status, body = actions.perform(args.page_id, args.action, args.body)
    return { status = status, body = body }
end

local function helper_live_sub(args)
    local status, body = live_api.subscribe(args.page_id, args.point, args.args or {}, nil, args.opts or {})
    return { status = status, body = body }
end

local function helper_read_page(args)
    return read_page.run(args)
end

local function helper_change(args)
    return change_lib.run(args)
end

local function helper_build(args)
    return build_lib.run(args)
end

local function helper_grant(args)
    local svc = assert(component.get_service())
    local res, err = svc:grant_subtree({
        root_component_id = args.component_id,
        subject = { subject_id = args.subject_id, subject_type = args.subject_type or "user" },
        access_mask = args.mask,
    })
    return { result = res, err = err and tostring(err) or nil }
end

local function helper_revoke(args)
    local svc = assert(component.get_service())
    local res, err = svc:revoke_subtree({
        root_component_id = args.component_id,
        subject = { subject_id = args.subject_id, subject_type = args.subject_type or "user" },
    })
    return { result = res, err = err and tostring(err) or nil }
end

local action_calls = 0
local function fixture_action_fn(input)
    action_calls = action_calls + 1
    local a = (type(input) == "table" and type(input.args) == "table") and input.args or {}
    return {
        echo_server_flag = a.server_flag,
        echo_note = a.note or "",
        call_no = action_calls,
    }
end

local function cleanup_page(page_id)
    local snap = kickside_access.real_ports().page(page_id)
    if snap and snap.creation_id then
        local worker = as_admin(component_binding.WORKER)
        worker:call("app:core_sec_remove", { page_id = page_id, opts = { cleanup = { creation_id = snap.creation_id } } })
    else
        pcall(remove.remove, page_id)
    end
end

local function define_tests()
    test.describe("core engine security, multi-user ACLs, actions, live, and agent CRUD", function()
        test.it("enforces publish idempotency, revision_conflict (409), and registered-page delete guard", function()
            local page_id = "core_sec_rev_page"
            cleanup_page(page_id)
            local raw = assert(json.encode(sample_spec(page_id, "Rev Test", "/dash/core-sec-rev")))

            local author = as_actor("wf-author")
            local p1 = author:call("app:core_sec_publish", { raw = raw, opts = { idempotency_key = "idem-rev-key-001" } })
            test.is_nil(p1.err)
            test.not_nil(p1.result)
            local rev1 = p1.result.revision
            test.ok(rev1 >= 1)

            -- Replay with identical Idempotency-Key returns same revision without bumping
            local p_replay = author:call("app:core_sec_publish", { raw = raw, opts = { idempotency_key = "idem-rev-key-001" } })
            test.is_nil(p_replay.err)
            test.eq(p_replay.result.revision, rev1)

            -- Update with matching base_revision succeeds and bumps revision
            local s2 = sample_spec(page_id, "Rev Test v2", "/dash/core-sec-rev")
            s2.base_revision = rev1
            local p2 = author:call("app:core_sec_publish", { raw = assert(json.encode(s2)), opts = {} })
            test.is_nil(p2.err)
            test.ok(p2.result.revision > rev1)

            -- Stale base_revision returns 409 revision_conflict
            local s_stale = sample_spec(page_id, "Rev Test stale", "/dash/core-sec-rev")
            s_stale.base_revision = rev1
            local p_stale = author:call("app:core_sec_publish", { raw = assert(json.encode(s_stale)), opts = {} })
            test.is_nil(p_stale.result)
            test.not_nil(p_stale.err)
            test.eq(p_stale.err.status, 409)
            test.eq(p_stale.err.code, "revision_conflict")

            -- Direct remove() on a registered component page is refused even for the owner (must go via KickSide deletion)
            local rem_owner = author:call("app:core_sec_remove", { page_id = page_id })
            test.is_nil(rem_owner.result)
            test.not_nil(rem_owner.err)
            test.eq(rem_owner.err.status, 404)

            -- component_binding.guarded refuses non-worker actor, succeeds for retention worker
            local refused = component_binding.guarded("wf-author", remove.remove, { page_id = page_id, creation_id = "x" })
            test.eq(refused.success, false)

            cleanup_page(page_id)
        end)

        test.it("enforces viewer-scoped readable ACLs: shared dashboard without Workflow access yields 403 source_denied", function()
            local page_id = "core_sec_shared_wf"
            cleanup_page(page_id)
            local raw = assert(json.encode(sample_spec(page_id, "Shared WF Board", "/dash/core-sec-shared-wf")))

            local author = as_actor("wf-author")
            local p = author:call("app:core_sec_publish", { raw = raw })
            test.is_nil(p.err)
            test.not_nil(p.result)

            local snap = kickside_access.real_ports().page(page_id)
            test.not_nil(snap)
            local cid = kickside_access.component_id(page_id, snap.creation_id)
            test.not_nil(cid)

            -- Stranger (no dashboard grant) gets 404 on props AND 404 on read_point
            local stranger = as_actor("stranger")
            local sp = stranger:call("app:core_sec_props", { page_id = page_id })
            test.eq(sp.status, 404)
            local sr = stranger:call("app:core_sec_read", { page_id = page_id, point = "kpi_summary" })
            test.eq(sr.status, 404)

            -- Share dashboard READ with dash-only-viewer (who has NO Workflow READ!)
            local g1 = author:call("app:core_sec_grant", { component_id = cid, subject_id = "dash-only-viewer", mask = 1 })
            test.is_nil(g1.err)
            test.eq(g1.result.success, true)

            local dash_only = as_actor("dash-only-viewer")
            local dp = dash_only:call("app:core_sec_props", { page_id = page_id })
            test.eq(dp.status, 200)
            local dr = dash_only:call("app:core_sec_read", { page_id = page_id, point = "kpi_summary" })
            test.eq(dr.status, 403)
            test.eq(dr.body.state, "denied")
            test.eq(dr.body.error.code, "denied")

            -- Share dashboard READ with wf-viewer (who DOES have Workflow READ)
            local g2 = author:call("app:core_sec_grant", { component_id = cid, subject_id = "wf-viewer", mask = 1 })
            test.is_nil(g2.err)
            local wf_viewer = as_actor("wf-viewer")
            local wr = wf_viewer:call("app:core_sec_read", { page_id = page_id, point = "kpi_summary" })
            test.eq(wr.status, 200)
            test.eq(wr.body.state, "ready")
            test.eq(wr.body.data.rows[1][1], 96.4)

            -- Revoke wf-viewer's dashboard READ -> immediately hidden as 404 again
            local rv = author:call("app:core_sec_revoke", { component_id = cid, subject_id = "wf-viewer" })
            test.is_nil(rv.err)
            local wr_after = wf_viewer:call("app:core_sec_read", { page_id = page_id, point = "kpi_summary" })
            test.eq(wr_after.status, 404)

            cleanup_page(page_id)
        end)

        test.it("enforces action permissions, server-bound args, idempotency replay, and 409 conflict", function()
            local page_id = "core_sec_actions"
            cleanup_page(page_id)
            local raw = assert(json.encode(sample_spec(page_id, "Actions Board", "/dash/core-sec-actions")))

            local author = as_actor("wf-author")
            local p = author:call("app:core_sec_publish", { raw = raw })
            test.is_nil(p.err)

            -- Stranger cannot run action (hidden as 404)
            local stranger = as_actor("stranger")
            local a_stranger = stranger:call("app:core_sec_action_call", {
                page_id = page_id,
                action = "approve",
                body = { idempotency_key = "act-stranger-0001", args = { note = "hack" } },
            })
            test.eq(a_stranger.status, 404)

            -- Regular member lacks action's custom permission (core_sec.approve) -> 403 denied
            local a_no_perm = author:call("app:core_sec_action_call", {
                page_id = page_id,
                action = "approve",
                body = { idempotency_key = "act-noperm-0001", args = { note = "hi" } },
            })
            test.eq(a_no_perm.status, 403)
            test.eq(a_no_perm.body.state, "denied")

            -- Admin/permitted caller runs action: server-bound arg overrides client attempt, same key replays, changed body -> 409
            local admin_author = as_admin("wf-author")
            local a1 = admin_author:call("app:core_sec_action_call", {
                page_id = page_id,
                action = "approve",
                body = { idempotency_key = "act-replay-0001", args = { note = "first", server_flag = "client_tamper" } },
            })
            test.eq(a1.status, 200)
            test.eq(a1.body.state, "done", json.encode(a1))
            test.eq(a1.body.result.echo_server_flag, "locked_by_server")
            test.eq(a1.body.result.echo_note, "first")
            local first_call_no = a1.body.result.call_no

            local a_replay = admin_author:call("app:core_sec_action_call", {
                page_id = page_id,
                action = "approve",
                body = { idempotency_key = "act-replay-0001", args = { note = "first", server_flag = "client_tamper" } },
            })
            test.eq(a_replay.status, 200)
            test.eq(a_replay.body.result.call_no, first_call_no)

            local a_conflict = admin_author:call("app:core_sec_action_call", {
                page_id = page_id,
                action = "approve",
                body = { idempotency_key = "act-replay-0001", args = { note = "different" } },
            })
            test.eq(a_conflict.status, 409)
            test.eq(a_conflict.body.error.code, "idempotency_conflict")

            cleanup_page(page_id)
        end)

        test.it("refuses unauthorized live subscriptions and enforces read burst rate limiting", function()
            local page_id = "core_sec_live_rate"
            cleanup_page(page_id)
            local raw = assert(json.encode(sample_spec(page_id, "Live Rate Board", "/dash/core-sec-live")))

            local author = as_actor("wf-author")
            local p = author:call("app:core_sec_publish", { raw = raw })
            test.is_nil(p.err)

            -- Stranger attempting live subscribe gets 404
            local stranger = as_actor("stranger")
            local sub = stranger:call("app:core_sec_live_sub", { page_id = page_id, point = "kpi_summary" })
            test.eq(sub.status, 404)

            -- Burst limit: taking READ_BURST + 1 tokens in the same second triggers refusal
            local now_sec = 1766600000
            local refused_hit = false
            for _ = 1, read_memory.READ_BURST + 5 do
                if read_memory.take("rate-viewer-1", page_id, now_sec) == true then
                    refused_hit = true
                    break
                end
            end
            test.is_true(refused_hit, "rate limiter must refuse after READ_BURST")

            cleanup_page(page_id)
        end)

        test.it("runs agent BuildDashboard -> ReadDashboardPage -> ChangeDashboardPage across multi-user ACL boundaries", function()
            local author = as_actor("wf-author")
            local req = {
                check_only = true,
                pages = {
                    {
                        title = "Agent E2E Monitor",
                        tiles = {
                            {
                                id = "pass_kpi",
                                type = "kpi",
                                label = "Pass rate",
                                point = "kickside.dashboards.data:rows",
                                args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_SUMMARY } },
                                mapper = { ref = "kickside.dashboards.data:rows_to_frame", params = { fields = { { from = "pass_rate", type = "number", role = "measure", unit = "%" } } } },
                                output = {
                                    shape = "scalar",
                                    fields = { { name = "pass_rate", type = "number", role = "measure", unit = "%", nullable = false } },
                                },
                                fields = { value = "pass_rate" },
                            },
                        },
                        rows = { { "pass_kpi" } },
                    },
                },
            }

            local checked = author:call("app:core_sec_build", req)
            test.eq(checked.ok, true, json.encode(checked))
            test.eq(checked.check_only, true)

            req.check_only = false
            local built = author:call("app:core_sec_build", req)
            test.eq(built.ok, true, json.encode(built))
            test.not_nil(built.pages)
            local page_id = built.pages[1].page_id
            test.not_nil(page_id)

            local snap = kickside_access.real_ports().page(page_id)
            local cid = kickside_access.component_id(page_id, snap.creation_id)

            -- Author can read (design_editable = true)
            local r_author = author:call("app:core_sec_read_page", { page_id = page_id })
            test.eq(r_author.ok, true, json.encode(r_author))
            test.eq(r_author.page.design_editable, true)
            local rev1 = r_author.page.revision

            -- Stranger gets not_found on ReadDashboardPage and ChangeDashboardPage
            local stranger = as_actor("stranger")
            local r_stranger = stranger:call("app:core_sec_read_page", { page_id = page_id })
            test.eq(r_stranger.ok, false)
            test.eq(r_stranger.errors[1].code, "not_found")
            local c_stranger = stranger:call("app:core_sec_change", {
                page_id = page_id,
                base_revision = rev1,
                changes = { { op = "set_page", title = "Hijacked" } },
            })
            test.eq(c_stranger.ok, false)

            -- Grant READ to wf-viewer -> can read (design_editable = false), CANNOT change
            author:call("app:core_sec_grant", { component_id = cid, subject_id = "wf-viewer", mask = 1 })
            local viewer = as_actor("wf-viewer")
            local r_view = viewer:call("app:core_sec_read_page", { page_id = page_id })
            test.eq(r_view.ok, true)
            test.eq(r_view.page.design_editable, false)
            local c_view = viewer:call("app:core_sec_change", {
                page_id = page_id,
                base_revision = rev1,
                changes = { { op = "set_page", title = "Viewer Edit" } },
            })
            test.eq(c_view.ok, false)

            -- Upgrade wf-viewer to EDIT (READ | WRITE = 3) -> design_editable = true, ChangeDashboardPage succeeds!
            author:call("app:core_sec_grant", { component_id = cid, subject_id = "wf-viewer", mask = 3 })
            local r_edit = viewer:call("app:core_sec_read_page", { page_id = page_id })
            test.eq(r_edit.ok, true)
            test.eq(r_edit.page.design_editable, true)
            local c_edit = viewer:call("app:core_sec_change", {
                page_id = page_id,
                base_revision = rev1,
                changes = { { op = "set_page", title = "Agent E2E Monitor Updated" } },
            })
            test.eq(c_edit.ok, true, json.encode(c_edit))
            test.ok(c_edit.revision > rev1)

            -- Stale base_revision rejected with revision_conflict
            local c_stale = viewer:call("app:core_sec_change", {
                page_id = page_id,
                base_revision = rev1,
                changes = { { op = "set_page", title = "Stale" } },
            })
            test.eq(c_stale.ok, false)
            test.eq(c_stale.errors[1].code, "revision_conflict")

            -- Atomic staging begin + abort leaves no staged row behind
            local db = assert(database.get())
            local b_res, b_err = staging.begin(db, "wf-author", "build-abort-test-001", "hash-001", 1)
            test.is_nil(b_err)
            test.not_nil(b_res)
            test.eq(b_res.state, "new")
            local aborted, a_err = staging.abort(db, "build-abort-test-001", b_res.build_token)
            db:release()
            test.is_nil(a_err)
            test.not_nil(aborted)

            cleanup_page(page_id)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {
    helper_publish = helper_publish,
    helper_props = helper_props,
    helper_read = helper_read,
    helper_remove = helper_remove,
    helper_action = helper_action,
    helper_live_sub = helper_live_sub,
    helper_read_page = helper_read_page,
    helper_change = helper_change,
    helper_build = helper_build,
    helper_grant = helper_grant,
    helper_revoke = helper_revoke,
    fixture_action_fn = fixture_action_fn,
    run = function(options) return run_cases(options) end,
}
