-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Mapper checks (mapper contract). Owner: WP7 (RC1).
--
--   validate_data_entry(name, entry, decl, spec) checks one data entry of a page spec.
--   validate_mapper(entry)                       checks a mapper declaration and runs its examples.
--   validate_point(entry)                        checks the mapper parts of a point declaration
--                                                (source with mapper, or source with mapping: open).
-- Each returns true, or nil plus { code, message }.
--
-- Codes: mapper_not_allowed (a mapper or output on a point that is not open), invalid_mapper
-- (not { ref, params }, or code instead of a mapper id), undeclared_mapper, invalid_mapper_params,
-- invalid_output (the page's output is not a valid output), invalid_declaration (a mapper or point
-- declaration is wrong), and the codes of mapper_call for a failed example run (mapping_failed,
-- format_mismatch). No mapping code lives here: the checks call the declared mapper.
local shape = require("shape")
local mapper_call = require("mapper_call")
local util = require("check_util")

local M = {}

local fail, is_table = util.fail, util.is_table
local is_list = mapper_call.is_list

M.IMPLEMENTS = "kickside.dashboards:mapper"

local FRAME_SHAPES = { scalar = true, series = true, category = true, table = true, options = true }
local FIELD_TYPES = { time = true, date = true, number = true, decimal = true, string = true, boolean = true }
-- A registry id: namespace and name. Text with spaces, quotes, brackets or line breaks is code.
local ID_PATTERN = "^[%w_.%-]+:[%w_.%-]+$"
-- Keys that would carry mapping code. Mapping code written by agents comes later.
local CODE_KEYS = { lua = true, code = true, source = true, func = true, script = true, body = true, expr = true }

local function same(a, b)
    if type(a) ~= type(b) then
        return false
    end
    if type(a) ~= "table" then
        return a == b
    end
    for k, v in pairs(a) do
        if not same(v, b[k]) then
            return false
        end
    end
    for k in pairs(b) do
        if a[k] == nil then
            return false
        end
    end
    return true
end

local function string_value(v)
    return type(v) == "string" and v ~= ""
end

-- The same error with a place in front of the message.
local function located(where, err)
    return nil, { code = err.code, message = where .. ": " .. tostring(err.message), field = err.field }
end

-- ── the output a page asks for ───────────────────────────────────────

-- { shape, fields } (or { shape = "schema", schema } or { shape = "record" }).
local function check_output(output, where)
    if not is_table(output) then
        return fail("invalid_output", where .. ": output must be an object with a shape and its fields")
    end
    local kind = output.shape
    if FRAME_SHAPES[kind] then
        if not is_list(output.fields) or #output.fields == 0 then
            return fail("invalid_output", where .. ": output.fields must list the fields of the " .. kind .. " frame")
        end
        local names = {}
        for _, f in ipairs(output.fields) do
            if not is_table(f) or not string_value(f.name) or names[f.name] or not FIELD_TYPES[f.type] then
                return fail("invalid_output", where .. ": every output field needs a unique name and a type of number, decimal, string, date, time or boolean")
            end
            names[f.name] = true
            if (f.nullable ~= nil and type(f.nullable) ~= "boolean") or (f.additive ~= nil and type(f.additive) ~= "boolean") then
                return fail("invalid_output", where .. ": nullable and additive of field '" .. f.name .. "' must be true or false")
            end
        end
    elseif kind == "schema" then
        if not is_table(output.schema) then
            return fail("invalid_output", where .. ": output of shape schema needs a schema")
        end
    elseif kind ~= "record" then
        return fail("invalid_output", where .. ": output.shape must be scalar, series, category, table, options, record or schema")
    end
    return true
end

-- ── a declared mapper and its parameters ─────────────────────────────

-- Finds the mapper and checks the parameters against its params_schema.
local function check_mapper_use(ref, params, where)
    local mapper, why = mapper_call.mapper_decl(ref)
    if not mapper then
        return fail("undeclared_mapper", where .. ": " .. tostring(why))
    end
    if params ~= nil and not is_table(params) then
        return fail("invalid_mapper_params", where .. ": mapper parameters must be an object")
    end
    local ok, err = mapper_call.check_params(mapper, params or {})
    if not ok then
        return fail("invalid_mapper_params", where .. ": " .. err.message)
    end
    return mapper
end

-- ── a page's data entry ──────────────────────────────────────────────

