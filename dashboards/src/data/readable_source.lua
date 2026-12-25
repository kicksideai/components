-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The source entry `readable` (type kickside.dashboards.source). It reads the tables of every kickside.data:readable
-- binding that the caller may read. Every function runs as the caller and makes no access decision of its own:
-- the binding refuses what the caller may not read, and this code only maps the refusal to PERMISSION_DENIED.
-- A target is { reader = <binding id>, target = <table id> }.
local contract = require("contract")
local hash = require("hash")
local json = require("json")
local logger = require("logger")
local ctx = require("ctx")
local time = require("time")
local dataset_query = require("dataset_query")

local CONTRACT = "kickside.data:readable"
local MAX_ROWS = 1000
local MAX_TARGETS = 200
local SAMPLE_ROWS = 20
local REFRESH_MS = 60000

local M = {}

-- A query that is wrong in itself: kind INVALID and code invalid_query. The text names the wrong part and
-- holds no row value. The adapter shows it to the builder of a page.
local function invalid(message)
    return nil, errors.new({ kind = errors.INVALID, message = message, details = { code = "invalid_query" } })
end

local function denied()
    return errors.new({ kind = errors.PERMISSION_DENIED, message = "Readable access denied", details = { code = "denied" } })
end

local function source_failed(code)
    return errors.new({ kind = errors.INTERNAL, message = "Readable read failed", details = { code = code } })
end

-- Storage hides tables that the caller may not read as not_found, so both refusals are denied. A joined table
-- that the caller may not read arrives as an unknown_target problem of an invalid query.
-- The problems of a refused query that name only a part of the query or of the table. A type_mismatch names
-- columns, types and a value that the author wrote into the query. It holds no stored row value.
local QUERY_PROBLEMS = { unknown_column = true, unsupported_capability = true, unsupported_op = true, unsupported_grain = true,
    type_mismatch = true }

