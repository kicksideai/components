local security = require("security")
local component = require("component")
local agent_types = require("agent_types")
local component_types = require("component_types")
local creation_readiness = require("creation_readiness")

-- A person who owns no agent is offered their first one once they can create it:
-- they may create agents and a model works.
local function check(): boolean
    local actor = security.actor()
    if not actor then return false end
    local count, err = component.count({
        impl_ids = { agent_types.USER_AGENT_IMPL },
        meta = { [component_types.OWNER_META_KEY] = actor:id() },
    })
    if err then error("first-agent eligibility: " .. tostring(err)) end
    if count == nil then error("first-agent eligibility: count is unavailable") end
    if count > 0 then return false end
    local readiness, readiness_err = creation_readiness.check()
    if readiness_err then error("first-agent eligibility: " .. tostring(readiness_err)) end
    return readiness.can_create
end
return { check = check }
