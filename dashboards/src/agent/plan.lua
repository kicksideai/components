-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Turns an agent's build request (the input of the BuildDashboard tool, discovery contract
-- section 4) into page specs of kickside.dashboard_page. The agent chooses the content: pages,
-- points, tiles, field mappings, filters, mappers for open points, options and the order of rows
-- of tile ids. This code builds what must always be right: ids, the route, argument bindings,
-- data entries and the layouts (the layout engine builds them from the tiles' size claims).
--
--   compile(request, opts) -> { pages = { { spec, title, needs_confirmation, data_owner } }, one_page }
--                             or nil, { { page, tile, field, code, message } }
--
-- A request is { pages = [page, ...] } or, as in version 0.0.1, one page at the top level. A page
-- is { title, filters, tiles, rows, confirmed }. The whole request is checked: every error of every
-- page comes back in one list, and nothing is built when there is one. compile() checks the request
-- against the catalogue document; the engine checks each spec again when it is published.
-- opts.doc is the catalogue document to use (default: the live one).
local catalogue = require("catalogue")
local layout_lib = require("layout")
local shape = require("shape")
local claims = require("claims")
local check_tiles = require("check_tiles")
local check_points = require("check_points")
local board = require("board")
local spec_lib = require("spec")
local page_rows = require("page_rows")
local args_lib = require("args")
local hash = require("hash")

local composition = require("composition")

local M = {}

M.NOTE_POINT = "kickside.dashboards.agent:note"
-- The most tiles that a page may hold: the engine's limit (src/spec.lua).
M.MAX_TILES = spec_lib.LIMITS.tiles
-- The widest board that is a phone. The tree in use at this width must be `default`, so a breakpoint
-- must lie above it.
M.PHONE_WIDTH = 390
M.MAX_PAGES = 3
-- The most data entries that a page may hold (the engine check, src/check/points.lua).
M.MAX_DATA = check_points.LIMITS.points
M.ROUTE_PREFIX = "/dash/"

local CHART_KINDS = { bar = true, line = true, pie = true, doughnut = true, polarArea = true, radar = true }
local PAGE_TYPES = spec_lib.PAGE_TYPES
local STATE_KEYS = { refreshing = true, computing = true, error = true }

local function is_table(v)
    return type(v) == "table"
end

local function is_array(t)
    if type(t) ~= "table" then
        return false
    end
    local n = 0
    for _ in pairs(t) do
        n = n + 1
    end
    for i = 1, n do
        if t[i] == nil then
            return false
        end
    end
    return true
end

-- An object, as the request decoded it: a table that is not a non-empty list.
local function is_object(t)
    return type(t) == "table" and (next(t) == nil or not is_array(t))
end

local function is_name(v)
    return type(v) == "string" and v:match("^[a-z][a-z0-9_]*$") ~= nil and #v <= 41
end

local function sorted_keys(t)
    local keys = {}
    for k in pairs(t) do
        keys[#keys + 1] = k
    end
    table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
    return keys
end

local function trim(text)
    local s = tostring(text or ""):gsub("^%s+", "")
    s = s:gsub("%s+$", "")
    return s
end

-- Lower case letters and digits joined by `sep` ("_" or "-"), with no separator at either end.
local function slug(text, sep)
    local esc = sep == "-" and "%-" or sep
    local s = tostring(text or ""):lower():gsub("[^a-z0-9]+", sep)
    s = s:gsub("^" .. esc .. "+", "")
    s = s:gsub(esc .. "+$", "")
    return s
end

-- A text that is the same for equal values, whatever the key order.
local function canon(v, depth)
    depth = depth or 0
    if type(v) ~= "table" or depth > 12 then
        return type(v) .. ":" .. tostring(v)
    end
    local parts = {}
    for _, k in ipairs(sorted_keys(v)) do
        parts[#parts + 1] = tostring(k) .. "=" .. canon(v[k], depth + 1)
    end
    return "{" .. table.concat(parts, ",") .. "}"
end

local function index(list, key)
    local out = {}
    for _, item in ipairs(is_table(list) and list or {}) do
        out[item[key]] = item
    end
    return out
end

local function names_of(list, key)
    local out = {}
    for _, item in ipairs(list) do
        out[#out + 1] = tostring(item[key])
    end
    table.sort(out)
    return out
end

-- ── the catalogue, as the checks need it ────────────────────────────────

local function surface_names(doc)
    if not is_table(doc.surfaces) then
        return nil
    end
    local out = {}
    for _, item in ipairs(doc.surfaces) do
        out[#out + 1] = tostring(item.name)
    end
    return out
end

local function world(doc)
    return {
        doc = doc,
        tiles = index(doc.tiles, "tile"),
        points = index(doc.points, "id"),
        mappers = index(doc.mappers, "id"),
        -- The names of the declared surface types, or nil when the document has none to check
        -- against (the engine then checks the name).
        surfaces = surface_names(doc),
    }
end

-- Why `value` is not a declared surface name, or nil when it is one. `declared` is a list of names.
function M.surface_problem(value, declared)
    if type(value) == "string" then
        for _, name in ipairs(declared) do
            if name == value then
                return nil
            end
        end
    end
    return "surface '" .. tostring(value) .. "' is not a declared surface type (declared: " .. table.concat(declared, ", ") .. ")"
end

-- Does a tile change data? A tile with default actions does, and so does the artifact tile, whose
-- component may change data (tile contract section 4.5).
local function changes_data(d)
    return (is_table(d.default_actions) and next(d.default_actions) ~= nil) or claims.CHANGES_DATA[d.tile] == true
end

-- The output a tile gets from an input: the point's own, or the page's for an open point.
local function effective_output(point, entry)
    if point.form == "open" then
        return is_table(entry) and entry.output or nil
    end
    return point.output
end

-- ── one page ────────────────────────────────────────────────────────────

local function new_page(w, label)
    return {
        w = w,
        label = label,
        errs = {},
        params = {},
        data = {},
        data_keys = {},
        data_owner = {},
        filters = {},
        tiles = {},
        order = {},
        sizes = {},
        needs_confirmation = false,
    }
end

local function add_error(pg, tile, field, code, message)
    pg.errs[#pg.errs + 1] = { page = pg.label, tile = tile, field = field, code = code, message = message }
end

-- The readable names for CSS (data model: Page.name and Tile.name). The engine checks the form and
-- the clash of tile names; the request only has to give a text.
local function take_name(pg, tile_id, value)
    if value == nil then
        return nil
    end
    if type(value) ~= "string" then
        add_error(pg, tile_id, "name", tile_id and "invalid_tile" or "invalid_page", "name must be a text")
        return nil
    end
    return value
end

-- Adds a data entry to the page and returns its page-local name. An identical entry is shared.
local function add_data(pg, preferred, entry, owner)
    local key = canon(entry)
    if pg.data_keys[key] then
        return pg.data_keys[key]
    end
    local name = preferred
    local n = 1
    while pg.data[name] ~= nil do
        n = n + 1
        local suffix = "_" .. n
        name = preferred:sub(1, 41 - #suffix) .. suffix
    end
    pg.data[name] = entry
    pg.data_keys[key] = name
    pg.data_owner[name] = owner or false
    return name
end

local function known_args(point)
    local props = is_table(point.args_schema) and is_table(point.args_schema.properties) and point.args_schema.properties or {}
    return props, sorted_keys(props)
end

local function bind_args(pg, tile_id, field, args, point)
    local out = {}
    if args == nil then
        return out
    end
    if not is_object(args) then
        add_error(pg, tile_id, field, "invalid_args", "args must be an object")
        return out
    end
    local props, known = known_args(point)
    for _, name in ipairs(sorted_keys(args)) do
        local value = args[name]
        if props[name] == nil then
            add_error(pg, tile_id, field .. "." .. tostring(name), "invalid_args",
                "point " .. point.id .. " has no argument '" .. tostring(name) .. "'"
                    .. (#known > 0 and (" (it takes " .. table.concat(known, ", ") .. ")") or " (it takes none)"))
        else
            -- A filter stands as a whole argument, or inside the argument `query`.
            local stored, used = args_lib.arg_to_stored(name, value)
            local declared = true
            for _, filter in ipairs(used) do
                if not pg.filters[filter] then
                    declared = false
                    add_error(pg, tile_id, field .. "." .. name, "invalid_filter",
                        "argument " .. name .. " uses filter '" .. tostring(filter) .. "', which the page does not declare")
                end
            end
            if declared then
                out[name] = stored
            end
        end
    end
    return out
end

local function field_list(fields)
    local out = {}
    for _, f in ipairs(is_table(fields) and fields or {}) do
        if is_table(f) and type(f.name) == "string" then
            out[#out + 1] = f
        end
    end
    return out
end

local function slot_accepts(rule, f)
    if rule.role and f.role and f.role ~= rule.role then
        return false
    end
    if is_table(rule.types) and #rule.types > 0 then
        for _, t in ipairs(rule.types) do
            if t == f.type then
                return true
            end
        end
        return false
    end
    return true
end

-- Fills the slots that a tile input needs from the data's fields, when the request leaves them out.
-- A slot that has a field of its own name needs no mapping (the engine maps it by name). Required
-- slots come first, so that a chart's x takes the first dimension and its optional series, the one
-- slot filled although optional, takes the next one.
local function default_fields(d, input, fields, options)
    local by_name = {}
    for _, f in ipairs(fields) do
        by_name[f.name] = f
    end
    local used, out = {}, {}
    local slots = claims.slots_of(d, input)
    if d.tile == "chart.echarts" then
        local ring = is_table(options) and options.kind == "ring"
        local active = ring and { value = true, total = true } or { x = true, y = true, series = true }
        local selected = {}
        for _, item in ipairs(slots) do
            if active[item.name] then selected[#selected + 1] = item end
        end
        slots = selected
    end
    -- The engine maps these slots by name, so inference must not reuse their fields.
    for _, item in ipairs(slots) do
        if by_name[item.name] then
            used[item.name] = true
        end
    end
    for _, pass in ipairs({ "required", "series" }) do
        for _, item in ipairs(slots) do
            local rule = item.rule
            local required = rule.required ~= false
            local series = item.name == "series"
            if d.tile == "chart.echarts" then
                local ring = is_table(options) and options.kind == "ring"
                required = ring and (item.name == "value" or item.name == "total")
                    or not ring and (item.name == "x" or item.name == "y")
                series = series and not ring
            end
            local wanted = (pass == "required" and required) or (pass == "series" and not required and series)
            if wanted and by_name[item.name] == nil then
                for _, f in ipairs(fields) do
                    if not used[f.name] and slot_accepts(rule, f) then
                        used[f.name] = true
                        out[item.name] = rule.multiple and { f.name } or f.name
                        break
                    end
                end
            end
        end
    end
    return next(out) ~= nil and out or nil
end

local function check_fields(pg, tile_id, d, input, mapping, fields)
    if #fields == 0 then
        return
    end
    local by_name, known = {}, {}
    for _, f in ipairs(fields) do
        by_name[f.name] = f
        known[#known + 1] = f.name
    end
    local has_slots = next(d.fields) ~= nil
    for _, key in ipairs(sorted_keys(mapping)) do
        local value = mapping[key]
        if has_slots and d.fields[key] == nil then
            add_error(pg, tile_id, "fields." .. key, "unknown_slot",
                "tile type " .. d.tile .. " has no field slot '" .. key .. "' (it has " .. table.concat(sorted_keys(d.fields), ", ") .. ")")
        elseif not has_slots or d.fields[key].input == input then
            local list = type(value) == "table" and value or { value }
            for _, name in ipairs(list) do
                if by_name[name] == nil then
                    add_error(pg, tile_id, "fields." .. key, "unknown_field",
                        "field " .. key .. " maps to '" .. tostring(name) .. "', but the data has only " .. table.concat(known, ", "))
                end
            end
        end
    end
end

-- The mapper of an input (mapper contract section 4.2): { ref, params } and the output the page asks for.
local function check_mapper(pg, tile_id, field, point, entry)
    local given, output = entry.mapper, entry.output
    if point.form ~= "open" then
        if given ~= nil or output ~= nil then
            add_error(pg, tile_id, field, "mapper_not_allowed",
                "point " .. point.id .. " is not an open point, so it takes no mapper and no output")
        end
        return
    end
    if given == nil or output == nil then
        add_error(pg, tile_id, field, "invalid_mapper",
            "point " .. point.id .. " is an open point: give a mapper { ref, params } together with an output { shape, fields }")
        return
    end
    if not is_object(given) or type(given.ref) ~= "string" then
        add_error(pg, tile_id, field .. ".mapper", "invalid_mapper", "mapper must be { ref, params } with the id of a mapper from the catalogue")
        return
    end
    local mapper = pg.w.mappers[given.ref]
    if not mapper then
        local ids = names_of(pg.w.doc.mappers, "id")
        add_error(pg, tile_id, field .. ".mapper", "undeclared_mapper",
            "unknown mapper '" .. given.ref .. "' (the catalogue has " .. (#ids > 0 and table.concat(ids, ", ") or "none")
                .. "). Choose a declared mapper. Do not create one"
                .. (#ids > 0 and "; if none fits, tell the user." or ": no mapper is declared, so tell the user that none fits."))
        return
    end
    local params = given.params == nil and {} or given.params
    if not is_object(params) then
        add_error(pg, tile_id, field .. ".mapper.params", "invalid_mapper_params", "mapper params must be an object")
        return
    end
    local ok, _, why = shape.validates(mapper.params_schema, params)
    if not ok then
        add_error(pg, tile_id, field .. ".mapper.params", "invalid_mapper_params",
            "the params do not fit the params_schema of mapper " .. given.ref .. (why and (": " .. tostring(why)) or ""))
    end
    if not is_object(output) or type(output.shape) ~= "string" then
        add_error(pg, tile_id, field .. ".output", "invalid_output", "output must give a shape and its fields")
    end
end

-- Checks the options of a tile against its options_schema and names the option that is wrong.
local function check_options(pg, tile_id, d, options)
    local found = check_tiles.descriptor(d.tile)
    local schema = found and found.descriptor.options_schema or nil
    if not is_table(schema) then
        return
    end
    local props = is_table(schema.properties) and schema.properties or {}
    local bad = 0
    for _, key in ipairs(sorted_keys(options)) do
        local sub = props[key]
        if sub == nil then
            if schema.additionalProperties == false then
                bad = bad + 1
                local known = sorted_keys(props)
                add_error(pg, tile_id, "options." .. key, "invalid_option",
                    "tile type " .. d.tile .. " has no option '" .. key .. "'"
                        .. (#known > 0 and (" (it has " .. table.concat(known, ", ") .. ")") or " (it takes none)"))
            end
        else
            local ok, _, why = shape.validates(sub, options[key])
            if not ok then
                bad = bad + 1
                add_error(pg, tile_id, "options." .. key, "invalid_option",
                    "option '" .. key .. "' of tile type " .. d.tile .. " is not valid" .. (why and (": " .. tostring(why)) or ""))
            end
        end
    end
    if bad == 0 then
        local ok, _, why = shape.validates(schema, options)
        if not ok then
            add_error(pg, tile_id, "options", "invalid_option",
                "the options of tile type " .. d.tile .. " are not valid" .. (why and (": " .. tostring(why)) or ""))
        end
    end
end

-- The emphasis of a tile, or nil after an error.
local function check_emphasis(pg, tile_id, value)
    if value ~= "hero" and value ~= "default" and value ~= "quiet" then
        add_error(pg, tile_id, "emphasis", "invalid_tile", "emphasis must be hero, default or quiet")
        return nil
    end
    return value
end

-- The state display of a tile, or nil after an error.
local function check_state_display(pg, tile_id, value)
    if not is_object(value) then
        add_error(pg, tile_id, "state_display", "invalid_state_display", "state_display must be an object")
        return nil
    end
    local ok = true
    for _, key in ipairs(sorted_keys(value)) do
        local state = value[key]
        if not STATE_KEYS[key] then
            ok = false
            add_error(pg, tile_id, "state_display." .. tostring(key), "invalid_state_display",
                "state_display has an unknown state '" .. tostring(key) .. "' (use refreshing, computing or error)")
        elseif state ~= "keep" and state ~= "replace" then
            ok = false
            add_error(pg, tile_id, "state_display." .. key, "invalid_state_display", "state_display '" .. key .. "' must be keep or replace")
        end
    end
    return ok and value or nil
end

local function apply_stats_columns(kind, options)
    if kind == "stats" and options.columns == nil and is_array(options.items)
        and #options.items >= 1 and #options.items <= 12 then
        options.columns = #options.items
    end
end

local function compile_tile(pg, n, t)
    if not is_table(t) then
        add_error(pg, nil, "tiles", "invalid_tile", "tile " .. n .. " must be an object")
        return
    end
    local id
    if t.id == nil then
        id = "tile_" .. n
    elseif is_name(t.id) then
        id = t.id
    else
        add_error(pg, nil, "tiles", "invalid_tile_id",
            "tile " .. n .. ": id must be lower case letters, digits and _, starting with a letter, at most 41 characters")
        return
    end
    if pg.tiles[id] ~= nil then
        add_error(pg, id, "id", "duplicate_tile", "tile id '" .. id .. "' is used twice in the page")
        return
    end
    local d = pg.w.tiles[t.type]
    if not d then
        local types = names_of(pg.w.doc.tiles, "tile")
        add_error(pg, id, "type", "unknown_tile",
            "unknown tile type '" .. tostring(t.type) .. "' (the catalogue has " .. table.concat(types, ", ") .. ")")
        return
    end
    local tile = { type = d.tile }
    if t.emphasis ~= nil then
        tile.emphasis = check_emphasis(pg, id, t.emphasis)
    end
    if t.surface ~= nil then
        local problem = pg.w.surfaces and M.surface_problem(t.surface, pg.w.surfaces)
        if problem then
            add_error(pg, id, "surface", "invalid_tile", problem)
        elseif type(t.surface) ~= "string" then
            add_error(pg, id, "surface", "invalid_tile", "surface must be a text")
        else
            tile.surface = t.surface
        end
    end
    tile.name = take_name(pg, id, t.name)
    local options = {}

    if changes_data(d) then
        pg.needs_confirmation = true
    end

    -- options: the options object, then the short forms.
    if t.options ~= nil then
        if not is_object(t.options) then
            add_error(pg, id, "options", "invalid_option", "options must be an object")
        else
            for k, v in pairs(t.options) do
                options[k] = v
            end
        end
    end
    if type(t.label) == "string" and t.label ~= "" then
        options.label = t.label
    end
    if d.tile == "kpi" and t.details ~= nil then
        if options.details ~= nil then
            add_error(pg, id, "details", "invalid_option", "use details or options.details, not both")
        else
            options.details = t.details
        end
    end
    if d.tile == "chart" and t.kind ~= nil then
        if not CHART_KINDS[t.kind] then
            add_error(pg, id, "kind", "invalid_option", "kind must be bar, line, pie, doughnut, polarArea or radar")
        else
            options.kind = t.kind
        end
    end
    if t.state_display ~= nil then
        tile.state_display = check_state_display(pg, id, t.state_display)
    end

    -- data: the inputs the request gives. The short form (point, args, mapper, output) is the input main.
    local given = {}
    if t.data ~= nil then
        if not is_object(t.data) then
            add_error(pg, id, "data", "invalid_data", "data must be an object that maps an input name to { point, args, mapper?, output? }")
        else
            for name, entry in pairs(t.data) do
                given[name] = entry
            end
        end
    end
    if t.point ~= nil or t.args ~= nil or t.mapper ~= nil or t.output ~= nil then
        if given.main ~= nil then
            add_error(pg, id, "data.main", "invalid_data", "give the input main either with data.main or with point and args, not both")
        else
            given.main = { point = t.point, args = t.args, mapper = t.mapper, output = t.output }
        end
    end

    local note_text = false
    if d.tile == "control.select" then
        if pg.filters[t.filter] ~= "select" then
            add_error(pg, id, "filter", "invalid_filter", "a control.select tile needs filter = the name of a select filter")
        else
            tile.param = t.filter
        end
        given = {}
    elseif d.tile == "text" and type(t.text) == "string" and t.text ~= "" and given.main == nil then
        local entry = { kind = "function", ref = M.NOTE_POINT, args = { text = t.text:sub(1, 500) } }
        tile.data = { main = add_data(pg, id, entry, id) }
        note_text = true
    end

    local main_fields
    for _, input in ipairs(sorted_keys(given)) do
        local entry = given[input]
        local field = "data." .. tostring(input)
        local def = is_table(d.inputs) and d.inputs[input] or nil
        if not def then
            add_error(pg, id, field, "unknown_input",
                "tile type " .. d.tile .. " has no input '" .. tostring(input) .. "' (it has " .. table.concat(sorted_keys(d.inputs), ", ") .. ")")
        elseif def.shape == "none" then
            add_error(pg, id, field, "unknown_input", "input '" .. input .. "' of tile type " .. d.tile .. " takes no data")
        elseif not is_table(entry) or type(entry.point) ~= "string" then
            add_error(pg, id, field, "undeclared_point", "input '" .. input .. "' needs a point id from the catalogue")
        else
            local point = pg.w.points[entry.point]
            if not point then
                add_error(pg, id, field .. ".point", "undeclared_point", "unknown point '" .. entry.point .. "': use a point id from the catalogue")
            else
                local before = #pg.errs
                check_mapper(pg, id, field, point, entry)
                local args = bind_args(pg, id, field .. ".args", entry.args, point)
                local out = effective_output(point, entry)
                if #pg.errs == before then
                    local got = is_table(out) and out.shape or nil
                    local ok = false
                    for _, s in ipairs(claims.shape_list(def)) do
                        ok = ok or s == got
                    end
                    if not ok then
                        add_error(pg, id, field, "format_mismatch",
                            "tile type " .. d.tile .. " input " .. input .. " needs a point of shape " .. table.concat(claims.shape_list(def), " or ")
                                .. ", and " .. point.id .. " gives " .. tostring(got))
                    end
                end
                if #pg.errs == before then
                    local data_entry = { kind = "function", ref = point.id }
                    if next(args) ~= nil then
                        data_entry.args = args
                    end
                    if point.form == "open" then
                        data_entry.mapper = { ref = entry.mapper.ref, params = entry.mapper.params or {} }
                        data_entry.output = entry.output
                    end
                    tile.data = tile.data or {}
                    tile.data[input] = add_data(pg, input == "main" and id or (id .. "_" .. input), data_entry, id)
                    if input == "main" then
                        main_fields = field_list(out.fields)
                    end
                end
            end
        end
    end

    -- Every input that needs data has it, from the request or from the claim's default point.
    if d.tile ~= "control.select" and not note_text then
        for _, input in ipairs(sorted_keys(d.inputs)) do
            local def = d.inputs[input]
            local has_default = is_table(d.default_data) and d.default_data[input] ~= nil
            if def.required and def.shape ~= "none" and given[input] == nil and not has_default then
                add_error(pg, id, "data." .. input, "missing_point",
                    "tile type " .. d.tile .. " needs a point for input " .. input .. (input == "main" and " (give point and args)" or ""))
            end
        end
    end

    pg.main_fields = main_fields

    -- fields: the slots the request maps, or the defaults for the first input's data.
    if t.fields ~= nil then
        if not is_object(t.fields) then
            add_error(pg, id, "fields", "invalid_fields", "fields must be an object that maps a slot to a field name or a list of them")
        elseif next(t.fields) ~= nil then
            if main_fields then
                check_fields(pg, id, d, "main", t.fields, main_fields)
            end
            tile.fields = t.fields
        end
    end
    if tile.fields == nil and main_fields and #main_fields > 0 then
        tile.fields = default_fields(d, "main", main_fields, options)
    end

    if (d.tile == "chart" or d.tile == "chart.echarts") and t.click_sets ~= nil then
        if not pg.filters[t.click_sets] then
            add_error(pg, id, "click_sets", "invalid_filter", "click_sets names filter '" .. tostring(t.click_sets) .. "', which the page does not declare")
        else
            tile.on = { select = { set = { [t.click_sets] = { ["$event"] = "x" } } } }
        end
    end

    apply_stats_columns(d.tile, options)
    if next(options) ~= nil then
        if d.tile ~= "table" or not pg.defer_table_options then check_options(pg, id, d, options) end
        tile.options = options
    end

    pg.tiles[id] = tile
    pg.sizes[id] = { size = claims.size_for(d, options, tile.fields, d.tile == "text" and claims.sample(tile, pg.data, "text")) }
    pg.order[#pg.order + 1] = id
end

-- ── rows ────────────────────────────────────────────────────────────────

-- The agent's rows as layout rows: a list of rows of tile ids, or of { tile, emphasis }. A slot may
-- carry a width (version 0.0.1 wrote percentages); sizes come from the claims now, so it is ignored.
-- Tiles that the rows leave out follow in plan order: small tiles four to a row, the others two.
-- A shared source refreshes once. Independent sources must declare the same timed refresh.
local function shared_refresh(spec, controls)
    local sources, tile_count = {}, 0
    for id, tile in pairs(spec.tiles) do
        if not controls[id] then
            local reads = false
            for _, name in pairs(tile.data or {}) do
                sources[name], reads = true, true
            end
            if reads then tile_count = tile_count + 1 end
        end
    end
    if tile_count < 2 then return false end
    local first = next(sources)
    if next(sources, first) == nil then return true end
    local interval
    for name in pairs(sources) do
        local entry = spec.data[name]
        local decl = entry and check_points.point_decl(entry.ref)
        local meta = decl and decl.meta or {}
        local ms = meta.refresh_ms
        if type(meta.live) == "table" then ms = meta.live.refresh_ms end
        if type(ms) ~= "number" or ms <= 0 then return false end
        ms = math.max(5000, math.floor(ms))
        if interval and ms ~= interval then return false end
        interval = ms
    end
    return true
end

local function status_values(tile, field, data)
    local sample = claims.sample_data(tile, data)
    if not is_table(sample) or not is_table(sample.fields) or not is_table(sample.rows) then return nil end
    for index, column in ipairs(sample.fields) do
        if is_table(column) and column.name == field then
            local values = {}
            for _, row in ipairs(sample.rows) do
                local value = is_table(row) and row[index]
                if type(value) == "string" then values[value] = true end
            end
            if next(values) then return values end
        end
    end
end

local function share_status_tones(spec)
    local chips, charts = {}, {}
    for _, tile in pairs(spec.tiles) do
        local options = is_table(tile.options) and tile.options or {}
        local fields = is_table(tile.fields) and tile.fields or {}
        if tile.type == "table" then
            for field, format in pairs(is_table(options.column_formats) and options.column_formats or {}) do
                if is_table(format) and format.format == "status" then
                    chips[#chips + 1] = { field = field, config = format, source = (tile.data or {}).main, values = status_values(tile, field, spec.data) }
                end
            end
        elseif tile.type == "chart" or tile.type == "chart.echarts" then
            local kind = options.kind
            local segments = kind == "pie" or kind == "doughnut" or kind == "polarArea"
            local field = segments and fields.x or fields.series
            if type(field) == "string" then
                charts[#charts + 1] = { tile = tile, field = field, config = options,
                    source = (tile.data or {}).main, values = status_values(tile, field, spec.data) }
            end
        end
    end
    local candidates = {}
    local function offer(binding, tones)
        local target = binding.config
        if target.tones ~= nil or type(tones) ~= "table" or next(tones) == nil then return end
        local previous = candidates[target]
        if previous == nil or (previous and check_tiles.deep_equal(previous.tones, tones)) then
            candidates[target] = { binding = binding, tones = tones }
        else
            candidates[target] = false
        end
    end
    for _, chip in ipairs(chips) do
        for _, chart in ipairs(charts) do
            local same_binding = chip.field == chart.field and chip.source ~= nil and chip.source == chart.source
            if same_binding or (chip.values and chart.values and check_tiles.deep_equal(chip.values, chart.values)) then
                offer(chart, chip.config.tones)
                offer(chip, chart.config.tones)
            end
        end
    end
    for target, candidate in pairs(candidates) do
        if candidate then
            target.tones = claims.copy(candidate.tones)
            if candidate.binding.tile then candidate.binding.tile.options = target end
        end
    end
end

function M.apply_page_defaults(spec, controls)
    for _, tile in pairs(spec.tiles) do
        if type(tile.options) == "table" then apply_stats_columns(tile.type, tile.options) end
    end
    if spec.footer == nil and shared_refresh(spec, controls) then spec.footer = "report" end
    share_status_tones(spec)
end

local function arrange(pg, plan_rows)
    local placed, rows = {}, {}
    if plan_rows ~= nil and not is_array(plan_rows) then
        add_error(pg, nil, "rows", "invalid_rows", "rows must be a list of rows, each a list of tile ids")
        plan_rows = nil
    end
    for n, row in ipairs(plan_rows or {}) do
        if not is_array(row) or #row == 0 then
            add_error(pg, nil, "rows", "invalid_rows", "row " .. n .. " must be a list of tile ids")
        else
            local out = {}
            for _, slot in ipairs(row) do
                local id, high = slot, nil
                if is_table(slot) then
                    id = slot.tile
                    if slot.emphasis ~= nil then
                        if slot.emphasis == "high" then
                            high = "high"
                        else
                            add_error(pg, is_name(id) and id or nil, "rows", "invalid_rows", "emphasis of '" .. tostring(id) .. "' must be high")
                        end
                    end
                end
                if type(id) ~= "string" or pg.tiles[id] == nil then
                    add_error(pg, type(id) == "string" and id or nil, "rows", "invalid_rows",
                        "row " .. n .. " names a tile the page does not have: " .. tostring(id))
                elseif pg.controls[id] then
                    add_error(pg, id, "rows", "invalid_rows", "header controls must be omitted from rows")
                elseif placed[id] then
                    add_error(pg, id, "rows", "invalid_rows", "tile '" .. id .. "' appears twice in the rows")
                else
                    placed[id] = true
                    out[#out + 1] = high and { tile = id, emphasis = high } or id
                end
            end
            if #out > 0 then
                rows[#rows + 1] = out
            end
        end
    end
    local pending = {}
    for _, id in ipairs(pg.order) do
        if not placed[id] and not pg.controls[id] then
            pending[#pending + 1] = id
        end
    end
    local function small(id)
        local size = pg.sizes[id].size
        return is_table(size) and is_table(size.height) and (size.height.preferred or 999) <= 140
    end
    local i = 1
    while i <= #pending do
        local is_small = small(pending[i])
        local per_row = is_small and 4 or 2
        local out = {}
        while i <= #pending and #out < per_row and small(pending[i]) == is_small do
            out[#out + 1] = pending[i]
            i = i + 1
        end
        rows[#rows + 1] = out
    end
    return rows
end

-- ── layout ──────────────────────────────────────────────────────────────

-- The keys that a node of a tree has for the engine and the board. A panel is a node with `panel`; every
-- other node is a group. The lists follow the layout validation in src/spec.lua (walk_layout) and the
-- keys that src/compile.lua copies into the props (SLOT_KEYS and compile_node); a key outside them is
-- stored and then ignored, so the build refuses it. This is the one place that lists them.
M.NODE_KEYS = {
    panel = { "panel", "size", "minSize", "maxSize", "fixed", "borderBefore", "dividerBefore" },
    group = { "direction", "children", "size" },
}

local SIZE_HINT = "To give a fixed size, set `size` in pixels on the node, for example \"size\": \"150px\" "
    .. "(a width in a horizontal group; in a vertical group, the preferred height of a chart). "
    .. "Other rows take the height of their content."

-- Walks a tree and adds an error for the first key that its nodes do not read. `path` names the node.
-- Returns true when an error was added. Anything else that is wrong with a node is left to the engine.
local function check_node_keys(pg, name, node, path, depth, by_content)
    if not is_table(node) or depth > spec_lib.LIMITS.depth + 1 then
        return false
    end
    local kind = node.panel ~= nil and "panel" or "group"
    local allowed = {}
    for _, key in ipairs(M.NODE_KEYS[kind]) do
        allowed[key] = true
    end
    for _, key in ipairs(sorted_keys(node)) do
        if not allowed[key] then
            local message = "layout '" .. name .. "': the " .. kind .. " at " .. path .. " has the key '" .. tostring(key)
                .. "', which the board does not read. A " .. kind .. " has " .. table.concat(M.NODE_KEYS[kind], ", ") .. "."
            if key == "height" or key == "width" then
                message = message .. " " .. SIZE_HINT
            end
            add_error(pg, type(node.panel) == "string" and node.panel or nil, "layout", "invalid_layout", message)
            return true
        end
    end
    -- With fixed rows the board draws a panel only with a size, and the engine refuses a panel without one.
    if kind == "panel" and node.size == nil and not by_content then
        add_error(pg, type(node.panel) == "string" and node.panel or nil, "layout", "invalid_layout",
            "layout '" .. name .. "': the panel at " .. path .. " needs a size (Nfr, Npx or N%), for example \"size\": \"1fr\"")
        return true
    end
    if kind == "group" and is_array(node.children) then
        for i, child in ipairs(node.children) do
            if check_node_keys(pg, name, child, path .. ".children[" .. i .. "]", depth + 1, by_content) then
                return true
            end
        end
    end
    return false
end

-- The layout that the agent writes, in the stored format (src/spec.lua): { breakpoints, layouts }.
-- The engine validates the trees when the page is checked before it is published (a tile with no place,
-- a tile placed twice, an unknown tile, a missing tree, the depth and the sizes, a breakpoint that is not a
-- positive number), and the build turns those errors into tool errors. This function checks what the
-- engine does not say clearly or at all: that the tool takes `rows` or `layout` and not both, the type of
-- the parts, the keys of the object and of the nodes, that each panel of fixed rows has a size, and that no breakpoint reaches the phone width. Returns the layout to store, or nil when an error was added.
local function check_layout(pg, layout, has_rows)
    if has_rows then
        add_error(pg, nil, "layout", "invalid_rows", "give rows or layout, not both: a page with a layout has no rows")
        return nil
    end
    if not is_object(layout) then
        add_error(pg, nil, "layout", "invalid_layout", "layout must be an object with layouts (a tree for default and for each breakpoint) and, optionally, breakpoints")
        return nil
    end
    for _, key in ipairs(sorted_keys(layout)) do
        if key ~= "breakpoints" and key ~= "layouts" and key ~= "row_height" then
            add_error(pg, nil, "layout", "invalid_layout", "layout has no key '" .. tostring(key) .. "': it has breakpoints, layouts and row_height")
            return nil
        end
    end
    local breakpoints = layout.breakpoints
    if breakpoints ~= nil and not is_object(breakpoints) then
        add_error(pg, nil, "layout", "invalid_layout", "layout.breakpoints must be an object that maps a name to a board width in pixels")
        return nil
    end
    if layout.layouts == nil or not is_object(layout.layouts) then
        add_error(pg, nil, "layout", "invalid_layout", "layout.layouts is required and must be an object with a tree for default and a tree for each breakpoint name, "
            .. (layout.layouts == nil and "and it is missing" or "and it is a " .. (type(layout.layouts) == "table" and "list" or type(layout.layouts))))
        return nil
    end
    local failed = false
    for _, name in ipairs(sorted_keys(breakpoints or {})) do
        local width = breakpoints[name]
        if type(width) == "number" and width <= M.PHONE_WIDTH then
            add_error(pg, nil, "layout", "invalid_layout", "breakpoint '" .. tostring(name) .. "' is at " .. tostring(width)
                .. " px, and a breakpoint must be above " .. M.PHONE_WIDTH .. " px: `default` is the phone arrangement and is the tree in use at "
                .. M.PHONE_WIDTH .. " px. Put the phone order in layouts.default and set the breakpoints of wider boards above " .. M.PHONE_WIDTH .. " px")
            failed = true
        end
    end
    for _, name in ipairs(sorted_keys(layout.layouts)) do
        local tree = layout.layouts[name]
        if not is_object(tree) then
            add_error(pg, nil, "layout", "invalid_layout", "layout '" .. tostring(name) .. "' must be a tree: an object that is a group (direction, children) or a panel (panel), and it is a "
                .. (type(tree) == "table" and "list" or type(tree)))
            failed = true
        elseif check_node_keys(pg, tostring(name), tree, "layout.layouts." .. tostring(name), 1, board.rows_follow_content(layout)) then
            failed = true
        end
    end
    if failed then
        return nil
    end
    local out = { row_height = layout.row_height, layouts = layout.layouts }
    if is_table(breakpoints) and next(breakpoints) ~= nil then
        out.breakpoints = breakpoints
    end
    return out
end

-- The checks of the layout of the build tool, for a change that replaces the layout of a stored page
-- (set_layout of the change tool). Returns the layout to store, or nil plus the list of errors
-- ({ page, tile, field, code, message }). `label` names the page in the errors.
function M.check_layout(layout, label)
    -- The checks of a layout read nothing of the catalogue, so the world is empty.
    local pg = new_page({ tiles = {}, points = {}, mappers = {} }, label)
    local out = check_layout(pg, layout, false)
    if not out then
        return nil, pg.errs
    end
    return out
end

-- ── a page ──────────────────────────────────────────────────────────────

local function compile_page(w, page, n, request)
    local title = is_table(page) and type(page.title) == "string" and trim(page.title) or ""
    local pg = new_page(w, title ~= "" and title or ("page " .. n))
    pg.defer_table_options = true
    if not is_table(page) then
        add_error(pg, nil, "pages", "invalid_page", "page " .. n .. " must be an object")
        return nil, pg.errs
    end
    if title == "" or #title > 80 then
        add_error(pg, nil, "title", "invalid_title", "title is required, up to 80 characters")
    end
    local page_name = take_name(pg, nil, page.name)
    -- A layout that holds only row_height is a setting beside rows or composition (spec.validate reads it the same way).
    local setting = is_object(page.layout) and page.layout.layouts == nil and page.layout.breakpoints == nil
        and page_rows.layout_setting(page) or nil
    if setting then
        local rest = {}
        for key, value in pairs(page) do rest[key] = value end
        page, rest.layout = rest, nil
    end

    -- filters -> page parameters
    if page.filters ~= nil and not is_array(page.filters) then
        add_error(pg, nil, "filters", "invalid_filter", "filters must be a list")
    end
    for fn, f in ipairs(is_array(page.filters) and page.filters or {}) do
        local where = "filters." .. fn
        if not is_table(f) or not is_name(f.name) then
            add_error(pg, nil, where, "invalid_filter", "filter " .. fn .. ": name must be lower case letters, digits and _")
        elseif pg.filters[f.name] ~= nil then
            add_error(pg, nil, where, "invalid_filter", "filter " .. f.name .. " is declared twice")
        elseif f.type == "select" then
            local options = w.points[f.options_point]
            if not options or options.form == "open" or not is_table(options.output) or options.output.shape ~= "options" then
                add_error(pg, nil, where .. ".options_point", "invalid_filter",
                    "filter " .. f.name .. ": options_point must be a point of shape options from the catalogue")
            else
                local key = add_data(pg, (f.name .. "_options"):sub(1, 41), { kind = "function", ref = options.id }, false)
                pg.params[f.name] = { type = "select", label = f.label or f.name, options = { data = key } }
                pg.filters[f.name] = "select"
            end
        elseif f.type == "date" then
            pg.params[f.name] = { type = "date", label = f.label or f.name }
            pg.filters[f.name] = "date"
        else
            add_error(pg, nil, where .. ".type", "invalid_filter", "filter " .. tostring(f.name) .. ": type must be select or date")
        end
    end

    -- tiles
    local list = page.tiles
    if list ~= nil and not is_array(list) then
        add_error(pg, nil, "tiles", "invalid_tile", "tiles must be a list")
        list = nil
    end
    list = list or {}
    if #list == 0 then
        add_error(pg, nil, "tiles", "invalid_tile", "tiles must list at least one tile")
    elseif #list > M.MAX_TILES then
        add_error(pg, nil, "tiles", "too_many_tiles", "use at most " .. M.MAX_TILES .. " tiles in a page")
    end
    for tn, t in ipairs(list) do
        compile_tile(pg, tn, t)
    end
    local data_count = 0
    for _ in pairs(pg.data) do
        data_count = data_count + 1
    end
    if data_count > check_points.LIMITS.points then
        add_error(pg, nil, "data", "too_many_points",
            "the page reads " .. data_count .. " different data entries; a page may use at most " .. check_points.LIMITS.points)
    end

    if pg.needs_confirmation and page.confirmed ~= true and request.confirmed ~= true then
        local who
        for _, id in ipairs(pg.order) do
            local d = w.tiles[pg.tiles[id].type]
            if d and changes_data(d) then
                who = id
                break
            end
        end
        add_error(pg, who, "confirmed", "confirmation_required",
            "this page has a tile that lets viewers change data; ask the user to confirm, then call again with confirmed: true")
    end

    local controls, herr = spec_lib.validate_header({ header = page.header, footer = page.footer, params = pg.params, tiles = pg.tiles })
    if not controls then
        add_error(pg, nil, "header", herr.code, herr.message)
    end
    pg.controls = controls or {}
    local defaults = { tiles = pg.tiles, data = pg.data, footer = page.footer }
    if #pg.errs == 0 then M.apply_page_defaults(defaults, pg.controls) end
    for _, id in ipairs(pg.order) do
        local tile = pg.tiles[id]
        if tile.type == "table" and tile.options then
            check_options(pg, id, w.tiles.table, tile.options)
        end
    end
    local sizes = {}
    for id, size in pairs(pg.sizes) do
        if not pg.controls[id] then
            sizes[id] = size
        end
    end
    local field, rule = spec_lib.design_check_error(page.design_check)
    if field then add_error(pg, nil, field, "invalid_request", field .. " " .. rule) end
    local page_type, layout_reason = page.page_type, page.layout_reason
    local moved, strip_suggestion, composition_suggestion
    if page.composition ~= nil then
        if page.layout ~= nil or page.rows ~= nil then
            add_error(pg, nil, "composition", "invalid_composition", "Give composition alone, without rows or layout.")
        elseif #pg.errs == 0 then
            local layout, problem
            layout, problem, moved, strip_suggestion = composition.build({ tiles = pg.tiles, data = pg.data }, page.composition, pg.controls)
            if problem then
                add_error(pg, problem.tile, problem.field, problem.code, problem.message)
            else
                layout.row_height = setting and setting.row_height
                page = { layout = layout, header = page.header, footer = defaults.footer, style = page.style,
                    composition = page.composition, design_check = page.design_check }
            end
        end
        if #pg.errs > 0 then return nil, pg.errs end
    end
    local rows, layout
    if page.layout ~= nil then
        layout = check_layout(pg, page.layout, page.rows ~= nil)
    else
        rows = arrange(pg, page.rows)
    end
    if rows and #pg.errs == 0 then
        local frame = board.frame({ frame_version = board.FRAME_VERSION })
        local built, lerrs = layout_lib.build(rows, sizes, { frame_x = frame.x, frame_y = frame.y })
        if not built then
            for _, e in ipairs(lerrs) do
                add_error(pg, e.tile, "rows", "invalid_rows", e.message)
            end
        end
    end
    if #pg.errs > 0 then
        return nil, pg.errs
    end

    local placed = {}
    for _, tile in ipairs(pg.order) do
        if not pg.controls[tile] then placed[#placed + 1] = tile end
    end
    if page_type == nil and #placed >= 5 then
        add_error(pg, nil, "page_type", "page_type_required", "Give page_type for a page with five or more placed tiles.")
    elseif page_type ~= nil and not PAGE_TYPES[page_type] then
        add_error(pg, nil, "page_type", "invalid_request",
            "Choose story_report, operations, lookup, kpi_wall, comparison or other for page_type.")
    elseif layout_reason ~= nil and (type(layout_reason) ~= "string" or trim(layout_reason) == "" or #layout_reason > 200) then
        add_error(pg, nil, "layout_reason", "invalid_request", "Give a design reason of 1 to 200 bytes in layout_reason.")
    elseif #placed >= 5 and page.composition == nil then
        if page.layout ~= nil and layout_reason == nil then
            add_error(pg, nil, "layout_reason", "layout_reason_required", "Give a design reason for this layout tree in layout_reason.")
        elseif request.check_only == true or (page_type == "story_report" and page.rows ~= nil) then
            local order = placed
            if rows then
                order = {}
                for _, row in ipairs(rows) do
                    for _, slot in ipairs(row) do order[#order + 1] = is_table(slot) and slot.tile or slot end
                end
            end
            composition_suggestion = composition.suggest(pg.tiles, order, page_type)
            if request.check_only ~= true then
                add_error(pg, nil, "rows", "composition_preferred", "Use the suggested composition for this story report.")
                pg.errs[1].composition_suggestion = composition_suggestion
            end
        end
    end
    if #pg.errs > 0 then return nil, pg.errs end

    local base = slug(title, "_")
    if base == "" then
        base = "page"
    end
    local id = ("gen_" .. base):sub(1, 41):gsub("_+$", "")
    local route = M.ROUTE_PREFIX .. slug(title, "-"):sub(1, 40):gsub("%-+$", "")
    if route == M.ROUTE_PREFIX then
        route = M.ROUTE_PREFIX .. "page"
    end

    return {
        spec = {
            spec = "kickside.dashboard_page",
            publish = true,
            id = id,
            title = title,
            name = page_name,
            header = page.header,
            footer = defaults.footer,
            style = page.style,
            frame_version = board.FRAME_VERSION,
            route = route,
            icon = "tabler:layout-dashboard",
            order = 90,
            params = pg.params,
            actions = {},
            data = pg.data,
            tiles = pg.tiles,
            rows = rows,
            layout = layout or setting,
            composition = page.composition,
            design_check = page.design_check,
        },
        title = title,
        needs_confirmation = pg.needs_confirmation,
        moved = moved,
        strip_suggestion = strip_suggestion,
        composition_suggestion = composition_suggestion,
        data_owner = pg.data_owner,
    }
end

-- The pages of a request: the `pages` list, or the request itself as one page.
-- Returns a list of page tables and whether the form was the one-page form, or nil, nil and errors.
function M.pages_of(request)
    if not is_table(request) then
        return nil, nil, { { code = "invalid_request", field = "pages", message = "the request must be an object" } }
    end
    if request.pages ~= nil then
        for _, key in ipairs({ "title", "name", "header", "footer", "style", "filters", "tiles", "rows", "layout", "composition", "layout_reason", "page_type", "design_check" }) do
            if request[key] ~= nil then
                return nil, nil, { { code = "invalid_request", field = key,
                    message = "give pages, or one page at the top level, not both (found " .. key .. " beside pages)" } }
            end
        end
        if not is_array(request.pages) or #request.pages == 0 then
            return nil, nil, { { code = "invalid_request", field = "pages", message = "pages must be a list of at least one page" } }
        end
        if #request.pages > M.MAX_PAGES then
            return nil, nil, { { code = "too_many_pages", field = "pages", message = "a request builds at most " .. M.MAX_PAGES .. " pages" } }
        end
        return request.pages, false
    end
    return { request }, true
end

-- compile(request, opts) -> { pages, one_page } | nil, errors
function M.compile(request, opts)
    opts = opts or {}
    local pages, one_page, perrs = M.pages_of(request)
    if not pages then
        return nil, perrs
    end
    local w = world(opts.doc or catalogue.build())
    local out, errors = {}, {}
    for n, page in ipairs(pages) do
        local compiled, errs = compile_page(w, page, n, request)
        if compiled then
            out[#out + 1] = compiled
        else
            for _, e in ipairs(errs) do
                errors[#errors + 1] = e
            end
        end
    end
    if #errors > 0 then
        return nil, errors
    end
    return { pages = out, one_page = one_page }
end

-- Compile an added tile in the stored page's context, without the build's tile limit (the engine checks the limit of the page).
function M.compile_tile(spec, tile, opts)
    local pg = new_page(world((opts or {}).doc or catalogue.build()), spec.title)
    pg.params, pg.data, pg.tiles = spec.params or {}, spec.data or {}, spec.tiles or {}
    for name, param in pairs(pg.params) do
        pg.filters[name] = param.type
    end
    for key, entry in pairs(pg.data) do
        pg.data_keys[canon(entry)] = key
    end
    compile_tile(pg, 1, tile)
    if #pg.errs > 0 then
        return nil, pg.errs
    end
    return { id = pg.order[1], data = pg.data, tiles = pg.tiles }
end

-- The settings that a rebind keeps and that name a field of the data: the items of the KPI details (both
-- stored forms), the items of a stats tile and the $event fields of a click binding. A field that the new
-- data does not have is an error that names the tile and the setting. Nothing is dropped or rewritten.
-- `fields` is the list of the new fields of the input main, or nil when the data names none (nothing is checked).
function M.check_kept_settings(pg, tile_id, tile, d, fields)
    if not is_table(fields) or #fields == 0 then
        return
    end
    local by_name = {}
    for _, f in ipairs(fields) do
        by_name[f.name] = true
    end
    local names = names_of(fields, "name")
    local options = is_table(tile.options) and tile.options or {}
    local function items(list, path)
        for _, item in ipairs(is_array(list) and list or {}) do
            for _, key in ipairs({ "field", "previous" }) do
                local name = is_table(item) and item[key] or nil
                if type(name) == "string" and not by_name[name] then
                    add_error(pg, tile_id, path, "stale_setting", "tile " .. tile_id .. " keeps " .. path .. " with the field '" .. name
                        .. "', but the new data has only " .. table.concat(names, ", ")
                        .. ". The same call can change that setting with set_tile (options, remove_options).")
                    return
                end
            end
        end
    end
    items(options.details, "options.details")
    items(tile.details, "details")
    items(options.items, "options.items")
    local slots = is_table(d) and is_table(d.fields) and d.fields or {}
    for _, event in ipairs(is_table(tile.on) and sorted_keys(tile.on) or {}) do
        local handler = tile.on[event]
        for _, param in ipairs(is_table(handler) and is_table(handler.set) and sorted_keys(handler.set) or {}) do
            local source = handler.set[param]
            local field = is_table(source) and source["$event"] or nil
            local event_fields = is_table(d) and is_table(d.events) and is_table(d.events[event]) and is_table(d.events[event].properties)
                and d.events[event].properties or {}
            if type(field) == "string" and not by_name[field] and slots[field] == nil and event_fields[field] == nil then
                add_error(pg, tile_id, "on." .. tostring(event), "stale_setting", "tile " .. tile_id .. " keeps a click binding on '" .. tostring(event)
                    .. "' that reads the field '" .. field .. "', but the new data has only " .. table.concat(names, ", ")
                    .. ". set_tile cannot change a click binding: remove the tile and add it again with click_sets.")
                return
            end
        end
    end
end

-- The arguments that a declared point takes (the properties of its args_schema), or nil when the catalogue
-- does not list the point.
function M.point_args(ref, opts)
    local point = world((opts or {}).doc or catalogue.build()).points[ref]
    if not is_table(point) then
        return nil
    end
    local props, _ = known_args(point)
    return props
end

-- Compiles new data for a tile that the stored page already holds (the operation set_tile_data), with the
-- build logic for one tile, in a scratch state that has the id, the type and the options of the stored tile.
-- `op` holds the data inputs of the build tool: point, args, mapper, output, or data, and fields. Nothing
-- else of the tile is read from it. Returns { data = { input -> entry key }, fields, entries = { key -> entry }
-- (the entries that this compile created), inputs = sorted input names } or nil and a list of errors
-- { tile, field, code, message }. The page is not changed. An entry with the same value as a stored one is
-- reused; a new one is named as the build names it.
function M.compile_tile_data(spec, op, opts)
    local w = world((opts or {}).doc or catalogue.build())
    local pg = new_page(w, spec.title)
    local tile = spec.tiles and spec.tiles[op.tile]
    if not is_table(tile) then
        add_error(pg, op.tile, "tile", "unknown_tile", "The page has no tile '" .. tostring(op.tile) .. "'.")
        return nil, pg.errs
    end
    if tile.type == "control.select" then
        add_error(pg, op.tile, "data", "invalid_data", "tile " .. op.tile .. " is a header control: it takes no data. It lists the options"
            .. " of a page parameter. Change them with set_param (options_point, options_args).")
        return nil, pg.errs
    end
    if op.point == nil and (op.data == nil or (is_table(op.data) and next(op.data) == nil)) then
        add_error(pg, op.tile, "point", "missing_point", "give point (with args, and mapper and output for an open point), or data, for tile "
            .. op.tile .. ". Read the page to see the point that the tile has now.")
        return nil, pg.errs
    end
    pg.params = spec.params or {}
    for name, param in pairs(pg.params) do
        pg.filters[name] = param.type
    end
    -- The stored entries are kept in the scratch state, so that an entry with the same value is reused and a
    -- new entry never takes a name that is in use. The caller removes the old entries that nothing uses.
    for key, entry in pairs(spec.data or {}) do
        pg.data[key] = entry
        pg.data_keys[canon(entry)] = key
    end
    local request = { id = op.tile, type = tile.type, point = op.point, args = op.args, mapper = op.mapper,
        output = op.output, data = op.data, fields = op.fields }
    if tile.options ~= nil then
        -- The stored options are not checked again: they were checked when the page was published. They
        -- are needed because an option can change the slots that the fields map (the ring of chart.echarts).
        request.options = tile.options
    end
    compile_tile(pg, 1, request)
    local errors = {}
    for _, err in ipairs(pg.errs) do
        local field = tostring(err.field)
        if not (field == "options" or field:sub(1, 8) == "options.") then
            errors[#errors + 1] = err
        end
    end
    pg.errs = errors
    if #errors == 0 then
        M.check_kept_settings(pg, op.tile, tile, w.tiles[tile.type], pg.main_fields)
    end
    if #pg.errs > 0 then
        return nil, pg.errs
    end
    local built = pg.tiles[op.tile]
    local entries = {}
    for key in pairs(pg.data_owner) do
        entries[key] = pg.data[key]
    end
    return { data = built.data or {}, fields = built.fields, entries = entries, inputs = sorted_keys(built.data or {}) }
end

-- Checks the design settings of one tile of a stored page with the checks that a build runs: the
-- emphasis, the state display and the options against the tile claim. `design` holds any of
-- { emphasis, options, state_display }, as the page will store them. Returns a list of
-- { tile, field, code, message } (empty when all is valid).
function M.check_design(tile_id, tile_type, design, opts)
    local w = world((opts or {}).doc or catalogue.build())
    local pg = new_page(w, tile_id)
    local d = w.tiles[tile_type]
    if not d then
        add_error(pg, tile_id, "type", "unknown_tile", "unknown tile type '" .. tostring(tile_type) .. "'")
        return pg.errs
    end
    if design.emphasis ~= nil then
        check_emphasis(pg, tile_id, design.emphasis)
    end
    if design.state_display ~= nil then
        check_state_display(pg, tile_id, design.state_display)
    end
    if design.options ~= nil then
        if is_object(design.options) then
            check_options(pg, tile_id, d, design.options)
        else
            add_error(pg, tile_id, "options", "invalid_option", "options must be an object")
        end
    end
    return pg.errs
end

-- The id of a page that an older version (up to 0.0.13) made from its title alone.
function M.legacy_page_id(title)
    local base = slug(trim(title), "_")
    return ("gen_" .. (base ~= "" and base or "page")):sub(1, 41):gsub("_+$", "")
end

-- A new page gets a short code at the end of its id and of its route, so that two pages with one title
-- do not meet. The code is a hash of the owner, the build id and the title, so a repeated call of one
-- build finds the same pages. The alphabet has no letter that looks like another (no i, l, o, 0 or 1).
-- A code that another page holds is made again with the next counter, at most CODE_RETRIES times.
local CODE_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"
M.CODE_LENGTH = 6
M.CODE_RETRIES = 5

local function code_of(owner, build_id, title, counter)
    local folded = trim(title):gsub("%s+", " "):gsub("[A-Z]", function(c) return string.char(c:byte() + 32) end)
    local digest = hash.sha256(table.concat({ tostring(owner or ""), tostring(build_id or ""), folded, tostring(counter) }, "\0"))
    local size = #CODE_ALPHABET
    local limit = 256 - 256 % size
    local code = {}
    for i = 1, #digest - 1, 2 do
        local byte = tonumber(digest:sub(i, i + 1), 16)
        -- A byte above the limit would favour the first letters of the alphabet.
        if byte and byte < limit then
            local at = byte % size + 1
            code[#code + 1] = CODE_ALPHABET:sub(at, at)
            if #code == M.CODE_LENGTH then
                break
            end
        end
    end
    while #code < M.CODE_LENGTH do
        code[#code + 1] = CODE_ALPHABET:sub(1, 1)
    end
    return table.concat(code)
end

-- The id and the route of a new page: the readable part of the title, then the code of the counter.
-- Returns id, route.
function M.page_identity(title, owner, build_id, counter)
    local code = code_of(owner, build_id, title, counter or 0)
    local words = slug(trim(title), "_"):sub(1, 41 - 4 - 1 - M.CODE_LENGTH):gsub("_+$", "")
    if words == "" then
        words = "page"
    end
    local route_words = slug(trim(title), "-"):sub(1, 40):gsub("%-+$", "")
    if route_words == "" then
        route_words = "page"
    end
    return "gen_" .. words .. "_" .. code, M.ROUTE_PREFIX .. route_words .. "-" .. code
end

return M
