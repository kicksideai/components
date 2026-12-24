-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Page content is returned only under the caller's view right.
local security = require("security")
local access = require("access")
local json = require("json")
local page_store = require("page_store")
local page_rows = require("page_rows")
local spec_lib = require("spec")
local board = require("board")
local build = require("build")
local check_util = require("check_util")
local args_lib = require("args")
local M = {}

function M.can_view(id)
    return access.can("view", id)
end

-- The arguments of a point as the agent tools write them: a stored marker, whole or inside `query`, is a filter.
function M.args(args)
    return args_lib.args_to_agent(args)
end

local function keys(object)
    local out = {}
    for key in pairs(object or {}) do out[#out + 1] = key end
    table.sort(out)
    return out
end

-- A deep copy of stored JSON that keeps the container types. A decoded empty object and a decoded empty
-- list are both empty Lua tables, but the JSON codec remembers which one each is, and a plain Lua copy
-- loses that (an empty object would then encode as []). The copy therefore goes through the codec.
local function copy(value)
    if type(value) ~= "table" then return value end
    local text = json.encode(value)
    local out = text and json.decode(text)
    if out == nil then return value end
    return out
end

-- The same copy for the change tool: an untouched stored setting must be republished as it was stored.
M.copy = copy

-- The default footer mode of the board when a page stores none (dashboard-board.vue).
M.DEFAULT_FOOTER = "full"

-- The data settings of one input: the mapper and the output of an open point, when stored. Every stored
-- member of both is returned.
local function mapping(entry, into)
    if type(entry.mapper) == "table" and entry.mapper.ref ~= nil then
        local mapper = { ref = entry.mapper.ref, params = table.create(0, 1) }
        for key, value in pairs(entry.mapper) do mapper[key] = copy(value) end
        into.mapper = mapper
    end
    if type(entry.output) == "table" then into.output = copy(entry.output) end
end

-- The click binding that the build tool writes for click_sets: one select rule that sets one parameter
-- from the x of the event. The parameter name, or nil for any other shape.
local function click_sets(on)
    local chosen = type(on) == "table" and next(on) == "select" and next(on, "select") == nil and on.select
    local set = type(chosen) == "table" and next(chosen) == "set" and next(chosen, "set") == nil and chosen.set
    local param = type(set) == "table" and next(set)
    local rule = param and set[param]
    if type(param) == "string" and next(set, param) == nil and type(rule) == "table"
        and rule["$event"] == "x" and next(rule, "$event") == nil then
        return param
    end
end

-- The design settings of a tile that the stored spec holds (data-model.md, PageSettings). The label and
-- the KPI details keep their own keys, so options leaves them out.
local function design(tile, item)
    if tile.emphasis ~= nil and tile.emphasis ~= "default" then item.emphasis = tile.emphasis end
    if type(tile.options) == "table" then
        local options = {}
        for key, value in pairs(tile.options) do
            if key == "details" then
                item.details = copy(value)
            elseif key ~= "label" then
                options[key] = copy(value)
            end
        end
        if next(options) ~= nil then item.options = options end
    end
    if type(tile.fields) == "table" and next(tile.fields) ~= nil then item.fields = copy(tile.fields) end
    if type(tile.state_display) == "table" and next(tile.state_display) ~= nil then
        item.state_display = copy(tile.state_display)
    end
    -- The settings that the build tool writes from filter and click_sets, and the stored action
    -- bindings (claim action name to page action name). Another shape of on is returned as stored.
    if type(tile.param) == "string" then item.filter = tile.param end
    if tile.on ~= nil then
        local param = click_sets(tile.on)
        if param then item.click_sets = param else item.on = copy(tile.on) end
    end
    if type(tile.actions) == "table" and next(tile.actions) ~= nil then item.actions = copy(tile.actions) end
end

function M.describe(stored)
    local spec = stored.spec
    local url = build.page_link(stored.route)
    local rows = page_rows.of(spec)
    local page = {
        id = stored.page_id, page_id = stored.page_id, name = check_util.effective_name(spec.name, stored.page_id),
        title = stored.title, route = stored.route, url = url,
        link = "[" .. stored.title .. "](" .. url .. ")", revision = stored.revision,
        editable = rows ~= nil, rows = rows, reason = not rows and "layout_not_editable" or nil,
        params = {}, tiles = {},
        composition = type(spec.composition) == "table" and { pattern = spec.composition.pattern, analysis = copy(spec.composition.analysis), side = type(spec.composition.side) == "table" and copy(spec.composition.side) or nil } or nil,
        design_check = copy(spec.design_check),
        footer = spec.footer or M.DEFAULT_FOOTER,
        design_editable = access.can("edit", stored.page_id),
    }
    page.row_height = board.rows_follow_content(spec.layout) and "content" or "fixed"
    if not rows and type(spec.layout) == "table" then
        page.layout = page_rows.layout_setting(spec) or {}
        if spec.layout.breakpoints ~= nil then page.layout.breakpoints = copy(spec.layout.breakpoints) end
        if spec.layout.layouts ~= nil then page.layout.layouts = copy(spec.layout.layouts) end
    end
    if type(spec.style) == "table" and type(spec.style.css) == "string" then
        page.style = { css = spec.style.css }
    end
    if spec.header then
        page.header = table.create(0, 1)
        for key, value in pairs(spec.header) do
            page.header[key] = type(value) == "table" and { table.unpack(value) } or value
        end
    end
    for _, name in ipairs(keys(spec.params)) do
        local p = spec.params[name]
        local item = { name = name, type = p.type, label = p.label, default = p.default, from_path = p.from_path }
        local data = p.options and spec.data[p.options.data]
        if data then
            item.options_point = data.ref
            if data.args then item.options_args = M.args(data.args) end
        end
        page.params[#page.params + 1] = item
    end
    for _, id in ipairs(keys(spec.tiles)) do
        local tile = spec.tiles[id]
        local item = { id = id, name = check_util.effective_name(tile.name, id), type = tile.type,
            surface = tile.surface or "card", label = tile.options and tile.options.label }
        design(tile, item)
        local inputs = keys(tile.data)
        if #inputs == 1 and inputs[1] == "main" then
            local data = spec.data[tile.data.main]
            item.point, item.args = data.ref, M.args(data.args)
            mapping(data, item)
        elseif #inputs > 0 then
            item.data = {}
            for _, input in ipairs(inputs) do
                local data = spec.data[tile.data[input]]
                item.data[input] = { point = data.ref, args = M.args(data.args) }
                mapping(data, item.data[input])
            end
        end
        page.tiles[#page.tiles + 1] = item
    end
    return page
end

function M.failure(code, message, extra)
    local err = { code = code, message = message }
    for k, v in pairs(extra or {}) do err[k] = v end
    return { ok = false, errors = { err } }
end

function M.run(params)
    if type(params) ~= "table" or (params.page_id == nil) == (params.title == nil) then
        return M.failure("invalid_change", "Give exactly one of page_id and title.")
    end
    for key, value in pairs(params) do
        if (key ~= "page_id" and key ~= "title") or type(value) ~= "string" then
            return M.failure("invalid_change", "Give exactly one string page_id or title.")
        end
    end
    local id = params.page_id
    if params.title ~= nil then
        local candidates, err = page_store.find_by_title(params.title)
        if not candidates then return M.failure(err.code, err.message) end
        local visible = {}
        for _, candidate in ipairs(candidates) do
            if M.can_view(candidate.page_id) then visible[#visible + 1] = candidate end
        end
        -- Users may use one title. A caller who has such a page and sees others reads the own page.
        if #visible > 1 then
            local owner, own = build.owner_id(), {}
            for _, candidate in ipairs(visible) do
                if owner and candidate.created_by == owner then own[#own + 1] = candidate end
            end
            if #own == 1 then visible = own end
        end
        for i, candidate in ipairs(visible) do visible[i] = candidate.page_id end
        if #visible == 0 then return M.failure("not_found", "Unknown page") end
        if #visible > 1 then return M.failure("ambiguous_title", "Use the page id.", { pages = visible }) end
        id = visible[1]
    end
    if not spec_lib.is_page_id(id) then return M.failure("not_found", "Unknown page") end
    if not M.can_view(id) then
        -- A host access binding answers a refusal as for a missing page.
        if access.hides() then return M.failure("not_found", "Unknown page") end
        return M.failure("denied", "You may not view this page.")
    end
    local stored, err = page_store.get(id)
    if not stored then return M.failure(err.code, err.message) end
    return { ok = true, page = M.describe(stored) }
end

return M
