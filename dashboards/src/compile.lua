-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Compiles a stored page spec into the props of dashboard-layout (contracts
-- section 6). The output is built field by field from an allowlist. It never
-- holds a function id, a declaration id, a workflow reference, point_meta or
-- the raw spec. Page-local point and action names stay.
-- Owner: WP3 (RC1). Each tile resolves the installed claim with the tile type and the major that
-- the page was published with (tile contract section 2.3); a missing major gives an
-- `incompatible` tile, which the board shows as an error and mounts nothing for.
local security = require("security")
local check_points = require("check_points")
local check_tiles = require("check_tiles")
local claims = require("claims")
local board = require("board")
local live_compile = require("live_compile")
local check_artifact = require("check_artifact")
local check_util = require("check_util")
local surfaces = require("surfaces")

local css_check = require("css_check")

local M = {}

-- The three states whose display a page can set (tile contract section 4.4).
local STATES = { "refreshing", "computing", "error" }

-- An empty Lua table encodes as []; maps must encode as {}.
local function obj(t)
    if next(t) == nil then
        return table.create(0, 1)
    end
    return t
end

local function copy_json(value, depth)
    if type(value) ~= "table" then
        return value
    end
    if depth > 40 then
        return nil
    end
    local out = {}
    for k, v in pairs(value) do
        out[k] = copy_json(v, depth + 1)
    end
    return out
end

local SLOT_KEYS = { "panel", "size", "minSize", "maxSize", "dividerBefore", "borderBefore", "fixed" }

local function compile_node(node)
    if node.panel ~= nil then
        local out = {}
        for _, key in ipairs(SLOT_KEYS) do
            if node[key] ~= nil then
                out[key] = copy_json(node[key], 1)
            end
        end
        return out
    end
    local out = { direction = node.direction, size = node.size, children = {} }
    for _, child in ipairs(node.children) do
        table.insert(out.children, compile_node(child))
    end
    return out
end

local function compile_layout(layout)
    local breakpoints = {}
    for name, px in pairs(layout.breakpoints or {}) do
        breakpoints[name] = px
    end
    local layouts = {}
    for name, tree in pairs(layout.layouts) do
        layouts[name] = compile_node(tree)
    end
    return { row_height = layout.row_height, breakpoints = obj(breakpoints), layouts = layouts }
end

-- An action declaration lists the points it refreshes by declaration name.
-- The board works with page-local names, so map each one to the local points
-- of this page that use that declaration.
local function refreshed_points(spec, listed)
    local out, seen = {}, {}
    for _, r in ipairs(listed or {}) do
        for name, p in pairs(spec.data) do
            local short = type(p.ref) == "string" and p.ref:match(":([^:]+)$") or nil
            if (name == r or p.ref == r or short == r) and not seen[name] then
                seen[name] = true
                table.insert(out, name)
            end
        end
    end
    table.sort(out)
    return out
end

-- Today's board reads refresh_ms and live_topic, so they stay next to `live` until the board reads `live`.
local function point_input(spec, page_id, point_name, point_decl, tile)
    local p = spec.data[point_name]
    local meta = point_decl.meta
    local out = {
        point = point_name,
        args = obj(copy_json(p.args or {}, 1)),
    }
    if meta.refresh_ms ~= nil then
        out.refresh_ms = meta.refresh_ms
    end
    if meta.live_topic ~= nil then
        out.live_topic = meta.live_topic
    end
    -- The page can turn the stream of a tile off with live: { stream: false }; false must reach WP8's check.
    local stream
    if type(tile.live) == "table" then
        stream = tile.live.stream
    end
    local live = live_compile.for_input(page_id, point_name, point_decl, p.args or {}, { stream = stream })
    -- The tile says the choice again in its plain reads (stream=0), so the live settings of their answers keep it.
    if stream == false then
        live = live or {}
        live.stream = false
    end
    if live ~= nil then
        out.live = live
    end
    return out
end

-- The fields a tile gets: what the page maps, plus each slot that the page leaves unmapped and that
-- the point's described output has a field of the same name for (tile contract section 4.2).
local function mapped_fields(tile, descriptor, data_map, spec)
    local out = copy_json(tile.fields or {}, 1)
    for slot, rule in pairs(descriptor.fields) do
        -- KPI comparison is opt-in, including when a legacy point names a field previous.
        if out[slot] == nil and not (descriptor.tile == "kpi" and slot == "previous") then
            local point = rule.input and data_map[rule.input]
            local decl = point and spec.data[point] and check_points.point_decl(spec.data[point].ref)
            -- An open point has no output of its own: the page entry's `output` is the effective one.
            local fields
            if decl then
                local _
                _, fields = check_tiles.effective_output(spec.data[point], decl)
            end
            for _, f in ipairs(type(fields) == "table" and fields or {}) do
                if type(f) == "table" and f.name == slot then
                    out[slot] = slot
                    break
                end
            end
        end
    end
    return out
