-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Scale, idle-CPU/DB, bounded caps, and decoupled workflow-completion live push tests.
local test = require("test")
local events = require("events")
local funcs = require("funcs")
local json = require("json")
local registry = require("registry")
local security = require("security")
local time = require("time")
local uuid = require("uuid")
local live_client = require("live_client")
local registry_scope = require("registry_scope")
local kickside_access = require("kickside_access")
local component_binding = require("component_binding")

local READER = "app:workflow_readable_fixture"
local WF_READER = "kickside.workflows.data:readable"
local WF_SUMMARY = "workflow:wf_aqa_monitor.summary"

local function member_scope()
    return assert(security.new_scope({
        assert(security.policy("app.access:member_runtime")),
        assert(security.policy("app.access:member_create")),
    }))
end

local function mint_token(user_id)
    local store, serr = security.token_store("app:token_store")
    assert(store, "failed to open app:token_store: " .. tostring(serr))
    local actor = security.new_actor(user_id, {})
    local token, terr = store:create(actor, member_scope(), { expiration = "1h" })
    store:close()
    assert(token, "failed to create token: " .. tostring(terr))
    return token
end

local function as_actor(actor_id)
    local actor = security.new_actor(actor_id, {})
    return funcs.new():with_actor(actor):with_scope(member_scope())
end

