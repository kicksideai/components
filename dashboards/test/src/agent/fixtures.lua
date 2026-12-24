-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local config, calls

local function configure(value)
    config = value
    calls = { lookups = 0, builds = 0 }
end

local EXPLORER_PREFIX = "kickside.db_explorer.traits:"

local function get(id)
    if id:sub(1, #EXPLORER_PREFIX) == EXPLORER_PREFIX then
        calls.explorer_lookups = (calls.explorer_lookups or 0) + 1
        local entry = config.explorers and config.explorers[id]
        if entry then return entry end
        return nil, errors.new({ kind = errors.NOT_FOUND, message = "Trait missing" })
    end
    calls.lookups = calls.lookups + 1
    if id == "kickside.dashboards.data:trait" then
        calls.adapter_lookup_id = id
        return config.adapter, config.adapter_error
    end
    calls.lookup_id = id
    return config.entry, config.lookup_error
end

local function new()
    calls.executors = (calls.executors or 0) + 1
    return {
        with_context = function(self, context)
            calls.execution_context = context
            return self
        end,
        call = function(_self, id, base_prompt, context)
            calls.builds = calls.builds + 1
            calls.build_id = id
            calls.base_prompt = base_prompt
            calls.context = context
            return config.contribution, config.build_error
        end,
    }
end

return { configure = configure, get = get, new = new, calls = function() return calls end }