-- name: the page-local point name; entry: its data entry in the page spec;
-- decl: the declaration entry of the point (a registry entry); spec: the page spec (optional,
-- for its time zone; UTC otherwise).
function M.validate_data_entry(name, entry, decl, spec)
    local where = "data point '" .. tostring(name) .. "'"
    local meta = is_table(decl) and is_table(decl.meta) and decl.meta or {}
    entry = is_table(entry) and entry or {}
    local open = meta.mapping == "open"

    if not open then
        if entry.mapper ~= nil or entry.output ~= nil then
            return fail("mapper_not_allowed", where .. " does not accept a mapper or an output: only a point declared with mapping: open does")
        end
        -- A declared mapper must exist, or every read of the page would fail.
        if string_value(meta.mapper) then
            local used, err = check_mapper_use(meta.mapper, meta.mapper_params, where .. " (its declared mapper)")
            if not used then
                return nil, err
            end
        end
        return true
    end

    local given = entry.mapper
    if given == nil or entry.output == nil then
        return fail("invalid_mapper", where .. " is an open point: the page must give a mapper { ref, params } together with an output")
    end
    if not is_table(given) then
        return fail("invalid_mapper", where .. ": mapper must be { ref, params } with the id of a declared mapper; mapping code is not accepted")
    end
    for key in pairs(given) do
        if key ~= "ref" and key ~= "params" then
            local text = CODE_KEYS[key] and "mapper holds code (" .. key .. "); mapping code is not accepted, name a declared mapper" or "mapper has an unknown key '" .. tostring(key) .. "'"
            return fail("invalid_mapper", where .. ": " .. text)
        end
    end
    if type(given.ref) ~= "string" or not given.ref:match(ID_PATTERN) then
        return fail("invalid_mapper", where .. ": mapper.ref must be the id of a declared mapper, such as ns:name; mapping code is not accepted")
    end
    local mapper, uerr = check_mapper_use(given.ref, given.params, where)
    if not mapper then
        return nil, uerr
    end
    local ook, oerr = check_output(entry.output, where)
    if not ook then
        return nil, oerr
    end

    -- Projection reads only plain properties and items: a rows_schema that combines schemas cannot be projected.
    local combined = mapper_call.rows_schema_problem(meta.rows_schema)
    if combined then
        return fail("invalid_declaration", where .. ": " .. combined)
    end
    -- Run the mapper as the viewer will meet it, and check what comes out against the page's output. A mapper
    -- that cannot serve the combination (for example a sum over a field that is not additive) refuses here,
    -- through context.output.
    local example = is_table(meta.example) and meta.example or {}
    -- Open columns depend on the target. An empty input lets the mapper check the page's
    -- output without using example columns to stand in for the target.
    local rows = {}
    if not mapper_call.has_open_columns(meta) then
        if not is_list(example.rows) then
            return fail("invalid_declaration", where .. ": the open point declares no example.rows to check the mapping against")
        end
        rows = mapper_call.project(meta, example.rows)
    end
    local time_zone = is_table(spec) and string_value(spec.time_zone) and spec.time_zone or "UTC"
    local data, rerr = mapper_call.run_entry(mapper, given.params, rows, is_table(example.args) and example.args or {}, {
        time_zone = time_zone,
        output = entry.output,
    })
    if data == nil then
        return located(where, rerr)
    end
    return true
end

-- ── a mapper declaration ─────────────────────────────────────────────

