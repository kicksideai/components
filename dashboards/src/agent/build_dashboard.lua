-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
-- The BuildDashboard tool (discovery contract section 4): builds and publishes the pages of a
-- request as the user the agent works for. It answers with the links of the pages, or with the
-- errors to fix; nothing is published when any page is refused. The agent loop calls it again
-- after fixing them.
local identity = require("identity")
local uuid = require("uuid")
local polish = require("polish")

local BUILD_FUNC = "kickside.dashboards.agent:build_pages"
local DEADLINE_MS = 120000

local function handler(params)
    if ctx.get("dashboard_polish_page_id") then
        return { ok = false, errors = { { code = "wrong_page", message = "A polish round may change only its own page." } } }
    end
    -- Keep the id outside the canceled call so even its deadline answer can be replayed.
    local request = {}
    for key, value in pairs(type(params) == "table" and params or {}) do request[key] = value end
    -- A check reserves no build, so it needs no id.
    if request.check_only ~= true then
        request.build_id = request.build_id or ("bld_" .. uuid.v4())
    end
    local reply, err = identity.run(BUILD_FUNC, request, DEADLINE_MS)
    if not reply then
        if err.code == "denied" then
            return { ok = false, errors = { { code = "denied", message = "this user may not publish dashboard pages" } } }
        end
        return { ok = false, build_id = request.build_id,
            errors = { { code = err.code, message = tostring(err.message) } },
            hint = "Call BuildDashboard again with the same request and build_id to recover the result. "
                .. "If it returns build_in_progress, wait for staged build cleanup before retrying." }
    end
    local result = reply.result
    if type(result) == "table" and result.ok == true and request.check_only ~= true then
        for _, page in ipairs(result.pages or {}) do page.polish = polish.after_publish(page.page_id, page.revision) end
    end
    return result
end

return { handler = handler }
