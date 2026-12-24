-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local dataset_query = require("dataset_query")

local TARGET = "example.store:demo_sales"

local function arguments()
    return { group_by = "month", measures = {
        { op = "sum", field = "revenue", as = "revenue" }, { op = "count", as = "orders" },
        { op = "avg", field = "revenue", as = "average" },
    } }
end

local function bucket_arguments(bucket, field)
    local args = arguments()
    args.group_by = { field = field or "ordered_on", bucket = bucket }
    args.order = { { field = args.group_by.field, direction = "asc" } }
    return args
end

local function define_tests()
    test.describe("dataset structural query", function()
        test.it("builds grouping and sum, row count and average without raw SQL", function()
            local query, err = dataset_query.compile(arguments(), TARGET)
            test.is_nil(err)
            test.eq(query.from.target, "example.store:demo_sales")
            test.eq(query.group_by[1].col, "month")
            test.eq(query.select[2].expr.fn, "sum")
            test.eq(query.select[2].expr.args[1].col, "revenue")
            test.eq(query.select[3].expr.fn, "count")
            test.is_nil(query.select[3].expr.args)
            test.eq(query.select[4].expr.fn, "avg")
            test.eq(query.limit, 1000)
            test.is_nil(query.sql)
        end)

        test.it("counts non-null values and supports totals without grouping", function()
            local args = { measures = { { op = "count", field = "revenue", as = "orders" } } }
            local query, err = dataset_query.compile(args, TARGET)
            test.is_nil(err)
            test.is_nil(query.group_by)
            test.eq(query.select[1].expr.args[1].col, "revenue")
        end)

        test.it("selects, groups and orders the Storage bucket with the original output field", function()
            local args = bucket_arguments("month", "Order Date")
            args.measures[1].as = "bucket_group"
            local query, err, fields = dataset_query.compile(args, TARGET)
            test.is_nil(err)
            test.eq(query.select[1].expr.fn, "bucket")
            test.eq(query.select[1].expr.args[1].col, "Order Date")
            test.eq(query.select[1].expr.args[2].value, "month")
            test.eq(query.group_by[1].fn, "bucket")
            test.eq(query.group_by[1].args[1].col, "Order Date")
            test.eq(query.group_by[1].args[2].value, "month")
            test.eq(query.select[1].as, "bucket_group_")
            test.eq(query.order_by[1].expr.ref, query.select[1].as)
            test.eq(query.order_by[1].dir, "asc")
            test.eq(fields[1].name, "Order Date")
            test.eq(fields[1].type, "string")
        end)

        test.it("binds filter values including SQL text and false, and orders selected fields", function()
            local args = arguments()
            args.filters = { { field = "region", op = "eq", value = "x' OR 1=1 --" },
                { field = "active", op = "eq", value = false } }
            args.order = { { field = "revenue", direction = "desc" }, { field = "month" } }
            args.limit = 25
            local query, err = dataset_query.compile(args, TARGET)
            test.is_nil(err)
            test.eq(query.where["and"][1].args[2].value, args.filters[1].value)
            test.eq(query.where["and"][2].args[2].value, false)
            test.eq(query.order_by[1].expr.ref, "revenue")
            test.eq(query.order_by[2].expr.col, "month")
            test.eq(query.limit, 25)
        end)

        local invalid = {
            { "dataset key", function(a) a.dataset = "other:private" end },
            { "unknown argument", function(a) a.sql = "SELECT *" end },
            { "missing measures", function(a) a.measures = {} end },
            { "unsupported operation", function(a) a.measures[1].op = "delete" end },
            { "missing sum field", function(a) a.measures[1].field = nil end },
            { "duplicate alias", function(a) a.measures[2].as = "revenue" end },
            { "group alias collision", function(a) a.measures[1].as = "month" end },
            { "bucket group alias collision", function(a) a.group_by = { field = "revenue", bucket = "month" } end },
            { "unsupported bucket", function(a) a.group_by = { field = "ordered_on", bucket = "week" } end },
            { "list of columns", function(a) a.group_by = { "ordered_on" } end },
            { "missing bucket field", function(a) a.group_by = { bucket = "month" } end },
            { "non-string bucket", function(a) a.group_by = { field = "ordered_on", bucket = {} } end },
            { "unknown bucket argument", function(a) a.group_by = { field = "ordered_on", bucket = "month", sql = "raw" } end },
            { "SQL alias", function(a) a.measures[1].as = "revenue;drop" end },
            { "zero limit", function(a) a.limit = 0 end },
            { "large limit", function(a) a.limit = 1001 end },
            { "fractional limit", function(a) a.limit = 1.5 end },
            { "boolean limit", function(a) a.limit = false end },
            { "unknown sort column", function(a) a.order = { { field = "secret" } } end },
            { "invalid direction", function(a) a.order = { { field = "month", direction = "DROP" } } end },
            { "invalid predicate", function(a) a.filters = { { field = "revenue", op = "sql", value = 1 } } end },
            { "non-scalar filter", function(a) a.filters = { { field = "revenue", op = "eq", value = {} } } end },
        }
        for _, item in ipairs(invalid) do
            test.it("refuses " .. item[1], function()
                local args = arguments()
                item[2](args)
                local query, err = dataset_query.compile(args, TARGET)
                test.is_nil(query)
                test.not_nil(err)
                test.eq(err:kind(), errors.INVALID)
            end)
        end
    end)

    test.describe("relative dates, measure filters and ratio", function()
        local MARCH_31_2026, MARCH_31_2028 = 1774958400, 1838104200
        local MARCH_15_2026, JAN_15_2026 = 1773532800, 1768521540
        local DEC_15_2026, AUG_20_2026 = 1797328800, 1787220000

        local function resolved(value, now)
            local args = { measures = { { op = "count", as = "orders" } },
                filters = { { field = "booked_on", op = "gte", value = value } } }
            local query, err, _, dates = dataset_query.compile(args, TARGET, now)
            test.is_nil(err)
            test.not_nil(query)
            test.eq(#dates, 1)
            test.eq(query.where["and"][1].args[2].value, dates[1].text)
            return dates[1].text
        end

        test.it("resolves today and the starts of week, month, quarter and year in UTC", function()
            test.eq(resolved({ date = "today" }, MARCH_31_2026), "2026-03-31")
            test.eq(resolved({ date = "month_start" }, MARCH_15_2026), "2026-03-01")
            test.eq(resolved({ date = "week_start" }, DEC_15_2026), "2026-12-14")
            test.eq(resolved({ date = "quarter_start" }, AUG_20_2026), "2026-07-01")
            test.eq(resolved({ date = "year_start" }, AUG_20_2026), "2026-01-01")
        end)

        test.it("gives the first day of the last month for month_start with a shift of -1 month", function()
            test.eq(resolved({ date = "month_start", shift = { months = -1 } }, MARCH_15_2026), "2026-02-01")
            test.eq(resolved({ date = "month_start", shift = { months = -1 } }, JAN_15_2026), "2025-12-01")
        end)

        test.it("clamps a month shift to the last day of the target month", function()
            test.eq(resolved({ date = "today", shift = { months = -1 } }, MARCH_31_2026), "2026-02-28")
            test.eq(resolved({ date = "today", shift = { months = -1 } }, MARCH_31_2028), "2028-02-29")
            test.eq(resolved({ date = "today", shift = { years = -1 } }, MARCH_31_2028 - 31 * 86400), "2027-02-28")
        end)

        test.it("adds days after the months and years", function()
            test.eq(resolved({ date = "today", shift = { days = -30 } }, MARCH_31_2026), "2026-03-01")
            test.eq(resolved({ date = "month_start", shift = { months = 1, days = -1 } }, MARCH_15_2026), "2026-03-31")
        end)

        test.it("refuses an invalid relative date", function()
            local bad = {
                { date = "tomorrow" }, { date = "today", shift = { weeks = 1 } }, { date = "today", shift = { days = 1.5 } },
                { date = "today", shift = { days = "1" } }, { date = "today", shift = { months = 1201 } },
                { date = "today", shift = 3 }, { shift = { days = 1 } }, { date = "today", extra = true },
            }
            for _, value in ipairs(bad) do
                local args = { measures = { { op = "count", as = "orders" } },
                    filters = { { field = "booked_on", op = "gte", value = value } } }
                local query, err = dataset_query.compile(args, TARGET, MARCH_15_2026)
                test.is_nil(query, tostring(value.date) .. tostring(value.extra))
                test.eq(err:kind(), errors.INVALID)
            end
        end)

        test.it("sets the form of the date for the column type, with no zone on a datetime", function()
            local args = { measures = { { op = "count", as = "orders" } },
                filters = { { field = "booked_on", op = "gte", value = { date = "month_start" } },
                    { field = "created", op = "lt", value = { date = "today", shift = { days = 1 } } },
                    { field = "label", op = "eq", value = { date = "today" } } } }
            local query, _, _, dates = dataset_query.compile(args, TARGET, MARCH_15_2026)
            local err = dataset_query.apply_types({ dates[1], dates[2] }, function(_, field)
                return field == "booked_on" and "date" or "datetime"
            end)
            test.is_nil(err)
            test.eq(query.where["and"][1].args[2].value, "2026-03-01")
            -- Storage takes a datetime as YYYY-MM-DDTHH:MM:SS, with no zone.
            test.eq(query.where["and"][2].args[2].value, "2026-03-16T00:00:00")
            test.is_true(query.where["and"][2].args[2].value:match("^%d%d%d%d%-%d%d%-%d%dT%d%d:%d%d:%d%d$") ~= nil)
            local refused = dataset_query.apply_types({ dates[3] }, function() return "string" end)
            test.not_nil(refused)
            test.eq(refused:kind(), errors.INVALID)
        end)

        test.it("compiles the filters of a measure to the filter of the aggregate", function()
            local args = { measures = {
                { op = "sum", field = "revenue", as = "this_month",
                    filters = { { field = "booked_on", op = "gte", value = "2026-03-01" }, { field = "region", op = "eq", value = "EMEA" } } },
                { op = "count", as = "orders" },
            } }
            local query, err = dataset_query.compile(args, TARGET, MARCH_15_2026)
            test.is_nil(err)
            local expr = query.select[1].expr
            test.eq(expr.fn, "sum")
            test.eq(#expr.filter["and"], 2)
            test.eq(expr.filter["and"][1].op, "gte")
            test.eq(expr.filter["and"][1].args[2].value, "2026-03-01")
            test.is_nil(query.select[2].expr.filter)
        end)

        test.it("bounds the filters of the query and all measures together to 32", function()
            local function many(count)
                local list = {}
                for i = 1, count do list[i] = { field = "revenue", op = "gt", value = i } end
                return list
            end
            local ok = dataset_query.compile({ measures = {
                { op = "sum", field = "revenue", as = "a", filters = many(16) },
                { op = "sum", field = "revenue", as = "b", filters = many(16) } } }, TARGET, MARCH_15_2026)
            test.not_nil(ok)
            local query, err = dataset_query.compile({ measures = {
                { op = "sum", field = "revenue", as = "a", filters = many(16) },
                { op = "sum", field = "revenue", as = "b", filters = many(16) } }, filters = many(1) }, TARGET, MARCH_15_2026)
            test.is_nil(query)
            test.eq(err:kind(), errors.INVALID)
            local single, single_err = dataset_query.compile({ measures = {
                { op = "sum", field = "revenue", as = "a", filters = many(33) } } }, TARGET, MARCH_15_2026)
            test.is_nil(single)
            test.not_nil(single_err)
        end)

        test.it("groups by a column in the object form without a bucket, also of a joined table", function()
            local args = arguments()
            args.group_by = { field = "region" }
            local query, err, fields = dataset_query.compile(args, TARGET)
            test.is_nil(err)
            test.eq(query.group_by[1].col, "region")
            test.is_nil(query.group_by[1].fn)
            test.eq(fields[1].name, "region")
            args = { from_as = "s", group_by = { field = "store_name", of = "st" },
                joins = { { target = "example.store:stores", as = "st",
                    on = { { left = { col = "store_id" }, right = "store_id" } } } },
                measures = { { op = "sum", field = "revenue", as = "a" } } }
            query, err = dataset_query.compile(args, TARGET)
            test.is_nil(err)
            test.eq(query.group_by[1].of, "st")
            args.group_by.of = "nope"
            test.is_nil((dataset_query.compile(args, TARGET)))
        end)

        test.it("checks the table alias of a filter on a measure", function()
            local args = { from_as = "s", joins = { { target = "example.store:stores", as = "st",
                on = { { left = { col = "store_id" }, right = "store_id" } } } },
                measures = { { op = "sum", field = "revenue", as = "a",
                    filters = { { field = "store_name", of = "st", op = "eq", value = "Berlin" } } } } }
            local query, err = dataset_query.compile(args, TARGET, MARCH_15_2026)
            test.is_nil(err)
            test.eq(query.select[1].expr.filter["and"][1].args[1].of, "st")
            args.measures[1].filters[1].of = "nope"
            local refused = dataset_query.compile(args, TARGET, MARCH_15_2026)
            test.is_nil(refused)
        end)

        test.it("compiles a ratio of two sums that is null when the second sum is 0", function()
            local query, err, fields = dataset_query.compile({ measures = {
                { op = "ratio", field = "margin", over = "revenue", as = "margin_pct" } } }, TARGET, MARCH_15_2026)
            test.is_nil(err)
            local expr = query.select[1].expr
            test.eq(expr.fn, "div")
            test.eq(expr.args[1].fn, "sum")
            test.eq(expr.args[1].args[1].col, "margin")
            test.eq(expr.args[2].fn, "nullif")
            test.eq(expr.args[2].args[1].fn, "sum")
            test.eq(expr.args[2].args[1].args[1].col, "revenue")
            test.eq(expr.args[2].args[2].value, 0)
            test.eq(fields[1].additive, false)
            local missing = dataset_query.compile({ measures = { { op = "ratio", field = "margin", as = "m" } } }, TARGET, MARCH_15_2026)
            test.is_nil(missing)
            local extra = dataset_query.compile({ measures = { { op = "sum", field = "margin", over = "revenue", as = "m" } } }, TARGET, MARCH_15_2026)
            test.is_nil(extra)
        end)
    end)

    test.describe("plain rows and the code of a query mistake", function()
        test.it("accepts a query without measures and without group_by as plain rows", function()
            local query, err, fields = dataset_query.compile({ order = { { field = "ordered_at", direction = "desc" } }, limit = 10 }, TARGET)
            test.is_nil(err)
            test.eq(#query.select, 0)
            test.is_nil(fields)
            test.eq(query.order_by[1].expr.col, "ordered_at")
            test.eq(query.order_by[1].dir, "desc")
            test.eq(query.limit, 10)
            test.is_nil(query.group_by)
        end)

        test.it("takes a columns list of names and of {field, of, as} for a joined column", function()
            local args = { from_as = "s", joins = { { target = "example.store:stores", as = "st",
                on = { { left = { col = "store_id" }, right = "store_id" } } } },
                columns = { "revenue", { field = "store_name", of = "st", as = "store" } },
                order = { { field = "store_name", of = "st" }, { field = "revenue", direction = "desc" } } }
            local query, err, fields = dataset_query.compile(args, TARGET)
            test.is_nil(err)
            test.eq(#query.select, 2)
            test.eq(query.select[1].expr.col, "revenue")
            test.eq(query.select[2].expr.col, "store_name")
            test.eq(query.select[2].expr.of, "st")
            test.eq(query.select[2].as, "store")
            test.eq(fields[1].name, "revenue")
            test.eq(fields[2].name, "store")
            test.eq(query.order_by[1].expr.of, "st")
            test.eq(query.order_by[2].dir, "desc")
        end)

        test.it("refuses a wrong columns list and keeps measures required for grouping", function()
            local cases = {
                { columns = { "a" }, measures = { { op = "count", as = "n" } } },
                { columns = { "a", "a" } },
                { columns = { { field = "a", of = "nope" } } },
                { columns = { { field = "a", as = "Bad Name" } } },
                { columns = {} },
                { columns = "a" },
                { group_by = "month" },
                { order = { { field = "a", of = "nope" } } },
            }
            for index, args in ipairs(cases) do
                local query, err = dataset_query.compile(args, TARGET)
                test.is_nil(query, "case " .. index)
                test.eq(err:kind(), errors.INVALID)
            end
            local many = {}
            for i = 1, 18 do many[i] = "c" .. i end
            test.is_nil((dataset_query.compile({ columns = many }, TARGET)))
        end)

        test.it("still needs a selected field to order an aggregated query", function()
            local query = dataset_query.compile({ measures = { { op = "sum", field = "revenue", as = "r" } },
                order = { { field = "ordered_at" } } }, TARGET)
            test.is_nil(query)
        end)

        test.it("gives every query mistake the kind INVALID and the code invalid_query with a sentence", function()
            local cases = {
                { measures = {} }, { measures = { { op = "median", field = "a", as = "m" } } },
                { measures = { { op = "count", as = "n" } }, filters = { { field = "a", op = "sql", value = 1 } } },
                { measures = { { op = "count", as = "n" } }, limit = 0 },
                { measures = { { op = "count", as = "n" } }, filters = { { field = "d", op = "gte", value = { date = "never" } } } },
            }
            for index, args in ipairs(cases) do
                local query, err = dataset_query.compile(args, TARGET, 1774958400)
                test.is_nil(query, "case " .. index)
                test.eq(err:kind(), errors.INVALID)
                test.eq(err:details().code, "invalid_query")
                test.ok(#err:message() > 10)
            end
            local refused = dataset_query.apply_types({ { text = "2026-01-01", field = "name", node = {} } }, function() return "string" end)
            test.eq(refused:details().code, "invalid_query")
            test.contains(refused:message(), "name")
        end)
    end)

    test.describe("month of the year and day of the week", function()
        local function fold_args(bucket, measures)
            return { group_by = { field = "booked_on", bucket = bucket }, measures = measures or {
                { op = "sum", field = "revenue", as = "this_year", filters = { { field = "booked_on", op = "gte", value = { date = "year_start" } } } },
                { op = "sum", field = "revenue", as = "last_year", filters = { { field = "booked_on", op = "lt", value = { date = "year_start" } } } },
            } }
        end

        test.it("reads the months of the year as a month bucket that the result folds", function()
            local query, err, fields, _, _, fold = dataset_query.compile(fold_args("month_of_year"), TARGET, 1770714000)
            test.is_nil(err)
            test.eq(query.group_by[1].fn, "bucket")
            test.eq(query.group_by[1].args[2].value, "month")
            test.eq(fold, "month_of_year")
            test.eq(fields[1].type, "string")
            local day = select(6, dataset_query.compile(fold_args("day_of_week"), TARGET, 1770714000))
            test.eq(day, "day_of_week")
            local kept = dataset_query.compile(fold_args("day_of_week"), TARGET, 1770714000)
            test.eq(kept.group_by[1].args[2].value, "day")
            test.is_nil((select(6, dataset_query.compile(fold_args("month"), TARGET, 1770714000))))
        end)

        test.it("gives no value for a count with a filter that matches nothing", function()
            local query = dataset_query.compile(fold_args("month_of_year", { { op = "count", as = "n", filters = {
                { field = "booked_on", op = "gte", value = { date = "year_start" } } } } }), TARGET, 1770714000)
            local expr = query.select[2].expr
            test.eq(expr.fn, "nullif")
            test.eq(expr.args[1].fn, "count")
            test.eq(expr.args[2].value, 0)
        end)

        test.it("refuses an order, and an average or ratio without a filter, with the code invalid_query", function()
            local cases = {
                { fold_args("month_of_year"), "order" },
                { fold_args("month_of_year", { { op = "avg", field = "revenue", as = "a" } }), "filter" },
                { fold_args("day_of_week", { { op = "ratio", field = "revenue", over = "revenue", as = "r" } }), "filter" },
            }
            cases[1][1].order = { { field = "booked_on" } }
            for index, case in ipairs(cases) do
                local query, err = dataset_query.compile(case[1], TARGET, 1770714000)
                test.is_nil(query, "case " .. index)
                test.eq(err:details().code, "invalid_query")
                test.contains(err:message(), case[2])
            end
        end)

        test.it("refuses an average and a ratio by day_of_week, also with a filter that keeps one year", function()
            local one_year = { { field = "booked_on", op = "gte", value = { date = "year_start" } },
                { field = "booked_on", op = "lt", value = { date = "year_start", shift = { years = 1 } } } }
            local cases = {
                { op = "avg", field = "revenue", as = "a", filters = one_year },
                { op = "ratio", field = "revenue", over = "revenue", as = "r", filters = one_year },
            }
            for index, measure in ipairs(cases) do
                local query, err = dataset_query.compile(fold_args("day_of_week", { measure }), TARGET, 1770714000)
                test.is_nil(query, "case " .. index)
                test.eq(err:details().code, "invalid_query")
                test.contains(err:message(), "day_of_week")
                test.contains(err:message(), "sum or count")
                local kept = dataset_query.compile(fold_args("month_of_year", { measure }), TARGET, 1770714000)
                test.not_nil(kept, "month_of_year, case " .. index)
            end
        end)

        local function result_of(keys)
            local rows = {}
            for _, item in ipairs(keys) do rows[#rows + 1] = { bucket_group = item[1], a = item[2], b = item[3] } end
            return { success = true, columns = { { name = "bucket_group", type = "string", nullable = false },
                { name = "a", type = "number", nullable = true }, { name = "b", type = "number", nullable = true } },
                rows = rows, page = { filtered = #rows } }
        end
        local fields = { { name = "booked_on", read_name = "bucket_group", role = "dimension" },
            { name = "a", role = "measure", additive = true }, { name = "b", role = "measure", additive = true } }

        test.it("folds the months of all years into Jan to Dec, calendar order, and drops a month without a value", function()
            local folded, partial = dataset_query.fold(result_of({
                { "2026-03", nil, nil }, { "2025-02", 20, nil }, { "2026-01", nil, 15 }, { "2025-01", 10, nil }, { "2025-12", 7, nil },
                { "2025-03", 30, nil } }), fields, "month_of_year")
            test.is_nil(partial)
            local seen = {}
            for _, row in ipairs(folded.rows) do seen[#seen + 1] = row.bucket_group end
            test.eq(table.concat(seen, ","), "Jan,Feb,Mar,Dec")
            test.eq(folded.rows[1].a, 10)
            test.eq(folded.rows[1].b, 15)
            test.eq(folded.rows[2].b, nil)
            test.eq(folded.rows[3].a, 30)
            test.eq(folded.page.filtered, 4)
        end)

        test.it("adds the values of an additive measure that two years give for the same month", function()
            local folded = dataset_query.fold(result_of({ { "2025-01", 10, nil }, { "2026-01", 5, nil } }), fields, "month_of_year")
            test.eq(folded.rows[1].a, 15)
        end)

        test.it("folds the days into Mon to Sun", function()
            local folded = dataset_query.fold(result_of({ { "2026-03-08", 1, nil }, { "2026-03-02", 2, nil }, { "2026-03-04", 4, nil },
                { "2026-03-09", 8, nil } }), fields, "day_of_week")
            local seen = {}
            for _, row in ipairs(folded.rows) do seen[#seen + 1] = row.bucket_group .. "=" .. tostring(row.a) end
            test.eq(table.concat(seen, ","), "Mon=10,Wed=4,Sun=1")
        end)

        test.it("refuses a non-additive measure that two rows give for the same month", function()
            local avg = { fields[1], { name = "a", role = "measure", additive = false }, fields[3] }
            local folded, err = dataset_query.fold(result_of({ { "2025-01", 10, nil }, { "2026-01", 5, nil } }), avg, "month_of_year")
            test.is_nil(folded)
            test.eq(err:details().code, "invalid_query")
            test.contains(err:message(), "a")
        end)

        test.it("says when the rows that the store gave are fewer than its groups", function()
            local result = result_of({ { "2025-01", 10, nil } })
            result.page.filtered = 400
            local folded, partial = dataset_query.fold(result, fields, "month_of_year")
            test.not_nil(folded)
            test.eq(partial, true)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
