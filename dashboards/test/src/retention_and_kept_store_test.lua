-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Deterministic SQLite + PostgreSQL retention, bounded tables, cleanup service, and kept_store tests.
local test = require("test")
local funcs = require("funcs")
local hash = require("hash")
local json = require("json")
local security = require("security")
local time = require("time")
local uuid = require("uuid")
local database = require("database")
local retention = require("retention")
local action_log = require("action_log")
local operations = require("operations")
local publish_keys = require("publish_keys")
local staging = require("staging")
local registry_scope = require("registry_scope")
local kickside_access = require("kickside_access")
local component_binding = require("component_binding")

local function count_where(db, table_name, where_sql, params)
    local rows, err = db:query("SELECT COUNT(*) AS n FROM " .. table_name .. " WHERE " .. where_sql, params)
    assert(not err and rows and rows[1], "count_where failed on " .. table_name .. ": " .. tostring(err))
    return tonumber(rows[1].n)
end

local function as_kept_caller(actor_id)
    local actor = security.new_actor(actor_id, {})
    local scope = assert(security.new_scope({
        assert(security.policy("kickside.dashboards:kept_client_policy")),
        assert(security.policy("app:user")),
    }))
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function as_member(actor_id)
    local actor = security.new_actor(actor_id, {})
    local scope = assert(security.new_scope({
        assert(security.policy("app.access:member_runtime")),
        assert(security.policy("app.access:member_create")),
    }))
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function define_tests()
    test.describe("retention, bounded tables, and kept_store limits", function()
        test.it("purges expired rows across all bounded tables while preserving active and fresh rows", function()
            local db = assert(database.get())
            local tag = "ret_" .. uuid.v4():sub(1, 8)
            local now = 1800000000

            local ok, test_err = pcall(function()
                -- 1. dash_action_log
                assert(db:execute([[
                    INSERT INTO dash_action_log ("key", viewer_id, page_id, revision, action, args_hash, args_redacted, state, created_at, updated_at)
                    VALUES (?, 'u1', ?, 1, 'a', 'h', '{}', 'done', ?, ?)
                ]], { tag .. "_old", tag, now - action_log.RETENTION - 10, now - action_log.RETENTION - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_action_log ("key", viewer_id, page_id, revision, action, args_hash, args_redacted, state, created_at, updated_at)
                    VALUES (?, 'u1', ?, 1, 'a', 'h', '{}', 'done', ?, ?)
                ]], { tag .. "_new", tag, now - 60, now - 60 }))

                -- 2. dash_operations
                assert(db:execute([[
                    INSERT INTO dash_operations (token, viewer, page_id, revision, point, args_hash, binding_token, state, created_at, expires_at)
                    VALUES (?, 'u1', ?, 1, 'p', 'h', 'bt', 'done', ?, ?)
                ]], { tag .. "_op_old", tag, now - operations.KEEP - 100, now - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_operations (token, viewer, page_id, revision, point, args_hash, binding_token, state, created_at, expires_at)
                    VALUES (?, 'u1', ?, 1, 'p', 'h', 'bt', 'done', ?, ?)
                ]], { tag .. "_op_new", tag, now - 30, now + 600 }))

                -- 3. dash_last_good
                assert(db:execute([[
                    INSERT INTO dash_last_good (viewer, page_id, revision, point, args_hash, result, saved_at)
                    VALUES ('u1', ?, 1, 'p', 'h1', '{}', ?)
                ]], { tag, now - operations.KEEP - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_last_good (viewer, page_id, revision, point, args_hash, result, saved_at)
                    VALUES ('u1', ?, 1, 'p', 'h2', '{}', ?)
                ]], { tag, now - 10 }))

                -- 4. dash_read_bucket
                assert(db:execute(
                    "INSERT INTO dash_read_bucket (viewer, page_id, tokens, refilled_at) VALUES (?, ?, 5, ?)",
                    { tag .. "_old", tag, now - retention.BUCKET_IDLE - 10 }))
                assert(db:execute(
                    "INSERT INTO dash_read_bucket (viewer, page_id, tokens, refilled_at) VALUES (?, ?, 5, ?)",
                    { tag .. "_new", tag, now - 10 }))

                -- 5. dash_polish_runs (ended old purged; ended fresh kept; running old kept)
                assert(db:execute([[
                    INSERT INTO dash_polish_runs (id, first_run_id, user_id, page_id, trigger_kind, state, base_revision, last_revision, active_at, started_at, updated_at)
                    VALUES (?, ?, 'u1', ?, 'automatic', 'done', 1, 2, ?, ?, ?)
                ]], { tag .. "_p_old", tag .. "_p_old", tag, now - retention.POLISH_KEEP - 10, now - retention.POLISH_KEEP - 100, now - retention.POLISH_KEEP - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_polish_runs (id, first_run_id, user_id, page_id, trigger_kind, state, base_revision, last_revision, active_at, started_at, updated_at)
                    VALUES (?, ?, 'u1', ?, 'automatic', 'done', 1, 2, ?, ?, ?)
                ]], { tag .. "_p_new", tag .. "_p_new", tag, now - 10, now - 60, now - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_polish_runs (id, first_run_id, user_id, page_id, trigger_kind, state, base_revision, last_revision, active_at, started_at, updated_at)
                    VALUES (?, ?, 'u1', ?, 'automatic', 'running', 1, 1, ?, ?, ?)
                ]], { tag .. "_p_run", tag .. "_p_run", tag, now - retention.POLISH_KEEP - 10, now - retention.POLISH_KEEP - 100, now - retention.POLISH_KEEP - 10 }))

                -- 6. dash_page_intents
                assert(db:execute([[
                    INSERT INTO dash_page_intents (token, page_id, spec, author, published_at, tile_versions, created_at)
                    VALUES (?, ?, '{}', 'u1', '2026-01-01T00:00:00Z', '{}', ?)
                ]], { tag .. "_int_old", tag, now - retention.INTENT_TTL - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_page_intents (token, page_id, spec, author, published_at, tile_versions, created_at)
                    VALUES (?, ?, '{}', 'u1', '2026-01-01T00:00:00Z', '{}', ?)
                ]], { tag .. "_int_new", tag, now - 10 }))

                -- 7. dash_publish_keys (expired done + dead applying purged; fresh done kept)
                assert(db:execute([[
                    INSERT INTO dash_publish_keys (viewer, idem_key, request_hash, state, status, answer, server_made, created_at)
                    VALUES (?, 'k_old', 'h', 'done', 200, '{}', 0, ?)
                ]], { tag, now - publish_keys.WINDOW - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_publish_keys (viewer, idem_key, request_hash, state, status, answer, server_made, created_at)
                    VALUES (?, 'k_dead', 'h', 'applying', NULL, NULL, 0, ?)
                ]], { tag, now - publish_keys.DEAD_AFTER - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_publish_keys (viewer, idem_key, request_hash, state, status, answer, server_made, created_at)
                    VALUES (?, 'k_new', 'h', 'done', 200, '{}', 0, ?)
                ]], { tag, now - 10 }))

                -- 8. dash_builds + staged dash_pages
                assert(db:execute([[
                    INSERT INTO dash_builds (build_id, viewer, token, request_hash, page_count, state, created_at)
                    VALUES (?, ?, 'tok', 'h', 1, 'staging', ?)
                ]], { tag .. "_b_stage_old", tag, now - staging.STAGE_TTL - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_pages (page_id, entry_id, title, route, spec, published, revision, created_at, updated_at, build_id, staged_at)
                    VALUES (?, ?, 'Staged Old', '/staged-old', '{}', 0, 1, ?, ?, ?, ?)
                ]], { tag .. "_pg_old", "kickside.dashboards.pages:" .. tag .. "_pg_old", now - 700, now - 700, tag .. "_b_stage_old", now - staging.STAGE_TTL - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_builds (build_id, viewer, token, request_hash, page_count, state, created_at)
                    VALUES (?, ?, 'tok', 'h', 1, 'staging', ?)
                ]], { tag .. "_b_stage_new", tag, now - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_builds (build_id, viewer, token, request_hash, page_count, state, result, created_at, committed_at)
                    VALUES (?, ?, 'tok', 'h', 1, 'committed', '{}', ?, ?)
                ]], { tag .. "_b_comm_old", tag, now - retention.BUILD_KEEP - 100, now - retention.BUILD_KEEP - 10 }))
                assert(db:execute([[
                    INSERT INTO dash_builds (build_id, viewer, token, request_hash, page_count, state, result, created_at, committed_at)
                    VALUES (?, ?, 'tok', 'h', 1, 'committed', '{}', ?, ?)
                ]], { tag .. "_b_comm_new", tag, now - 100, now - 10 }))

                -- 9. dashboard_browser_runs (expired pending lease + orphaned completed receipt purged; active + today kept)
                assert(db:execute([[
                    INSERT INTO dashboard_browser_runs (first_run_id, day, pending, deadline)
                    VALUES (?, '2026-01-01', 'lease-old', ?)
                ]], { tag .. "_br_expired", now - 5 }))
                assert(db:execute([[
                    INSERT INTO dashboard_browser_runs (first_run_id, day, pending, deadline)
                    VALUES (?, NULL, NULL, NULL)
                ]], { tag .. "_p_old" }))
                assert(db:execute([[
                    INSERT INTO dashboard_browser_runs (first_run_id, day, pending, deadline)
                    VALUES (?, NULL, NULL, NULL)
                ]], { tag .. "_p_new" }))
                assert(db:execute([[
                    INSERT INTO dashboard_browser_runs (first_run_id, day, pending, deadline)
                    VALUES (?, '2026-12-25', NULL, NULL)
                ]], { tag .. "_br_today" }))

                -- Run retention pass
                local ran, rerr = retention.run(db, now)
                test.is_nil(rerr, tostring(rerr))
                test.is_true(ran)

                -- Assert exact surviving counts
                test.eq(count_where(db, "dash_action_log", "page_id = ?", { tag }), 1)
                test.eq(count_where(db, "dash_operations", "page_id = ?", { tag }), 1)
                test.eq(count_where(db, "dash_last_good", "page_id = ?", { tag }), 1)
                test.eq(count_where(db, "dash_read_bucket", "viewer LIKE ?", { tag .. "%" }), 1)
                test.eq(count_where(db, "dash_polish_runs", "page_id = ?", { tag }), 2) -- fresh done + running kept
                test.eq(count_where(db, "dash_page_intents", "page_id = ?", { tag }), 1)
                test.eq(count_where(db, "dash_publish_keys", "viewer = ?", { tag }), 1)
                test.eq(count_where(db, "dash_builds", "viewer = ?", { tag }), 2) -- fresh staging + fresh committed
                test.eq(count_where(db, "dash_pages", "page_id = ?", { tag .. "_pg_old" }), 0)
                test.eq(count_where(db, "dashboard_browser_runs", "first_run_id LIKE ?", { tag .. "%" }), 2) -- active p_new + br_today
            end)

            -- Cleanup test rows
            db:execute("DELETE FROM dash_action_log WHERE page_id = ?", { tag })
            db:execute("DELETE FROM dash_operations WHERE page_id = ?", { tag })
            db:execute("DELETE FROM dash_last_good WHERE page_id = ?", { tag })
            db:execute("DELETE FROM dash_read_bucket WHERE viewer LIKE ?", { tag .. "%" })
            db:execute("DELETE FROM dash_polish_runs WHERE page_id = ?", { tag })
            db:execute("DELETE FROM dash_page_intents WHERE page_id = ?", { tag })
            db:execute("DELETE FROM dash_publish_keys WHERE viewer = ?", { tag })
            db:execute("DELETE FROM dash_builds WHERE viewer = ?", { tag })
            db:execute("DELETE FROM dash_pages WHERE page_id = ?", { tag .. "_pg_old" })
            db:execute("DELETE FROM dashboard_browser_runs WHERE first_run_id LIKE ?", { tag .. "%" })
            db:release()
            if not ok then error(test_err) end
        end)

        test.it("cleanup_service accepts on-demand run message and clears expired rows", function()
            local db = assert(database.get())
            local tag = "cln_" .. uuid.v4():sub(1, 8)
            assert(db:execute([[
                INSERT INTO dash_page_intents (token, page_id, spec, author, published_at, tile_versions, created_at)
                VALUES (?, ?, '{}', 'u1', '2026-01-01T00:00:00Z', '{}', 1)
            ]], { tag .. "_expired", tag }))
            db:release()

            local pid = assert(registry_scope.lookup_consistent("kickside.dashboards.cleanup"))
            assert(process.send(pid, "run", {}))

            local cleared = false
            for _ = 1, 20 do
                local cdb = assert(database.get())
                local n = count_where(cdb, "dash_page_intents", "page_id = ?", { tag })
                cdb:release()
                if n == 0 then
                    cleared = true
                    break
                end
                time.sleep("50ms")
            end
            test.is_true(cleared, "cleanup_service did not purge expired intent on 'run' signal")
        end)

        test.it("cleanup_service deletes finished polish flows after the polish period and keeps the ones in use", function()
            local tag = "pfl_" .. uuid.v4():sub(1, 8)
            local db = assert(database.get())
            -- The id of a flow carries its creation time; these start at 1970-01-02, the young one now.
            local function aged_id(n: number): string
                return ("00000526-%04x-7%s"):format(0x5c00 + n, uuid.v4():sub(16))
            end
            local function seed(id: string, status: string, handler: string, first: string?): string
                local node = uuid.v7()
                assert(db:execute([[INSERT INTO dataflows (dataflow_id, actor_id, type, status, metadata, created_at, updated_at)
                    VALUES (?, ?, 'workflow', ?, ?, '1970-01-02T00:00:00Z', '1970-01-02T00:00:00Z')]],
                    { id, tag, status, assert(json.encode({
                        on_complete = handler,
                        polish_first_run_id = first,
                    })) }))
                assert(db:execute([[INSERT INTO dataflow_nodes (node_id, dataflow_id, type, status, created_at, updated_at)
                    VALUES (?, ?, 'func', ?, '1970-01-02T00:00:00Z', '1970-01-02T00:00:00Z')]], { node, id, status }))
                assert(db:execute([[INSERT INTO dataflow_data (data_id, dataflow_id, node_id, type, content, created_at)
                    VALUES (?, ?, ?, 'cycle.state', '{}', '1970-01-02T00:00:00Z')]], { uuid.v7(), id, node }))
                return id
            end
            local ENDED = "kickside.dashboards.agent:polish_ended"
            local expired = {}
            -- More leftovers than one cleanup deletes.
            for n = 1, 510 do expired[n] = seed(aged_id(n), n % 2 == 0 and "completed" or "cancelled", ENDED) end
            -- A continuation of a run without a stored row.
            expired[511] = seed(aged_id(511), "completed", ENDED, expired[510])
            local kept = {
                latest = seed(aged_id(600), "completed", ENDED),
                first = seed(aged_id(0), "completed", ENDED),
                running = seed(aged_id(602), "running", ENDED),
                foreign = seed(aged_id(603), "completed", "app:other_handler"),
                young = seed(uuid.v7(), "completed", ENDED),
            }
            -- Continuations before and after the latest run that the row names.
            kept.second = seed(aged_id(130), "completed", ENDED, kept.first)
            kept.last = seed(aged_id(601), "completed", ENDED, kept.first)
            local now = os.time()
            assert(db:execute([[
                INSERT INTO dash_polish_runs (id, first_run_id, run_id, user_id, page_id, trigger_kind, state, base_revision, last_revision, active_at, started_at, updated_at)
                VALUES (?, ?, ?, 'u1', ?, 'automatic', 'done', 1, 2, ?, ?, ?)
            ]], { tag, kept.first, kept.latest, tag, now, now, now }))
            db:release()

            local function left(id: string): number
                local cdb = assert(database.get())
                local n = count_where(cdb, "dataflows", "dataflow_id = ?", { id })
                    + count_where(cdb, "dataflow_data", "dataflow_id = ?", { id })
                cdb:release()
                return n
            end
            local ok, test_err = pcall(function()
                local pid = assert(registry_scope.lookup_consistent("kickside.dashboards.cleanup"))
                local function finished(): number
                    local cdb = assert(database.get())
                    local n = count_where(cdb, "dataflows", "actor_id = ?", { tag })
                    cdb:release()
                    return n
                end
                local before = finished()
                for pass = 1, 2 do
                    assert(process.send(pid, "run", {}))
                    local want = pass == 1 and before - 500 or before - #expired
                    for _ = 1, 300 do
                        if finished() <= want then break end
                        time.sleep("100ms")
                    end
                    time.sleep("300ms")
                    test.eq(finished(), want, "workflows after cleanup " .. pass)
                end
                for n, id in ipairs(expired) do test.eq(left(id), 0, "finished polish flow " .. n) end
                for name, id in pairs(kept) do test.eq(left(id), 2, name) end
            end)

            db = assert(database.get())
            for _, table_name in ipairs({ "dataflow_data", "dataflow_nodes" }) do
                db:execute("DELETE FROM " .. table_name .. " WHERE dataflow_id IN (SELECT dataflow_id FROM dataflows WHERE actor_id = ?)", { tag })
            end
            db:execute("DELETE FROM dataflows WHERE actor_id = ?", { tag })
            db:execute("DELETE FROM dash_polish_runs WHERE page_id = ?", { tag })
            db:release()
            if not ok then error(test_err, 0) end
        end)

        test.it("keeps dash_page_revisions bounded to 1 monotonic counter row per page across repeated publishes", function()
            local page_id = "t_rev_" .. uuid.v4():sub(1, 8)
            local owner = "user-rev-owner"
            local base_spec = {
                spec = "kickside.dashboard_page",
                publish = true,
                id = page_id,
                title = "Rev Test v1",
                route = "/dash/" .. page_id:gsub("_", "-"),
                params = {},
                data = {
                    kpi_summary = {
                        kind = "function",
                        ref = "kickside.dashboards.data:rows",
                        args = { source = "kickside.dashboards.data:readable", target = { reader = "app:workflow_readable_fixture", target = "workflow:wf_aqa_monitor.summary" } },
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

            local ok, test_err = pcall(function()
                local p1 = assert(as_member(owner):call("app:core_sec_publish", { raw = json.encode(base_spec) }))
                test.is_nil(p1.err)
                base_spec.title = "Rev Test v2"
                base_spec.base_revision = p1.result.revision
                local p2 = assert(as_member(owner):call("app:core_sec_publish", { raw = json.encode(base_spec) }))
                test.is_nil(p2.err)
                base_spec.title = "Rev Test v3"
                base_spec.base_revision = p2.result.revision
                local p3 = assert(as_member(owner):call("app:core_sec_publish", { raw = json.encode(base_spec) }))
                test.is_nil(p3.err)
                test.eq(p3.result.revision, p1.result.revision + 2)

                local db = assert(database.get())
                local rows = assert(db:query("SELECT revision FROM dash_page_revisions WHERE page_id = ?", { page_id }))
                db:release()
                test.eq(#rows, 1)
                test.eq(tonumber(rows[1].revision), p3.result.revision)
            end)

            local snap = kickside_access.real_ports().page(page_id)
            if type(snap) == "table" and snap.creation_id then
                local worker = funcs.new():with_actor(security.new_actor(component_binding.WORKER, {})):with_scope(assert(security.scope()))
                worker:call("app:core_sec_remove", { page_id = page_id, opts = { cleanup = { creation_id = snap.creation_id } } })
            end
            if not ok then error(test_err) end
        end)

        test.it("enforces kept_store 1 MiB payload cap and actor-isolated private keys", function()
            local digest = hash.sha256("kept-test-" .. uuid.v4())
            local key = "result:" .. digest
            local claim = "claim:" .. digest

            local u1 = as_kept_caller("user-ks-1")
            local u2 = as_kept_caller("user-ks-2")

            -- Oversized payload (> 1 MiB) must be refused on finish and never stored.
            local big_begin = assert(u1:call("kickside.dashboards:kept_store", {
                op = "begin",
                key = key,
                claim = claim,
                version = "v1",
                ttl = 30,
                private = true,
            }))
            test.is_string(big_begin.token)
            local oversized = string.rep("x", (1024 * 1024) + 128)
            local big_finish = u1:call("kickside.dashboards:kept_store", {
                op = "finish",
                key = key,
                claim = claim,
                token = big_begin.token,
                private = true,
                value = { version = "v1", started_at = 100, data = oversized },
            })
            test.is_nil(big_finish)

            -- Valid private value stored by u1 is visible to u1 and invisible to u2.
            local b1 = assert(u1:call("kickside.dashboards:kept_store", {
                op = "begin",
                key = key,
                claim = claim,
                version = "v1",
                ttl = 30,
                private = true,
            }))
            test.is_string(b1.token)
            local fin = u1:call("kickside.dashboards:kept_store", {
                op = "finish",
                key = key,
                claim = claim,
                token = b1.token,
                private = true,
                value = { version = "v1", started_at = 100, data = { secret = "only-u1" } },
            })
            test.is_true(fin ~= nil)

            local hit_u1 = assert(u1:call("kickside.dashboards:kept_store", {
                op = "poll",
                key = key,
                claim = claim,
                version = "v1",
                private = true,
            }))
            test.is_table(hit_u1.value)
            test.eq(hit_u1.value.data.secret, "only-u1")

            local miss_u2 = u2:call("kickside.dashboards:kept_store", {
                op = "poll",
                key = key,
                claim = claim,
                version = "v1",
                private = true,
            })
            test.is_nil(miss_u2)

            -- Drop removes u1's cached result cleanly.
            u1:call("kickside.dashboards:kept_store", { op = "drop", key = key, private = true })
            local after_drop = u1:call("kickside.dashboards:kept_store", {
                op = "poll",
                key = key,
                claim = claim,
                version = "v1",
                private = true,
            })
            test.is_nil(after_drop)
        end)
    end)
end

return test.run_cases(define_tests)
