-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A second kickside.data:readable fixture for the readable source: several tables, joins, versions and data
-- ages that the test sets through the call context. It answers only the viewer "source-viewer" and refuses
-- the table "denied" (and a joined "denied") as the Storage binding does.
local security = require("security")
local ctx = require("ctx")

local P = "fake.store:"

-- ctx.get answers a second value for a missing key; keep only the first.
local function cget(key)
    local value = ctx.get(key)
    return value
end

local TABLES = {
    sales = {
        columns = { { name = "month", type = "string", nullable = false }, { name = "region", type = "string", nullable = false },
            { name = "revenue", type = "number", nullable = false }, { name = "store_id", type = "integer", nullable = false },
            { name = "booked_on", type = "date", nullable = false } },
    },
    stores = {
        columns = { { name = "store_id", type = "integer", nullable = false }, { name = "store_name", type = "string", nullable = false } },
    },
    big = {
        columns = { { name = "code", type = "string", nullable = false }, { name = "amount", type = "number", nullable = false } },
    },
    wide = {
        columns = (function()
            local out = {}
            for i = 1, 18 do out[i] = { name = "c" .. i, type = "integer", nullable = false } end
            return out
        end)(),
    },
    plain = {
        columns = { { name = "n", type = "integer", nullable = false } },
    },
    months24 = {
        columns = { { name = "booked_on", type = "date", nullable = false }, { name = "revenue", type = "number", nullable = false } },
    },
    yearly = {
        columns = { { name = "booked_on", type = "date", nullable = false }, { name = "revenue", type = "number", nullable = false },
            { name = "returns", type = "number", nullable = false } },
    },
    events = {
        columns = { { name = "created", type = "datetime", nullable = false }, { name = "region", type = "string", nullable = false },
            { name = "revenue", type = "number", nullable = false } },
    },
}

