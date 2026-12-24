-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The catalogue document (discovery contract section 2): the tiles, points, mappers and actions
-- that other modules declare, the board numbers, the build request format and the diagnostics.
-- Owner: WP3 (RC1).
--
--   catalogue.build()                 the whole document
--   catalogue.document({ kind, q })   the document with the parts of `kind` (a comma separated list)
--                                     and the entries that match `q`; nil plus a message for a bad kind
--
-- The document never holds a function id: not the `func` of a point, action or mapper, and not the
-- `source` of a point. Any signed-in user can read it.
local registry = require("registry")
local json = require("json")
local logger = require("logger")
local clock = require("clock")
local board = require("board")
local shape = require("shape")
local claims = require("claims")
local check_mappers = require("check_mappers")
local check_points = require("check_points")
local surfaces = require("surfaces")

local M = {}

M.SCHEMA = "kickside.dashboards.catalogue/v1"
M.BUILD_TOOL = "kickside.dashboards.agent:build_dashboard"
M.DOCS_NAMESPACE = "kickside.dashboards.docs"

M.PARTS = { "contracts", "board", "shapes", "tiles", "surfaces", "points", "mappers", "actions", "request_schema", "docs", "diagnostics" }

local LIST_PARTS = { tiles = true, surfaces = true, points = true, mappers = true, actions = true, docs = true }

local CONTRACTS = {
    tile = "kickside.dashboards:tile 1.0.0",
    data_point = "kickside.dashboards:data_point 1.0.0",
    live = "kickside.dashboards:live 1.0.0",
    mapper = "kickside.dashboards:mapper 1.0.0",
    frame = "kickside.dashboard_frame",
}

local SHAPES = {
    scalar = "One number: a frame with one row and a numeric field.",
    series = "Values over an ordered dimension such as time: a frame with an x field (date, time or number) and measures.",
    category = "Values by group: a frame with a string field and measures.",
    table = "Rows and columns: a frame of any fields, at most 1000 rows.",
    options = "A list of choices: a frame with a value field and an optional label field.",
    record = "One JSON object with named values.",
    schema = "Data in a tile's own format, described by a JSON Schema.",
    none = "No data.",
}

local function is_table(v)
    return type(v) == "table"
end

local function obj(t)
    if t == nil or next(t) == nil then
        return table.create(0, 1)
    end
    return t
end

-- A schema as the encoder needs it: each empty map stays an object.
local function schema_of(schema)
    if not is_table(schema) then
        return schema
    end
    return shape.schema_value(schema)
end

local function sorted_by(list, key)
    table.sort(list, function(a, b) return tostring(a[key]) < tostring(b[key]) end)
    return list
end

local function find(meta_type)
    local entries, err = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = meta_type })
    if err or not is_table(entries) then
        return {}
    end
    return entries
end

-- ── tiles ──────────────────────────────────────────────────────────────

local function tile_entry(claim)
    local d = claim.descriptor
    local inputs = {}
    for name, input in pairs(d.inputs) do
        local out = { shape = input.shape, required = input.required }
        if input.description ~= nil then
            out.description = input.description
        end
        if input.schema ~= nil then
            out.schema = schema_of(input.schema)
        end
        inputs[name] = out
    end
    local events = {}
    for name, schema in pairs(d.events) do
        events[name] = schema_of(schema)
    end
    local actions = {}
    for name, action in pairs(d.actions) do
        actions[name] = { description = action.description, args = schema_of(action.args) }
    end
    local default_data = {}
    for name, default in pairs(d.default_data) do
        default_data[name] = { point = default.point, args = obj(default.args) }
    end
    local examples = {}
    for name, example in pairs(d.examples) do
        examples[name] = example
    end
    local size = {
        fit = d.size.fit,
        width = { min = d.size.width.min, preferred = d.size.width.preferred, max = d.size.width.max },
        height = { min = d.size.height.min, preferred = d.size.height.preferred, max = d.size.height.max },
        full_width = d.size.full_width,
        size_classes = obj(d.size.size_classes),
    }
    local size_variants
    if d.size_variants then
        size_variants = {}
        for name, variant in pairs(d.size_variants) do
            size_variants[name] = claims.copy(variant)
            size_variants[name].size_classes = obj(variant.size_classes)
        end
    end
    local out = {
        tile = d.tile,
        tile_version = d.tile_version,
        tag = claim.tag,
        title = d.title,
        description = d.description,
        size_line = claim.size_line,
        inputs = obj(inputs),
        fields = obj(d.fields),
        options_schema = schema_of(d.options_schema),
        params = d.params,
        events = obj(events),
        actions = obj(actions),
        default_data = obj(default_data),
        default_actions = obj(d.default_actions),
        size = size,
        size_variants = size_variants,
        examples = obj(examples),
        draws_states = d.draws_states,
    }
    if claim.css then
        out.css = {}
        for _, key in ipairs({ "parts", "properties" }) do
            if claim.css[key] ~= nil then
                out.css[key] = obj(claim.css[key])
            end
        end
        out.css = obj(out.css)
    end
    if d.stream then
        out.stream = { input = d.stream.input, modes = d.stream.modes, max_rate_hz = d.stream.max_rate_hz }
    end
    if d.state_display then
        out.state_display = d.state_display
    end
    return out
