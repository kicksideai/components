-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- End-to-end integration test proving kickside/dashboards powers live dashboards
-- directly from a kickside.data:readable Workflow binding (exact kickside/workflows@0.2.44
-- target shape: workflow:<id>.summary, workflow:<id>.by_area, workflow:<id>.recent_runs)
-- with zero external data modules and strict viewer-scoped access.
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local publish = require("publish")
local read = require("read")
local remove = require("remove")

local READER = "app:workflow_readable_fixture"
local WF_SUMMARY = "workflow:wf_aqa_monitor.summary"
local WF_BY_AREA = "workflow:wf_aqa_monitor.by_area"
local WF_RECENT = "workflow:wf_aqa_monitor.recent_runs"

local DATASETS = {
    [WF_SUMMARY] = {
        title = "AQA Health Monitor · summary",
        description = "Latest completed run KPI summary",
        columns = {
            { name = "pass_rate", type = "number", nullable = false },
            { name = "total_cases", type = "integer", nullable = false },
            { name = "open_failures", type = "integer", nullable = false },
            { name = "summary_line", type = "string", nullable = false },
        },
        rows = {
            { pass_rate = 96.4, total_cases = 248, open_failures = 3, summary_line = "Pass rate held at 96.4% across 248 cases with 3 open failures." },
        },
        version = "run_0195_aqa_v4",
        updated_at = "2026-12-24T12:00:00Z",
    },
    [WF_BY_AREA] = {
        title = "AQA Health Monitor · by_area",
        description = "Pass/fail counts per product area",
        columns = {
            { name = "area", type = "string", nullable = false },
            { name = "passed", type = "integer", nullable = false },
            { name = "failed", type = "integer", nullable = false },
        },
        rows = {
            { area = "Workflows", passed = 74, failed = 0 },
            { area = "Dashboards", passed = 62, failed = 0 },
            { area = "Automations", passed = 58, failed = 1 },
            { area = "Auth & SSO", passed = 51, failed = 2 },
        },
        version = "run_0195_aqa_v4",
        updated_at = "2026-12-24T12:00:00Z",
    },
    [WF_RECENT] = {
        title = "AQA Health Monitor · recent_runs",
        description = "Recent scheduled test runs",
        columns = {
            { name = "run_date", type = "date", nullable = false },
            { name = "suite", type = "string", nullable = false },
            { name = "passed", type = "integer", nullable = false },
            { name = "status", type = "string", nullable = false },
        },
        rows = {
            { run_date = "2026-10-15", suite = "Nightly Full", passed = 230, status = "passed" },
            { run_date = "2026-11-15", suite = "Nightly Full", passed = 240, status = "passed" },
            { run_date = "2026-12-15", suite = "Nightly Full", passed = 245, status = "degraded" },
        },
        version = "run_0195_aqa_v4",
        updated_at = "2026-12-24T12:00:00Z",
    },
}

