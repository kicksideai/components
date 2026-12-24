-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The arguments of one data point of a stored page for one request (data point contract sections 4.1 to 4.1.2 and
-- 6). The read of a point and the context of an action take the same steps, in the same order, from here:
--   1. args.resolve puts the request into the stored arguments;
--   2. with an inner marker, the source entry must exist and declare the place of each marker;
--      and have a query_schema;
--   3. an empty value of a marker with when_empty stops here: no rows, and no arguments;
--   4. the depth, the args_schema of the point, and with an inner marker the query_schema of the source entry.
-- The function logs nothing and answers nothing. A caller turns a refusal into its own answer, and calls
-- report() for the log line.
--
--   point_args.resolve(page_point, meta, decls, request) -> { args, no_rows, inner } | nil, fail
--   point_args.report(fail, fields)
--
--   page_point  the point of the stored page ({ ref, args })
--   meta        the meta of its declaration
--   decls       the parameters of the page (spec.params)
--   request     { args = <decoded args>, params = <result of params.parse or params.parse_member> }
--   args        the arguments to read with, an object; absent when no_rows is true
--   fail        { code, field?, input?, args?, level, log, fields? }
--     code   page_broken, invalid_args, undeclared or source_error
--     field  the member of the request that is not valid; input is "main" when the read names the input
--     args   the resolved arguments, for the answer of a refused read
local funcs = require("funcs")
local logger = require("logger")
local shape = require("shape")
local args_lib = require("args")
local operations = require("operations")

local M = {}

local function obj(t)
    if t == nil or next(t) == nil then
        return table.create(0, 1)
    end
    return t
end

local function refuse(code, level, log, extra)
    local fail = { code = code, level = level, log = log }
    for k, v in pairs(extra or {}) do
        fail[k] = v
    end
    return nil, fail
end

function M.resolve(page_point, meta, decls, request)
    local resolved, code, bad = args_lib.resolve(page_point.args, decls, request)
    if not resolved then
        if code == "page_broken" then
            return refuse("page_broken", "error", "dashboards: stored page has an argument that cannot be bound safely")
        end
        return refuse("invalid_args", "info", "dashboards: args refused",
            { field = bad, input = "main", fields = { reason = "a key or a value of the request" } })
    end

    -- A marker inside the stored query needs a source entry that declares its place (section 4.1.1).
    local source_entry
    if resolved.inner and #resolved.inner > 0 then
        local has_func = type(meta.func) == "string" and meta.func ~= ""
        local source_id = not has_func and meta.source ~= nil and meta.source_arg ~= nil and page_point.args[meta.source_arg] or nil
        if type(source_id) ~= "string" or source_id == "" then
            return refuse("page_broken", "error", "dashboards: a marker in the query needs a source point with a fixed source")
        end
        local looked, lerr = funcs.new():call("kickside.dashboards:data_lookup", { places = { source_id } })
        if lerr ~= nil or type(looked) ~= "table" then
            return refuse("source_error", "warn", "dashboards: the source entry cannot be looked up", { fields = { error = tostring(lerr) } })
        end
        source_entry = type(looked.places) == "table" and looked.places[source_id] or nil
        if source_entry == nil then
            return refuse("undeclared", "warn", "dashboards: the source entry of the point is missing")
        end
        if not args_lib.check_places(page_point.args, source_entry.param_places) then
            return refuse("page_broken", "error", "dashboards: a marker stands in a place that the source does not declare")
        end
        -- A source entry without a query schema takes no query with a marker, also when the values give no rows.
        if type(source_entry.query_schema) ~= "table" then
            return refuse("invalid_args", "info", "dashboards: args refused",
                { field = "query", input = "main", fields = { reason = "no query_schema" } })
        end
    end

    -- An empty value of a marker with when_empty: the caller makes the empty answer (section 4.1.2).
    if resolved.no_rows then
        return { no_rows = true, inner = resolved.inner }
    end

    local args = obj(resolved.args)
    if not operations.within_depth(args) then
        return refuse("invalid_args", "info", "dashboards: args refused",
            { field = "args", input = "main", fields = { reason = "nested too deeply" } })
    end
    -- get_decl guarantees an args_schema table. A schema the validator rejects as malformed also refuses the
    -- request, so the function never runs unchecked.
    local valid, why = shape.validates(meta.args_schema, args)
    if not valid then
        return refuse("invalid_args", "info", "dashboards: args refused",
            { args = args, fields = { reason = "args_schema (" .. tostring(why) .. ")" } })
    end
    -- The resolved query must fit the schema of the source entry. The source gets this query unchanged, so it is
    -- checked as it is: an empty list is no empty object.
    if source_entry then
        if not shape.validates_as_is(source_entry.query_schema, args.query) then
            return refuse("invalid_args", "info", "dashboards: args refused",
                { args = args, field = "query", input = "main", fields = { reason = "query_schema" } })
        end
    end
    return { args = args, no_rows = false, inner = resolved.inner }
end

-- Writes the log line of a refusal. fields: what the caller adds to the line (the page and the point or action).
function M.report(fail, fields)
    local line = {}
    for k, v in pairs(fail.fields or {}) do
        line[k] = v
    end
    for k, v in pairs(fields or {}) do
        line[k] = v
    end
    if fail.level == "error" then
        logger:error(fail.log, line)
    elseif fail.level == "warn" then
        logger:warn(fail.log, line)
    else
        logger:info(fail.log, line)
    end
end

return M
