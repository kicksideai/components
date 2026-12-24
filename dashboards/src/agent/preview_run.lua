-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- kickside.dashboards.agent:preview_run runs the preview of a data point as the actor and scope it is
-- called with (the PreviewDataPoint tool calls it as the user the agent works for). It answers
-- { denied = true } when the caller may not create pages (access-host), so that the tool can try the next scope
-- of the user, and otherwise { ok = true, text = <the envelope as JSON text> }.
local access = require("access")
local preview = require("preview")

local function run(input)
    if not access.can("create") then
        return { denied = true }
    end
    local envelope, text = preview.run(input)
    return { ok = true, text = text, state = envelope.state }
end

return { run = run }
