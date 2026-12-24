-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Build only the structural read ABI. The store resolves identifiers and binds values.
local M = {}
local operations = { sum = true, count = true, avg = true, ratio = true }
local comparisons = { eq = true, ne = true, lt = true, lte = true, gt = true, gte = true }
local buckets = { year = true, quarter = true, month = true, day = true }
-- The store has no month of the year and no day of the week. They are read as a month or a day and folded after the read.
local folds = { month_of_year = "month", day_of_week = "day" }
local MONTH_NAMES = { "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" }
local DAY_NAMES = { "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun" }
local frame_types = { integer = "number", number = "number", string = "string",
    boolean = "boolean", date = "date", datetime = "string" }

function M.frame_type(column_type)
    return frame_types[column_type]
end

-- A query that is wrong in itself. The text names the wrong part of the query and holds no row value. The
-- adapter shows it to the builder of a page; a viewer gets a fixed text.
local function invalid(message)
    return nil, errors.new({ kind = errors.INVALID, message = message, details = { code = "invalid_query" } })
end

local function object(value, keys)
    if type(value) ~= "table" then return false end
    for key in pairs(value) do
        if not keys[key] then return false end
    end
    return true
end

local function list(value, maximum)
    if type(value) ~= "table" or #value > maximum then return false end
    local n = 0
    for key in pairs(value) do
        if type(key) ~= "number" or key < 1 or key % 1 ~= 0 or key > #value then return false end
        n = n + 1
    end
    return n == #value
end

local function field(value)
    return type(value) == "string" and #value > 0 and #value <= 128
end

local function identifier(value, maximum)
    return type(value) == "string" and #value <= maximum and value:match("^[a-z][a-z0-9_]*$") ~= nil
end

local function alias(value)
    return identifier(value, 16)
end

-- A column may name the table it belongs to (of) only in a source query, and only a declared alias.
local function of_ok(value, aliases, source_target)
    if value == nil then return true end
    return source_target ~= nil and aliases[value] == true
end

local join_kinds = { left = true, inner = true }

-- The joins of a readable source query, in the form of the readable contract (target, as, kind, via, of, on,
-- scope). The store checks the columns, the keys and the rights. This only checks the shape.
function M.joins(value, aliases)
    if not list(value, 8) then return invalid("Invalid joins") end
    local out = {}
    for i, join in ipairs(value) do
        -- A join names only aliases that an earlier source declared. of belongs to via, and on names its own sources.
        if not object(join, { target = true, as = true, kind = true, via = true, of = true, on = true, scope = true })
            or type(join.target) ~= "string" or #join.target > 512 or not join.target:match("^[^%s:]+:[^%s:]+$")
            or not alias(join.as) or aliases[join.as]
            or (join.kind ~= nil and not join_kinds[join.kind])
            or (join.via ~= nil and not identifier(join.via, 41))
            or (join.of ~= nil and (join.via == nil or not alias(join.of) or not aliases[join.of]))
            or (join.scope ~= nil and type(join.scope) ~= "table") then
            return invalid("Invalid join " .. i)
        end
        if (join.via == nil) == (join.on == nil) then return invalid("A join needs via or on") end
        local on
        if join.on ~= nil then
            if not list(join.on, 8) or #join.on == 0 then return invalid("Invalid join on") end
            on = {}
            for j, pair in ipairs(join.on) do
                if not object(pair, { left = true, right = true }) or not field(pair.right)
                    or not object(pair.left, { col = true, of = true }) or not field(pair.left.col)
                    or (pair.left.of ~= nil and (not alias(pair.left.of) or not aliases[pair.left.of])) then
                    return invalid("Invalid join on")
                end
                on[j] = { left = { col = pair.left.col, of = pair.left.of }, right = pair.right }
            end
        end
        aliases[join.as] = true
        out[i] = { target = join.target, as = join.as, kind = join.kind, via = join.via, of = join.of, on = on,
            scope = join.scope }
    end
    return out
end

-- compile(args, target) reads the query of the readable source: the target comes from the source, and the
-- query may carry joins, an alias of the from table (from_as) and an alias of the table of each column (of).
-- Relative dates: { date = today | week_start | month_start | quarter_start | year_start, shift = { days, months, years } }.
-- They resolve in UTC against the clock that the caller gives. The weeks start on Monday. A shift of months or
-- years keeps the day of the month, or the last day of the target month when that month is shorter. The days
-- of the shift are added after that.
local anchors = { today = true, week_start = true, month_start = true, quarter_start = true, year_start = true }
local shift_limits = { days = 36500, months = 1200, years = 100 }
local MAX_FILTERS = 32

