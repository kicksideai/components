-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local registry = require("registry")
local security = require("security")
local agent_types = require("agent_types")
local capability_visibility = require("capability_visibility")

local TRAIT_MASTER = "kickside.agents.traits:trait_master"

local function handler()
    local res = http.response()
    if not res then return end
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({success=false, error="authentication required"})
        return
    end

    local entries, err = registry.find({[".kind"]="registry.entry", ["meta.type"]="agent.trait"})
    if err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({success=false, error="Could not load agent capabilities."})
        return
    end

    local public: {[string]: boolean} = {}
    for _, entry in ipairs(entries) do
        if capability_visibility.entry_is_public_trait(entry) then
            public[entry.id] = true
        end
    end

    local traits: {string} = {}
    local trait_contexts = table.create(0, 1)
    if public[TRAIT_MASTER] then
        traits[1] = TRAIT_MASTER
        trait_contexts[TRAIT_MASTER] = {inject_trait_catalog=true}
    end
    for _, id in ipairs(agent_types.default_traits()) do
        if public[id] and id ~= TRAIT_MASTER then traits[#traits + 1] = id end
    end
    res:write_json({success=true, traits=traits, trait_contexts=trait_contexts})
end

return {handler=handler}
