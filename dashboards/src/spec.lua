-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Page spec validation for kickside.dashboard_page (contracts sections 3, 4, 5, 11).
-- Every function returns the value, or nil plus an error table { code, message }.
-- Error codes are the publication codes of contracts section 3.
-- This file walks the spec and calls the check modules, one owner each:
--   routes (WP4), check_points (WP2), check_tiles (WP3), check_mappers (WP7),
--   check_live (WP8). The layout and parameter rules stay here.
local json = require("json")
local routes = require("routes")
local page_identity = require("page_identity")
local check_points = require("check_points")
local check_tiles = require("check_tiles")
local check_mappers = require("check_mappers")
local check_live = require("check_live")
local util = require("check_util")
local board = require("board")

local css_check = require("css_check")

local M = {}

M.SPEC_NAME = "kickside.dashboard_page"
M.ENTRY_NAMESPACE = page_identity.ENTRY_NAMESPACE

M.LIMITS = { tiles = 30, params = 8, title = 120, breakpoints = 8, depth = 8, nodes = 200 }

-- The same names as the board's parameter handling (params.ts) and spec section 5.2.
local PARAM_TYPES = { select = true, date = true, string = true, number = true, boolean = true }

local fail, is_table, is_array, is_name = util.fail, util.is_table, util.is_array, util.is_name

M.is_page_id = page_identity.is_page_id
M.entry_id = page_identity.entry_id

-- Route rules live in routes.lua; these two stay for callers of the page spec API.
M.validate_route = routes.validate_route
M.mount_route = routes.mount_route

local function design_text(value)
    return type(value) == "string" and #value >= 1 and #value <= 200
end

-- The page types of a page (BuildDashboard page_type). design_check.page_type uses the same set.
M.PAGE_TYPES = { story_report = true, operations = true, lookup = true, kpi_wall = true, comparison = true, other = true }
local PAGE_TYPE_LIST = "story_report, operations, lookup, kpi_wall, comparison or other"

-- Returns the field and the rule when the optional checklist result is invalid.
function M.design_check_error(check)
    if check == nil then return end
    if not is_table(check) then return "design_check", "must be an object" end
    for key in pairs(check) do
        if key ~= "page_type" and key ~= "structure" and key ~= "failed" and key ~= "limits" and key ~= "user_words" then
            return "design_check", "accepts only page_type, structure, failed, limits and user_words"
        end
    end
    for _, key in ipairs({ "page_type", "structure" }) do
        if not design_text(check[key]) then
            return "design_check." .. key, "must be a string of 1 to 200 bytes"
        end
    end
    if not M.PAGE_TYPES[check.page_type] then
        return "design_check.page_type", "must be " .. PAGE_TYPE_LIST
    end
    for _, key in ipairs({ "failed", "limits" }) do
        local items = check[key]
        local field = "design_check." .. key
        if not is_array(items) or #items > 24 or (#items == 0 and json.encode(items) ~= "[]") then
            return field, "must be an array of at most 24 items"
        end
        for _, item in ipairs(items) do
            local item_number = key == "failed" and type(item) == "number"
                and item >= 1 and item <= 24 and item % 1 == 0
            if not design_text(item) and not item_number then
                return field, key == "failed" and "items must be integers from 1 to 24 or IDs of 1 to 200 bytes"
                    or "items must be strings of 1 to 200 bytes"
            end
        end
    end
    -- The words of the user that a title or label repeats, with the tile that they name.
    local words = check.user_words
    if words == nil then return end
    if not is_array(words) or #words > 24 then return "design_check.user_words", "must be an array of at most 24 items" end
    for _, item in ipairs(words) do
        local known = is_table(item) and design_text(item.text) and (item.tile == nil or design_text(item.tile))
        for key in pairs(known and item or {}) do known = known and (key == "text" or key == "tile") end
        if not known then return "design_check.user_words", "items must have text and optionally tile, each a string of 1 to 200 bytes" end
    end
end

