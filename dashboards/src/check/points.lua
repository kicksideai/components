-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Point and action declarations (contracts: data point contract sections 2 and 6).
-- Looks up a declaration in the registry and checks the points and actions a
-- page spec names, together with their args. Owner: WP2 (RC1).
-- validate_points and validate_actions return a table of page-local name ->
-- declaration entry, or nil plus { code, message }.
local registry = require("registry")
local funcs = require("funcs")
local util = require("check_util")
local shape = require("shape")
local live_topic = require("live_topic")
local mapper_call = require("mapper_call")
local args_lib = require("args")

local M = {}

local fail, is_table, is_name = util.fail, util.is_table, util.is_name

-- The output shapes that are frames (data point contract section 5).
local FRAME_SHAPES = { scalar = true, series = true, category = true, table = true, options = true }

M.LIMITS = { points = 12 }

-- A declaration must have the wanted type and an args_schema (a non-empty JSON
-- schema table). Without a schema the engine could not validate request values.
local function get_decl(id, wanted_type)
    if type(id) ~= "string" or id == "" then
        return nil
    end
    local entry, err = registry.get(id)
    if err or not entry or type(entry.meta) ~= "table" or entry.meta.type ~= wanted_type then
        return nil
    end
    local schema = entry.meta.args_schema
    if type(schema) ~= "table" or next(schema) == nil then
        return nil
    end
    return entry
end

function M.point_decl(id)
    return get_decl(id, "kickside.dashboards.point")
end

function M.action_decl(id)
    return get_decl(id, "kickside.dashboards.action")
end

-- True when a $param or $event reference sits anywhere inside the value (or
-- the value is nested too deeply to check).
local function holds_reference(value, depth)
    if type(value) ~= "table" then
        return false
    end
    if depth > 8 or value["$param"] ~= nil or value["$event"] ~= nil then
        return true
    end
    for _, v in pairs(value) do
        if holds_reference(v, depth + 1) then
            return true
        end
    end
    return false
end

-- True when a value holds the key anywhere (or is nested too deeply to check).
local function holds_key(value, key, depth)
    if type(value) ~= "table" then
        return false
    end
    if depth > 8 or value[key] ~= nil then
        return true
    end
    for _, v in pairs(value) do
        if holds_key(v, key, depth + 1) then
            return true
        end
    end
    return false
end

-- Each value in a point or action args table is either a constant with no
-- reference inside it, or exactly { "$param": "<declared parameter>" }. A mix
-- would let a request replace the constant part of a structured value.
-- allow_query: the argument `query` of a point may hold inner markers (check_inner checks them).
function M.check_args(args, params, where, allow_query)
    for key, value in pairs(args) do
        if type(key) ~= "string" then
            return fail("invalid_spec", where .. ": args must be an object")
        end
        if is_table(value) and value["$param"] ~= nil then
            local count = 0
            for _ in pairs(value) do
                count = count + 1
            end
            local name = value["$param"]
            if count ~= 1 or type(name) ~= "string" or params[name] == nil then
                return fail("invalid_spec", where .. ": arg '" .. key .. "' must be exactly { \"$param\": <declared parameter> }")
            end
        elseif holds_reference(value, 1) and not (allow_query and key == "query" and not holds_key(value, "$event", 1)) then
            return fail("invalid_spec", where .. ": arg '" .. key .. "' mixes a constant with a $param or $event; a $param must be the whole value")
        end
    end
    return true
end

-- ── markers inside the stored query (data point contract section 4.1.1) ──

local PARAM_JSON_TYPES = {
    select = { string = true }, string = { string = true }, date = { string = true },
    number = { number = true, integer = true }, boolean = { boolean = true },
}

