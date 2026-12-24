-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Standalone kickside.data:readable fixture simulating kickside/workflows@0.2.44
-- outputs (workflow:wf_aqa_monitor.{summary,by_area,recent_runs}).
local security = require("security")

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

return { readable_handler = readable_handler }
