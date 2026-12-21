-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The continuation a state projection stores with its cursor.
local access = require("access")
local domain = require("domain")
local json = require("json")
local types = require("types")

local M = {}
local TOKEN_SCHEMA = assert(json.decode([==[{"type":"object","required":["projection_id","start_seq","bootstrapping"],"additionalProperties":false,"properties":{"projection_id":{"type":"string"},"start_seq":{"type":"integer"},"bootstrapping":{"type":"boolean"},"cursor":{"type":"object","properties":{"seq":{"type":"integer","minimum":0,"description":"Last sequence from WorkListChanges.next; preserve unchanged, or start with zero."},"item_id":{"type":"string","description":"Visible anchor item id from WorkListChanges.next, or an empty string; preserve unchanged."},"position":{"type":"string","maxLength":128,"description":"Opaque scan anchor when the last examined item was hidden; preserve unchanged."},"access":{"type":"string","description":"Access fingerprint from WorkListChanges.next; preserve unchanged to detect visibility changes."},"floor":{"type":"integer","minimum":0,"description":"Feed floor admitted at bootstrap; preserve the returned value unchanged."}},"additionalProperties":false,"required":["seq","item_id"],"description":"Continuation returned by the previous page of this method; omit to start at the beginning and reuse unchanged with the same filters."}}}]==])) :: domain.JsonObject
function M.decode(token: string): (types.PluginFeedToken?, error?)
    local decoded, err = json.decode(token)
    if err then return nil, access.invalid("invalid plugin feed token") end
    local valid, verr = json.validate(TOKEN_SCHEMA, decoded)
    if verr or not valid then return nil, access.invalid("invalid plugin feed token") end
    return decoded :: types.PluginFeedToken, nil
end

-- bootstrapping answers whether a state projection still replays the board. Its
-- cursor starts at the event that registered it, ahead of the replayed writes.
function M.bootstrapping(pair: types.ProjectionRegistration): (boolean, error?)
    local body = pair.projection.body
    if type(body) == "string" then
        local decoded, err = json.decode(body)
        if err then return false, err end
        body = decoded :: domain.JsonObject
    end
    local registration = body :: types.ProjectionBody
    local config = registration.worker_config
    if not config or config.input ~= "state" then return false, nil end
    if not registration.token then return pair.cursor.last_seq < config.start_seq, nil end
    local token, err = M.decode(registration.token)
    if err or not token then return false, err end
    return token.bootstrapping, nil
end

return M