-- A stored page can hold a design_check from before page_type was limited (free text such as "custom report").
-- It must not block an edit or a restore of that page, so a place that carries a stored spec forward drops it.
-- New input is not touched: publish checks a design_check that a call sends, and refuses a bad one.
function M.without_stale_design_check(spec)
    if is_table(spec) and spec.design_check ~= nil and M.design_check_error(spec.design_check) then
        spec.design_check = nil
    end
    return spec
end

-- ── layout size grammar ───────────────────────────────────────────────

local function positive_number(text)
    if not (text:match("^%d+$") or text:match("^%d+%.%d+$")) then
        return false
    end
    local n = tonumber(text)
    return n ~= nil and n > 0
end

-- Nfr, Npx or N%, with N a positive number. 'auto' is not allowed.
function M.valid_size(size)
    if type(size) ~= "string" then
        return false
    end
    local num = size:match("^(.-)fr$") or size:match("^(.-)px$") or size:match("^(.-)%%$")
    return num ~= nil and positive_number(num)
end

local function walk_layout(node, is_root, tile_ids, seen, where, depth, counter, by_content)
    if not is_table(node) then
        return fail("invalid_spec", where .. ": layout node must be an object")
    end
    counter.n = counter.n + 1
    if counter.n > M.LIMITS.nodes or depth > M.LIMITS.depth then
        return fail("invalid_spec", where .. ": layout is too large or too deep")
    end

    if node.panel ~= nil then
        if type(node.panel) ~= "string" then
            return fail("invalid_spec", where .. ": panel id must be a string")
        end
        if not tile_ids[node.panel] then
            return fail("invalid_spec", where .. ": panel '" .. node.panel .. "' is not a tile")
        end
        if seen[node.panel] then
            return fail("invalid_spec", where .. ": panel '" .. node.panel .. "' appears twice")
        end
        seen[node.panel] = true
        -- With fixed rows the board draws an inline panel only with a size. With content rows it completes the tree.
        if node.size == nil and not by_content then
            return fail("invalid_spec", where .. ": panel '" .. node.panel .. "' needs a size: Nfr, Npx or N%")
        end
        if node.size ~= nil and not M.valid_size(node.size) then
            return fail("invalid_spec", where .. ": size of panel '" .. node.panel .. "' must be Nfr, Npx or N%")
        end
        -- The layout package takes min and max track sizes in pixels only.
        for _, key in ipairs({ "minSize", "maxSize" }) do
            local v = node[key]
            if v ~= nil and not (M.valid_size(v) and type(v) == "string" and v:match("px$")) then
                return fail("invalid_spec", where .. ": " .. key .. " of panel '" .. node.panel .. "' must be Npx")
            end
        end
        for _, key in ipairs({ "fixed", "borderBefore" }) do
            if node[key] ~= nil and type(node[key]) ~= "boolean" then
                return fail("invalid_spec", where .. ": " .. key .. " of panel '" .. node.panel .. "' must be true or false")
            end
        end
        local divider = node.dividerBefore
        if divider ~= nil and divider ~= "default" and divider ~= "none" and divider ~= "line" then
            return fail("invalid_spec", where .. ": dividerBefore of panel '" .. node.panel .. "' must be default, none or line")
        end
        return true
    end

    if node.direction ~= "horizontal" and node.direction ~= "vertical" then
        return fail("invalid_spec", where .. ": a tree needs direction horizontal or vertical")
    end
    if not is_array(node.children) then
        return fail("invalid_spec", where .. ": children must be a list")
    end
    if not is_root and node.size ~= nil and not M.valid_size(node.size) then
        return fail("invalid_spec", where .. ": size of a nested tree must be Nfr, Npx or N%")
    end
    for _, child in ipairs(node.children) do
        local ok, err = walk_layout(child, false, tile_ids, seen, where, depth + 1, counter, by_content)
        if not ok then
            return nil, err
        end
    end
    return true
end

local function check_row_height(layout)
    if not is_table(layout) then
        return fail("invalid_spec", "layout must be an object")
    end
    if layout.row_height ~= nil and not board.ROW_HEIGHTS[layout.row_height] then
        return fail("invalid_spec", "layout.row_height must be content or fixed")
    end
    return true
