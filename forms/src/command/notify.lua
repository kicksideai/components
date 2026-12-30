-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A broadcast only invalidates cached views. Identifiers, counts and answers
-- are returned exclusively by the authorized query that follows.
local contract = require("contract")
local logger = require("logger"):named("kickside.forms")
type Realtime = {broadcast: (self: Realtime, input: {topic: string}) -> ({success: boolean}?, error?)}

local function changed()
    local definition, err = contract.get("kickside.contract:realtime")
    if err or not definition then return end
    local binding, open_err = definition:open()
    if open_err or not binding then return end
    local result, send_err = (binding :: Realtime):broadcast({topic="forms.changed"})
    if send_err or not result or not result.success then
        logger:warn("Forms change notification unavailable")
    end
end
return {changed=changed}
