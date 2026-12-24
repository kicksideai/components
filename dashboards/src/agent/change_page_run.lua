-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.dashboards.agent:change_page_run runs a ChangeDashboardPage request as the actor and scope it is
-- called with. The edit right on the page is checked first (access-host), as build_pages.lua checks the
-- create right, so that the tool can try the next scope of the user.
-- It also keeps the summary of a change that needs an approval in a polish round, and gives it back to this round
-- (request.approval). The store is open here only, because this function removes its own rights before it calls host code.
local access = require("access")
local read_page = require("read_page")
local change = require("change")
local consent = require("consent")

local function run(request)
    request = type(request) == "table" and request or {}
    local asked = request.approval
    if type(asked) == "table" then
        return { ok = true, result = { summary = consent.summary(asked.run_id, asked.round, asked.key) } }
    end
    local params = type(request.params) == "table" and request.params or {}
    local page_id = type(params.page_id) == "string" and params.page_id or nil
    if not access.can("edit", page_id) then
        if access.hides() then
            -- The answer for a missing page. The result lets the next scope be tried, and ends the loop with
            -- this answer when no scope may edit.
            return { denied = true, result = read_page.failure("not_found", "Unknown page") }
        end
        return { denied = true }
    end
    local result = change.run(params, {
        dataflow_id = request.dataflow_id, polish = request.polish == true, bound_consent = request.bound_consent,
        consent_key = request.consent_key, consent_summary = request.consent_summary,
    })
    local refusal = request.round and result and result.errors and result.errors[1]
    if refusal and refusal.code == "confirmation_required" and refusal.consent_summary then
        consent.remember(request.dataflow_id, request.round, refusal)
    end
    return { ok = true, result = result }
end

return { run = run }
