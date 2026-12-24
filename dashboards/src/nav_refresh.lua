-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local security = require("security")

local M = {}

-- Only the navigation watcher service may trigger global nav.changed broadcasts.
M.ALLOWED_ACTOR = "system:kickside.dashboards.nav"

local function allowed_actor(actor)
    if actor == nil then return false end
    if type(actor) == "string" then return actor == M.ALLOWED_ACTOR end
    local ok, id = pcall(function() return actor:id() end)
    return ok and id == M.ALLOWED_ACTOR
end

function M.new(contracts, rights)
    return { broadcast = function()
        local actor = type(rights) == "table" and type(rights.actor) == "function" and rights.actor() or nil
        if not allowed_actor(actor) then
            return nil, errors.new({
                kind = errors.PERMISSION_DENIED,
                message = "only the dashboard navigation watcher may broadcast nav.changed",
            })
        end
        local def, err = contracts.get("kickside.contract:realtime")
        if err or not def then return nil, err or "realtime contract unavailable" end
        local inst, open_err = def:with_actor(actor):with_scope(rights.scope()):open()
        if open_err or not inst then return nil, open_err or "realtime binding unavailable" end
        local result, broadcast_err = inst:broadcast({ topic = "nav.changed", data = {} })
        if broadcast_err then return nil, broadcast_err end
        if type(result) ~= "table" or result.success ~= true then
            return nil, type(result) == "table" and result.error or "no broadcast result"
        end
        return true
    end }
end

M.broadcast = M.new(contract, security).broadcast
return M