local function sample_spec(page_id)
    return {
        spec = "kickside.dashboard_page",
        publish = true,
        id = page_id,
        title = "Live Scale Test " .. page_id,
        route = "/dash/" .. page_id:gsub("_", "-"),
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

local function wait_topic(ch, timeout)
    local deadline = time.after(timeout or "2s")
    local picked = channel.select({ ch:case_receive(), deadline:case_receive() })
    if picked.channel ~= ch then
        return nil
    end
    local val = picked.value
    if type(val) == "userdata" then
        local data = val:payload():data()
        return data
    end
    return val
end

local function cleanup_page(page_id)
    local snap = kickside_access.real_ports().page(page_id)
    if type(snap) == "table" and snap.creation_id then
        local worker = funcs.new():with_actor(security.new_actor(component_binding.WORKER, {})):with_scope(assert(security.scope()))
        worker:call("app:core_sec_remove", { page_id = page_id, opts = { cleanup = { creation_id = snap.creation_id } } })
    end
end

local function grant_read(owner, page_id, subject_id)
    local snap = assert(kickside_access.real_ports().page(page_id))
    local cid = assert(kickside_access.component_id(page_id, snap.creation_id))
    local g = assert(as_actor(owner):call("app:core_sec_grant", {
        component_id = cid,
        subject_id = subject_id,
        mask = 1,
    }))
    test.is_nil(g.err, tostring(g.err))
end

local function set_max_subs(limit)
    local entry = assert(registry.get("kickside.dashboards:live_settings"))
    local changes = registry.snapshot():changes()
    local meta = {}
    for k, v in pairs(entry.meta or {}) do
        meta[k] = v
    end
    meta.max_subscriptions = limit
    changes:update({
        id = entry.id,
        kind = entry.kind,
        meta = meta,
        data = entry.data,
    })
    assert(changes:apply())
end

local function define_tests()
    test.describe("live service scale, zero idle DB burn, global cap, and workflow push", function()
        test.it("runs 0 DB queries on sweep when idle and advertises workflow notice support", function()
            local swept = assert(live_client.call("sweep", {}))
            test.is_number(swept.ended)
            local before = assert(live_client.call("info", {}))
            test.eq(before.subscriptions, 0)
            test.is_true(before.workflow_notices)
            -- Second sweep with zero subscriptions must hit the database 0 times.
            assert(live_client.call("sweep", {}))
            local after = assert(live_client.call("info", {}))
            test.eq(after.db_queries, before.db_queries)
        end)

        test.it("deduplicates published_revisions to 1 DB query across 15 concurrent subscriptions on a page", function()
            local page_id = "t_scale_" .. uuid.v4():sub(1, 8)
            local owner = "user-scale-owner"
            local pub = assert(as_actor(owner):call("app:core_sec_publish", { raw = json.encode(sample_spec(page_id)) }))
            test.is_nil(pub.err, tostring(pub.err and pub.err.message or pub.err))
            local token = mint_token(owner)
            local rev = pub.result.revision
            local created = {}

            local ok, test_err = pcall(function()
                for i = 1, 15 do
                    local reg = assert(live_client.call("register", {
                        user = owner,
                        token = token,
                        page = page_id,
                        point = "kpi_summary",
                    }))
                    test.is_nil(reg.error, "register #" .. i .. " failed: " .. tostring(reg.error))
                    local act = assert(live_client.call("activate", {
                        id = reg.id,
                        user = owner,
                        token = token,
                        revision = rev,
                        keys = { { reader = WF_READER, target = "workflow:wf_scale_page" } },
                    }))
                    test.is_true(act.ok, "activate #" .. i .. " failed: " .. tostring(act.error))
                    created[#created + 1] = reg.id
                end

                local before = assert(live_client.call("info", {}))
                test.eq(before.subscriptions, 15)
                test.eq(before.active, 15)
                test.is_false(before.idle)

                assert(live_client.call("sweep", {}))
                local after = assert(live_client.call("info", {}))
                -- 15 subscriptions on the page -> exactly 1 DB query during sweep.
                test.eq(after.db_queries - before.db_queries, 1)
            end)

            for _, id in ipairs(created) do
                live_client.call("end_subscription", {
                    id = id,
                    user = owner,
                    token = token,
                    page = page_id,
                    point = "kpi_summary",
                })
            end
            cleanup_page(page_id)
            if not ok then error(test_err) end
        end)

        test.it("enforces global max_subscriptions cap across distinct users", function()
            local page_id = "t_cap_" .. uuid.v4():sub(1, 8)
            local u1, u2, u3 = "user-cap-1", "user-cap-2", "user-cap-3"
            local pub = assert(as_actor(u1):call("app:core_sec_publish", { raw = json.encode(sample_spec(page_id)) }))
            test.is_nil(pub.err)
            grant_read(u1, page_id, u2)
            grant_read(u1, page_id, u3)
            local t1, t2, t3 = mint_token(u1), mint_token(u2), mint_token(u3)
            local sub1, sub2, sub3

            set_max_subs(2)
            local ok, test_err = pcall(function()
                sub1 = assert(live_client.call("register", { user = u1, token = t1, page = page_id, point = "kpi_summary" }))
                test.is_nil(sub1.error)
                sub2 = assert(live_client.call("register", { user = u2, token = t2, page = page_id, point = "kpi_summary" }))
                test.is_nil(sub2.error)

                local refused = assert(live_client.call("register", { user = u3, token = t3, page = page_id, point = "kpi_summary" }))
                test.eq(refused.error, "too_many")

                assert(live_client.call("abort", { id = sub1.id, user = u1, token = t1 }))
                sub1 = nil

                sub3 = assert(live_client.call("register", { user = u3, token = t3, page = page_id, point = "kpi_summary" }))
                test.is_nil(sub3.error)
            end)

            set_max_subs(nil)
            if sub1 and sub1.id then live_client.call("abort", { id = sub1.id, user = u1, token = t1 }) end
            if sub2 and sub2.id then live_client.call("abort", { id = sub2.id, user = u2, token = t2 }) end
            if sub3 and sub3.id then live_client.call("abort", { id = sub3.id, user = u3, token = t3 }) end
            cleanup_page(page_id)
            if not ok then error(test_err) end
        end)

        test.it("delivers decoupled workflow completion events to subscribed viewers and respects revocation", function()
            local page_id = "t_wfpush_" .. uuid.v4():sub(1, 8)
            local u1, u2 = "user-wfpush-1", "user-wfpush-2"
            local pub = assert(as_actor(u1):call("app:core_sec_publish", { raw = json.encode(sample_spec(page_id)) }))
            test.is_nil(pub.err)
            grant_read(u1, page_id, u2)
            local rev = pub.result.revision
            local t1, t2 = mint_token(u1), mint_token(u2)
            local wf_id = "wf_push_" .. uuid.v4():sub(1, 8)
            local other_wf_id = "wf_other_" .. uuid.v4():sub(1, 8)

            -- Register this test process as the viewer hub for both users in EVENTUAL scope.
            local hub1_name = "user." .. u1
            local hub2_name = "user." .. u2
            assert(registry_scope.register_eventual(hub1_name))
            assert(registry_scope.register_eventual(hub2_name))

            local s1, s2, s_other
            local ch1, ch2, ch_other

            local ok, test_err = pcall(function()
                s1 = assert(live_client.call("register", { user = u1, token = t1, page = page_id, point = "kpi_summary" }))
                test.is_nil(s1.error)
                ch1 = assert(process.listen(s1.topic))
                local a1 = assert(live_client.call("activate", {
                    id = s1.id,
                    user = u1,
                    token = t1,
                    revision = rev,
                    keys = {
                        { reader = WF_READER, target = "workflow:" .. wf_id .. ".by_area" },
                        { reader = WF_READER, target = "workflow:" .. wf_id },
                    },
                }))
                test.is_true(a1.ok)

                s2 = assert(live_client.call("register", { user = u2, token = t2, page = page_id, point = "kpi_summary" }))
                test.is_nil(s2.error)
                ch2 = assert(process.listen(s2.topic))
                local a2 = assert(live_client.call("activate", {
                    id = s2.id,
                    user = u2,
                    token = t2,
                    revision = rev,
                    keys = {
                        { reader = WF_READER, target = "workflow:" .. wf_id },
                    },
                }))
                test.is_true(a2.ok)

                s_other = assert(live_client.call("register", { user = u1, token = t1, page = page_id, point = "kpi_summary" }))
                test.is_nil(s_other.error)
                ch_other = assert(process.listen(s_other.topic))
                local a_other = assert(live_client.call("activate", {
                    id = s_other.id,
                    user = u1,
                    token = t1,
                    revision = rev,
                    keys = {
                        { reader = WF_READER, target = "workflow:" .. other_wf_id },
                    },
                }))
                test.is_true(a_other.ok)

                -- Failed workflow run must NOT wake dashboards.
                assert(events.send("kickside.workflows.runs", "kickside.workflows.runs.events:finished", wf_id, {
                    workflow_id = wf_id,
                    status = "failed",
                }))
                test.is_nil(wait_topic(ch1, "150ms"))

                -- Completed workflow run wakes both u1 (multi-dataset field target) and u2, never other_wf.
                assert(events.send("kickside.workflows.runs", "kickside.workflows.runs.events:finished", wf_id, {
                    workflow_id = wf_id,
                    status = "completed",
                }))
                local m1 = wait_topic(ch1, "2s")
                local m2 = wait_topic(ch2, "2s")
                test.is_table(m1, "u1 did not receive workflow completion signal")
                test.eq(m1.kind, "signal")
                test.is_table(m2, "u2 did not receive workflow completion signal")
                test.eq(m2.kind, "signal")
                test.is_nil(wait_topic(ch_other, "150ms"))

                -- Revoke u2's subscriptions; subsequent workflow completion signals u1 only.
                local revoked = assert(live_client.call("revoke", { user = u2, token = t2, page = page_id }))
                test.eq(revoked.ended, 1)

                assert(events.send("kickside.workflows.runs", "kickside.workflows.runs.events:finished", wf_id, {
                    workflow_id = wf_id,
                    status = "completed",
                }))
                local m1_again = wait_topic(ch1, "3s")
                test.is_table(m1_again, "u1 did not receive second workflow signal")
                test.eq(m1_again.kind, "signal")
                test.is_nil(wait_topic(ch2, "200ms"))
            end)

            if ch1 then process.unlisten(ch1) end
            if ch2 then process.unlisten(ch2) end
            if ch_other then process.unlisten(ch_other) end
            registry_scope.unregister_eventual(hub1_name)
            registry_scope.unregister_eventual(hub2_name)
            if s1 and s1.id then live_client.call("end_subscription", { id = s1.id, user = u1, token = t1, page = page_id, point = "kpi_summary" }) end
            if s2 and s2.id then live_client.call("end_subscription", { id = s2.id, user = u2, token = t2, page = page_id, point = "kpi_summary" }) end
            if s_other and s_other.id then live_client.call("end_subscription", { id = s_other.id, user = u1, token = t1, page = page_id, point = "kpi_summary" }) end
            cleanup_page(page_id)
            if not ok then error(test_err) end
        end)

        test.it("readable_source includes base workflow:<id> notice key for workflow:<id>.<field> targets", function()
            -- Verify readable_read adds the parent workflow:<id> notice key for multi-dataset targets.
            local fake_id = "kickside.workflows.data:readable"
            local changes = registry.snapshot():changes()
            changes:create({
                id = fake_id,
                kind = "contract.binding",
                meta = { title = "Test Workflows Readable" },
                data = {
                    contracts = {
                        {
                            contract = "kickside.data:readable",
                            methods = {
                                list = "app:workflow_readable_handler",
                                describe = "app:workflow_readable_handler",
                                plan = "app:workflow_readable_handler",
                                query = "app:workflow_readable_handler",
                                lookup = "app:workflow_readable_handler",
                            },
                        },
                    },
                },
            })
            assert(changes:apply())
            local ok, test_err = pcall(function()
                local out, err = as_actor("wf-viewer"):call("kickside.dashboards.data:readable_read", {
                    target = { reader = fake_id, target = WF_SUMMARY },
                    limit = 10,
                })
                test.is_nil(err, tostring(err))
                test.is_table(out)
                local notices = out["$meta"] and out["$meta"].changes and out["$meta"].changes.notices
                test.is_table(notices)
                local seen = {}
                for _, item in ipairs(notices) do
                    if item.reader == fake_id then
                        seen[item.target] = true
                    end
                end
                test.is_true(seen[WF_SUMMARY], "expected exact dataset target in notices")
                test.is_true(seen["workflow:wf_aqa_monitor"], "expected parent workflow:<id> target in notices")

                -- data_lookup recognizes kickside.workflows.data:readable as notice-capable without workflow-side coupling.
                local looked = assert(funcs.new():call("kickside.dashboards:data_lookup", {
                    notice_readers = { fake_id },
                }))
                test.is_true(looked.enabled)
                test.is_true(looked.notices[fake_id])
            end)
            local del = registry.snapshot():changes()
            del:delete(fake_id)
            del:apply()
            if not ok then error(test_err) end
        end)
    end)
end

return test.run_cases(define_tests)
