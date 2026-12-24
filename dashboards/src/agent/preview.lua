-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The preview of a data point (discovery contract section 3.1): runs one declared point as the
-- caller and returns what a tile would get, so that an agent can choose points, mappers and
-- parameters before it builds a page. It never runs an action: only a declaration of type
-- kickside.dashboards.point is looked up, and a name that is not one gives `undeclared`.
--
--   preview.run(input) -> envelope, json_text
--
-- input: { point, args?, mapper?, output? } (mapper { ref, params } and output { shape, fields } come
-- together, for an open point only). The caller holds dashboards.publish (the tool checks it) and the
-- source runs under the caller's identity, so the source's own access checks apply.
-- The result carries the read metadata: computed_at, data_as_of, data_as_of_basis, source_title,
-- args, completeness, warnings ({ code, message }) and live settings. Preview has no page
-- subscription or version baseline. Data is limited to 20 rows. Open points also return up to 20
-- source_rows projected to rows_schema. Without a mapper, an open point returns source_rows
-- with metadata, and leaves state and data out.
-- A source that refuses a wrong query (error kind INVALID, details.code invalid_query) gives one sentence, and the
-- preview shows it as the message of the error, with the code source_error. Every other source error keeps
-- the fixed text (source_sentence.lua holds the rule).
-- The whole text is at most 64 KiB. Rows are cut at a row boundary with a preview_cut warning.
-- An answer that still cannot fit is failed with too_large. Slow work gives preview_slow.
-- json_text is the envelope as JSON, with each empty cell as a real null (frame.encode).
local registry = require("registry")
local module_call = require("module_call")
local clock = require("clock")
local logger = require("logger")
local frame = require("frame")
local shape = require("shape")
local mapper_call = require("mapper_call")
local point_meta = require("point_meta")
local live_compile = require("live_compile")
local check_points = require("check_points")
local args_lib = require("args")
local source_sentence = require("source_sentence")

local M = {}

M.MAX_ROWS = 20
M.MAX_BYTES = 65536

local MESSAGES = {
    undeclared = "This data point is not available",
    invalid_args = "The arguments are not valid for this data point",
    source_error = "The data source failed",
    denied = "You may not read this data point",
    too_large = "The answer does not fit in 64 KiB, even without rows",
    timeout = "The data point took too long",
}

local function empty_object()
    return table.create(0, 1)
end

local function obj(t)
    if t == nil or next(t) == nil then
        return empty_object()
    end
    return t
end

local function is_table(v)
    return type(v) == "table"
end

local function is_object(t)
    return type(t) == "table" and (next(t) == nil or t[1] == nil)
end

-- A message without the ids of the functions that a call used: a function id is never shown.
local scrub = source_sentence.scrub

-- True when an error from a called function refuses the viewer (kind PermissionDenied, or details code denied).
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

-- ── the envelope ────────────────────────────────────────────────────────

local function base(point, meta, args)
    local env = {
        point = point,
        computed_at = clock.iso(clock.now()),
        completeness = "complete",
        warnings = {},
    }
    if is_table(meta) then
        env.source_title = meta.title
    end
    if args ~= nil then
        env.args = obj(args)
    end
    return env
end

local function fail_envelope(env, state, code, message, extra)
    env.state = state
    env.data = nil
    env.source_rows = nil
    -- A failure leaves the arguments out: they can be as large as the request was, and the agent knows them.
    env.args = nil
    env.error = { code = code, message = message or MESSAGES[code] }
    for k, v in pairs(extra or {}) do
        env.error[k] = v
    end
    return env
end