local function days_from_civil(y, m, d)
    if m <= 2 then y = y - 1 end
    local era = math.floor(y / 400)
    local yoe = y - era * 400
    local doy = math.floor((153 * (m + (m > 2 and -3 or 9)) + 2) / 5) + d - 1
    local doe = yoe * 365 + math.floor(yoe / 4) - math.floor(yoe / 100) + doy
    return era * 146097 + doe - 719468
end

local function civil_from_days(z)
    z = z + 719468
    local era = math.floor(z / 146097)
    local doe = z - era * 146097
    local yoe = math.floor((doe - math.floor(doe / 1460) + math.floor(doe / 36524) - math.floor(doe / 146096)) / 365)
    local y = yoe + era * 400
    local doy = doe - (365 * yoe + math.floor(yoe / 4) - math.floor(yoe / 100))
    local mp = math.floor((5 * doy + 2) / 153)
    local d = doy - math.floor((153 * mp + 2) / 5) + 1
    local m = mp < 10 and mp + 3 or mp - 9
    if m <= 2 then y = y + 1 end
    return y, m, d
end

local function days_in_month(y, m)
    return days_from_civil(m == 12 and y + 1 or y, m == 12 and 1 or m + 1, 1) - days_from_civil(y, m, 1)
end

local function resolve_date(value, now)
    if not object(value, { date = true, shift = true }) or not anchors[value.date] then
        return invalid("A relative date needs date (today, week_start, month_start, quarter_start or year_start) and an optional shift")
    end
    local shift = value.shift or {}
    if type(shift) ~= "table" then return invalid("shift must be an object with days, months or years") end
    for key, amount in pairs(shift) do
        local limit = shift_limits[key]
        if not limit or type(amount) ~= "number" or amount % 1 ~= 0 or math.abs(amount) > limit then
            return invalid("shift takes whole numbers of days (up to 36500), months (up to 1200) or years (up to 100)")
        end
    end
    if type(now) ~= "number" then return invalid("The clock is not available") end
    local day = math.floor(now / 86400)
    local y, m, d = civil_from_days(day)
    if value.date == "week_start" then
        y, m, d = civil_from_days(day - (day + 3) % 7)
    elseif value.date == "month_start" then
        d = 1
    elseif value.date == "quarter_start" then
        m, d = 3 * math.floor((m - 1) / 3) + 1, 1
    elseif value.date == "year_start" then
        m, d = 1, 1
    end
    local total = y * 12 + (m - 1) + (shift.months or 0) + (shift.years or 0) * 12
    y, m = math.floor(total / 12), total % 12 + 1
    d = math.min(d, days_in_month(y, m))
    y, m, d = civil_from_days(days_from_civil(y, m, d) + (shift.days or 0))
    return string.format("%04d-%02d-%02d", y, m, d)
end

-- The relative dates of a compiled query are plain date texts. This sets the form that fits the type of each
-- column: a date column takes the text as it is, a datetime column takes the start of that day. Storage holds
-- a datetime with no zone (YYYY-MM-DDTHH:MM:SS), so the text has none.
-- type_of(of, field) answers the column type, or nil when the column is not known.
function M.apply_types(dates, type_of)
    for _, item in ipairs(dates or {}) do
        local kind = type_of(item.of, item.field)
        if kind == "datetime" then
            item.text = item.text:sub(1, 10) .. "T00:00:00"
            item.node.value = item.text
        elseif kind ~= "date" then
            return errors.new({ kind = errors.INVALID, details = { code = "invalid_query" },
                message = "A relative date needs a date or datetime column, and '" .. tostring(item.field) .. "' is not one" })
        end
    end
    return nil
end