end

-- The claims that the catalogue lists: the highest installed major of each tile, unless it is hidden.
local function listed_claims(scan)
    local out = {}
    local seen = {}
    for _, claim in ipairs(scan.claims) do
        if not seen[claim.tile] then
            seen[claim.tile] = true
            if claim.listed then
                out[#out + 1] = claim
            end
        end
    end
    return out
end

-- The custom properties that the listed tiles read, from their css blocks: each name once, sorted.
-- `source` is the same as for build (tests pass their own component entries).
function M.style_hooks(source)
    source = source or {}
    local scan = source.components and claims.load(source.components) or claims.scan()
    local seen, names = {}, {}
    for _, claim in ipairs(listed_claims(scan)) do
        for name in pairs(claim.css and claim.css.properties or {}) do
            if not seen[name] then
                seen[name] = true
                names[#names + 1] = name
            end
        end
    end
    table.sort(names)
    return names
end

-- ── declarations: points, mappers, actions ─────────────────────────────

local function catalogued(entry)
    return is_table(entry.meta) and entry.meta.catalog ~= false
end

local function text(v)
    return type(v) == "string" and v ~= ""
end

-- The merged output of a point: the declaration's `output`, with its `fields` from the
-- 0.0.1 form (`fields` beside `output`) when the output has none.
local function point_output(meta)
    if not is_table(meta.output) then
        return nil
    end
    local out = {}
    for k, v in pairs(meta.output) do
        out[k] = v
    end
    if out.fields == nil and is_table(meta.fields) then
        out.fields = meta.fields
    end
    if out.schema ~= nil then
        out.schema = schema_of(out.schema)
    end
    return out
end

-- The checks that other packages provide for the declarations they own:
--   check_mappers.validate_mapper(entry) and check_mappers.validate_point(entry)   (mapper package)
--   check_points.check_point_declaration(entry) and check_points.check_action_declaration(entry)   (WP2)
-- Each returns true, or nil plus a problem { field, reason } (or message), a list of them, or a text.
-- A hook calls a check only when its library has it, so this library runs with and without them. The
-- local rules below always apply as well, and a rejected entry appears only in the diagnostics.
M.mapper_checks = check_mappers
M.point_checks = check_points

-- The codes of a failed example run of a mapper (mapper_call). The message of such a failure can hold
-- the text of the mapper's own error, which the catalogue shows to any signed-in user, so the document
-- gets a fixed reason and the detail goes to the log.
local RUN_FAILURES = { mapping_failed = true, format_mismatch = true, source_error = true }
local RUN_FAILED_REASON = "the example run failed"

local function hook(checks, name, entry, bad, default_field)
    local check = checks[name]
    if type(check) ~= "function" then
        return
    end
    local ok, err = check(entry)
    if ok then
        return
    end
    local problems = err
    if type(err) ~= "table" or err.field ~= nil or err.reason ~= nil or err.message ~= nil then
        problems = { err }
    end
    if #problems == 0 then
        problems = { {} }
    end
    for _, p in ipairs(problems) do
        if type(p) == "table" and RUN_FAILURES[p.code] then
            logger:warn("dashboards: a declaration example failed in the catalogue", {
                entry = entry.id, code = p.code, field = p.field, detail = tostring(p.reason or p.message),
            })
            bad(tostring(p.field or default_field), RUN_FAILED_REASON)
        elseif type(p) == "table" then
            bad(tostring(p.field or default_field), tostring(p.reason or p.message or "is not valid"))
        else
            bad(default_field, tostring(p))
        end
    end
end

local function mapper_hook(name, entry, bad)
    hook(M.mapper_checks, name, entry, bad, "mapper")
end

-- The output shapes that a point can declare (data point contract section 2).
local OUTPUT_SHAPES = { scalar = true, series = true, category = true, table = true, options = true, record = true, schema = true }

local function read_point(entry, diagnose)
    local meta = entry.meta
    local count = 0
    local function bad(field, reason)
        count = count + 1
        diagnose(entry.id, field, reason)
    end
    if not text(meta.title) then
        bad("title", "is required")
    end
    if not is_table(meta.args_schema) or next(meta.args_schema) == nil then
        bad("args_schema", "is required")
    end
    local form
    if text(meta.func) and meta.source ~= nil then
        bad("source", "a point has func or source, not both")
    elseif text(meta.func) then
        form = "func"
    elseif meta.source ~= nil and meta.mapping == "open" then
        form = "open"
    elseif meta.source ~= nil and text(meta.mapper) then
        form = "mapped"
    else
        bad("func", "a point needs func, or source with mapper, or source with mapping: open")
    end
    if form == "open" then
        if not is_table(meta.rows_schema) then
            bad("rows_schema", "is required for an open point")
        end
    elseif form ~= nil and (not is_table(meta.output) or type(meta.output.shape) ~= "string") then
        bad("output", "is required: a shape and its fields")
    elseif form ~= nil and not OUTPUT_SHAPES[meta.output.shape] then
        bad("output.shape", "unknown shape '" .. tostring(meta.output.shape) .. "'")
    elseif form ~= nil and meta.output.shape == "schema" and not is_table(meta.output.schema) then
        bad("output.schema", "is required for shape schema")
    end
    if form ~= nil then
        local example = meta.example
        if not is_table(example) then
            bad("example", "is required")
        elseif form == "open" then
            if not is_table(example.rows) then
                bad("example.rows", "is required for an open point")
            end
        elseif not is_table(example.data) then
            bad("example.data", "is required")
        end
    end
    hook(M.point_checks, "check_point_declaration", entry, bad, "declaration")
    if form == "mapped" or form == "open" then
        mapper_hook("validate_point", entry, bad)
    end
    if count > 0 then
        return nil
    end
    local out = {
        id = entry.id,
        title = meta.title,
        description = meta.description or "",
        form = form,
        args_schema = schema_of(meta.args_schema),
    }
    if form ~= "open" then
        out.output = point_output(meta)
    else
        out.rows_schema = schema_of(meta.rows_schema)
    end
    if is_table(meta.example) then
        out.example = meta.example
        if is_table(meta.example.args) then
            out.example = {}
            for k, v in pairs(meta.example) do
                out.example[k] = v
            end
            out.example.args = obj(meta.example.args)
        end
    end
    if form == "mapped" then
        out.mapper = meta.mapper
        out.mapper_params = obj(meta.mapper_params)
    end
    if is_table(meta.live) then
        out.live = meta.live
    elseif meta.refresh_ms ~= nil or meta.live_topic ~= nil then
        out.live = {}
        out.live.refresh_ms = meta.refresh_ms
        if meta.live_topic ~= nil then
            out.live.signal = { topic = meta.live_topic }
        end
    end
    return out
end

local function read_mapper(entry, diagnose)
    local meta = entry.meta
    local count = 0
    local function bad(field, reason)
        count = count + 1
        diagnose(entry.id, field, reason)
    end
    if not text(meta.title) then
        bad("title", "is required")
    end
    if not text(meta.func) then
        bad("func", "is required")
    end
    if not is_table(meta.input_schema) then
        bad("input_schema", "is required")
    end
    if not is_table(meta.params_schema) then
        bad("params_schema", "is required")
    end
    if not is_table(meta.output) then
        bad("output", "is required")
    end
    if not is_table(meta.examples) or #meta.examples == 0 then
        bad("examples", "at least one example is required")
    end
    mapper_hook("validate_mapper", entry, bad)
    if count > 0 then
        return nil
    end
    local out = {
        id = entry.id,
        title = meta.title,
        description = meta.description or "",
        input_schema = schema_of(meta.input_schema),
        params_schema = schema_of(meta.params_schema),
        output = meta.output,
        examples = meta.examples,
    }
    if meta.max_input_rows ~= nil then
        out.max_input_rows = meta.max_input_rows
    end
    if meta.needs_all_rows == true then
        out.needs_all_rows = true
    end
    return out
end

local function read_action(entry, diagnose)
    local meta = entry.meta
    local count = 0
    local function bad(field, reason)
        count = count + 1
        diagnose(entry.id, field, reason)
    end
    if not text(meta.title) then
        bad("title", "is required")
    end
    if not text(meta.func) then
        bad("func", "is required")
    end
    if not is_table(meta.args_schema) or next(meta.args_schema) == nil then
        bad("args_schema", "is required")
    end
    if not is_table(meta.permission) then
        bad("permission", "is required")
    elseif not text(meta.permission.action) or not text(meta.permission.resource) then
        bad("permission", "needs an action and a resource")
    end
    if not is_table(meta.result_schema) then
        bad("result_schema", "is required")
    end
    hook(M.point_checks, "check_action_declaration", entry, bad, "declaration")
    local props = is_table(meta.args_schema) and is_table(meta.args_schema.properties) and meta.args_schema.properties or {}
    for _, name in ipairs(is_table(meta.tile_args) and meta.tile_args or {}) do
        if props[name] == nil then
            bad("tile_args", "'" .. tostring(name) .. "' is not a property of args_schema")
        end
    end
    if count > 0 then
        return nil
    end
    return {
        id = entry.id,
        title = meta.title,
        description = meta.description or "",
        args_schema = schema_of(meta.args_schema),
        tile_args = is_table(meta.tile_args) and meta.tile_args or {},
        result_schema = schema_of(meta.result_schema),
        confirm = meta.confirm == true,
    }
end

local function read_declarations(entries, reader, diagnostics)
    local out = {}
    for _, entry in ipairs(entries) do
        if catalogued(entry) then
            local item = reader(entry, function(id, field, reason)
                diagnostics[#diagnostics + 1] = { entry = id, field = field, reason = reason }
            end)
            if item then
                out[#out + 1] = item
            end
        end
    end
    return sorted_by(out, "id")
end

-- ── the build request format ───────────────────────────────────────────

local function request_schema()
    local entry = registry.get(M.BUILD_TOOL)
    local raw = entry and is_table(entry.meta) and entry.meta.input_schema or nil
    if type(raw) == "string" then
        local decoded = json.decode(raw)
        if is_table(decoded) then
            return decoded
        end
    elseif is_table(raw) then
        return raw
    end
    return { type = "object" }
end

local function documents(entries)
    local out = {}
    for _, entry in ipairs(entries) do
        if type(entry.id) == "string" and entry.id:sub(1, #M.DOCS_NAMESPACE + 1) == M.DOCS_NAMESPACE .. ":" then
            local data = is_table(entry.data) and entry.data or {}
            local meta = is_table(entry.meta) and entry.meta or {}
            out[#out + 1] = {
                id = entry.id,
                title = data.title or meta.title or entry.id,
                path = data.path or meta.path or "",
            }
        end
    end
    return sorted_by(out, "id")
end

-- ── the document ───────────────────────────────────────────────────────

-- `source` (optional, for tests) holds the entries to read instead of the registry's:
-- { components, surfaces, points, mappers, actions, docs }, each a list of registry entries.
function M.build(source)
    source = source or {}
    local scan = source.components and claims.load(source.components) or claims.scan()
    local diagnostics = {}

    -- Tiles: the claim of the highest installed major of each tile, unless it is hidden.
    local tiles = {}
    for _, claim in ipairs(listed_claims(scan)) do
        tiles[#tiles + 1] = tile_entry(claim)
    end
    sorted_by(tiles, "tile")
    local hidden = {}
    for _, entry in ipairs(source.components or find("view.component")) do
        if is_table(entry.meta) and entry.meta.catalog == false then
            hidden[entry.id] = true
        end
    end
    for _, d in ipairs(scan.diagnostics) do
        if not hidden[d.entry] then
            diagnostics[#diagnostics + 1] = { entry = d.entry, field = d.field, reason = d.reason }
        end
    end

    -- Surface types: the valid records, sorted card, plain, then by name. A record with a wrong field,
    -- a name that two records declare, or a core name on a host record is only a diagnostic.
    local surface_list, surface_problems = surfaces.read(source.surfaces or find(surfaces.META_TYPE))
    for _, problem in ipairs(surface_problems) do
        diagnostics[#diagnostics + 1] = problem
    end

    local points = read_declarations(source.points or find("kickside.dashboards.point"), read_point, diagnostics)
    local mappers = read_declarations(source.mappers or find("kickside.dashboards.mapper"), read_mapper, diagnostics)
    local actions = read_declarations(source.actions or find("kickside.dashboards.action"), read_action, diagnostics)
    table.sort(diagnostics, function(a, b)
        if a.entry ~= b.entry then
            return tostring(a.entry) < tostring(b.entry)
        end
        return tostring(a.field) < tostring(b.field)
    end)
    -- The same field of an entry, reported by a local rule and by a hook, is one diagnostic.
    local unique = {}
    for _, item in ipairs(diagnostics) do
        local last = unique[#unique]
        if not (last and last.entry == item.entry and last.field == item.field) then
            unique[#unique + 1] = item
        end
    end
    diagnostics = unique

    return {
        schema = M.SCHEMA,
        generated_at = clock.iso(clock.now()),
        contracts = CONTRACTS,
        board = {
            widths = { default = 0, md = board.WIDTHS.md, lg = board.WIDTHS.lg, xl = board.WIDTHS.xl },
            frame = { x = board.FRAME_X, y = board.FRAME_Y, padding = board.FRAME_PADDING },
        },
        shapes = SHAPES,
        tiles = tiles,
        surfaces = surface_list,
        points = points,
        mappers = mappers,
        actions = actions,
        request_schema = request_schema(),
        docs = documents(source.docs or find("wippy.documentation.page")),
        diagnostics = diagnostics,
    }
end

local function matches(item, needle)
    return tostring(item.title or ""):lower():find(needle, 1, true) ~= nil
        or tostring(item.description or ""):lower():find(needle, 1, true) ~= nil
end

-- Returns the document, restricted by opts.kind (a comma separated list of parts, or a list) and
-- opts.q (a text that the title or description of a listed entry contains). Returns nil plus a
-- message when a kind is not a part of the document.
function M.document(opts)
    opts = opts or {}
    local doc = M.build(opts.source)
    local kinds = {}
    local wanted = opts.kind
    if type(wanted) == "string" then
        for name in wanted:gmatch("[^,%s]+") do
            kinds[#kinds + 1] = name
        end
    elseif is_table(wanted) then
        kinds = wanted
    end
    local known = {}
    for _, name in ipairs(M.PARTS) do
        known[name] = true
    end
    for _, name in ipairs(kinds) do
        if not known[name] then
            return nil, "unknown kind '" .. tostring(name) .. "' (use " .. table.concat(M.PARTS, ", ") .. ")"
        end
    end
    local needle = type(opts.q) == "string" and opts.q ~= "" and opts.q:lower() or nil
    local out = { schema = doc.schema, generated_at = doc.generated_at }
    local keep = {}
    for _, name in ipairs(#kinds > 0 and kinds or M.PARTS) do
        keep[name] = true
    end
    for _, name in ipairs(M.PARTS) do
        if keep[name] then
            local part = doc[name]
            if needle and LIST_PARTS[name] then
                local filtered = {}
                for _, item in ipairs(part) do
                    if matches(item, needle) then
                        filtered[#filtered + 1] = item
                    end
                end
                part = filtered
            end
            out[name] = part
        end
    end
    return out
end

return M