local function copy_list(list, n)
    local out = {}
    for i = 1, math.min(n, #list) do
        out[i] = list[i]
    end
    return out
end

local function is_frame(data)
    return is_table(data) and data.schema == "kickside.dashboard_frame" and is_table(data.rows)
end

-- Puts the envelope together with at most n rows of the frame data and of the source rows.
local function assemble(env, data, source_rows, n)
    local out = {}
    for k, v in pairs(env) do
        out[k] = v
    end
    local warnings = {}
    for i, w in ipairs(env.warnings) do
        warnings[i] = w
    end
    out.warnings = warnings
    local cut = false
    if data ~= nil then
        if is_frame(data) and #data.rows > n then
            local d = {}
            for k, v in pairs(data) do
                d[k] = v
            end
            d.rows = copy_list(data.rows, n)
            data = d
            cut = true
        end
        out.data = data
    end
    if source_rows ~= nil then
        if #source_rows > n then
            source_rows = copy_list(source_rows, n)
            cut = true
        end
        out.source_rows = source_rows
    end
    return out, cut
end

local ROW_STEPS = { M.MAX_ROWS, 10, 5, 2, 1, 0 }

-- Cuts the rows until the text fits in MAX_BYTES. Returns the envelope and its text; a failed
-- too_large envelope when even no rows fit.
local function finish(env, data, source_rows)
    for _, n in ipairs(ROW_STEPS) do
        local out, cut = assemble(env, data, source_rows, n)
        if cut then
            local message = "Only the first " .. M.MAX_ROWS .. " rows are shown"
            if n == M.MAX_ROWS then
                message = message .. "."
            else
                message = message .. ", and rows were cut further to fit 64 KiB (only " .. n .. " are shown)."
            end
            out.completeness = "partial"
            out.warnings[#out.warnings + 1] = { code = "preview_cut", message = message }
        end
        local text, err = frame.encode(out)
        if text and #text <= M.MAX_BYTES then
            return out, text
        end
        if not text then
            logger:warn("dashboards: preview cannot be encoded", { point = env.point, error = tostring(err) })
            local failed = fail_envelope(base(env.point, nil, nil), "failed", "source_error", "The result cannot be encoded as JSON")
            return failed, frame.encode(failed)
        end
    end
    local failed = fail_envelope(base(env.point, nil, nil), "failed", "too_large")
    failed.source_title = env.source_title
    local text = frame.encode(failed)
    return failed, text
end

-- ── the run ─────────────────────────────────────────────────────────────

local function deny(env)
    return fail_envelope(env, "denied", "denied")
end

local function code_of_mapper_error(err)
    if is_table(err) and type(err.code) == "string" then
        return err.code
    end
    return "mapping_failed"
end

local function func_ids(decl, mapper_ref)
    local ids = {}
    local meta = decl.meta
    if type(meta.func) == "string" then
        ids[#ids + 1] = meta.func
    end
    if type(meta.source) == "string" then
        ids[#ids + 1] = meta.source
    end
    for _, ref in ipairs({ mapper_ref or "", type(meta.mapper) == "string" and meta.mapper or "" }) do
        if ref ~= "" then
            local entry = registry.get(ref)
            if is_table(entry) and is_table(entry.meta) and type(entry.meta.func) == "string" then
                ids[#ids + 1] = entry.meta.func
            end
        end
    end
    return ids
end

local function result_or_fail(env, err, ids)
    if is_table(err) and err.code == "denied" then
        return deny(env)
    end
    local code = code_of_mapper_error(err)
    local message = is_table(err) and scrub(err.message, ids) or scrub(err, ids)
    if code == "source_error" then
        -- The source's own sentence for a wrong query, or the fixed text. Never the text of another error.
        local sentence = is_table(err) and type(err.sentence) == "string" and err.sentence ~= "" and scrub(err.sentence, ids) or nil
        message = sentence or MESSAGES.source_error
    end
    local extra = is_table(err) and err.field ~= nil and { field = err.field } or nil
    if code == "source_error" and is_table(err) and err.wrong_query == true then
        extra = extra or {}
        extra.reason = source_sentence.CODE
    end
    return fail_envelope(env, "failed", code, message, extra)
end

-- Checks the data of a point against its output and sets the state. Returns false when it fails.
local function conclude(env, output, data)
    local state, serr = shape.check(output, data)
    if not state then
        fail_envelope(env, "failed", "format_mismatch", "The data does not match the declared format",
            { field = is_table(serr) and serr.field or nil })
        return false
    end
    env.state = state
    return true
end

-- Uses the same metadata and change mode as a read, without a page or a version baseline.
local function apply_meta(env, pmeta, decl, args)
    env.computed_at = clock.iso(clock.now())
    point_meta.apply_result(env, pmeta, decl.meta.live_read)

    local declared = live_compile.for_input(nil, env.point, decl, args or env.args)
    if declared then
        declared.subscribe = nil
    end
    local live = live_compile.for_read(declared, {
        baseline = nil,
        changes = pmeta and pmeta.changes,
        version = pmeta and pmeta.version,
        poll_ms = pmeta and pmeta.changes and not (declared and declared.version) and live_compile.poll_ms() or nil,
    })
    env.live = live and obj(live)
end

-- A point that does slow work cannot be waited for in a preview.
local function slow(env)
    env.state = "computing"
    env.warnings[#env.warnings + 1] = {
        code = "preview_slow",
        message = "This point does slow work, so a preview cannot wait for it. A page that uses it shows the result when it is ready.",
    }
    return env
end

-- Returns the envelope and, for an open point, its projected source rows.
local function envelope_of(input)
    local point = type(input.point) == "string" and input.point or ""
    -- The point id in the answer is cut, so that a long text that is not an id cannot fill the answer.
    local env = base(point:sub(1, 200), nil, nil)
    if point == "" or #point > 200 then
        return fail_envelope(env, "failed", "undeclared")
    end

    -- Only a declared point. An entry that hides itself from the catalogue is not offered to an agent.
    local decl = check_points.point_decl(point)
    local meta = decl and decl.meta
    local has_func = meta ~= nil and type(meta.func) == "string" and meta.func ~= ""
    local has_source = meta ~= nil and not has_func and type(meta.source) == "string" and meta.source ~= ""
    if not decl or meta.catalog == false or not (has_func or has_source) then
        return fail_envelope(env, "failed", "undeclared")
    end
    env.source_title = meta.title

    local args = input.args
    if args == nil then
        args = {}
    end
    if not is_object(args) then
        return fail_envelope(env, "failed", "invalid_args", "args must be an object")
    end
    env.args = obj(args)
    local valid = shape.validates(meta.args_schema, env.args)
    if not valid then
        return fail_envelope(env, "failed", "invalid_args")
    end

    local open = meta.mapping == "open"
    local given, output = input.mapper, input.output
    if (given == nil) ~= (output == nil) then
        return fail_envelope(env, "failed", "invalid_args", "give mapper and output together, or neither", { field = given == nil and "mapper" or "output" })
    end
    if given ~= nil then
        if not open then
            return fail_envelope(env, "failed", "invalid_args", "point " .. point .. " is not an open point, so it takes no mapper and no output", { field = "mapper" })
        end
        if not is_object(given) or type(given.ref) ~= "string" then
            return fail_envelope(env, "failed", "invalid_args", "mapper must be { ref, params }", { field = "mapper" })
        end
        if not is_object(output) or type(output.shape) ~= "string" then
            return fail_envelope(env, "failed", "invalid_args", "output must give a shape and its fields", { field = "output" })
        end
    end

    local ctx = { time_zone = "UTC", point = point, point_id = decl.id }
    local ids = func_ids(decl, given and given.ref or nil)

    -- A point with a function.
    if has_func then
        local data, err = module_call.call(meta.func, { args = env.args, point_id = decl.id, point_meta = meta })
        if err ~= nil then
            if refuses_viewer(err) then
                return deny(env)
            end
            logger:warn("dashboards: preview, the point function failed", { point = point, error = tostring(err) })
            return fail_envelope(env, "failed", "source_error", source_sentence.of(err, ids),
                source_sentence.refused(err) and { reason = source_sentence.CODE } or nil)
        end
        if is_table(data) and data.computing == true then
            return slow(env)
        end
        local inner, pmeta, merr = point_meta.unwrap(data, "data")
        if merr ~= nil then
            logger:warn("dashboards: preview, the point function returned an invalid $meta envelope", { point = point, error = merr })
            return fail_envelope(env, "failed", "source_error")
        end
        data = inner
        if conclude(env, meta.output, data) then
            apply_meta(env, pmeta, decl)
            env.data = shape.wire_data(meta.output, data)
        end
        return env
    end

    -- A point with a source and a declared mapper.
    if not open then
        local data, rerr, info = mapper_call.resolve(decl, nil, env.args, ctx)
        if data == nil then
            return result_or_fail(env, rerr, ids)
        end
        if is_table(info) and info.computing then
            return slow(env)
        end
        if conclude(env, meta.output, data) then
            apply_meta(env, info and info.meta, decl)
            env.data = data
        end
        return env
    end

    -- An open point: the projected source rows, and the mapping when a mapper is given.
    if given == nil then
        local rows, serr, sinfo = mapper_call.source_rows(decl, env.args, ctx)
        if rows == nil then
            return result_or_fail(env, serr, ids)
        end
        if is_table(sinfo) and sinfo.computing then
            return slow(env)
        end
        apply_meta(env, sinfo and sinfo.meta, decl)
        return env, rows
    end
    local data, rerr, info = mapper_call.resolve(decl, { mapper = given, output = output }, env.args, ctx)
    if data == nil then
        -- The source rows are still useful when the mapper refuses, so the agent can fix the parameters.
        local args = env.args
        local failed = result_or_fail(env, rerr, ids)
        if failed.state == "failed" and (failed.error.code == "mapping_failed" or failed.error.code == "format_mismatch") then
            local rows, _, sinfo = mapper_call.source_rows(decl, args, ctx)
            if is_table(rows) and not (sinfo and sinfo.computing) then
                apply_meta(failed, sinfo and sinfo.meta, decl, args)
                return failed, rows
            end
        end
        return failed
    end
    if is_table(info) and info.computing then
        return slow(env)
    end
    local rows = info and info.source_rows
    if rows ~= nil then
        apply_meta(env, info.meta, decl)
    end
    if conclude(env, output, data) then
        env.data = shape.wire_data(output, data)
    end
    return env, rows
end

-- Internal build checks need the actual row count, before preview truncation. The second value is the
-- envelope, with the state and the error of the read.
function M.sample(input)
    local env = envelope_of(input)
    return env.data, env
end

function M.run(input)
    input = is_table(input) and input or {}
    -- A preview takes fixed values. A filter form stands for the value of a viewer, so it is refused here,
    -- before any lookup, and the source is not called.
    local name, inner = args_lib.filter_in(is_table(input.args) and input.args or nil)
    if name ~= nil then
        local point = type(input.point) == "string" and input.point:sub(1, 200) or ""
        name = tostring(name):sub(1, 60)
        local what = inner and ("The argument '" .. name .. "' holds a filter ({\"filter\": ...}) inside it. ")
            or ("The argument '" .. name .. "' is a filter ({\"filter\": ...}). ")
        local env = fail_envelope(base(point, nil, nil), "failed", "invalid_args",
            what .. "A preview takes fixed values only. Send the default value of the filter"
                .. (inner and ", or leave the item out." or ", or leave the argument out."),
            { field = "args." .. name })
        return finish(env, nil, nil)
    end
    local env, source_rows = envelope_of(input)
    return finish(env, env.data, source_rows)
end

return M