-- The JSON types that the schema of a source entry allows at a place, collected from `type` and from the
-- branches of oneOf and anyOf at the place. Nil when the schema cannot say: a step that is not a plain
-- `properties` or `items` step, or a branch with no type. The read decides then.
local function place_types(schema, place)
    local segments = {}
    for name in (place .. "."):gmatch("([^.]*)%.") do
        segments[#segments + 1] = name
    end
    local node = schema
    for i = 2, #segments do
        if type(node) ~= "table" then
            return nil
        end
        local list = segments[i]:sub(-2) == "[]"
        local name = list and segments[i]:sub(1, -3) or segments[i]
        local properties = node.properties
        local property = type(properties) == "table" and properties[name] or nil
        if type(property) ~= "table" then
            return nil
        end
        node = property
        if list then
            if node.type ~= "array" or not is_table(node.items) or node.items[1] ~= nil or node.prefixItems ~= nil then
                return nil
            end
            node = node.items
        end
    end
    local types, open = {}, false
    local function collect(n)
        if not is_table(n) then
            open = true
            return
        end
        local t = n.type
        if type(t) == "string" then
            types[t] = true
        elseif is_table(t) then
            for _, v in ipairs(t) do
                types[v] = true
            end
        elseif n.oneOf == nil and n.anyOf == nil then
            open = true
        end
        for _, key in ipairs({ "oneOf", "anyOf" }) do
            if is_table(n[key]) then
                for _, branch in ipairs(n[key]) do
                    collect(branch)
                end
            end
        end
    end
    collect(node)
    if open or next(types) == nil then
        return nil
    end
    return types
end

-- True when a default has the type of its parameter.
local function default_fits(decl, value)
    local kind = decl.type
    if kind == "select" or kind == "string" then
        return type(value) == "string"
    elseif kind == "date" then
        return type(value) == "string" and shape.valid_date(value)
    elseif kind == "number" then
        return type(value) == "number" and value == value and value ~= math.huge and value ~= -math.huge
    elseif kind == "boolean" then
        return type(value) == "boolean"
    end
    return false
end

-- An answer with no rows can be made from a frame output with fields, or from a record (section 4.1.2).
local function empty_answer_possible(output)
    if type(output) ~= "table" then
        return false
    end
    if output.shape == "record" then
        return true
    end
    return FRAME_SHAPES[output.shape] == true and util.is_array(output.fields) and #output.fields > 0
end

-- The inner markers of the argument `query` of one data point. Returns true, or nil plus { code, message }.
local function check_inner(name, p, decl, params)
    local where = "data point '" .. name .. "'"
    local meta = decl.meta
    local query = p.args and p.args.query
    if is_table(query) and holds_key(query, "$event", 1) then
        return fail("invalid_spec", where .. ": the query cannot hold a $event")
    end
    local markers = args_lib.markers(p.args)
    if not markers then
        return fail("invalid_spec", where .. ": a $param in the query must be a member of an item of a list that has no null item, have only $param and when_empty (no_rows), and stand in args that are nested at most 8 tables deep")
    end
    if #markers == 0 then
        return true
    end
    if type(meta.source) ~= "string" or meta.source == "" or type(meta.source_arg) ~= "string" then
        return fail("invalid_spec", where .. ": a $param in the query needs a point that declares source and source_arg")
    end
    local source_id = p.args[meta.source_arg]
    if type(source_id) ~= "string" or source_id == "" then
        return fail("invalid_spec", where .. ": a $param in the query needs a fixed text in arg '" .. meta.source_arg .. "'")
    end
    local looked, lerr = funcs.new():call("kickside.dashboards:data_lookup", { places = { source_id } })
    if lerr ~= nil or not is_table(looked) then
        return fail("invalid_spec", where .. ": the source entry '" .. source_id .. "' cannot be looked up")
    end
    local entry = is_table(looked.places) and looked.places[source_id] or nil
    if not entry then
        return fail("invalid_spec", where .. ": '" .. source_id .. "' is not a source entry")
    end
    if not is_table(entry.query_schema) then
        return fail("invalid_spec", where .. ": a $param in the query needs a source with a query_schema, and '" .. source_id .. "' has none")
    end
    local places = is_table(entry.param_places) and entry.param_places or {}
    local declared = {}
    for _, place in ipairs(places) do
        declared[place] = true
    end
    local output = meta.mapping == "open" and p.output or meta.output
    local checked = {}
    for _, marker in ipairs(markers) do
        if not declared[marker.path] then
            local list = #places > 0 and table.concat(places, ", ") or "none"
            return fail("invalid_spec", where .. ": a $param may not stand at " .. marker.path .. ". The source '" .. source_id .. "' declares these places: " .. list)
        end
        local param = params[marker.name]
        if not is_table(param) then
            return fail("invalid_spec", where .. ": the $param '" .. tostring(marker.name) .. "' is not a declared parameter")
        end
        local types = place_types(entry.query_schema, marker.path)
        local fits = types == nil
        for kind in pairs(PARAM_JSON_TYPES[param.type] or {}) do
            fits = fits or types[kind] == true
        end
        if not fits then
            return fail("invalid_spec", where .. ": the parameter '" .. marker.name .. "' (" .. tostring(param.type) .. ") does not fit the type that the source allows at " .. marker.path)
        end
        if param.default ~= nil and param.default ~= "" and not checked[marker.name] then
            checked[marker.name] = true
            if not default_fits(param, param.default) then
                return fail("invalid_spec", where .. ": the default of the parameter '" .. marker.name .. "' does not fit its type " .. tostring(param.type))
            end
        end
        if marker.when_empty ~= nil and not empty_answer_possible(output) then
            return fail("invalid_spec", where .. ": when_empty at " .. marker.path .. " needs an output with fields, or a record, to make an empty answer")
        end
    end
    return true
end

function M.validate_points(data, params)
    local decls, count = {}, 0
    for name, p in pairs(data) do
        count = count + 1
        if not is_name(name) then
            return fail("invalid_spec", "bad data point name")
        end
        if not is_table(p) or (p.kind ~= nil and p.kind ~= "function") then
            return fail("invalid_spec", "data point '" .. name .. "' must be of kind function")
        end
        local decl = M.point_decl(p.ref)
        if not decl then
            return fail("undeclared_point", "data point '" .. name .. "' does not name a point declaration with an args_schema")
        end
        if p.args ~= nil then
            if not is_table(p.args) then
                return fail("invalid_spec", "data point '" .. name .. "' args must be an object")
            end
            local ok, err = M.check_args(p.args, params, "data point '" .. name .. "'", true)
            if ok then
                ok, err = check_inner(name, p, decl, params)
            end
            if not ok then
                return nil, err
            end
        end
        decls[name] = decl
    end
    if count > M.LIMITS.points then
        return fail("invalid_spec", "at most " .. M.LIMITS.points .. " data points per page")
    end
    return decls
end

function M.validate_actions(actions, params)
    local decls = {}
    for name, a in pairs(actions) do
        if not is_name(name) then
            return fail("invalid_spec", "bad action name")
        end
        if not is_table(a) or (a.kind ~= nil and a.kind ~= "function") then
            return fail("invalid_spec", "action '" .. name .. "' must be of kind function")
        end
        local decl = M.action_decl(a.ref)
        if not decl then
            return fail("undeclared_action", "action '" .. name .. "' does not name an action declaration with an args_schema")
        end
        if a.args ~= nil then
            if not is_table(a.args) then
                return fail("invalid_spec", "action '" .. name .. "' args must be an object")
            end
            local ok, err = M.check_args(a.args, params, "action '" .. name .. "'")
            if not ok then
                return nil, err
            end
        end
        decls[name] = decl
    end
    return decls
end

-- ── declaration checks (data point contract sections 2 and 6, RC1-17) ──
-- check_point_declaration(entry) and check_action_declaration(entry) return true, or nil plus
-- { code = "invalid_declaration", message, field }. installed() checks every installed declaration.

local OUTPUT_SHAPES = { scalar = true, series = true, category = true, table = true, options = true, record = true, schema = true, none = true }
local FIELD_TYPES = { time = true, date = true, number = true, decimal = true, string = true, boolean = true }

local function bad(entry, field, message)
    return nil, {
        code = "invalid_declaration",
        message = tostring(entry and entry.id or "?") .. ": " .. message,
        field = field,
    }
end

local function nonempty_string(v)
    return type(v) == "string" and v ~= ""
end

-- title and description are required for every declaration; the description is at most 300 characters.
local function check_texts(entry, meta)
    if not nonempty_string(meta.title) or #meta.title > 120 then
        return bad(entry, "title", "title is required (1 to 120 characters)")
    end
    if not nonempty_string(meta.description) or #meta.description > 300 then
        return bad(entry, "description", "description is required (1 to 300 characters)")
    end
    return true
end

local function check_schema_table(entry, meta, key)
    if type(meta[key]) ~= "table" or next(meta[key]) == nil then
        return bad(entry, key, key .. " is required and must be a JSON Schema")
    end
    return true
end

-- Every field of a frame output: name, type and nullable.
local function check_output_fields(entry, output)
    if not util.is_array(output.fields) or #output.fields == 0 then
        return bad(entry, "output.fields", "output.fields is required for the shape " .. tostring(output.shape))
    end
    local names = {}
    for i, f in ipairs(output.fields) do
        if type(f) ~= "table" or not nonempty_string(f.name) or names[f.name] then
            return bad(entry, "output.fields", "field " .. i .. " needs a name that no other field uses")
        end
        names[f.name] = true
        if not FIELD_TYPES[f.type] then
            return bad(entry, "output.fields", "field '" .. f.name .. "' has no valid type")
        end
        if type(f.nullable) ~= "boolean" then
            return bad(entry, "output.fields", "field '" .. f.name .. "' needs nullable: true or false")
        end
        if f.role ~= nil and type(f.role) ~= "string" then
            return bad(entry, "output.fields", "field '" .. f.name .. "' has a bad role")
        end
    end
    return true
end

local function check_example_args(entry, meta)
    local example = meta.example
    if type(example) ~= "table" then
        return bad(entry, "example", "example is required")
    end
    local args = example.args
    if args == nil then
        args = {}
    end
    if type(args) ~= "table" then
        return bad(entry, "example.args", "example.args must be an object")
    end
    local ok, why = shape.validates(meta.args_schema, args)
    if not ok then
        return bad(entry, "example.args", "example.args is not valid against args_schema (" .. tostring(why) .. ")")
    end
    return true
end

local function check_optional_flags(entry, meta)
    for _, key in ipairs({ "live_read", "catalog" }) do
        if meta[key] ~= nil and type(meta[key]) ~= "boolean" then
            return bad(entry, key, key .. " must be true or false")
        end
    end
    if meta.deadline_ms ~= nil and (type(meta.deadline_ms) ~= "number" or meta.deadline_ms < 1 or meta.deadline_ms % 1 ~= 0) then
        return bad(entry, "deadline_ms", "deadline_ms must be a positive whole number")
    end
    return true
end

-- A point has one of three forms: func; source with mapper and mapper_params; source with
-- mapping: open and rows_schema. The mapper's own parameters are checked by the mapper part.
function M.check_point_declaration(entry)
    local meta = type(entry) == "table" and entry.meta
    if type(meta) ~= "table" or meta.type ~= "kickside.dashboards.point" then
        return bad(entry, "type", "not a kickside.dashboards.point entry")
    end
    local ok, err = check_texts(entry, meta)
    if not ok then
        return nil, err
    end
    ok, err = check_schema_table(entry, meta, "args_schema")
    if not ok then
        return nil, err
    end
    ok, err = check_optional_flags(entry, meta)
    if not ok then
        return nil, err
    end

    if meta.source_arg ~= nil then
        local properties = meta.args_schema.properties
        if not nonempty_string(meta.source_arg) or type(properties) ~= "table" or properties[meta.source_arg] == nil then
            return bad(entry, "source_arg", "source_arg must name a property of args_schema")
        end
    end
    if meta.shared ~= nil and (type(meta.shared) ~= "boolean" or (meta.shared and not live_topic.version_of(meta))) then
        return bad(entry, "shared", "shared must be a boolean and true requires live.version")
    end

    local has_func = meta.func ~= nil
    local has_source = meta.source ~= nil
    local has_mapper = meta.mapper ~= nil
    local is_open = meta.mapping ~= nil
    if has_func then
        if has_source or has_mapper or is_open or not nonempty_string(meta.func) then
            return bad(entry, "func", "a point with func has no source, mapper or mapping")
        end
    elseif has_source then
        if not nonempty_string(meta.source) then
            return bad(entry, "source", "source must name a declared function")
        end
        if has_mapper == is_open then
            return bad(entry, "mapper", "a point with a source has either mapper and mapper_params, or mapping: open")
        end
        if has_mapper and (not nonempty_string(meta.mapper) or type(meta.mapper_params) ~= "table") then
            return bad(entry, "mapper_params", "mapper needs a mapper id and mapper_params")
        end
    else
        return bad(entry, "func", "a point needs func, or source with a mapper, or source with mapping: open")
    end

    if is_open then
        if meta.mapping ~= "open" then
            return bad(entry, "mapping", "mapping must be open")
        end
        if meta.output ~= nil then
            return bad(entry, "output", "an open point has no output; each page sets its own")
        end
        ok, err = check_schema_table(entry, meta, "rows_schema")
        if not ok then
            return nil, err
        end
        -- The same form rules as the mapper check: no combining keywords, and open columns only
        -- through a scalar-only additionalProperties on the row.
        local problem = mapper_call.rows_schema_problem(meta.rows_schema)
        if problem then
            return bad(entry, "rows_schema", problem)
        end
        ok, err = check_example_args(entry, meta)
        if not ok then
            return nil, err
        end
        local rows = meta.example.rows
        if type(rows) ~= "table" then
            return bad(entry, "example.rows", "example.rows is required")
        end
        local rok, why = shape.validates(meta.rows_schema, rows)
        if not rok then
            return bad(entry, "example.rows", "example.rows is not valid against rows_schema (" .. tostring(why) .. ")")
        end
        return true
    end

    -- func, or source with a mapper: an output and example data
    local output = meta.output
    if type(output) ~= "table" or not OUTPUT_SHAPES[output.shape] then
        return bad(entry, "output", "output.shape is required")
    end
    if FRAME_SHAPES[output.shape] then
        ok, err = check_output_fields(entry, output)
        if not ok then
            return nil, err
        end
    elseif output.shape == "schema" and type(output.schema) ~= "table" then
        return bad(entry, "output.schema", "output.schema is required for the shape schema")
    end
    ok, err = check_example_args(entry, meta)
    if not ok then
        return nil, err
    end
    if meta.example.data == nil then
        return bad(entry, "example.data", "example.data is required")
    end
    local state, serr = shape.check(output, meta.example.data)
    if not state then
        return bad(entry, "example.data", "example.data does not match output (" .. tostring(serr and serr.field) .. ")")
    end
    return true
end

-- An action: func, args_schema, tile_args (each a property of args_schema), result_schema and a permission.
-- tile_context, when present, is a boolean (section 6.1).
function M.check_action_declaration(entry)
    local meta = type(entry) == "table" and entry.meta
    if type(meta) ~= "table" or meta.type ~= "kickside.dashboards.action" then
        return bad(entry, "type", "not a kickside.dashboards.action entry")
    end
    local ok, err = check_texts(entry, meta)
    if not ok then
        return nil, err
    end
    if not nonempty_string(meta.func) then
        return bad(entry, "func", "func is required")
    end
    ok, err = check_schema_table(entry, meta, "args_schema")
    if not ok then
        return nil, err
    end
    ok, err = check_schema_table(entry, meta, "result_schema")
    if not ok then
        return nil, err
    end
    local perm = meta.permission
    if type(perm) ~= "table" or not nonempty_string(perm.action) or not nonempty_string(perm.resource) then
        return bad(entry, "permission", "permission needs an action and a resource")
    end
    if not util.is_array(meta.tile_args) then
        return bad(entry, "tile_args", "tile_args is required (a list, empty when the tile sends nothing)")
    end
    local props = type(meta.args_schema.properties) == "table" and meta.args_schema.properties or {}
    for _, name in ipairs(meta.tile_args) do
        if type(name) ~= "string" or props[name] == nil then
            return bad(entry, "tile_args", "tile_args names '" .. tostring(name) .. "', which is not a property of args_schema")
        end
    end
    for _, key in ipairs({ "sensitive_fields", "refreshes" }) do
        local list = meta[key]
        if list ~= nil then
            if not util.is_array(list) then
                return bad(entry, key, key .. " must be a list of names")
            end
            for _, name in ipairs(list) do
                if type(name) ~= "string" then
                    return bad(entry, key, key .. " must be a list of names")
                end
            end
        end
    end
    if meta.confirm ~= nil and type(meta.confirm) ~= "boolean" then
        return bad(entry, "confirm", "confirm must be true or false")
    end
    if meta.tile_context ~= nil and type(meta.tile_context) ~= "boolean" then
        return bad(entry, "tile_context", "tile_context must be true or false")
    end
    if meta.catalog ~= nil and type(meta.catalog) ~= "boolean" then
        return bad(entry, "catalog", "catalog must be true or false")
    end
    return true
end

-- Every point and action declaration in the registry, each with its result:
-- a list of { id, kind = "point" | "action", ok, error }, sorted by id.
function M.installed()
    local out = {}
    for _, spec in ipairs({
        { type = "kickside.dashboards.point", kind = "point", check = M.check_point_declaration },
        { type = "kickside.dashboards.action", kind = "action", check = M.check_action_declaration },
    }) do
        local entries = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = spec.type })
        for _, entry in ipairs(entries or {}) do
            local ok, err = spec.check(entry)
            out[#out + 1] = { id = entry.id, kind = spec.kind, ok = ok == true, error = err }
        end
    end
    table.sort(out, function(a, b)
        return a.id < b.id
    end)
    return out
end

return M
