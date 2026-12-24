-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")

local NAMESPACE = "kickside.dashboards.agent.design:"
local NAMES = {
    "anti-patterns",
    "charts-tables",
    "colour-surfaces",
    "hierarchy-focal",
    "pre-publish-checklist",
    "read-the-request",
    "responsive",
    "review-method",
    "spacing-sizing",
    "type-comparison",
    "type-kpi-wall",
    "type-lookup-monitoring",
    "type-operations",
    "type-story-report",
    "typography",
    "wow-rubric",
}

local REPLACEMENTS = {
    ["distinct-look"] = "read-the-request",
    ["layout-spacing"] = "spacing-sizing",
    ["surfaces-polish"] = "colour-surfaces",
    ["colour-theme"] = "colour-surfaces",
    ["charts-data"] = "charts-tables",
}

local function guide_text(name)
    local entry = registry.get(NAMESPACE .. name)
    return entry and entry.data and entry.data.text
end

local function read_sources(text)
    local sources = {}
    local in_sources = false
    for line in text:gmatch("[^\r\n]+") do
        if line == "## Sources" then
            in_sources = true
        elseif in_sources then
            if line:match("^#+ ") then break end
            local skill, licence, notice = line:match("^%- (.-) (%b())%. (%S.*)$")
            if skill then
                sources[#sources + 1] = { skill = skill, licence = licence:sub(2, -2), notice = notice }
            end
        end
    end
    return sources
end

local function handler(params)
    local name = type(params) == "table" and params.name
    if name == "list" then
        local guides = {}
        for _, guide in ipairs(NAMES) do
            local text = guide_text(guide)
            if not text then
                return { ok = false, error = { code = "guide_unavailable", message = "Design guide unavailable: " .. guide } }
            end
            guides[#guides + 1] = { name = guide, purpose = text:match("^[^\r\n]+") }
        end
        return { guides = guides }
    end
    for _, guide in ipairs(NAMES) do
        if name == guide then
            local text = guide_text(guide)
            if not text then
                return { ok = false, error = { code = "guide_unavailable", message = "Design guide unavailable: " .. guide } }
            end
            return { name = guide, text = text, sources = read_sources(text) }
        end
    end
    local replacement = type(name) == "string" and REPLACEMENTS[name]
    local message = "Use name list or one of: " .. table.concat(NAMES, ", ")
    if replacement then
        message = "Design guide " .. name .. " was removed. Use " .. replacement .. " instead."
    end
    return { ok = false, error = { code = "invalid_name", message = message } }
end

return { handler = handler }