local function query_problem(problems)
    local texts = {}
    for _, problem in ipairs(problems) do
        if type(problem) ~= "table" or not QUERY_PROBLEMS[problem.code] or type(problem.message) ~= "string"
            or problem.message == "" then
            return nil
        end
        if #texts < 3 then
            local text = problem.message
            if type(problem.hint) == "string" and problem.hint ~= "" then text = text .. " (" .. problem.hint .. ")" end
            texts[#texts + 1] = text
        end
    end
    if #texts == 0 then return nil end
    local text = "The store refused the query: " .. table.concat(texts, "; ")
    if #text > 300 then text = text:sub(1, 297) .. "..." end
    return errors.new({ kind = errors.INVALID, message = text, details = { code = "invalid_query" } })
end

local function result_error(result)
    if type(result) ~= "table" or result.success ~= false then return nil end
    local failure = result.error or {}
    if failure.code == "permission_denied" or failure.code == "not_found" then return denied() end
    local details = type(failure.details) == "table" and failure.details or {}
    if type(details.problems) == "table" then
        for _, problem in ipairs(details.problems) do
            if type(problem) == "table" and problem.code == "unknown_target" then return denied() end
        end
        if details.reason == "invalid_query" then
            local refusal = query_problem(details.problems)
            if refusal then return refusal end
        end
    end
    return source_failed(failure.code)
end

local function target_of(request)
    local target = request and request.target
    if type(target) ~= "table" or type(target.reader) ~= "string" or target.reader == ""
        or type(target.target) ~= "string" or not target.target:match("^[^%s:]+:[^%s:]+$")
        or #target.target > 512 then
        return nil, errors.new({ kind = errors.INVALID, message = "Invalid readable target" })
    end
    return target
end

local function binding_ids()
    local ids, err = contract.find_implementations(CONTRACT)
    if err then return nil, err end
    return type(ids) == "table" and ids or {}
end

-- The reader must be a binding that find_implementations returns for this caller.
local function open_reader(id)
    local ids, err = binding_ids()
    if not ids then return nil, err end
    local found = false
    for _, candidate in ipairs(ids) do
        if candidate == id then found = true break end
    end
    if not found then return nil, denied() end
    local definition, definition_err = contract.get(CONTRACT)
    if definition_err or not definition then return nil, source_failed("contract_unavailable") end
    local reader, open_err = definition:open(id)
    if open_err or not reader then return nil, denied() end
    return reader
end

local function call(reader, method, request)
    local ok, result, err = pcall(function() return reader[method](reader, request) end)
    if not ok then
        logger:warn("dashboards: readable call failed", { method = method, error = tostring(result) })
        return nil, source_failed("call_failed")
    end
    if err then
        -- The provider's own text never reaches the caller. Only the refusals keep their meaning.
        local kind = type(err) == "userdata" and err:kind() or nil
        if kind == errors.PERMISSION_DENIED or kind == errors.NOT_FOUND then return nil, denied() end
        logger:warn("dashboards: readable call refused", { method = method, error = tostring(err) })
        return nil, source_failed("call_failed")
    end
    local failure = result_error(result)
    if failure then return nil, failure end
    if type(result) ~= "table" or result.success ~= true then return nil, source_failed("invalid_result") end
    return result
end

-- The clock of a read, in seconds since 1970 (UTC). A caller context may set clock_unix: the tests do.
local function now()
    local forced = ctx.get("clock_unix")
    if type(forced) == "number" then return forced end
    return math.floor(time.now():unix_nano() / 1e9)
end

-- One token of fixed length for a set of (table, data version, columns version) triples. The relative dates of
-- the query, as resolved, are part of it: a result with a relative date changes at midnight with no data change.
local function token(pairs_list, dates)
    if dates and #dates > 0 then
        local texts = {}
        for i, item in ipairs(dates) do texts[i] = item.text end
        pairs_list[#pairs_list + 1] = { "$dates", table.concat(texts, ",") }
    end
    table.sort(pairs_list, function(a, b) return a[1] < b[1] end)
    local encoded, encode_err = json.encode(pairs_list)
    if encode_err or type(encoded) ~= "string" then return nil, source_failed("version_encoding") end
    local digest, hash_err = hash.sha256(encoded)
    if hash_err or type(digest) ~= "string" or digest == "" then return nil, source_failed("version_hash") end
    return digest
end

-- The tables that a compiled query reads: the from table first, then each joined table, each once.
local function tables_of(query)
    local out, seen = { query.from.target }, { [query.from.target] = true }
    for _, join in ipairs(query.joins or {}) do
        if not seen[join.target] then
            seen[join.target] = true
            out[#out + 1] = join.target
        end
    end
    return out
end

local function check_bucket(description, group)
    for _, column in ipairs(description.columns or {}) do
        if column.name == group.field then
            if column.type == "date" or column.type == "datetime" then return nil end
            return errors.new({ kind = errors.INVALID, details = { code = "invalid_query" },
                message = "Cannot bucket field '" .. group.field .. "': expected date or datetime, got " .. tostring(column.type) })
        end
    end
    return errors.new({ kind = errors.INVALID, details = { code = "invalid_query" },
        message = "Unknown bucket field '" .. group.field .. "'" })
end

local function object_rows(rows)
    local out = {}
    for i, row in ipairs(rows) do
        local record = {}
        for _, cell in ipairs(row.cells) do record[cell.name] = cell.value end
        out[i] = record
    end
    return out
end

-- The oldest data_updated_at of the tables that a read used, as an RFC 3339 UTC time, when every table has one.
local function data_as_of(result, tables)
    local times = result.data_updated_ats
    if type(times) ~= "table" then return nil end
    local oldest
    for _, name in ipairs(tables) do
        local value = times[name]
        if type(value) ~= "string" or not value:match("^%d%d%d%d%-%d%d%-%d%dT%d%d:%d%d:%d%dZ$") then return nil end
        if oldest == nil or value < oldest then oldest = value end
    end
    return oldest
end

local WORKFLOW_READER = "kickside.workflows.data:readable"

local function changes_of(result, tables, reader, dates)
    local notices, seen_notice = {}, {}
    local function add_notice(target)
        if not seen_notice[target] then
            seen_notice[target] = true
            notices[#notices + 1] = { reader = reader, target = target }
        end
    end
    for _, name in ipairs(tables) do
        add_notice(name)
        -- Multi-dataset workflow outputs (workflow:<id>.<field>) also subscribe to the
        -- base workflow target so a single workflow completion signal refreshes all tiles.
        if reader == WORKFLOW_READER then
            local base = name:match("^(workflow:[^%.]+)%.")
            if base then
                add_notice(base)
            end
        end
    end
    local versions = result.data_versions
    local column_versions = type(result.columns_versions) == "table" and result.columns_versions or {}
    local pairs_list = {}
    for _, name in ipairs(tables) do
        local version = type(versions) == "table" and versions[name]
        if type(version) ~= "string" or version == "" then
            -- A table with no data version cannot be polled: the read goes to the refresh mode.
            return { by = "refresh", min_refresh_ms = REFRESH_MS, notices = notices }, nil
        end
        local columns_version = column_versions[name]
        pairs_list[#pairs_list + 1] = { name, version, type(columns_version) == "string" and columns_version or "" }
    end
    local version = token(pairs_list, dates)
    return { by = "version", notices = notices }, version
end

local function envelope(result, tables, reader, rows, warnings, dates)
    local changes, version = changes_of(result, tables, reader, dates)
    local meta = { changes = changes, version = version, data_as_of = data_as_of(result, tables), completeness = "complete" }
    if warnings and #warnings > 0 then
        meta.completeness = "partial"
        meta.warnings = warnings
    end
    return { ["$meta"] = meta, rows = rows }
end

local function read_limit(request)
    local limit = request.limit
    if limit == nil then return MAX_ROWS end
    if type(limit) ~= "number" or limit % 1 ~= 0 or limit < 1 or limit > MAX_ROWS then
        return invalid("limit must be an integer from 1 to 1000")
    end
    return limit
end

local function plain_fields(description)
    local fields = {}
    for _, column in ipairs(description.columns or {}) do
        local kind = dataset_query.frame_type(column.type)
        if kind and type(column.name) == "string" and column.name ~= "" then
            fields[#fields + 1] = { name = column.name, type = kind }
        end
    end
    return fields
end

local function plain_read(reader, binding, target, limit)
    local description, err = call(reader, "describe", { target = target })
    if not description then return nil, err end
    local fields = plain_fields(description)
    if #fields == 0 then return invalid("Target has no readable column") end
    local select = {}
    for i, item in ipairs(fields) do select[i] = { expr = { col = item.name } } end
    local result, query_err = call(reader, "query", { from = { target = target }, select = select, limit = limit })
    if not result then return nil, query_err end
    local cells, rows_err = dataset_query.rows(result, fields, limit, 256)
    if not cells then return nil, rows_err end
    local warnings = {}
    if result.page.filtered > #cells then
        warnings[#warnings + 1] = { code = "row_cap", message = "Only the first " .. tostring(limit) .. " rows are shown" }
    end
    return envelope(result, { target }, binding, object_rows(cells), warnings)
end

-- The type of a column of the query: the from table, or a joined table by its alias. The descriptions of the
-- joined tables are read as the viewer, once each; a refusal is kept in state.failure.
local function type_lookup(reader, query, from_description, state, known)
    local cache = known or {}
    return function(of, field_name)
        local description
        if of == nil or of == query.from.as then
            description = from_description
        else
            for _, join in ipairs(query.joins or {}) do
                if join.as == of then
                    description = cache[join.target]
                    if not description then
                        local described, err = call(reader, "describe", { target = join.target })
                        if not described then state.failure = err return nil end
                        description = described
                        cache[join.target] = described
                    end
                end
            end
        end
        for _, column in ipairs(description and description.columns or {}) do
            if column.name == field_name then return column.type end
        end
        return nil
    end
end

local function apply_date_types(dates, lookup, state)
    if #dates == 0 then return nil end
    local err = dataset_query.apply_types(dates, lookup)
    if state.failure then return state.failure end
    return err
end

local function measure_filters(query_args)
    for _, measure in ipairs(query_args.measures or {}) do
        if type(measure) == "table" and type(measure.filters) == "table" and #measure.filters > 0 then return true end
    end
    return false
end

local function ratio_used(query_args)
    for _, measure in ipairs(query_args.measures or {}) do
        if type(measure) == "table" and measure.op == "ratio" then return true end
    end
    return false
end

local MAX_INNER_GROUPS = 1000

local function query_read(reader, binding, target, query_args, limit)
    local explicit = query_args.limit ~= nil
    local args = {}
    for key, value in pairs(query_args) do args[key] = value end
    if not explicit then args.limit = limit end
    local query, err, fields, dates, plain, fold = dataset_query.compile(args, target, now())
    if not query then return nil, err end
    -- A top-N that the query asks for is complete, so it must fit the limit of the read.
    if query.limit > limit then return invalid("The limit of the query is above the limit of the read") end

    local description, describe_err = call(reader, "describe", { target = target })
    if not description then return nil, describe_err end
    local capabilities = type(description.capabilities) == "table" and description.capabilities or {}
    if measure_filters(query_args) and capabilities.filtered_aggregates ~= true then
        return invalid("This reader does not support a filter on a measure")
    end
    if ratio_used(query_args) and capabilities.derived ~= true then
        return invalid("This reader does not support the measure ratio")
    end
    local state = {}
    local date_err = apply_date_types(dates, type_lookup(reader, query, description, state), state)
    if date_err then return nil, date_err end
    local limits = type(description.limits) == "table" and description.limits or {}
    if #(query.joins or {}) > (tonumber(limits.max_joins) or 0) then return invalid("Too many joins for this table") end
    local group = query_args.group_by
    if type(group) == "table" and group.bucket ~= nil and group.of == nil then
        local bucket_err = check_bucket(description, group)
        if bucket_err then return nil, bucket_err end
    end
    local max_groups = tonumber(limits.max_groups)
    local asked = query.limit
    if plain then
        if fields == nil then
            -- No columns list: the columns that the plain read returns.
            fields = plain_fields(description)
            if #fields == 0 then return invalid("Target has no readable column") end
            for i, item in ipairs(fields) do query.select[i] = { expr = { col = item.name } } end
        end
        -- The row id is the last key of the order, so a tie gives the same rows on each read.
        local has_id = false
        for _, name in ipairs(type(description.pseudo_columns) == "table" and description.pseudo_columns or {}) do
            if name == "@id" then has_id = true end
        end
        if has_id and capabilities.row_ids == true then
            query.order_by = query.order_by or {}
            local ordered = false
            for _, item in ipairs(query.order_by) do
                if item.expr.col == "@id" and item.expr.of == nil then ordered = true end
            end
            if not ordered then query.order_by[#query.order_by + 1] = { expr = { col = "@id" }, dir = "asc" } end
        end
    elseif fold then
        -- The inner read asks for as many groups as the store gives, whatever the limit of the read, the query or the
        -- sample is. Those limits apply to the folded rows only (12 or 7 at most).
        query.limit = math.min(max_groups or MAX_INNER_GROUPS, MAX_INNER_GROUPS)
    else
        if not explicit and max_groups and query.limit > max_groups then query.limit = max_groups end
        -- Without an order, a group by a text field gives a ranking: the first measure, largest first, then the group
        -- name. A bucket keeps the time order and an order of the author wins.
        local name, of = group, nil
        if type(group) == "table" then name, of = group.bucket == nil and group.field or nil, group.of end
        if query.order_by == nil and name ~= nil and #fields > 1 then
            local lookup = type_lookup(reader, query, description, state)
            local column_type = lookup(of, name)
            if state.failure then return nil, state.failure end
            if column_type == "string" then
                query.order_by = { { expr = { ref = fields[2].name }, dir = "desc", nulls = "last" },
                    { expr = { col = name, of = of }, dir = "asc", nulls = "last" } }
            end
        end
    end

    local result, query_err = call(reader, "query", query)
    if not result then return nil, query_err end
    local partial
    local shown = result
    if fold then
        local folded, fold_partial = dataset_query.fold(result, fields, fold)
        if not folded then return nil, fold_partial end
        shown, partial = folded, fold_partial
        while #shown.rows > asked do table.remove(shown.rows) end
        -- page.filtered keeps the number of folded groups, so a cut by the limit shows as a warning below.
        shown.page.returned = #shown.rows
    end
    local cells, rows_err, columns = dataset_query.rows(shown, fields, fold and MAX_INNER_GROUPS or query.limit, plain and 256 or nil)
    if not cells then return nil, rows_err end
    local warnings = {}
    if partial then
        warnings[1] = { code = "group_cap", message = "Only part of the data was read, so the values are partial" }
    end
    -- An explicit limit is a top-N and complete, unless the store gave fewer groups than the query asked for.
    if not partial and shown.page.filtered > #cells and (not explicit or #cells < asked) then
        warnings[1] = plain and { code = "row_cap", message = "Only the first " .. tostring(#cells) .. " rows are shown" }
            or { code = "group_cap", message = "Only the first " .. tostring(#cells) .. " groups are shown" }
    end
    return envelope(result, tables_of(query), binding, object_rows(cells), warnings, dates), columns
end

function M.list(request)
    local filter = type(request) == "table" and request.query or nil
    if filter ~= nil and type(filter) ~= "string" then return invalid("query must be text") end
    local ids, err = binding_ids()
    if not ids then return nil, err end
    if #ids == 0 then return { targets = {} } end
    local definition, definition_err = contract.get(CONTRACT)
    if definition_err or not definition then return nil, source_failed("contract_unavailable") end
    -- A reader that gives no list is named in unavailable. Without that, its tables look as if they did not exist.
    local targets, unavailable = {}, {}
    for _, id in ipairs(ids) do
        local reader, open_err = definition:open(id)
        local result, list_err
        if open_err or not reader then
            local refused = type(open_err) == "userdata" and open_err:kind() == errors.PERMISSION_DENIED
            list_err = refused and denied() or source_failed("open_failed")
        else
            result, list_err = call(reader, "list", { query = filter })
            if result and type(result.targets) ~= "table" then result, list_err = nil, source_failed("invalid_result") end
        end
        if not result then
            unavailable[#unavailable + 1] = { reader = id, error = list_err:kind() == errors.PERMISSION_DENIED and "denied" or "failed" }
        else
            for _, item in ipairs(result.targets) do
                if #targets >= MAX_TARGETS then break end
                if type(item) == "table" and type(item.id) == "string" then
                    targets[#targets + 1] = { id = { reader = id, target = item.id },
                        title = item.title, description = item.description }
                end
            end
        end
    end
    return { targets = targets, unavailable = #unavailable > 0 and unavailable or nil }
end

-- The access of the caller to every table of a query: the describe of each runs as the viewer.
local function check_tables(reader, tables, joins)
    local versions, descriptions = {}, {}
    for index, name in ipairs(tables) do
        local description, err = call(reader, "describe", { target = name })
        if not description then return nil, err end
        descriptions[name] = description
        if index == 1 and joins > (tonumber(type(description.limits) == "table" and description.limits.max_joins) or 0) then
            return invalid("Too many joins for this table")
        end
        local columns_version = description.columns_version
        versions[#versions + 1] = { name, description.data_version, type(columns_version) == "string" and columns_version or "" }
    end
    return versions, nil, descriptions
end

local function query_of(request, target)
    if request.query == nil then return nil end
    if type(request.query) ~= "table" then return nil, errors.new({ kind = errors.INVALID, message = "query must be an object" }) end
    return dataset_query.compile(request.query, target, now())
end

function M.describe(request)
    local target, err = target_of(request)
    if not target then return nil, err end
    local query, query_err = query_of(request, target.target)
    if request.query ~= nil and not query then return nil, query_err end
    local reader, open_err = open_reader(target.reader)
    if not reader then return nil, open_err end
    local columns = {}
    local sample, sample_err
    if query then
        -- The tables of the query all answer the viewer, or the whole describe is refused.
        local _, check_err = check_tables(reader, tables_of(query), #(query.joins or {}))
        if check_err then return nil, check_err end
        local sample_query = {}
        for key, value in pairs(request.query) do sample_query[key] = value end
        -- A smaller explicit limit stays in the sample. A larger one gives way to the sample size.
        local asked = request.query.limit
        if not (type(asked) == "number" and asked < SAMPLE_ROWS) then sample_query.limit = nil end
        local read_columns
        sample, read_columns = query_read(reader, target.reader, target.target, sample_query, SAMPLE_ROWS)
        if not sample then return nil, read_columns end
        for _, column in ipairs(read_columns or {}) do
            columns[#columns + 1] = { name = column.name, type = column.type, nullable = column.nullable == true }
        end
    else
        local description, describe_err = call(reader, "describe", { target = target.target })
        if not description then return nil, describe_err end
        for _, column in ipairs(description.columns or {}) do
            local kind = dataset_query.frame_type(column.type)
            if kind then columns[#columns + 1] = { name = column.name, type = kind, nullable = column.nullable == true } end
        end
        sample, sample_err = plain_read(reader, target.reader, target.target, SAMPLE_ROWS)
        if not sample then return nil, sample_err end
    end
    local changes = sample["$meta"].changes
    return { columns = columns, changes = changes, sample = sample }
end

function M.read(request)
    local target, err = target_of(request)
    if not target then return nil, err end
    local limit, limit_err = read_limit(request)
    if not limit then return nil, limit_err end
    local query = request.query
    if query ~= nil and type(query) ~= "table" then return invalid("query must be an object") end
    local reader, open_err = open_reader(target.reader)
    if not reader then return nil, open_err end
    if query == nil then return plain_read(reader, target.reader, target.target, limit) end
    local result, read_err = query_read(reader, target.reader, target.target, query, limit)
    if not result then return nil, read_err end
    return result
end

-- The version covers the from table and each joined table. The describe of each runs as the viewer, so a table
-- that the viewer may not read refuses the whole call, also when another table has no data version.
-- A table with no data version gives false.
function M.version(request)
    local target, err = target_of(request)
    if not target then return nil, err end
    local tables, joins = { target.target }, 0
    local query, dates
    if request.query ~= nil then
        local query_err
        query, query_err, _, dates = query_of(request, target.target)
        if not query then return nil, query_err end
        tables, joins = tables_of(query), #(query.joins or {})
    end
    local reader, open_err = open_reader(target.reader)
    if not reader then return nil, open_err end
    local versions, check_err, descriptions = check_tables(reader, tables, joins)
    if not versions then return nil, check_err end
    if dates and #dates > 0 then
        local state = {}
        local date_err = apply_date_types(dates, type_lookup(reader, query, descriptions[target.target], state, descriptions), state)
        if date_err then return nil, date_err end
    end
    local pairs_list = {}
    for _, item in ipairs(versions) do
        if type(item[2]) ~= "string" or item[2] == "" then return false end
        pairs_list[#pairs_list + 1] = item
    end
    return token(pairs_list, dates)
end

return M
