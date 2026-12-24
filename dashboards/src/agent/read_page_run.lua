-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.dashboards.agent:read_page_run runs a ReadDashboardPage request as the actor and scope it is
-- called with. A refusal lets identity.run try the user's next scope.
local read_page = require("read_page")
local access = require("access")

local function run(request)
    request = type(request) == "table" and request or {}
    local result = read_page.run(request)
    if not result.ok and (result.errors[1].code == "denied" or ((request.title or access.hides()) and result.errors[1].code == "not_found")) then
        return { denied = true, result = result }
    end
    return { ok = true, result = result }
end

return { run = run }
