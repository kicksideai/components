-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Exercise the same contract edge and collector as the HTTP handler.
local contract = require("contract")
local security = require("security")
local collector = require("collector")

local function collect(args)
    local def, err = contract.get("kickside.ui:nav_provider")
    if err then return nil, err end
    local actor, scope = security.actor(), security.scope()
    return collector.collect({
        bindings = function()
            return {
                { id = "kickside.ui:registry_nav_provider_binding", priority = 1000 },
                { id = "kickside.dashboards:nav_provider", priority = 100 },
            }
        end,
        start = function(id, call_args)
            local inst, open_err = def:with_actor(actor):with_scope(scope):open(id)
            if open_err then return nil, open_err end
            return inst:list_async(call_args)
        end,
    }, args)
end

return { collect = collect }