local function rows_of(name)
    if name == "sales" then
        return {
            { month = "2026-01", region = "EMEA", revenue = 100, store_id = 1, booked_on = "2026-01-05" },
            { month = "2026-01", region = "NA", revenue = 50, store_id = 2, booked_on = "2026-01-06" },
            { month = "2026-02", region = "EMEA", revenue = 300, store_id = 1, booked_on = "2026-02-05" },
            { month = "2026-03", region = "NA", revenue = 70, store_id = 2, booked_on = "2026-03-01" },
        }
    elseif name == "months24" then
        local rows = {}
        for i = 0, 23 do
            rows[#rows + 1] = { booked_on = string.format("%d-%02d-15", 2024 + i // 12, i % 12 + 1), revenue = i + 1 }
        end
        return rows
    elseif name == "yearly" then
        return {
            { booked_on = "2025-01-10", revenue = 10, returns = 0 }, { booked_on = "2025-02-10", revenue = 20, returns = 0 },
            { booked_on = "2025-03-10", revenue = 30, returns = 0 }, { booked_on = "2026-01-10", revenue = 15, returns = 0 },
            { booked_on = "2026-02-09", revenue = 25, returns = 5 }, { booked_on = "2025-01-12", revenue = 5, returns = 0 },
        }
    elseif name == "events" then
        return {
            { created = "2026-02-09T23:59:59", region = "EMEA", revenue = 10 },
            { created = "2026-02-10T08:30:00", region = "NA", revenue = 20 },
            { created = "2026-03-01T12:15:00", region = "EMEA", revenue = 40 },
        }
    elseif name == "stores" then
        return { { store_id = 1, store_name = "Berlin" }, { store_id = 2, store_name = "Austin" } }
    elseif name == "big" then
        local rows = {}
        for i = 1, 1200 do rows[i] = { code = string.format("g%04d", i), amount = i } end
        return rows
    elseif name == "wide" then
        local row = {}
        for i = 1, 18 do row["c" .. i] = i end
        return { row }
    elseif name == "plain" then
        local rows = {}
        for i = 1, 30 do rows[i] = { n = i } end
        return rows
    end
end

local function refuse(code, scope)
    return { success = false, error = { code = code, message = "Private source detail", retriable = false, scope = scope or "identity" } }
end

local function short(target)
    return (target:gsub("^fake%.store:", ""))
end

local function describe(target)
    local name = short(target)
    if name == "denied" or name == "missing" then return refuse(name == "denied" and "permission_denied" or "not_found") end
    local table_ = TABLES[name]
    if not table_ then return refuse("not_found") end
    local version = cget("v_" .. name)
    if version == nil then version = "1" end
    local max_joins = cget("max_joins")
    local columns_version = cget("c_" .. name) or "1"
    local description = { success = true, target = target, title = name, loadable = false, columns = table_.columns,
        key = {}, unique = {}, columns_version = columns_version, relations = {}, pseudo_columns = { "@id" },
        capabilities = { aggregate = true, join = "adhoc", derived = cget("no_derived") == nil, filtered_aggregates = cget("no_filtered") == nil,
            window = {}, buckets = { "year", "quarter", "month", "day" }, text = {},
            lineage = { run_id = false }, row_ids = cget("no_row_ids") == nil, period_latest = false, render = false },
        limits = { max_rows = 1000, default_rows = 1000, max_groups = tonumber(cget("max_groups")) or 1000,
            max_joins = max_joins ~= nil and (name == "sales" and tonumber(max_joins) or 0) or 3,
            max_in_values = 1000, max_lookup_keys = 1000, max_period_in = 1000,
            max_depth = 16, max_nodes = 512, max_select = 17 },
        data_version = version }
    if version == "missing" then description.data_version = nil end
    return description
end

local comparisons = {
    eq = function(a, b) return a == b end, ne = function(a, b) return a ~= b end,
    lt = function(a, b) return a < b end, lte = function(a, b) return a <= b end,
    gt = function(a, b) return a > b end, gte = function(a, b) return a >= b end,
}

local function matches(row, where)
    if not where then return true end
    for _, predicate in ipairs(where["and"]) do
        local value = row[predicate.args[1].col]
        if value == nil or not comparisons[predicate.op](value, predicate.args[2].value) then return false end
    end
    return true
end

local function aggregate(expr, rows)
    if expr.fn == "div" then
        local top, bottom = aggregate(expr.args[1], rows), aggregate(expr.args[2], rows)
        if top == nil or bottom == nil then return nil end
        return top / bottom
    elseif expr.fn == "nullif" then
        local value = aggregate(expr.args[1], rows)
        if value == expr.args[2].value then return nil end
        return value
    end
    if expr.filter then
        local kept = {}
        for _, row in ipairs(rows) do if matches(row, expr.filter) then kept[#kept + 1] = row end end
        rows = kept
    end
    local sum, count = 0, 0
    for _, row in ipairs(rows) do
        local value = expr.args and row[expr.args[1].col] or nil
        if not expr.args or value ~= nil then
            count = count + 1
            if expr.fn ~= "count" then sum = sum + value end
        end
    end
    if expr.fn == "count" then return count end
    if count == 0 then return nil end
    return expr.fn == "avg" and sum / count or sum
end

local function group_value(expr, row)
    if expr.col then return row[expr.col] end
    local text = tostring(row[expr.args[1].col])
    local bucket = expr.args[2].value
    if bucket == "year" then return text:sub(1, 4) end
    if bucket == "month" then return text:sub(1, 7) end
    return text:sub(1, 10)
end

local function joined_rows(request, source)
    local rows = source
    for _, join in ipairs(request.joins or {}) do
        local name = short(join.target)
        local description = describe(join.target)
        if description.success ~= true then
            return nil, { success = false, error = { code = "invalid_request", message = "Private source detail",
                retriable = false, scope = "identity", details = { reason = "invalid_query",
                    problems = { { code = "unknown_target", path = "/joins/0/target", message = "unknown target" } } } } }
        end
        local out = {}
        for _, row in ipairs(rows) do
            local copy = {}
            for key, value in pairs(row) do copy[key] = value end
            for _, other in ipairs(rows_of(name) or {}) do
                local ok = true
                for _, pair in ipairs(join.on or {}) do
                    if row[pair.left.col] ~= other[pair.right] then ok = false end
                end
                if ok then
                    for key, value in pairs(other) do if copy[key] == nil then copy[key] = value end end
                end
            end
            out[#out + 1] = copy
        end
        rows = out
    end
    return rows
end

local function query(request)
    local actor = security.actor()
    if not actor or actor:id() ~= "source-viewer" then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "Viewer identity changed" })
    end
    local asked = request.target or (request.from and request.from.target)
    if asked == P .. "broken" then
        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "Private source detail" })
    end
    -- list: { query? }
    if request.target == nil and request.from == nil then
        local out = {}
        for _, name in ipairs({ "sales", "stores", "big", "wide", "plain", "yearly", "months24" }) do
            if not request.query or name:find(request.query, 1, true) then
                out[#out + 1] = { id = P .. name, title = "Table " .. name, loadable = false }
            end
        end
        return { success = true, targets = out }
    end
    if request.target then return describe(request.target) end

    local from = describe(request.from.target)
    if from.success ~= true then return from end
    local known = { ["@id"] = true }
    for _, column in ipairs(from.columns) do known[column.name] = true end
    for _, join in ipairs(request.joins or {}) do
        local joined = describe(join.target)
        if joined.success == true then
            for _, column in ipairs(joined.columns) do known[column.name] = true end
        else
            known = setmetatable({}, { __index = function() return true end })
            break
        end
    end
    local function bad_column(node, path)
        if type(node) ~= "table" or node.of ~= nil or node.col == nil or known[node.col] then return nil end
        local text = node.col == "secret_col" and "Private source detail" or ("no column '" .. node.col .. "' in the target")
        local code = node.col == "secret_col" and "internal_thing" or "unknown_column"
        return { success = false, error = { code = "invalid_request", message = "Private source detail", retriable = false,
            scope = "identity", details = { reason = "invalid_query", problems = { { code = code, path = path, message = text,
                hint = node.col == "nope" and "did you mean revenue?" or nil } } } } }
    end
    for i, item in ipairs(request.select or {}) do
        local refused = bad_column(item.expr, "/select/" .. (i - 1))
        if refused then return refused end
        for _, arg in ipairs(item.expr.args or {}) do
            refused = bad_column(arg, "/select/" .. (i - 1) .. "/args")
            if refused then return refused end
        end
    end
    for i, order in ipairs(request.order_by or {}) do
        local refused = bad_column(order.expr, "/order_by/" .. (i - 1))
        if refused then return refused end
    end
    -- Like Storage, a datetime column takes only a moment written YYYY-MM-DDTHH:MM:SS, with no zone.
    local datetimes = {}
    for _, column in ipairs(from.columns) do
        if column.type == "datetime" then datetimes[column.name] = true end
    end
    local function datetime_mismatch(where, path)
        for i, predicate in ipairs(where and where["and"] or {}) do
            local column, literal = predicate.args[1].col, predicate.args[2] and predicate.args[2].value
            if datetimes[column] and type(literal) == "string"
                and not literal:match("^%d%d%d%d%-%d%d%-%d%dT%d%d:%d%d:%d%d$") then
                return { success = false, error = { code = "invalid_request", message = "Private source detail", retriable = false,
                    scope = "identity", details = { reason = "invalid_query", problems = { { code = "type_mismatch",
                        path = path .. "/and/" .. (i - 1), message = '"' .. literal .. '" does not fit datetime ' .. column,
                        hint = "compare values of one type" } } } } }
            end
        end
        return nil
    end
    local refused_time = datetime_mismatch(request.where, "/where")
    local function in_expr(expr, path)
        local found = datetime_mismatch(expr.filter, path .. "/filter")
        for j, arg in ipairs(expr.args or {}) do
            found = found or (type(arg) == "table" and in_expr(arg, path .. "/args/" .. (j - 1)))
        end
        return found or nil
    end
    for i, item in ipairs(request.select or {}) do
        refused_time = refused_time or in_expr(item.expr, "/select/" .. (i - 1))
    end
    if refused_time then return refused_time end
    local source, failure = joined_rows(request, rows_of(short(request.from.target)))
    if not source then return failure end
    local versions, updated, columns_versions = {}, {}, {}
    local used = { request.from.target }
    for _, join in ipairs(request.joins or {}) do used[#used + 1] = join.target end
    for _, name in ipairs(used) do
        versions[name] = describe(name).data_version
        columns_versions[name] = describe(name).columns_version
        local at = cget("at_" .. short(name))
        if at ~= nil then updated[name] = at end
    end

    local groups, group_expr = {}, request.group_by and request.group_by[1]
    if not group_expr then groups[1] = { rows = {} } end
    for _, row in ipairs(source) do
        if matches(row, request.where) then
            local key = group_expr and group_value(group_expr, row) or nil
            local group
            for _, candidate in ipairs(groups) do if candidate.key == key then group = candidate break end end
            if not group then
                group = { key = key, rows = {} }
                groups[#groups + 1] = group
            end
            group.rows[#group.rows + 1] = row
        end
    end
    local aggregated = group_expr ~= nil
    for _, item in ipairs(request.select) do if item.expr.fn and item.expr.fn ~= "bucket" then aggregated = true end end

    local columns, rows = {}, {}
    local function column_type(name)
        for _, column in ipairs(from.columns) do if column.name == name then return column.type, column.nullable end end
        return "string", false
    end
    for i, item in ipairs(request.select) do
        local name = item.as or item.expr.col
        if item.expr.fn == "bucket" then
            columns[i] = { name = name, type = "string", nullable = false }
        elseif item.expr.col then
            local kind, nullable = column_type(item.expr.col)
            columns[i] = { name = name, type = kind, nullable = nullable }
        else
            columns[i] = { name = name, type = item.expr.fn == "count" and "integer" or "number", nullable = item.expr.fn ~= "count" }
        end
    end
    if aggregated then
        for _, group in ipairs(groups) do
            local row = {}
            for i, item in ipairs(request.select) do
                if item.expr.col or item.expr.fn == "bucket" then row[columns[i].name] = group.key
                else row[columns[i].name] = aggregate(item.expr, group.rows) end
            end
            rows[#rows + 1] = row
        end
    else
        local matched = {}
        for index, row in ipairs(source) do
            if matches(row, request.where) then
                local copy = { ["@id"] = string.format("%06d", index) }
                for key, value in pairs(row) do copy[key] = value end
                matched[#matched + 1] = copy
            end
        end
        if request.order_by then
            table.sort(matched, function(a, b)
                for _, order in ipairs(request.order_by) do
                    local left, right = a[order.expr.col or order.expr.ref], b[order.expr.col or order.expr.ref]
                    if left ~= right then
                        if order.dir == "desc" then return left > right end
                        return left < right
                    end
                end
                return false
            end)
        end
        for _, row in ipairs(matched) do
            local out = {}
            for i, item in ipairs(request.select) do out[columns[i].name] = row[item.expr.col] end
            rows[#rows + 1] = out
        end
    end
    if aggregated and request.order_by then
        table.sort(rows, function(a, b)
            for _, order in ipairs(request.order_by) do
                local name = order.expr.col or order.expr.ref
                local left, right = a[name], b[name]
                if left ~= right then
                    if left == nil then return false end
                    if right == nil then return true end
                    if order.dir == "desc" then return left > right end
                    return left < right
                end
            end
            return false
        end)
    end
    local filtered = #rows
    local limit = request.limit
    if aggregated then limit = math.min(limit, tonumber(cget("max_groups")) or 1000) end
    while #rows > limit do table.remove(rows) end
    local result = { success = true, columns = columns, rows = rows,
        page = { total = #source, filtered = filtered, returned = #rows, offset = 0, limit = limit },
        data_versions = versions, columns_versions = columns_versions, stats = { duration_ms = 0 } }
    if next(updated) then result.data_updated_ats = updated end
    for name, _ in pairs(versions) do
        if cget("v_" .. short(name)) == "missing" then result.data_versions[name] = nil end
    end
    return result
end

-- A reader whose list fails in the way that the call context names.
local function unstable(request)
    local mode = cget("unstable_list")
    if mode == "failed" then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "Private source detail" }) end
    if mode == "thrown" then error("Private source detail") end
    if mode == "malformed" then return { success = true } end
    if mode == "denied" then return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "Private source detail" }) end
    return { success = true, targets = {} }
end

return { query = query, unstable = unstable }
