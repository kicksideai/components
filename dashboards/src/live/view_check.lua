-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The view check that the subscription service runs as a proven viewer (src/live/proof.lua). The service
-- calls this function with the actor and the scope of the viewer's token, so access.can answers for that
-- viewer, as it does in the endpoint.
local security = require("security")
local access = require("access")

local function check(input)
    local actor = security.actor()
    local page_id = type(input) == "table" and input.page_id or nil
    if not actor or type(page_id) ~= "string" then
        return { view = false }
    end
    return { user = actor:id(), view = access.can("view", page_id) == true }
end

return { check = check }
