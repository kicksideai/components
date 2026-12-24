-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- End-to-end integration test proving kickside/dashboards powers live dashboards
-- directly from a kickside.data:readable Workflow binding (exact kickside/workflows@0.2.44
-- target shape: workflow:<id>.summary, workflow:<id>.by_area, workflow:<id>.recent_runs)
-- with zero external data modules and strict viewer-scoped access.
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local json = require("json")
local publish = require("publish")
local read = require("read")
local remove = require("remove")

local READER = "app:workflow_readable_fixture"
local WF_SUMMARY = "workflow:wf_aqa_monitor.summary"
local WF_BY_AREA = "workflow:wf_aqa_monitor.by_area"
local WF_RECENT = "workflow:wf_aqa_monitor.recent_runs"

local function as_actor(actor_id)
    local actor = security.new_actor(actor_id, {})
    local scope = security.scope()
    return funcs.new():with_actor(actor):with_scope(scope), actor, scope
end

local function read_as(args)
    local status, body = read.read(args.page_id, args.point, {})
    return { status = status, body = body }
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
            test.eq(desc.changes.mode, "version")
        end)

        test.it("publishes and reads a multi-tile dashboard backed exclusively by workflow targets", function()
            local page_id = "wf_aqa_health_e2e"
            pcall(remove.remove, page_id)
            local page_spec = {
                publish = true,
                spec = "kickside.dashboard_page",
                id = page_id,
                title = "AQA Health Monitor",
                route = "/dash/wf-aqa-health-e2e",
                data = {
                    kpi_summary = {
                        kind = "function",
                        ref = "kickside.dashboards.data:rows",
                        args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_SUMMARY } },
                        mapper = {
                            ref = "kickside.dashboards.data:rows_to_frame",
                            params = { fields = { { from = "pass_rate", type = "number", role = "measure", unit = "%" } } },
                        },
                        output = { shape = "scalar", fields = { { name = "pass_rate", type = "number", role = "measure", unit = "%", nullable = false } } },
                    },
                    ai_summary = {
                        kind = "function",
                        ref = "kickside.dashboards.data:rows",
                        args = { source = "kickside.dashboards.data:readable", target = { reader = READER, target = WF_SUMMARY } },
                        mapper = { ref = "kickside.dashboards.data:first_row_to_record", params = { fields = { "summary_line" } } },
                        output = { shape = "record" },
                    },
                    by_area = {
                        kind = "function",
                        ref = "kickside.dashboards.data:rows",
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
                        kind = "function",
                        ref = "kickside.dashboards.data:rows",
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
                layout = {
                    breakpoints = { md = 640, lg = 1024, xl = 1440 },
                    layouts = {
                        default = {
                            direction = "vertical",
                            children = {
                                { direction = "horizontal", size = "120px", children = { { panel = "summary", size = "1fr" } } },
                                { direction = "horizontal", size = "160px", children = { { panel = "pass_kpi", size = "1fr" } } },
                                { direction = "horizontal", size = "320px", children = { { panel = "area_chart", size = "1fr" } } },
                                { direction = "horizontal", size = "320px", children = { { panel = "trend_chart", size = "1fr" } } },
                            },
                        },
                    },
                },
            }

            local raw = assert(json.encode(page_spec))
            local author = as_actor("wf-author")
            local published, perr = author:call("app:workflow_e2e_publish", { raw = raw })
            test.is_nil(perr)
            test.not_nil(published)
            test.eq(published.err, nil)
            test.not_nil(published.result)

            -- Authorized creator reads all 4 workflow-backed points cleanly
            local kpi = author:call("app:workflow_e2e_read", { page_id = page_id, point = "kpi_summary" })
            test.eq(kpi.status, 200)
            test.eq(kpi.body.state, "ready")
            test.eq(kpi.body.data.schema, "kickside.dashboard_frame")
            test.eq(kpi.body.data.rows[1][1], 96.4)

            local txt = author:call("app:workflow_e2e_read", { page_id = page_id, point = "ai_summary" })
            test.eq(txt.status, 200)
            test.eq(txt.body.data.summary_line, "Pass rate held at 96.4% across 248 cases with 3 open failures.")

            local area = author:call("app:workflow_e2e_read", { page_id = page_id, point = "by_area" })
            test.eq(area.status, 200)
            test.eq(#area.body.data.rows, 4)

            local proj = author:call("app:workflow_e2e_read", { page_id = page_id, point = "trend" })
            test.eq(proj.status, 200)
            test.eq(#proj.body.data.rows, 4)
            test.eq(proj.body.data.rows[4][2], "projected")

            -- Unauthorized viewer receives 404/403 denied
            local stranger = as_actor("stranger")
            local denied = stranger:call("app:workflow_e2e_read", { page_id = page_id, point = "kpi_summary" })
            test.ok(denied.status == 403 or denied.status == 404 or (denied.body and denied.body.state == "denied"), "stranger must be denied")

            pcall(remove.remove, page_id)
        end)
    end)
end

local function publish_as(args)
    local res, err = publish.publish(args.raw, {})
    return { result = res, err = err }
end

local run_cases = test.run_cases(define_tests)
return {
    read_as = read_as,
    publish_as = publish_as,
    run = function(options) return run_cases(options) end,
}