-- entry: a registry entry of type kickside.dashboards.mapper. Checks the required fields and runs
-- every example: each must give exactly its stated output.
function M.validate_mapper(entry)
    if not is_table(entry) or not is_table(entry.meta) then
        return fail("invalid_declaration", "a mapper declaration is a registry entry with meta")
    end
    local meta = entry.meta
    local where = "mapper " .. tostring(entry.id)
    if meta.type ~= mapper_call.MAPPER_TYPE then
        return fail("invalid_declaration", where .. ": meta.type must be " .. mapper_call.MAPPER_TYPE)
    end
    if meta.implements ~= M.IMPLEMENTS then
        return fail("invalid_declaration", where .. ": meta.implements must be " .. M.IMPLEMENTS)
    end
    for _, key in ipairs({ "title", "description" }) do
        if not string_value(meta[key]) then
            return fail("invalid_declaration", where .. ": " .. key .. " is required")
        end
    end
    if not string_value(meta.func) or not meta.func:match(ID_PATTERN) then
        return fail("invalid_declaration", where .. ": func must be the id of a declared function")
    end
    for _, key in ipairs({ "input_schema", "params_schema" }) do
        if not is_table(meta[key]) or next(meta[key]) == nil then
            return fail("invalid_declaration", where .. ": " .. key .. " is required (a JSON Schema)")
        end
    end
    local output = meta.output
    if not is_table(output) or not (output.format == mapper_call.FRAME or is_table(output.schema)) then
        return fail("invalid_declaration", where .. ": output needs format " .. mapper_call.FRAME .. " or a schema")
    end
    if meta.max_input_rows ~= nil and (type(meta.max_input_rows) ~= "number" or meta.max_input_rows < 1 or meta.max_input_rows % 1 ~= 0) then
        return fail("invalid_declaration", where .. ": max_input_rows must be a positive integer")
    end
    if meta.needs_all_rows ~= nil and type(meta.needs_all_rows) ~= "boolean" then
        return fail("invalid_declaration", where .. ": needs_all_rows must be true or false")
    end
    if not is_list(meta.examples) or #meta.examples == 0 then
        return fail("invalid_declaration", where .. ": at least one example is required")
    end

    for i, ex in ipairs(meta.examples) do
        local at = where .. ", example " .. i
        if not is_table(ex) or not is_list(ex.input) or ex.output == nil then
            return fail("invalid_declaration", at .. ": an example needs input and the exact output")
        end
        local context = is_table(ex.context) and ex.context or {}
        local data, err = mapper_call.run_entry(entry, ex.params or {}, ex.input, is_table(ex.args) and ex.args or {}, {
            time_zone = context.time_zone,
            output = context.output,
        })
        if data == nil then
            return located(at, err)
        end
        if not same(data, ex.output) then
            return fail("mapping_failed", at .. ": the mapper's output differs from the stated output")
        end
    end
    return true
end

-- ── a point declaration ──────────────────────────────────────────────

-- entry: a registry entry of type kickside.dashboards.point. Checks the parts that concern
-- mappers; the generic checks of a point (args_schema, example.args, example.data against
-- output) belong to check_points.
function M.validate_point(entry)
    if not is_table(entry) or not is_table(entry.meta) then
        return fail("invalid_declaration", "a point declaration is a registry entry with meta")
    end
    local meta = entry.meta
    local where = "point " .. tostring(entry.id)
    local has_mapper = meta.mapper ~= nil or meta.mapper_params ~= nil
    local open = meta.mapping ~= nil

    if not has_mapper and not open then
        return true
    end
    if not string_value(meta.source) then
        return fail("invalid_declaration", where .. ": a point with a mapper or with mapping: open needs a source function")
    end
    if meta.func ~= nil then
        return fail("invalid_declaration", where .. ": a point has either func, or source with mapper, or source with mapping: open")
    end

    if open then
        if meta.mapping ~= "open" or has_mapper then
            return fail("invalid_declaration", where .. ": mapping must be open, and an open point has no mapper of its own")
        end
        if meta.output ~= nil then
            return fail("invalid_declaration", where .. ": an open point has no output; each page sets its own")
        end
        local schema = meta.rows_schema
        -- A row lists its columns in properties, or opens them with a scalar-only additionalProperties.
        local row = is_table(schema) and schema.items
        if not is_table(row) or not (is_table(row.properties) or mapper_call.has_open_columns(meta)) then
            return fail("invalid_declaration", where .. ": an open point needs a rows_schema: a list of objects with properties or open columns")
        end
        local combined = mapper_call.rows_schema_problem(schema)
        if combined then
            return fail("invalid_declaration", where .. ": " .. combined)
        end
        local example = meta.example
        if not is_table(example) or not is_list(example.rows) then
            return fail("invalid_declaration", where .. ": an open point needs example.rows")
        end
        local ok, why, msg = mapper_call.validate(schema, example.rows)
        if not ok then
            return fail("invalid_declaration", where .. ": example.rows do not match rows_schema (" .. tostring(msg or why) .. ")")
        end
        if is_table(example.args) then
            local aok, awhy = shape.validates(meta.args_schema, example.args)
            if not aok then
                return fail("invalid_declaration", where .. ": example.args do not match args_schema (" .. tostring(awhy) .. ")")
            end
        end
        return true
    end

    if not string_value(meta.mapper) then
        return fail("invalid_declaration", where .. ": mapper must be the id of a declared mapper")
    end
    local used, err = check_mapper_use(meta.mapper, meta.mapper_params, where)
    if not used then
        return nil, err
    end
    return true
end

return M