end

-- How each state shows while old data is on screen: the page's tile, then the claim, then keep.
local function state_display(tile, descriptor)
    local out = {}
    for _, key in ipairs(STATES) do
        local page = type(tile.state_display) == "table" and tile.state_display[key] or nil
        local claim = descriptor and type(descriptor.state_display) == "table" and descriptor.state_display[key] or nil
        out[key] = page or claim or "keep"
    end
    return out
end

-- True when the current viewer holds the action's permission. The tile uses it
-- to hide controls the viewer cannot use; the action endpoint still checks the
-- permission on every call. A declaration the endpoint would refuse as
-- undeclared gives false.
local function viewer_may_run(meta)
    local permission = meta.permission
    if type(meta.func) ~= "string" or meta.func == "" or type(permission) ~= "table"
        or type(permission.action) ~= "string" or type(permission.resource) ~= "string" then
        return false
    end
    return security.can(permission.action, permission.resource) == true
end

-- The surface props of a stored tile: the name, and the core drawing that its type starts from. A tile
-- without `surface` gets neither. A name that is not declared any more is drawn as a card, and the
-- page view does not fail. `lookup` returns the declared types, read from the registry once per compile.
local function surface_props(tile, lookup)
    if type(tile.surface) ~= "string" then
        return nil, nil
    end
    return tile.surface, surfaces.base_of(tile.surface, lookup())
end

-- The tile that the board shows as an error when no installed claim has the stored major.
local function incompatible_tile(tile, stored, tile_id, lookup)
    local surface, surface_base = surface_props(tile, lookup)
    return {
        tile = tile.type,
        tile_major = stored.major,
        name = check_util.effective_name(tile.name, tile_id),
        emphasis = tile.emphasis,
        surface = surface,
        surface_base = surface_base,
        size_classes = obj({}),
        state_display = state_display(tile, nil),
        draws_states = false,
        fields = obj({}),
        options = obj({}),
        data = obj({}),
        actions = obj({}),
        params = {},
        on = obj({}),
        incompatible = {
            reason = "This tile needs " .. tostring(tile.type) .. " version " .. tostring(stored.major)
                .. ", which is not installed. The page was published with version " .. tostring(stored.version or stored.major) .. ".",
        },
    }
end

