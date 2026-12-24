-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The ReadDashboardPage tool (RC2-04, interfaces.md section d.1): returns a page's id, title, route,
-- revision, parameters and rows, as the user the agent works for.
local identity = require("identity")

local READ_FUNC = "kickside.dashboards.agent:read_page_run"
local DESIGN_FUNC = "kickside.dashboards.agent:design_right_run"
local DEADLINE_MS = 30000

local function handler(params)
    local reply, err = identity.run(READ_FUNC, type(params) == "table" and params or {}, DEADLINE_MS)
    if not reply then
        return { ok = false, errors = { { code = err.code, message = tostring(err.message) } } }
    end
    local result = reply.result
    -- The read ran in the first scope that may view the page, and that scope may lack the publish right
    -- that another scope of the user holds. The change tool tries every scope, so the flag does too.
    if type(result) == "table" and result.ok and type(result.page) == "table" and result.page.design_editable ~= true then
        local right = identity.run(DESIGN_FUNC, { page_id = result.page.id }, DEADLINE_MS)
        if right and right.ok == true then result.page.design_editable = true end
    end
    return result
end

return { handler = handler }
