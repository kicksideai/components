-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Build function of the dashboards trait: appends the live catalogue of points and tile types to the
-- agent's prompt when the agent is compiled (the catalogue library renders the catalogue document),
-- and then the mappers and the open points, which an agent combines in a build request.
local json = require("json")
local catalog = require("catalog")
local registry = require("registry")
local logic = require("logic")

local DEFAULT_FIX_ROUNDS = 5

-- The rows of an open point as "name:type" items, from its rows_schema.
local function row_fields(rows_schema)
    local items = type(rows_schema) == "table" and type(rows_schema.items) == "table" and rows_schema.items or nil
    local props = items and type(items.properties) == "table" and items.properties or {}
    local out = {}
    for name, schema in pairs(props) do
        local t = type(schema) == "table" and schema.type or nil
        if type(t) == "table" then
            t = table.concat(t, "|")
        end
        out[#out + 1] = tostring(name) .. ":" .. tostring(t or "any")
    end
    table.sort(out)
    return out
end

local function compact(value)
    local text = json.encode(value)
    if type(text) ~= "string" then
        return "{}"
    end
    return text
end

-- The mappers and the open points of the document: what an agent needs to map an open point.
local function mapping_section(doc)
    local open = {}
    for _, p in ipairs(doc.points) do
        if p.form == "open" then
            open[#open + 1] = p
        end
    end
    if #open == 0 and #doc.mappers == 0 then
        return ""
    end
    local lines = { "### Mappers", "" }
    lines[#lines + 1] = "An open point gives raw rows. To show it, give the tile a mapper and the output you want: "
        .. "`{ \"point\": id, \"mapper\": { \"ref\": mapper id, \"params\": {...} }, \"output\": { \"shape\", \"fields\" } }`. "
        .. "Call PreviewDataPoint with the same mapper and output to check the result before you build."
    lines[#lines + 1] = ""
    for _, p in ipairs(open) do
        lines[#lines + 1] = "- open point `" .. p.id .. "` rows: " .. table.concat(row_fields(p.rows_schema), ", ")
    end
    for _, m in ipairs(doc.mappers) do
        lines[#lines + 1] = "- mapper `" .. m.id .. "` " .. m.title .. (m.description ~= "" and (": " .. m.description) or "")
        lines[#lines + 1] = "  params: " .. compact(m.params_schema)
    end
    return table.concat(lines, "\n")
end

-- The host setting agent_fix_rounds: a whole number from 1 to 20. Any other value counts as 5.
local function fix_rounds()
    local ok, entry = pcall(registry.get, "kickside.dashboards:agent_settings")
    local value = ok and type(entry) == "table" and type(entry.meta) == "table" and entry.meta.agent_fix_rounds or nil
    if type(value) == "number" and value == math.floor(value) and value >= 1 and value <= 20 then
        return math.floor(value)
    end
    return DEFAULT_FIX_ROUNDS
end

local function rounds_section()
    local n = fix_rounds()
    return "### Fix rounds\n\n"
        .. "Use at most " .. n .. " fix rounds for one request. A fix round is one repair attempt: one new check or publish call after a finding or an error, however many issues it fixes. "
        .. "Build errors and check findings count toward the same limit. The user expects a page. Publish at the first clean check, and do not change a clean page first. "
        .. "When two repair tries leave only too_small entries or warnings, publish with `accept_small_slots: true` and name them in the answer; a polish run can repair them. "
        .. "Only errors can keep a page from being published. Before a repair of an error would pass the limit, stop: say what is done and what is still wrong, and ask the user. "
        .. "After the user says \"continue\", use " .. n .. " more rounds."
end

-- The host setting polish_mode decides who starts polish. The trait text holds no polish rule.
local NEW_RUN = "A failed, done or stopped run cannot continue. When the user asks to polish again, call StartPolish without continue_run_id to start a new run. Do not answer from the old run's status."

local QUESTION = "Ask the user the `question` of a PolishStatus. "

local POLISH_SECTIONS = {
    auto = "Polish starts by itself after each published build or change. Tell the user the message in `polish`, then end the turn. "
        .. "Call StartPolish only when the user asks for polish, with user_asked: true and the request as goal. "
        .. "StopPolish stops a run, also when the user declines polish or screenshots. " .. QUESTION .. NEW_RUN,
    on_request = "Call StartPolish only when the user asks to polish a page, with user_asked: true and the request as goal. "
        .. "Share its limits and how to stop, then end the turn. " .. QUESTION .. NEW_RUN,
    off = "Do not call StartPolish: polish runs are turned off on this host. Use PolishStatus, StopPolish or RestorePolishRevision only when the user asks about a run that already exists.",
}

local function polish_section()
    return "### Polish\n\n" .. POLISH_SECTIONS[logic.polish_mode()]
end

local function execute(_base_prompt, _ctx)
    local ok, text = pcall(catalog.prompt)
    if not ok or type(text) ~= "string" or text == "" then
        return { prompt = "## Dashboard catalogue\n\n(The catalogue could not be read. Do not call BuildDashboard; tell the user dashboards are unavailable.)" }
    end
    local mok, section = pcall(function()
        return mapping_section(catalog.document())
    end)
    if mok and type(section) == "string" and section ~= "" then
        text = text .. "\n\n" .. section
    end
    return { prompt = text .. "\n\n" .. rounds_section() .. "\n\n" .. polish_section() }
end

return { execute = execute }
