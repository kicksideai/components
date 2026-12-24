-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.dashboards.agent:build_pages runs a build request as the actor and scope it is called with
-- (the BuildDashboard tool calls it as the user the agent works for). It answers { denied = true }
-- when the caller may not create pages (access-host), so that the tool can try the next scope of the user, and
-- otherwise { ok = true, result = <the answer of the tool> }.
local access = require("access")
local build = require("build")

local function run(request)
    if not access.can("create") then
        return { denied = true }
    end
    return { ok = true, result = build.run(request) }
end

return { run = run }
