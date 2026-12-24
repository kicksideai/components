-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.dashboards.agent:design_right_run tells whether the actor and scope it is called with may edit the
-- page named in the request (access-host), as change_page_run.lua checks it. The ReadDashboardPage tool and
-- the polish snapshot call it through identity.run, so that design_editable is true when any scope of the user
-- grants the right.
local access = require("access")

local function run(request)
    local page_id = type(request) == "table" and type(request.page_id) == "string" and request.page_id or nil
    if not access.can("edit", page_id) then
        return { denied = true }
    end
    return { ok = true }
end

return { run = run }
