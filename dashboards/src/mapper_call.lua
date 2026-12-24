-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Calls a mapper and resolves a point that has a `source` (mapper contract).
-- Owner: WP7 (RC1).
--
-- This file holds no mapping code. It finds a declared mapper (a registry entry of
-- type kickside.dashboards.mapper), checks what goes in, calls the mapper's function and
-- checks what comes out (mapper contract section 3).
--
--   run(mapper_ref, params, rows, args, context) -> data, or nil + { code, message }
--   resolve(point_decl, page_entry, args, context) -> data, nil, { source_rows }, or nil + { code, message }
--   source_rows(point_decl, args, context)         -> rows, nil, { meta? }, or nil + { code, message }; a slow-work reply comes back as reply, nil, { computing = true }
--   A source may return the $meta envelope (point_meta); its meta comes back in the info table.
--
-- Error codes: source_error (the source failed or did not return rows), mapping_failed
-- (the mapper is missing, its parameters or input are refused, or its function failed) and
-- format_mismatch (its output is outside its own `output` or outside the consumer's format;
-- the error also carries `field`). The message is kept for the log, for publish and for
-- preview; the read path never sends it to a viewer.
-- A source_error also carries `sentence` when the source refused a wrong query with the sentence that
-- source_sentence.lua allows. Only the preview shows it. resolve_point does not copy it into a read.
--
-- context: { time_zone, output, operation, page_id, point, point_id, spec }.
--   run passes time_zone and output to the mapper as context.time_zone and context.output;
--   resolve takes time_zone from spec.time_zone (UTC when the page sets none) and output
--   from the point's declaration (a declared mapper) or from the page's data entry
--   (an open point).
-- An empty cell is the marker { ["$null"] = true }; every schema check here reads it as JSON null.
local json = require("json")
local registry = require("registry")
local module_call = require("module_call")
local shape = require("shape")
local point_meta = require("point_meta")
local source_sentence = require("source_sentence")

local M = {}

M.MAPPER_TYPE = "kickside.dashboards.mapper"
M.FRAME = "kickside.dashboard_frame"
M.DEFAULT_MAX_INPUT_ROWS = 10000

local FIELD_TYPES = { time = true, date = true, number = true, decimal = true, string = true, boolean = true }
-- Keys of a declared output field that a frame's field must carry with the same value.
local FIELD_KEYS = { "name", "type", "role", "unit", "additive", "nullable" }