-- Returns the props table, or nil plus an error string when a declaration the
-- stored page names has gone from the registry. Runs as the viewer: each
-- compiled action says whether this viewer may run it.
-- tile_versions (optional): the page's stored tile versions, { [tile_id] = { tile, major, version } };
-- without it they are read from dash_pages. A page stored before versions were kept uses the highest major.
function M.compile(spec, page_id, revision, tile_versions)
    -- The stored spec is the request body, so optional maps may be absent.
    spec.params = spec.params or {}
    spec.data = spec.data or {}
    spec.actions = spec.actions or {}
    spec.tiles = spec.tiles or {}
    local scan = claims.scan()
    local versions = tile_versions
    if versions == nil then
        versions = check_tiles.stored_versions(page_id) or {}
    end
    local tiles = {}
    local side = {}
    if type(spec.composition) == "table" and spec.composition.pattern == "bands"
        and type(spec.composition.side) == "table" then
        for _, id in ipairs(spec.composition.side) do side[id] = true end
    end
    local declared_surfaces
    local function lookup()
        if declared_surfaces == nil then
            -- A registry error gives an empty list: every stored surface is drawn as a card.
            local list = surfaces.declared()
            declared_surfaces = list
        end
        return declared_surfaces
    end
    for tile_id, tile in pairs(spec.tiles) do
        local resolved, stored = check_tiles.resolve(scan, tile, versions, tile_id)
        if not resolved and stored then
            tiles[tile_id] = incompatible_tile(tile, stored, tile_id, lookup)
        elseif not resolved then
            return nil, "tile type '" .. tostring(tile.type) .. "' of '" .. tile_id .. "' is gone"
        else
            local d = resolved.descriptor
            -- data: the page's mapping, then the claim's defaults, then a control's options point
            local data_map = check_tiles.tile_data(spec, tile, d)
            local data = {}
            for input, point in pairs(data_map) do
                local decl = check_points.point_decl(spec.data[point].ref)
                if not decl then
                    return nil, "point '" .. point .. "' (" .. tostring(spec.data[point].ref) .. ") is gone"
                end
                data[input] = point_input(spec, page_id, point, decl, tile)
                -- An optional input does not decide the tile's state (tile contract section 4.1).
                if d.inputs[input] and d.inputs[input].required == false then
                    data[input].required = false
                end
            end

            -- actions
            local action_map = check_tiles.tile_actions(spec, tile, d)
            local actions = {}
            for name, action in pairs(action_map) do
                local decl = check_points.action_decl(spec.actions[action].ref)
                if not decl then
                    return nil, "action '" .. action .. "' (" .. tostring(spec.actions[action].ref) .. ") is gone"
                end
                actions[name] = {
                    action = action,
                    confirm = decl.meta.confirm == true,
                    allowed = viewer_may_run(decl.meta),
                    refreshes = refreshed_points(spec, decl.meta.refreshes),
                }
                -- Only an action that asks for the facts of its tile says so. The browser then sends `tile`.
                if decl.meta.tile_context == true then
                    actions[name].tile_context = true
                end
            end

            -- params the tile reads directly: the claim's list, the spec's list, and for an artifact tile the
            -- parameters that its options name with { "$param": name } (interfaces.md f.3)
            local params, seen = {}, {}
            local from_options = d.tile == "artifact" and check_artifact.param_names(tile.options) or {}
            for _, list in ipairs({ d.params or {}, tile.params or {}, from_options }) do
                for _, name in ipairs(list) do
                    if not seen[name] then
                        seen[name] = true
                        table.insert(params, name)
                    end
                end
            end

            local on = {}
            for event, handler in pairs(tile.on or {}) do
                on[event] = { set = obj(copy_json(handler.set, 1)) }
            end

            local stream
            if d.stream then
                stream = { modes = copy_json(d.stream.modes, 1), max_rate_hz = d.stream.max_rate_hz }
            end

            -- A control that sets a page parameter shows that parameter's label when the tile sets none (the tile
            -- receives the parameter's value, not its declaration).
            local options = copy_json(tile.options or {}, 1)
            -- These options were unchecked in older stored pages.
            local option
            if d.tile == "table" then option = "column_formats"
            elseif d.tile == "chart" or d.tile == "chart.echarts" then option = "tones" end
            if option and options[option] ~= nil
                and not check_tiles.check_options("tile '" .. tile_id .. "'", d, options) then
                options[option] = nil
            end
            local option_props = type(d.options_schema) == "table" and d.options_schema.properties
            if tile.param ~= nil and options.label == nil and type(option_props) == "table" and option_props.label ~= nil then
                local declared = type(spec.params) == "table" and spec.params[tile.param] or nil
                if type(declared) == "table" and type(declared.label) == "string" and declared.label ~= "" then
                    options.label = declared.label
                end
            end

            local surface, surface_base = surface_props(tile, lookup)
            local size = claims.base_size(d, options)
            -- The part names that the claim declares in its css block. The page outline prints only these (and their aliases).
            local css_parts
            if type(resolved.css) == "table" and type(resolved.css.parts) == "table" then
                css_parts = {}
                for name in pairs(resolved.css.parts) do css_parts[#css_parts + 1] = name end
                table.sort(css_parts)
                if #css_parts == 0 then css_parts = nil end
            end
            tiles[tile_id] = {
                tag = resolved.tag,
                tile = d.tile,
                tile_major = resolved.major,
                composition_side = side[tile_id],
                name = check_util.effective_name(tile.name, tile_id),
                emphasis = tile.emphasis,
                surface = surface,
                surface_base = surface_base,
                fields = obj(mapped_fields(tile, d, data_map, spec)),
                options = obj(options),
                data = obj(data),
                actions = obj(actions),
                params = params,
                param = tile.param,
                on = obj(on),
                size_classes = obj(copy_json(size.size_classes, 1)),
                min_content_height = size.height.min,
                css_parts = css_parts,
                state_display = state_display(tile, d),
                draws_states = d.draws_states == true,
                refreshing = d.refreshing or "frame",
                stream = stream,
            }
        end
    end

    local params = {}
    for name, p in pairs(spec.params) do
        params[name] = {
            type = p.type,
            label = p.label,
            default = p.default,
            from_path = p.from_path,
        }
    end

    local header
    if type(spec.header) == "table" then
        header = {}
        for _, key in ipairs({ "eyebrow", "subtitle", "badge", "badge_note", "controls" }) do
            if spec.header[key] ~= nil then
                header[key] = copy_json(spec.header[key], 1)
            end
        end
        header = obj(header)
    end

    local page_css
    if type(spec.style) == "table" and (spec.style.css == nil or type(spec.style.css) == "string") then
        -- A stored CSS that a later, stricter check refuses is left out, so the page still renders without it.
        local css = css_check.check(spec.style.css or "")
        page_css = css.ok and css.scoped or ""
    end

    return {
        id = page_id,
        pageCss = page_css,
        compositionPattern = type(spec.composition) == "table" and spec.composition.pattern or nil,
        name = check_util.effective_name(spec.name, page_id),
        title = spec.title,
        header = header,
        footer = spec.footer,
        revision = revision,
        ["page-url"] = "/api/v1/dashboards/pages/" .. page_id,
        layout = compile_layout(spec.layout),
        frame = board.frame(spec),
        widths = { default = 0, md = board.WIDTHS.md, lg = board.WIDTHS.lg, xl = board.WIDTHS.xl },
        tiles = obj(tiles),
        params = obj(params),
    }
end

return M