-- Contract handler for app:workflow_readable_fixture (implements kickside.data:readable).
local function readable_handler(request)
    local actor = security.actor()
    local id = actor and actor:id() or ""
    if id ~= "wf-viewer" and id ~= "wf-author" then
        return { success = false, error = { code = "permission_denied", message = "Workflow READ required" } }
    end
    if request.target == nil and request.from == nil then
        local targets = {}
        local q = type(request.query) == "string" and request.query:lower() or nil
        for tid, ds in pairs(DATASETS) do
            if not q or ds.title:lower():find(q, 1, true) or tid:lower():find(q, 1, true) then
                targets[#targets + 1] = { id = tid, title = ds.title, description = ds.description, loadable = false }
            end
        end
        table.sort(targets, function(a, b) return a.id < b.id end)
        return { success = true, targets = targets }
    end
    if request.target then
        local ds = DATASETS[request.target]
        if not ds then return { success = false, error = { code = "not_found", message = "Unknown workflow target" } } end
        return {
            success = true, target = request.target, title = ds.title, loadable = false,
            columns = ds.columns, key = {}, unique = {}, relations = {}, pseudo_columns = {},
            columns_version = "cv1", data_version = ds.version,
            capabilities = { aggregate = false, join = "none", derived = false, filtered_aggregates = false,
                window = {}, buckets = {}, text = {}, lineage = { run_id = false }, row_ids = false, period_latest = false, render = false },
            limits = { max_rows = 1000, default_rows = 1000, max_groups = 1000, max_joins = 0,
                max_in_values = 1000, max_lookup_keys = 1000, max_period_in = 1000, max_depth = 16, max_nodes = 512, max_select = 32 },
        }
    end
    local tid = request.from and request.from.target
    local ds = DATASETS[tid]
    if not ds then return { success = false, error = { code = "not_found", message = "Unknown workflow target" } } end
    local limit = math.min(tonumber(request.limit) or 1000, #ds.rows)
    local out = {}
    for i = 1, limit do out[i] = ds.rows[i] end
    return {
        success = true, columns = ds.columns, rows = out,
        page = { total = #ds.rows, filtered = #ds.rows, returned = #out, offset = 0, limit = limit },
        data_versions = { [tid] = ds.version },
        columns_versions = { [tid] = "cv1" },
        data_updated_ats = { [tid] = ds.updated_at },
        stats = { duration_ms = 2 },
    }
end

local function as_actor(actor_id, fn)
    local actor = security.new_actor(actor_id, {})
    local scope = security.scope()
    return funcs.new():with_actor(actor):with_scope(scope), actor, scope
end

local function define_tests()
    test.describe("Workflow-to-Dashboard end-to-end integration", function()
        test.it("discovers workflow targets through ListDataSources and describes them through DescribeSource", function()
            local exec = as_actor("wf-viewer")
            local listed, err = exec:call("kickside.dashboards.data:list_data_sources", { query = "AQA Health" })
            test.is_nil(err)
            test.not_nil(listed)
            local found = {}
            for _, src in ipairs(listed.sources or {}) do
                if src.id == "kickside.dashboards.data:readable" then
                    for _, t in ipairs(src.targets or {}) do
                        if type(t.id) == "table" and t.id.reader == READER then
                            found[t.id.target] = t.title
                        end
                    end
                end
            end
            test.eq(found[WF_SUMMARY], "AQA Health Monitor · summary")
            test.eq(found[WF_BY_AREA], "AQA Health Monitor · by_area")
            test.eq(found[WF_RECENT], "AQA Health Monitor · recent_runs")

            local desc, derr = exec:call("kickside.dashboards.data:describe_source", {
                source = "kickside.dashboards.data:readable",
                target = { reader = READER, target = WF_BY_AREA },
            })
            test.is_nil(derr)
            test.eq(#desc.columns, 3)
            test.eq(#desc.sample.rows, 4)
            test.eq(desc.changes.by, "version")
        end)

        test.it("publishes and reads a multi-tile dashboard backed exclusively by workflow targets", function()
            local page_id = "wf_aqa_health_e2e"
            pcall(remove.remove, page_id)
            local page_spec = {
                spec = "kickside.dashboard_page",
                id = page_id,
                title = "AQA Health Monitor",
                route = "/dash/wf-aqa-health-e2e",
                data = {
                    kpi_summary = {
                        point = "kickside.dashboards.data:rows",
                        args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_SUMMARY } },
                        mapper = {
                            ref = "kickside.dashboards.data:rows_to_frame",
                            params = { fields = { { from = "pass_rate", type = "number", role = "measure", unit = "%" } } },
                        },
                        output = { shape = "scalar", fields = { { name = "pass_rate", type = "number", role = "measure", unit = "%", nullable = false } } },
                    },
                    ai_summary = {
                        point = "kickside.dashboards.data:rows",
                        args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_SUMMARY } },
                        mapper = { ref = "kickside.dashboards.data:first_row_to_record", params = { fields = { "summary_line" } } },
                        output = { shape = "record" },
                    },
                    by_area = {
                        point = "kickside.dashboards.data:rows",
                        args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_BY_AREA } },
                        mapper = {
                            ref = "kickside.dashboards.data:rows_to_frame",
                            params = { fields = {
                                { from = "area", type = "string", role = "dimension" },
                                { from = "passed", type = "number", role = "measure", additive = true },
                            } },
                        },
                        output = { shape = "category", fields = {
                            { name = "area", type = "string", role = "dimension", nullable = false },
                            { name = "passed", type = "number", role = "measure", additive = true, nullable = false },
                        } },
                    },
                    trend = {
                        point = "kickside.dashboards.data:rows",
                        args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_RECENT } },
                        mapper = {
                            ref = "kickside.dashboards.data:project_series",
                            params = { time = "run_date", value = "passed", period = "month", ahead = 1, method = "trend" },
                        },
                        output = { shape = "series", fields = {
                            { name = "period", type = "date", role = "dimension", nullable = false },
                            { name = "kind", type = "string", role = "dimension", nullable = false },
                            { name = "total", type = "number", role = "measure", additive = true, nullable = false },
                        } },
                    },
                },
                tiles = {
                    summary = { type = "text", data = { main = "ai_summary" }, fields = { text = "summary_line" }, options = { label = "Latest run" } },
                    pass_kpi = { type = "kpi", data = { main = "kpi_summary" }, fields = { value = "pass_rate" }, options = { label = "Pass rate" } },
                    area_chart = { type = "chart.echarts", data = { main = "by_area" }, fields = { x = "area", y = "passed" }, options = { kind = "bar", label = "Passed by area" } },
                    trend_chart = { type = "chart.echarts", data = { main = "trend" }, fields = { x = "period", y = "total", series = "kind" }, options = { kind = "bar", grain = "month", open_period = false, label = "Monthly pass projection" } },
                },
                rows = {
                    { tiles = { "summary" } },
                    { tiles = { "pass_kpi", "area_chart" } },
                    { tiles = { "trend_chart" } },
                },
            }

            local published, perr = publish.publish(page_spec)
            test.is_nil(perr)
            test.not_nil(published)

            -- Authorized viewer reads all 4 workflow-backed points cleanly
            local ok_actor = security.new_actor("wf-viewer", {})
            local kpi_status, kpi_body = read.read(page_id, "kpi_summary", {}, { actor = ok_actor })
            test.eq(kpi_status, 200)
            test.eq(kpi_body.state, "ready")
            test.eq(kpi_body.data.schema, "kickside.dashboard_frame")
            test.eq(kpi_body.data.rows[1][1], 96.4)

            local txt_status, txt_body = read.read(page_id, "ai_summary", {}, { actor = ok_actor })
            test.eq(txt_status, 200)
            test.eq(txt_body.data.summary_line, "Pass rate held at 96.4% across 248 cases with 3 open failures.")

            local area_status, area_body = read.read(page_id, "by_area", {}, { actor = ok_actor })
            test.eq(area_status, 200)
            test.eq(#area_body.data.rows, 4)

            local proj_status, proj_body = read.read(page_id, "trend", {}, { actor = ok_actor })
            test.eq(proj_status, 200)
            test.eq(#proj_body.data.rows, 4) -- 3 actual months + 1 projected month
            test.eq(proj_body.data.rows[4][2], "projected")

            -- Unauthorized viewer receives denied from the underlying workflow readable binding
            local denied_actor = security.new_actor("stranger", {})
            local d_status, d_body = read.read(page_id, "kpi_summary", {}, { actor = denied_actor })
            test.ok(d_status == 403 or (d_body and d_body.state == "denied"), "unauthorized viewer must be denied")

            pcall(remove.remove, page_id)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {
    readable_handler = readable_handler,
    run = function(options) return run_cases(options) end,
}