-- Text that takes the place of an empty-cell marker while a value is encoded, so that
-- the JSON text can carry a real null (the runtime's encoder cannot write one itself).
local NULL_TEXT = "dash_null_marker_3f9a1c7e"

local function fail(code, message, field)
    local err = { code = code, message = message }
    if field ~= nil then
        err.field = field
    end
    return nil, err
end

-- A cell is empty when it is a table with exactly one key, "$null", set to true.
local function is_marker(v)
    if type(v) ~= "table" or v["$null"] ~= true then
        return false
    end
    local first = next(v)
    return first == "$null" and next(v, first) == nil
end
M.is_marker = is_marker

-- A Lua list (also an empty one): keys 1..n and nothing else.
local function is_list(t)
    if type(t) ~= "table" then
        return false
    end
    local n = 0
    for k in pairs(t) do
        if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
            return false
        end
        n = n + 1
    end
    for i = 1, n do
        if t[i] == nil then
            return false
        end
    end
    return true
end
M.is_list = is_list

-- A copy of the value in which every marker is NULL_TEXT. state.n counts them.
local function mark(value, state, depth)
    if type(value) ~= "table" or depth > 64 then
        return value
    end
    if is_marker(value) then
        state.n = state.n + 1
        return NULL_TEXT
    end
    local out = {}
    for k, v in pairs(value) do
        out[k] = mark(v, state, depth + 1)
    end
    return out
end

-- Validates a Lua value against a JSON Schema, with markers read as null.
-- Returns true, or false plus "data" (cannot be encoded) or "schema", and a message.
function M.validate(schema, data)
    if type(schema) ~= "table" then
        return false, "schema", "no schema"
    end
    local state = { n = 0 }
    local conformed = shape.conform(schema, mark(data, state, 1))
    local text, eerr = json.encode(conformed)
    if eerr or type(text) ~= "string" then
        return false, "data", tostring(eerr)
    end
    local found
    text, found = text:gsub('"' .. NULL_TEXT .. '"', "null")
    if found ~= state.n then
        -- A cell holds the stand-in text of a marker: do not guess which is which.
        return false, "data", "a value cannot be told from an empty-cell marker"
    end
    local ok, verr = json.validate_string(shape.schema_value(schema), text)
    if not ok then
        return false, "schema", tostring(verr)
    end
    return true
end

-- ── the mapper declaration ───────────────────────────────────────────

-- The registry entry of a declared mapper, or nil plus the reason. This is the light
-- check that each read makes; check_mappers.validate_mapper runs the examples.
function M.mapper_decl(id)
    if type(id) ~= "string" or id == "" then
        return nil, "no mapper id"
    end
    local entry, err = registry.get(id)
    if err or type(entry) ~= "table" or type(entry.meta) ~= "table" or entry.meta.type ~= M.MAPPER_TYPE then
        return nil, "'" .. id .. "' is not a declared mapper"
    end
    local meta = entry.meta
    if type(meta.func) ~= "string" or meta.func == "" or type(meta.params_schema) ~= "table"
        or type(meta.input_schema) ~= "table" or type(meta.output) ~= "table" then
        return nil, "the declaration of mapper '" .. id .. "' is incomplete"
    end
    return entry
end

function M.max_input_rows(mapper)
    local n = mapper.meta.max_input_rows
    if type(n) == "number" and n >= 1 and n % 1 == 0 then
        return n
    end
    return M.DEFAULT_MAX_INPUT_ROWS
end

-- Checks parameters against the mapper's params_schema. Returns true, or nil plus an error.
function M.check_params(mapper, params)
    local ok, _, why = shape.validates(mapper.meta.params_schema, params or {})
    if not ok then
        return fail("mapping_failed", "the parameters do not match the params_schema of mapper '" .. tostring(mapper.id) .. "': " .. tostring(why))
    end
    return true
end

-- ── output checks ────────────────────────────────────────────────────

local function cell_ok(ftype, v)
    if ftype == "number" then
        return type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge
    elseif ftype == "decimal" then
        return type(v) == "string" and v:match("^%-?%d+%.?%d*$") ~= nil
    elseif ftype == "boolean" then
        return type(v) == "boolean"
    end
    return type(v) == "string"
end

-- Is the data a table frame (data point contract section 5)? Returns nil when it is,
-- else the part that is wrong: a field name, or "schema", "fields" or "rows".
function M.frame_problem(data)
    if type(data) ~= "table" or data.schema ~= M.FRAME then
        return "schema"
    end
    local fields, rows = data.fields, data.rows
    if not is_list(fields) or #fields == 0 then
        return "fields"
    end
    local names = {}
    for _, f in ipairs(fields) do
        if type(f) ~= "table" or type(f.name) ~= "string" or f.name == "" or names[f.name] then
            return "fields"
        end
        names[f.name] = true
        if not FIELD_TYPES[f.type] or type(f.nullable) ~= "boolean" then
            return f.name
        end
    end
    if not is_list(rows) then
        return "rows"
    end
    for _, row in ipairs(rows) do
        if not is_list(row) or #row ~= #fields then
            return "rows"
        end
        for c, f in ipairs(fields) do
            local v = row[c]
            if is_marker(v) then
                if not f.nullable then
                    return f.name
                end
            elseif not cell_ok(f.type, v) then
                return f.name
            end
        end
    end
    return nil
end

-- A frame's fields must be the fields that the consumer declared: the same name and type,
-- and every other key the consumer set (role, unit, additive, nullable), in the same order.
local function fields_problem(declared, data)
    if not is_list(declared) or #declared == 0 or type(data) ~= "table" or data.schema ~= M.FRAME or not is_list(data.fields) then
        return nil
    end
    if #declared ~= #data.fields then
        return "fields"
    end
    for i, want in ipairs(declared) do
        local got = data.fields[i]
        for _, key in ipairs(FIELD_KEYS) do
            if type(want) == "table" and want[key] ~= nil and want[key] ~= got[key] then
                return type(want.name) == "string" and want.name or "fields"
            end
        end
    end
    return nil
end

-- The data against the mapper's own `output`.
local function check_own_output(mapper, data)
    local output = mapper.meta.output
    if output.format == M.FRAME then
        local bad = M.frame_problem(data)
        if bad then
            return fail("format_mismatch", "the output of mapper '" .. tostring(mapper.id) .. "' is not a table frame (" .. bad .. ")", bad)
        end
        return true
    end
    if type(output.schema) == "table" then
        local ok, why, msg = M.validate(output.schema, data)
        if not ok then
            return fail("format_mismatch", "the output of mapper '" .. tostring(mapper.id) .. "' does not match its output schema (" .. tostring(msg or why) .. ")", why)
        end
        return true
    end
    return fail("mapping_failed", "mapper '" .. tostring(mapper.id) .. "' declares no usable output")
end

-- The data against the consumer's format: the shape rules of the data point contract,
-- and the fields the consumer declared. Returns true, or nil plus an error.
function M.check_consumer(output, data)
    if type(output) ~= "table" then
        return true
    end
    local state, serr = shape.check(output, data)
    if not state then
        local field = type(serr) == "table" and serr.field or "data"
        return fail("format_mismatch", "the mapped data does not match the output (" .. tostring(field) .. ")", field)
    end
    local bad = fields_problem(output.fields, data)
    if bad then
        return fail("format_mismatch", "the fields of the mapped data differ from the declared output fields (" .. bad .. ")", bad)
    end
    return true
end

-- ── run ──────────────────────────────────────────────────────────────

-- Runs the mapper that a registry entry declares. run() finds the entry by its id;
-- check_mappers.validate_mapper passes an entry that it is checking.
function M.run_entry(mapper, params, rows, args, context)
    context = type(context) == "table" and context or {}
    if params == nil then
        params = {}
    end

    local ok, perr = M.check_params(mapper, params)
    if not ok then
        return nil, perr
    end
    if not is_list(rows) then
        return fail("mapping_failed", "the input of mapper '" .. tostring(mapper.id) .. "' is not a list of rows")
    end
    local max = M.max_input_rows(mapper)
    if #rows > max then
        return fail("mapping_failed", "mapper '" .. tostring(mapper.id) .. "' takes at most " .. max .. " input rows, got " .. #rows)
    end
    local iok, ireason, imsg = M.validate(mapper.meta.input_schema, rows)
    if not iok then
        return fail("mapping_failed", "the input does not match the input_schema of mapper '" .. tostring(mapper.id) .. "' (" .. tostring(imsg or ireason) .. ")")
    end

    local call_context = { time_zone = context.time_zone or "UTC" }
    if context.output ~= nil then
        call_context.output = context.output
    end
    local data, ferr = module_call.call(mapper.meta.func, {
        rows = rows,
        params = params,
        args = args or {},
        context = call_context,
    })
    if ferr ~= nil then
        return fail("mapping_failed", tostring(ferr))
    end
    if data == nil then
        return fail("mapping_failed", "mapper '" .. tostring(mapper.id) .. "' returned nothing")
    end

    local own_ok, own_err = check_own_output(mapper, data)
    if not own_ok then
        return nil, own_err
    end
    local cons_ok, cons_err = M.check_consumer(context.output, data)
    if not cons_ok then
        return nil, cons_err
    end
    return data
end

function M.run(mapper_ref, params, rows, args, context)
    local mapper, why = M.mapper_decl(mapper_ref)
    if not mapper then
        return fail("mapping_failed", why)
    end
    return M.run_entry(mapper, params, rows, args, context)
end

-- ── source rows and resolve ──────────────────────────────────────────

local MAX_PROJECT_DEPTH = 16

-- Projection reads only plain `properties` and `items` (or `prefixItems`). A rows_schema that
-- declares a field through $ref, allOf, anyOf, oneOf or not cannot be projected safely, so a
-- declaration that uses one anywhere is refused (check_mappers.validate_point, and the publish
-- check of an open point). Without this check such a field would be dropped as undeclared.
local COMBINING = { ["$ref"] = true, allOf = true, anyOf = true, oneOf = true, ["not"] = true }
-- Keys whose value is one schema, a list of schemas or a map of name to schema.
local SCHEMA_ONE = { items = true, additionalProperties = true, contains = true, propertyNames = true, unevaluatedItems = true, unevaluatedProperties = true }
local SCHEMA_MAPS = { properties = true, patternProperties = true, ["$defs"] = true, definitions = true }

local function combining_at(schema, path, depth)
    if type(schema) ~= "table" or depth > 32 then
        return nil
    end
    for key, value in pairs(schema) do
        if COMBINING[key] then
            return path .. "." .. key
        end
        if type(value) == "table" then
            if SCHEMA_MAPS[key] then
                for name, sub in pairs(value) do
                    local found = combining_at(sub, path .. "." .. key .. "." .. tostring(name), depth + 1)
                    if found then
                        return found
                    end
                end
            elseif SCHEMA_ONE[key] or key == "prefixItems" then
                if is_list(value) then
                    for i, sub in ipairs(value) do
                        local found = combining_at(sub, path .. "." .. key .. "[" .. i .. "]", depth + 1)
                        if found then
                            return found
                        end
                    end
                else
                    local found = combining_at(value, path .. "." .. key, depth + 1)
                    if found then
                        return found
                    end
                end
            end
        end
    end
    return nil
end

local SCALAR_TYPES = { string = true, number = true, integer = true, boolean = true, ["null"] = true }

-- True when `extra` (an additionalProperties value) is a schema whose `type` lists only scalar
-- types, as a string or a non-empty list. Only then does a row item have open columns.
local function scalar_only(extra)
    if type(extra) ~= "table" then
        return false
    end
    local t = extra.type
    if type(t) == "string" then
        return SCALAR_TYPES[t] == true
    end
    if type(t) == "table" and #t > 0 then
        for _, name in ipairs(t) do
            if type(name) ~= "string" or not SCALAR_TYPES[name] then
                return false
            end
        end
        return true
    end
    return false
end

function M.has_open_columns(point_meta)
    local schema = point_meta.rows_schema
    local row = type(schema) == "table" and schema.items
    return type(row) == "table" and scalar_only(row.additionalProperties)
end

-- Returns nil when rows_schema can be projected, else a message that names the first
-- $ref, allOf, anyOf, oneOf or not that it uses, with its path. A row item may declare
-- additionalProperties only as false or as a schema of scalar types (open columns); true, {}
-- and any other value are refused so that nobody believes they open columns.
function M.rows_schema_problem(rows_schema)
    local at = combining_at(rows_schema, "rows_schema", 1)
    if at then
        return "rows_schema must use plain properties and items, not $ref, allOf, anyOf, oneOf or not (found at " .. at .. ")"
    end
    local row = type(rows_schema) == "table" and rows_schema.items or nil
    if type(row) == "table" then
        local extra = row.additionalProperties
        if extra ~= nil and extra ~= false and not scalar_only(extra) then
            return "rows_schema.items.additionalProperties must be false or a schema whose type lists only scalar types (string, number, integer, boolean, null); other values do not open columns"
        end
    end
    return nil
end

local project_value

-- Projects one value by the schema that describes it: an object keeps only the properties
-- the schema lists, a list keeps its elements projected by `items` (or `prefixItems`), at any
-- depth. A table that the schema does not describe (an object with no `properties`, a list with
-- no `items`, a schema that only combines others) keeps nothing, so an undeclared field never
-- passes inside a declared one. Scalars and empty-cell markers pass.
function project_value(value, schema, depth)
    if type(value) ~= "table" or is_marker(value) then
        return value
    end
    if type(schema) ~= "table" or depth > MAX_PROJECT_DEPTH then
        return {}
    end
    local out = {}
    if next(value) ~= nil and is_list(value) then
        local items, prefix = schema.items, schema.prefixItems
        for i, v in ipairs(value) do
            local item_schema
            if type(prefix) == "table" and prefix[i] ~= nil then
                item_schema = prefix[i]
            elseif type(items) == "table" and items[1] ~= nil then
                item_schema = items[i]
            elseif type(items) == "table" then
                item_schema = items
            end
            if item_schema ~= nil then
                out[#out + 1] = project_value(v, item_schema, depth + 1)
            end
        end
        return out
    end
    local props = schema.properties
    if type(props) == "table" then
        for name, v in pairs(value) do
            if props[name] ~= nil then
                out[name] = project_value(v, props[name], depth + 1)
            end
        end
    end
    return out
end

-- Keeps what rows_schema lists and drops every other field of every row, also inside nested
-- objects and lists, so a field the module author did not list never leaves the server.
-- A row that is not an object stays as it is and fails the mapper's input check.
function M.project(point_meta, rows)
    local schema = type(point_meta.rows_schema) == "table" and point_meta.rows_schema or {}
    local row_schema = type(schema.items) == "table" and schema.items or {}
    local open = M.has_open_columns(point_meta)
    local props = type(row_schema.properties) == "table" and row_schema.properties or {}
    local out = {}
    for i, row in ipairs(rows) do
        if type(row) == "table" and not is_marker(row) then
            local projected = project_value(row, row_schema, 1)
            if open and not is_list(row) then
                -- Open columns: an unlisted top-level field stays when it is a scalar or an empty cell.
                for name, v in pairs(row) do
                    if props[name] == nil and (type(v) ~= "table" or is_marker(v)) then
                        projected[name] = v
                    end
                end
            end
            out[i] = projected
        else
            out[i] = row
        end
    end
    return out
end

local function is_open(meta)
    return meta.mapping == "open"
end

-- A source that starts slow work answers { computing = true, operation, retry_after_ms }
-- (data point contract section 4.4) instead of rows.
local function is_computing(reply)
    return type(reply) == "table" and reply.computing == true and not is_list(reply)
end

-- True when an error from a called function refuses the viewer: an error of the kind
-- PermissionDenied, or one whose details (or table) carry the code "denied".
-- The same rule as read.lua: a deadline or timeout error text, never shown to the viewer.
local function timed_out(err: any)
    local text = string.lower(tostring(err))
    return text:find("deadline", 1, true) ~= nil or text:find("timeout", 1, true) ~= nil
        or text:find("timed out", 1, true) ~= nil or text:find("context canceled", 1, true) ~= nil
end

local function refuses_viewer(err: any)
    if type(err) == "userdata" then
        local ok, details = pcall(function()
            return err:details()
        end)
        if ok and type(details) == "table" and details.code == "denied" then
            return true
        end
        local kok, kind = pcall(function()
            return err:kind()
        end)
        return kok and type(kind) == "string" and string.lower(kind) == "permissiondenied"
    elseif type(err) == "table" then
        return rawget(err, "code") == "denied"
    end
    return false
end

-- Calls the point's source as the caller and returns its rows, projected to rows_schema for an
-- open point. The preview tool uses it to show source rows.
-- When the source answers with a slow-work reply, it comes back unchanged, with nil and
-- { computing = true } as the second and third values: the caller wraps it in its own operation
-- token and, on a later read, hands the source's own token back in context.operation.
function M.source_rows(point_decl, args, context)
    context = type(context) == "table" and context or {}
    local meta = type(point_decl) == "table" and point_decl.meta or {}
    if type(meta.source) ~= "string" or meta.source == "" then
        return fail("source_error", "the point declares no source function")
    end
    local rows, serr = module_call.call(meta.source, {
        args = args or {},
        point_id = point_decl.id,
        point_meta = meta,
        operation = context.operation,
    })
    if serr ~= nil then
        -- A source that refuses the viewer (kind PermissionDenied, or details.code "denied") is a
        -- refusal, not a failure: the read answers denied, as it does for a point with a function.
        if refuses_viewer(serr) then
            return fail("denied", "the source refused the viewer")
        end
        -- The sentence of a wrong query (kind INVALID, code invalid_query) says what the query got wrong. A word such
        -- as "timeout" in it, for example a field of that name, makes it no timeout.
        local wrong_query = source_sentence.refused(serr)
        -- A source whose own call ran out of time (before the read deadline) is a timeout too.
        if not wrong_query and timed_out(serr) then
            return fail("timeout", "the source timed out")
        end
        -- The text of the error is for the log, the publish check and the author's preview. The sentence goes beside
        -- it, never in it: resolve_point does not copy it, so a read never sends it.
        local _, failure = fail("source_error", tostring(serr))
        failure.wrong_query = wrong_query
        failure.sentence = source_sentence.of(serr, { meta.source })
        return nil, failure
    end
    if is_computing(rows) then
        return rows, nil, { computing = true }
    end
    local inner, pmeta, perr = point_meta.unwrap(rows, "rows")
    if perr ~= nil then
        return fail("source_error", "the source returned an invalid $meta envelope: " .. perr)
    end
    if not is_list(inner) then
        return fail("source_error", "the source did not return a list of rows")
    end
    if is_open(meta) then
        inner = M.project(meta, inner)
    end
    return inner, nil, { meta = pmeta }
end

local function time_zone_of(context)
    if type(context.time_zone) == "string" then
        return context.time_zone
    end
    local spec = context.spec
    if type(spec) == "table" and type(spec.time_zone) == "string" and spec.time_zone ~= "" then
        return spec.time_zone
    end
    return "UTC"
end

-- Reads a point that declares `source` and no `func`. point_decl: the declaration entry;
-- page_entry: the page's data entry (for an open point it holds mapper and output);
-- args: the merged read arguments; context: { page_id, point, point_id, operation, spec }.
-- The read path calls it instead of calling the declared function.
-- Returns the data, nil and { source_rows = <the rows the mapper got>, meta = <the source's $meta, if any> },
-- or nil plus an error.
-- When the source answers with slow work (`computing`), that reply comes back as the data, with
-- info { computing = true }, and no mapper runs. On a later read the caller passes the source's
-- own token in context.operation, and the rows are mapped when the source returns them.
function M.resolve(point_decl, page_entry, args, context)
    context = type(context) == "table" and context or {}
    local meta = type(point_decl) == "table" and point_decl.meta or {}
    local mapper_ref, params, output
    if is_open(meta) then
        local given = type(page_entry) == "table" and page_entry.mapper or nil
        if type(given) ~= "table" or type(given.ref) ~= "string" or type(page_entry.output) ~= "table" then
            return fail("mapping_failed", "the page gives this open point no mapper and output")
        end
        mapper_ref, params, output = given.ref, given.params, page_entry.output
    else
        if type(meta.mapper) ~= "string" or meta.mapper == "" then
            return fail("mapping_failed", "the point declares a source and no mapper")
        end
        mapper_ref, params, output = meta.mapper, meta.mapper_params, meta.output
    end

    local rows, serr, sinfo = M.source_rows(point_decl, args, context)
    if not rows then
        return nil, serr
    end
    -- A slow-work reply goes back unchanged, before any mapper runs; the read path wraps it.
    if sinfo and sinfo.computing then
        return rows, nil, { computing = true }
    end
    local data, merr = M.run(mapper_ref, params, rows, args, { time_zone = time_zone_of(context), output = output })
    if data == nil then
        return nil, merr
    end
    return data, nil, { source_rows = rows, meta = sinfo and sinfo.meta or nil }
end

return M