end

local function validate_layout(layout, tile_ids)
    local mok, merr = check_row_height(layout)
    if not mok then
        return nil, merr
    end
    local breakpoints = layout.breakpoints or {}
    if not is_table(breakpoints) then
        return fail("invalid_spec", "layout.breakpoints must be an object")
    end
    local bp_count = 0
    for name, px in pairs(breakpoints) do
        bp_count = bp_count + 1
        if not is_name(name) or name == "default" then
            return fail("invalid_spec", "bad breakpoint name")
        end
        if type(px) ~= "number" or px <= 0 then
            return fail("invalid_spec", "breakpoint '" .. name .. "' must be a positive number")
        end
    end
    if bp_count > M.LIMITS.breakpoints then
        return fail("invalid_spec", "too many breakpoints")
    end
    local layouts = layout.layouts
    if not is_table(layouts) or not is_table(layouts.default) then
        return fail("invalid_spec", "layout.layouts.default is required")
    end
    for name in pairs(layouts) do
        if name ~= "default" and breakpoints[name] == nil then
            return fail("invalid_spec", "layout '" .. tostring(name) .. "' is not a breakpoint")
        end
    end
    local expected = 0
    for _ in pairs(tile_ids) do
        expected = expected + 1
    end
    -- Every breakpoint needs its layout, and every layout holds every tile once.
    local names = { "default" }
    for name in pairs(breakpoints) do
        table.insert(names, name)
    end
    for _, name in ipairs(names) do
        local tree = layouts[name]
        if tree == nil then
            return fail("invalid_spec", "breakpoint '" .. name .. "' has no layout")
        end
        local seen = {}
        local ok, err = walk_layout(tree, true, tile_ids, seen, "layout '" .. name .. "'", 1, { n = 0 }, board.rows_follow_content(layout))
        if not ok then
            return nil, err
        end
        for id in pairs(tile_ids) do
            if not seen[id] then
                return fail("invalid_spec", "layout '" .. name .. "' does not place tile '" .. id .. "'")
            end
        end
    end
    return true
end

-- ── parts of the spec ─────────────────────────────────────────────────

