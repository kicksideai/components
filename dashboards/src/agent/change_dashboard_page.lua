-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The ChangeDashboardPage tool (RC2-04, interfaces.md section d.2): changes a page and publishes it as a
-- new revision, as the user the agent works for.
local ctx = require("ctx")
local identity = require("identity")
local client = require("df_client")
local polish = require("polish")

local CHANGE_FUNC = "kickside.dashboards.agent:change_page_run"
local DEADLINE_MS = 120000

-- True when the call runs inside a dataflow run that the user stopped (a polish run). Stop cancels the run, but a
-- model step that is already running can still call this tool; a stopped run must not publish (T222, FR-036).
local function in_stopped_run()
    local run_id = ctx.get("dataflow_id")
    if type(run_id) ~= "string" or run_id == "" then return false end
    local c = client.new()
    return c ~= nil and c:get_status(run_id) == "cancelled"
end

local function handler(params)
    local page_id = ctx.get("dashboard_polish_page_id")
    if page_id and (type(params) ~= "table" or params.page_id ~= page_id) then
        return { ok = false, errors = { { code = "wrong_page", message = "A polish round may change only its own page." } } }
    end
    if not (type(params) == "table" and params.check_only == true) and in_stopped_run() then
        return { ok = false, errors = { { code = "run_stopped", message = "The polish run was stopped. Nothing was published." } } }
    end
    params = type(params) == "table" and params or {}
    local round_revision = ctx.get("dashboard_polish_base_revision")
    if type(round_revision) == "number" then params.base_revision = round_revision end
    local reply, err = identity.run(CHANGE_FUNC, {
        params = params,
        dataflow_id = ctx.get("dataflow_id"),
        round = page_id and ctx.get("dashboard_polish_round") or nil,
        polish = page_id ~= nil or ctx.get("dashboard_polish_fit") == true,
        bound_consent = type(round_revision) == "number" or ctx.get("dashboard_polish_fit") == true,
        consent_key = ctx.get("dashboard_polish_consent_key"),
        consent_summary = ctx.get("dashboard_polish_consent_summary"),
    }, DEADLINE_MS)
    if not reply then
        if err.code == "denied" then
            return { ok = false, errors = { { code = "denied", message = "this user may not publish dashboard pages" } } }
        end
        return { ok = false, errors = { { code = err.code, message = tostring(err.message) } } }
    end
    local result = reply.result
    -- A fit that changes nothing publishes nothing.
    if result and result.ok == true and result.check_only ~= true and result.revision ~= params.base_revision then
        result.polish = polish.after_publish(result.page_id, result.revision)
    end
    return result
end

return { handler = handler }