-- The predicates of a filter list, in the form of the readable contract. A relative date value is resolved
-- with the clock and recorded in dates. count is a table that counts the filters of the whole query.
local function predicates_of(filters, aliases, source_target, now, counter, dates)
    if not list(filters, MAX_FILTERS) then return invalid("Invalid filters") end
    counter.total = counter.total + #filters
    if counter.total > MAX_FILTERS then return invalid("At most 32 filters in all, for the query and all measures together") end
    local predicates = {}
    for _, filter in ipairs(filters) do
        if not object(filter, { field = true, op = true, value = true, of = true }) or not field(filter.field)
            or not comparisons[filter.op] or not of_ok(filter.of, aliases, source_target) then
            return invalid("Invalid filter")
        end
        local kind = type(filter.value)
        local node
        if kind == "table" then
            local text, err = resolve_date(filter.value, now)
            if not text then return nil, err end
            node = { value = text }
            dates[#dates + 1] = { text = text, field = filter.field, of = filter.of, node = node }
        elseif kind ~= "string" and kind ~= "number" and kind ~= "boolean" then
            return invalid("Invalid filter value")
        else
            if kind == "number" and (filter.value ~= filter.value or math.abs(filter.value) == math.huge) then
                return invalid("Invalid filter number")
            end
            node = { value = filter.value }
        end
        predicates[#predicates + 1] = { op = filter.op, args = { { col = filter.field, of = filter.of }, node } }
    end
    return predicates
end

function M.compile(args, source_target, now)
    -- A query with no measures and no group_by gives plain rows: filters, order, limit, joins and columns.
    local plain = args ~= nil and type(args) == "table" and args.measures == nil and args.group_by == nil
    local keys = { group_by = true, measures = true, filters = true, order = true, limit = true,
        joins = true, from_as = true, columns = plain or nil }
    if type(source_target) ~= "string" or not source_target:match("^[^%s:]+:[^%s:]+$") then
        return invalid("Invalid target")
    end
    local target = source_target
    if not object(args, keys) then return invalid("Expected query arguments") end
    local joins, from_as, aliases = nil, nil, {}
    if args.from_as ~= nil then
        if not alias(args.from_as) then return invalid("Invalid from_as") end
        from_as = args.from_as
        aliases[from_as] = true
    end
    if args.joins ~= nil then
        local err
        joins, err = M.joins(args.joins, aliases)
        if not joins then return nil, err end
    end
    local group_field, bucket, group_of, fold = args.group_by, nil, nil, nil
    if type(group_field) == "table" then
        if not object(group_field, { field = true, bucket = true, of = true }) or not field(group_field.field)
            or not of_ok(group_field.of, aliases, source_target) then
            return invalid("group_by is the name of one column, or an object with field, and with bucket for a date")
        end
        if group_field.bucket ~= nil and (type(group_field.bucket) ~= "string"
            or not (buckets[group_field.bucket] or folds[group_field.bucket])) then
            return invalid("The bucket of group_by is year, quarter, month, day, month_of_year or day_of_week")
        end
        group_field, bucket, group_of = group_field.field, group_field.bucket, group_field.of
        if folds[bucket] then fold, bucket = bucket, folds[bucket] end
    elseif group_field ~= nil and not field(group_field) then
        return invalid("Invalid group_by field")
    end
    if not plain and (not list(args.measures, 16) or #args.measures == 0) then return invalid("Expected 1 to 16 measures") end
    local limit = args.limit
    if limit == nil then limit = 1000 end
    if type(limit) ~= "number" or limit % 1 ~= 0 or limit < 1 or limit > 1000 then
        return invalid("limit must be an integer from 1 to 1000")
    end

    local query: any = { from = { target = target, as = from_as }, select = {}, limit = limit, joins = joins }
    local fields, selected = {}, {}
    if group_field then
        local expr = { col = group_field, of = group_of }
        if bucket then expr = { fn = "bucket", args = { expr, { value = bucket } } } end
        -- Bare columns retain their names, including imported headers with spaces.
        query.select[1] = { expr = expr }
        query.group_by = { expr }
        fields[1] = { name = group_field, role = "dimension", type = bucket and "string" or nil }
        selected[group_field] = true
    end
    local counter, dates = { total = 0 }, {}
    local top_predicates
    if args.filters ~= nil then
        local err
        top_predicates, err = predicates_of(args.filters, aliases, source_target, now, counter, dates)
        if not top_predicates then return nil, err end
    end
    for _, measure in ipairs(args.measures or {}) do
        if not object(measure, { op = true, field = true, as = true, of = true, over = true, filters = true })
            or not operations[measure.op]
            or not identifier(measure.as, 41) or selected[measure.as] or not of_ok(measure.of, aliases, source_target) then
            return invalid("Invalid measure or duplicate output name")
        end
        if (measure.op ~= "count" or measure.field ~= nil) and not field(measure.field) then
            return invalid("sum, avg and ratio require a field; count accepts an optional field")
        end
        if (measure.op == "ratio") ~= (measure.over ~= nil) or (measure.over ~= nil and not field(measure.over)) then
            return invalid("ratio requires over, and only ratio takes it")
        end
        local filter
        if measure.filters ~= nil then
            local predicates, err = predicates_of(measure.filters, aliases, source_target, now, counter, dates)
            if not predicates then return nil, err end
            if #predicates > 0 then filter = { ["and"] = predicates } end
        end
        if fold == "day_of_week" and (measure.op == "avg" or measure.op == "ratio") then
            return invalid("The measure '" .. tostring(measure.as) .. "' (" .. measure.op .. ") cannot be read by day_of_week, because a weekday "
                .. "has many days in one year and an " .. measure.op .. " cannot be added. Use sum or count, or group by month_of_year "
                .. "with a filter that keeps one year")
        end
        if fold and (measure.op == "avg" or measure.op == "ratio") and filter == nil then
            return invalid("The measure '" .. tostring(measure.as) .. "' (" .. measure.op .. ") needs a filter that keeps one year when the group is "
                .. fold .. ", because an " .. measure.op .. " of several years cannot be added")
        end
        local expr
        if measure.op == "ratio" then
            local function total(name)
                return { fn = "sum", args = { { col = name, of = measure.of } }, filter = filter }
            end
            expr = { fn = "div", args = { total(measure.field), { fn = "nullif", args = { total(measure.over), { value = 0 } } } } }
        else
            expr = { fn = measure.op, filter = filter }
            if measure.field then expr.args = { { col = measure.field, of = measure.of } } end
            -- A count of a month that has no rows in its filter is no value, not 0.
            if fold and measure.op == "count" and filter then expr = { fn = "nullif", args = { expr, { value = 0 } } } end
        end
        query.select[#query.select + 1] = { expr = expr, as = measure.as }
        fields[#fields + 1] = { name = measure.as, type = "number", role = "measure",
            additive = measure.op ~= "avg" and measure.op ~= "ratio", nullable = measure.op ~= "count" }
        selected[measure.as] = true
    end
    if plain and args.columns ~= nil then
        if not list(args.columns, 17) or #args.columns == 0 then return invalid("columns must list 1 to 17 columns") end
        for _, item in ipairs(args.columns) do
            local name, column_of, as_name = item, nil, nil
            if type(item) == "table" then
                if not object(item, { field = true, of = true, as = true }) then return invalid("A column is a name or {field, of, as}") end
                name, column_of, as_name = item.field, item.of, item.as
                if as_name ~= nil and not identifier(as_name, 41) then return invalid("Invalid column name 'as'") end
            end
            if not field(name) or not of_ok(column_of, aliases, source_target) then return invalid("Invalid column in columns") end
            local out_name = as_name or name
            if selected[out_name] then return invalid("Two columns are named '" .. tostring(out_name) .. "'; give one an as") end
            selected[out_name] = true
            query.select[#query.select + 1] = { expr = { col = name, of = column_of }, as = as_name }
            fields[#fields + 1] = { name = out_name, role = "dimension" }
        end
    end
    if bucket then
        -- Storage expressions need an identifier alias; imported headers need not be identifiers.
        local alias = "bucket_group"
        while selected[alias] do alias = alias .. "_" end
        query.select[1].as = alias
        fields[1].read_name = alias
    end

    if top_predicates and #top_predicates > 0 then query.where = { ["and"] = top_predicates } end

    if args.order ~= nil and not list(args.order, 17) then return invalid("Invalid order") end
    if fold and args.order and #args.order > 0 then
        return invalid("The group " .. fold .. " has its own order (" .. (fold == "month_of_year" and "Jan to Dec" or "Mon to Sun") .. "); remove order")
    end
    if args.order and #args.order > 0 then
        query.order_by = {}
        for _, order in ipairs(args.order) do
            local order_keys = { field = true, direction = true, of = plain or nil }
            if not object(order, order_keys)
                or (order.direction ~= nil and order.direction ~= "asc" and order.direction ~= "desc") then
                return invalid("Order must name a field and use asc or desc")
            end
            local expr
            if plain then
                if not field(order.field) or not of_ok(order.of, aliases, source_target) then return invalid("Invalid order field") end
                expr = { col = order.field, of = order.of }
            else
                if not selected[order.field] then return invalid("Order must name a selected field") end
                expr = { ref = order.field }
                if order.field == group_field then
                    expr = bucket and { ref = fields[1].read_name } or { col = group_field, of = group_of }
                end
            end
            query.order_by[#query.order_by + 1] = { expr = expr, dir = order.direction or "asc" }
        end
    end
    -- Plain rows without a columns list take all the columns of the table. The caller fills them in.
    if plain and args.columns == nil then fields = nil end
    return query, nil, fields, dates, plain, fold
end

-- Folds the rows of a month or day bucket into Jan to Dec or Mon to Sun. An additive measure adds the values that
-- the months of different years give. A month or day with no value in any measure is dropped. The second answer is
-- true when the store gave fewer groups than it had, so the folded values are partial.
function M.fold(result, fields, kind)
    local names = kind == "month_of_year" and MONTH_NAMES or DAY_NAMES
    local group_name = fields[1].read_name or fields[1].name
    local groups, order = {}, {}
    for _, row in ipairs(result.rows) do
        local key = row[group_name]
        local y, m, d = tostring(key):match("^(%d%d%d%d)%-(%d%d)%-?(%d*)")
        local index
        if y and kind == "month_of_year" then
            index = tonumber(m)
        elseif y and d ~= "" then
            index = (days_from_civil(tonumber(y) or 1970, tonumber(m) or 1, tonumber(d) or 1) + 3) % 7 + 1
        end
        if not index or not names[index] then return invalid("Unexpected bucket value in the read") end
        local group = groups[index]
        if not group then
            group = { index = index, values = {} }
            groups[index] = group
            order[#order + 1] = group
        end
        for i = 2, #fields do
            local name = fields[i].read_name or fields[i].name
            local value = row[name]
            if value ~= nil then
                local seen = group.values[name]
                if seen == nil then
                    group.values[name] = value
                elseif fields[i].additive == false then
                    return invalid("The measure '" .. tostring(fields[i].name) .. "' has values for more than one year in "
                        .. names[index] .. "; use a filter that keeps one year")
                else
                    group.values[name] = seen + value
                end
            end
        end
    end
    table.sort(order, function(a, b) return a.index < b.index end)
    local rows = {}
    for _, group in ipairs(order) do
        if next(group.values) ~= nil then
            local row = { [group_name] = names[group.index] }
            for name, value in pairs(group.values) do row[name] = value end
            rows[#rows + 1] = row
        end
    end
    local page = {}
    for key, value in pairs(type(result.page) == "table" and result.page or {}) do page[key] = value end
    local partial = type(page.filtered) == "number" and page.filtered > #result.rows or nil
    page.filtered, page.returned = #rows, #rows
    local folded = {}
    for key, value in pairs(result) do folded[key] = value end
    folded.rows, folded.page = rows, page
    return folded, partial
end

function M.rows(result, fields, limit, max_columns)
    if type(result) ~= "table" or result.success ~= true then return invalid("Invalid readable result") end
    if not list(result.columns, max_columns or 17) or #result.columns ~= #fields or not list(result.rows, limit) then
        return invalid("Unexpected readable columns or row count")
    end
    -- Storage aggregates before LIMIT, so an explicit top-N keeps complete groups.
    if type(result.page) ~= "table" or type(result.page.filtered) ~= "number" then
        return invalid("Missing readable page counts")
    end
    local columns = {}
    for i, column in ipairs(result.columns) do
        if column.name ~= (fields[i].read_name or fields[i].name) or not frame_types[column.type]
            or type(column.nullable) ~= "boolean" then
            return invalid("Unsupported readable column")
        end
        local kind = frame_types[column.type]
        if fields[i].type and fields[i].type ~= kind then
            return invalid(fields[i].role == "measure" and "A measure must be numeric" or "A bucket must be text")
        end
        columns[i] = { name = fields[i].name, read_name = column.name, type = kind, nullable = column.nullable }
    end
    local rows = {}
    for _, row in ipairs(result.rows) do
        if type(row) ~= "table" then return invalid("Invalid readable row") end
        local cells = {}
        for i, column in ipairs(columns) do
            local value = row[column.read_name]
            if value == nil then
                if not column.nullable then return invalid("Null in a required column") end
                value = { ["$null"] = true }
            elseif type(value) == "number" and (value ~= value or math.abs(value) == math.huge
                or (value % 1 == 0 and math.abs(value) > 9007199254740991)) then
                return invalid("Number cannot be represented safely in a dashboard frame")
            elseif type(value) ~= "string" and type(value) ~= "number" and type(value) ~= "boolean" then
                return invalid("Invalid readable cell")
            end
            cells[i] = { name = column.name, type = column.type, nullable = column.nullable, value = value }
        end
        rows[#rows + 1] = { cells = cells }
    end
    return rows, nil, columns
end

return M