local function validate_params(params)
    local out, count = {}, 0
    for name, p in pairs(params) do
        count = count + 1
        if not is_name(name) then
            return fail("invalid_spec", "bad parameter name")
        end
        if not is_table(p) or not PARAM_TYPES[p.type] then
            return fail("invalid_spec", "parameter '" .. name .. "' needs a type: select, date, string, number or boolean")
        end
        if p.label ~= nil and (type(p.label) ~= "string" or #p.label > 120) then
            return fail("invalid_spec", "parameter '" .. name .. "' has a bad label")
        end
        if p.from_path ~= nil and (type(p.from_path) ~= "number" or p.from_path < 0 or p.from_path % 1 ~= 0) then
            return fail("invalid_spec", "parameter '" .. name .. "' has a bad from_path")
        end
        out[name] = p
    end
    if count > M.LIMITS.params then
        return fail("invalid_spec", "at most " .. M.LIMITS.params .. " parameters per page")
    end
    return out
end

-- Header controls share the tile lifecycle, but occupy no grid slot.
local function validate_header(spec)
    if spec.footer ~= nil and spec.footer ~= "full" and spec.footer ~= "quiet" and spec.footer ~= "report" then
        return fail("invalid_spec", "footer must be full, quiet or report")
    end
    local header = spec.header
    if header == nil then
        return {}
    end
    if not is_table(header) then
        return fail("invalid_spec", "header must be an object")
    end
    local limits = { eyebrow = 120, subtitle = 500, badge = 80, badge_note = 500 }
    for key, value in pairs(header) do
        if key ~= "controls" and limits[key] == nil then
            return fail("invalid_spec", "unknown header field '" .. tostring(key) .. "'")
        end
        if limits[key] and (type(value) ~= "string" or #value > limits[key] or value:find("%c")) then
            return fail("invalid_spec", "header." .. key .. " must be text without control characters, at most " .. limits[key] .. " characters")
        end
    end
    -- Only declared parameters can be interpolated; malformed braces are refused.
    local subtitle = header.subtitle or ""
    local invalid_param
    local remaining = subtitle:gsub("{([^{}]+)}", function(name)
        if not is_name(name) or spec.params[name] == nil then
            invalid_param = name
        end
        return ""
    end)
    if invalid_param or remaining:find("[{}]") then
        return fail("invalid_spec", "header.subtitle placeholders must name declared parameters")
    end
    if header.controls ~= nil and not is_array(header.controls) then
        return fail("invalid_spec", "header.controls must be a list of control tile ids")
    end
    local controls = {}
    for _, id in ipairs(header.controls or {}) do
        if not is_name(id) or not is_table(spec.tiles[id]) then
            return fail("invalid_spec", "header.controls must name existing control tiles")
        end
        if controls[id] then
            return fail("invalid_spec", "header.controls repeats tile '" .. id .. "'")
        end
        local tile = spec.tiles[id]
        if type(tile.type) ~= "string" or tile.type:sub(1, 8) ~= "control." or type(tile.param) ~= "string" then
            return fail("invalid_spec", "header control '" .. id .. "' must be a control tile with a parameter")
        end
        controls[id] = true
    end
    return controls
end

M.validate_header = validate_header

-- ── public: validate a whole page spec ────────────────────────────────

-- Returns the checked spec (with defaults for missing tables) or nil, err.
function M.validate(spec, keep_frame, checked_layout)
    if not is_table(spec) then
        return fail("invalid_spec", "the body must be a JSON object")
    end
    if spec.spec ~= M.SPEC_NAME then
        return fail("invalid_spec", "spec must be '" .. M.SPEC_NAME .. "'")
    end
    if not M.is_page_id(spec.id) then
        return fail("invalid_spec", "id must match ^[a-z][a-z0-9_]{1,40}$")
    end
    if type(spec.title) ~= "string" or #spec.title < 1 or #spec.title > M.LIMITS.title or spec.title:find("%c") then
        return fail("invalid_spec", "title must be a string of 1 to " .. M.LIMITS.title .. " characters without control characters")
    end
    if spec.name ~= nil and not util.is_readable_name(spec.name) then
        return fail("invalid_spec", "name must match " .. util.NAME_RULE .. " (lower case letters, digits and -, starting with a letter, at most 41 characters)")
    end
    if spec.icon ~= nil and (type(spec.icon) ~= "string" or #spec.icon > 80 or spec.icon:find("%c")) then
        return fail("invalid_spec", "icon must be a string of at most 80 characters without control characters")
    end
    if spec.order ~= nil and (type(spec.order) ~= "number" or spec.order % 1 ~= 0 or spec.order < 0 or spec.order > 10000) then
        return fail("invalid_spec", "order must be an integer from 0 to 10000")
    end
    if spec.time_zone ~= nil and (type(spec.time_zone) ~= "string" or #spec.time_zone > 64) then
        return fail("invalid_spec", "bad time_zone")
    end

    local field, rule = M.design_check_error(spec.design_check)
    if field then return nil, { code = "invalid_spec", field = field, message = field .. " " .. rule } end

    local style = spec.style
    if style ~= nil then
        if not is_table(style) then
            return nil, { code = "invalid_spec", field = "style", message = "style must be an object" }
        end
        for key in pairs(style) do
            if key ~= "css" then
                return nil, { code = "invalid_spec", field = "style", message = "unknown style field '" .. tostring(key) .. "'" }
            end
        end
        if style.css ~= nil then
            if type(style.css) ~= "string" then
                return nil, { code = "invalid_spec", field = "style.css", message = "style.css must be a string" }
            end
            local css = css_check.check(style.css)
            if not css.ok then
                return nil, { code = "invalid_spec", field = "style.css", message = "style.css contains refused constructs",
                    findings = css.findings, more_findings = css.more_findings }
            end
        end
    end

    local ok, err = routes.validate_route(spec.route)
    if not ok then
        return nil, err
    end

    for _, key in ipairs({ "params", "data", "actions", "tiles" }) do
        if spec[key] == nil then
            spec[key] = {}
        elseif not is_table(spec[key]) then
            return fail("invalid_spec", key .. " must be an object")
        end
    end

    local tile_count = 0
    for _ in pairs(spec.tiles) do
        tile_count = tile_count + 1
    end
    if tile_count > M.LIMITS.tiles then
        return fail("invalid_spec", "at most " .. M.LIMITS.tiles .. " tiles per page")
    end

    local params, perr = validate_params(spec.params)
    if not params then
        return nil, perr
    end
    local controls, herr = validate_header(spec)
    if not controls then
        return nil, herr
    end
    -- The envelope fields of a publish request are not part of a page (interfaces.md a.1), so a spec
    -- never keeps them. publish removes them from the body first; this keeps them out for any caller.
    spec.base_revision = nil
    spec.idempotency_key = nil
    -- Validation prepares a new publication, including agent dry runs. The engine owns this field;
    -- a caller cannot select older metrics for a newly generated layout.
    if not keep_frame then spec.frame_version = board.FRAME_VERSION end
    -- A page keeps the rows it was published with, and the layouts are derived from them (c.1). A layout
    -- written by hand is not described by rows: rows are dropped and the page is not editable by rows. A layout that
    -- holds only row_height is a setting of the layout that the engine builds from the rows.
    local row_height
    if spec.rows ~= nil and is_table(spec.layout) and spec.layout.row_height ~= nil
        and spec.layout.layouts == nil and spec.layout.breakpoints == nil then
        local mok, merr = check_row_height(spec.layout)
        if not mok then
            return nil, merr
        end
        row_height, spec.layout = spec.layout.row_height, nil
    end
    if spec.layout ~= nil then
        spec.rows = nil
    end
    -- add_tile_defaults returns true, or nil plus { code, message } (for
    -- example when rows cannot be laid out); a nil without an error is ok.
    local _, terr = check_tiles.add_tile_defaults(spec)
    if terr then
        return nil, terr
    end
    if row_height and spec.layout then
        spec.layout.row_height = row_height
    end
    local point_decls, derr = check_points.validate_points(spec.data, spec.params)
    if not point_decls then
        return nil, derr
    end
    for name, entry in pairs(spec.data) do
        -- The spec gives the mapper check the page's time zone.
        local mok, merr = check_mappers.validate_data_entry(name, entry, point_decls[name], spec)
        if not mok then
            return nil, merr
        end
    end
    local action_decls, aerr = check_points.validate_actions(spec.actions, spec.params)
    if not action_decls then
        return nil, aerr
    end

    -- A parameter's option source must be a declared point.
    for name, p in pairs(spec.params) do
        if p.options ~= nil then
            if not is_table(p.options) or type(p.options.data) ~= "string" or spec.data[p.options.data] == nil then
                return fail("undeclared_point", "parameter '" .. name .. "' options name a point the page does not declare")
            end
        end
    end

    local tile_ids = {}
    -- One context for the whole page: the tile checks read the declared surface types once.
    local context = {}
    for id, tile in pairs(spec.tiles) do
        local info, terr = check_tiles.validate_tile(id, tile, spec, point_decls, action_decls, context)
        if not info then
            return nil, terr
        end
        for input, point in pairs(info.data) do
            local lok, lerr = check_live.validate_tile_live(id, tile, point_decls[point], info.descriptor, input)
            if not lok then
                return nil, lerr
            end
        end
        if not controls[id] then
            tile_ids[id] = true
        end
    end

    local nok, nerr = check_tiles.check_names(spec)
    if not nok then
        return nil, nerr
    end

    -- An agent build may supply height tracks measured after the initial
    -- validation. Validate the fitted tree against the same placed tiles.
    if checked_layout then spec.layout = checked_layout end
    local yok, yerr = validate_layout(spec.layout, tile_ids)
    if not yok then
        return nil, yerr
    end

    return spec
end

return M
