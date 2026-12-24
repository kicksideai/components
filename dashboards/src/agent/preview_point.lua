-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The PreviewDataPoint tool (discovery contract section 3.1): runs one declared point as the user
-- the agent works for and returns what a tile would get, as JSON text (a table cannot carry an empty
-- cell as null). It never runs an action.
local json = require("json")
local identity = require("identity")

local PREVIEW_FUNC = "kickside.dashboards.agent:preview_run"
local DEADLINE_MS = 30000

local function failed(point, state, code, message)
    local text = json.encode({
        point = point,
        state = state,
        error = { code = code, message = message },
        warnings = {},
    })
    return text
end

local function handler(params)
    params = type(params) == "table" and params or {}
    local point = type(params.point) == "string" and params.point or ""
    local reply, err = identity.run(PREVIEW_FUNC, params, DEADLINE_MS)
    if not reply then
        if err.code == "denied" then
            return failed(point, "denied", "denied", "this user may not publish dashboard pages, so may not preview points")
        elseif err.code == "timeout" then
            return failed(point, "failed", "timeout", "The data point took too long")
        end
        return failed(point, "failed", "source_error", "The preview failed")
    end
    return reply.text
end

return { handler = handler }
