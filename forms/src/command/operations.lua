-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The entries behind kickside.forms:client.
local security = require("security")
local answering = require("answering")
local editing = require("editing")
local failure = require("failure")
local summary = require("summary")
local types = require("types")
local M = {}

local function person(): (string?, error?)
    local actor = security.actor()
    if not actor then return nil, failure.denied("Sign in to use forms.") end
    return actor:id()
end

local function answered(b: types.Command, who: types.Respondent): (unknown?, error?)
    local result, err = answering.run(b, who)
    if err then return nil, err end
    if (result :: {created: boolean?}).created then summary.changed(b.id :: string) end
    return result
end

function M.admin(b: types.Command): (unknown?, error?)
    local _, denied = person()
    if denied then return nil, denied end
    local result, err, changed = editing.run(b)
    if err then return nil, err end
    if changed then summary.changed(changed) end
    return result
end

function M.respond(b: types.Command): (unknown?, error?)
    local actor, denied = person()
    if denied or not actor then return nil, denied end
    if b.action == "shell" or b.action == "activity" then return nil, failure.invalid("Unknown operation.") end
    return answered(b, {actor = actor})
end

-- visit serves the public listener, whose scope alone may call it.
function M.visit(input: {body: types.Command, origin: string?}): (unknown?, error?)
    return answered(input.body, {origin = input.origin})
end

return M
