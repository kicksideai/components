-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")

local TRAIT_ID = "kickside.dashboards.agent:dashboards_mcp"

-- The sentence of the trait about polish, and its form for each value of the core setting polish_mode.
local POLISH = "Call StartPolish only when the user asks."
local POLISH_BY_MODE = {
    auto = "Polish starts by itself after each publication: tell the user the message in polish. Call StartPolish only when the user asks for polish.",
    on_request = POLISH,
    off = "Polish is turned off in this workspace, so do not call StartPolish.",
}

local function new(registry_api)
    -- The value of the host, or the default of the core. An unknown value turns polish off, as in the core.
    local function polish_rule()
        local settings = registry_api.get("kickside.dashboards:agent_settings")
        local mode = settings and settings.meta and settings.meta.polish_mode
        if mode == nil then
            local requirement = registry_api.get("kickside.dashboards:polish_mode")
            mode = requirement and requirement.data and requirement.data.default
        end
        return type(mode) == "string" and POLISH_BY_MODE[mode] or POLISH_BY_MODE.off
    end

    local function handler()
        local entry, err = registry_api.get(TRAIT_ID)
        local prompt = not err and entry and entry.data and entry.data.prompt
        if type(prompt) ~= "string" or prompt == "" then
            return nil, errors.new({ kind = errors.INTERNAL, message = "The dashboard instructions are not available" })
        end
        local from, to = prompt:find(POLISH, 1, true)
        if from and to then prompt = prompt:sub(1, from - 1) .. polish_rule() .. prompt:sub(to + 1) end
        return { instructions = prompt }
    end

    return { handler = handler }
end

local guide = new(registry)
guide.new = new
return guide
