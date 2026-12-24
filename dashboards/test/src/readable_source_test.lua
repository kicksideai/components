-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local security = require("security")
local registry = require("registry")
local test = require("test")
local shape = require("shape")

local NS = "kickside.dashboards.data:"
local READER = "app:fake_store"
local T = "fake.store:"

local function call(name, request, context, actor)
    local values = { tenant = "viewer-tenant" }
    for key, value in pairs(context or {}) do values[key] = value end
    local caller = funcs.new():with_actor(security.new_actor(actor or "source-viewer")):with_context(values)
    return caller:call(NS .. "readable_" .. name, request)
end

local function target(name) return { reader = READER, target = T .. name } end

local function read(name, query, limit, context)
    return call("read", { target = target(name), query = query, limit = limit }, context)
end

local function meta_of(value)
    test.not_nil(value)
    test.not_nil(value["$meta"])
    return value["$meta"]
end

local function warning_codes(meta)
    local out = {}
    for _, item in ipairs(meta.warnings or {}) do out[#out + 1] = item.code end
    return out
end

local function refused_denied(value, err)
    test.is_nil(value)
    test.not_nil(err)
    test.eq(err:kind(), errors.PERMISSION_DENIED)
    -- The provider's text never reaches the caller.
    test.is_true(tostring(err):find("Private source detail", 1, true) == nil)
end

local function invalid(value, err)
    test.is_nil(value)
    test.not_nil(err)
    test.eq(err:kind(), errors.INVALID)
end

local function sum_revenue_by_month(extra)
    local query = { group_by = "month", measures = { { op = "sum", field = "revenue", as = "revenue" } },
        order = { { field = "month" } } }
    for key, value in pairs(extra or {}) do query[key] = value end
    return query
end

local function with_join_describe()
    return { group_by = "store_name", measures = { { op = "sum", field = "revenue", as = "revenue" } },
        joins = { { target = T .. "stores", as = "st", on = { { left = { col = "store_id" }, right = "store_id" } } } } }
end

local function define_tests()
    test.describe("readable source", function()
        test.describe("list", function()
            test.it("lists the tables of every binding with both parts of the target", function()
                local result, err = call("list", {})
                test.is_nil(err)
                local found
                for _, item in ipairs(result.targets) do
                    if item.id.target == T .. "sales" then found = item end
                end
                test.not_nil(found)
                test.eq(found.id.reader, READER)
                test.is_nil(found.reader)
                test.is_nil(found.target)
                test.eq(found.title, "Table sales")
            end)

            test.it("names a reader that gives no list, and keeps the tables of the others", function()
                for mode, reason in pairs({ failed = "failed", thrown = "failed", malformed = "failed", denied = "denied" }) do
                    local result, err = call("list", { query = "stores" }, { unstable_list = mode })
                    test.is_nil(err, mode)
                    test.eq(#result.targets, 1, mode)
                    local found
                    for _, item in ipairs(result.unavailable or {}) do
                        test.is_nil(item.message, mode)
                        if item.reader == "app:unstable_store" then found = item.error end
                    end
                    test.eq(found, reason, mode)
                end
                for _, item in ipairs(call("list", {}).unavailable or {}) do test.neq(item.reader, "app:unstable_store") end
            end)

            test.it("passes the filter on and skips a binding that fails", function()
                local result, err = call("list", { query = "stores" })
                test.is_nil(err)
                test.eq(#result.targets, 1)
                test.eq(result.targets[1].id.target, T .. "stores")
            end)

            test.it("names every reader when none gives a table", function()
                local result, err = call("list", {}, { unstable_list = "failed" }, "other-viewer")
                test.is_nil(err)
                test.eq(#result.targets, 0)
                local found = {}
                for _, item in ipairs(result.unavailable) do found[item.reader] = item.error end
                test.eq(found[READER], "denied")
                test.eq(found["app:unstable_store"], "failed")
            end)

            test.it("refuses a filter that is not text", function()
                invalid(call("list", { query = 3 }))
            end)
        end)

        test.describe("targets", function()
            test.it("refuses a malformed target", function()
                for _, bad in ipairs({ "x", {}, { reader = READER }, { reader = READER, target = "nocolon" },
                    { reader = "", target = T .. "sales" }, { reader = READER, target = 1 } }) do
                    invalid(call("read", { target = bad }))
                end
            end)

            test.it("refuses a reader that find_implementations does not return", function()
                refused_denied(call("read", { target = { reader = "app:no_such_reader", target = T .. "sales" } }))
                refused_denied(call("version", { target = { reader = "app:no_such_reader", target = T .. "sales" } }))
                refused_denied(call("describe", { target = { reader = "app:no_such_reader", target = T .. "sales" } }))
            end)

            test.it("gives denied for a table that the viewer may not read", function()
                for _, name in ipairs({ "denied", "missing" }) do
                    refused_denied(read(name))
                    refused_denied(call("describe", { target = target(name) }))
                    refused_denied(call("version", { target = target(name) }))
                end
            end)

            test.it("keeps the caller: another viewer gets nothing", function()
                local value, err = call("read", { target = target("sales") }, nil, "other-viewer")
                test.is_nil(value)
                test.not_nil(err)
            end)
        end)

        test.describe("a read without a query", function()
            test.it("gives plain rows as objects with the meta of the read", function()
                local result, err = read("stores")
                test.is_nil(err)
                test.eq(#result.rows, 2)
                test.eq(result.rows[1].store_name, "Berlin")
                local meta = meta_of(result)
                test.eq(meta.completeness, "complete")
                test.eq(meta.changes.by, "version")
                test.eq(#meta.changes.notices, 1)
                test.eq(meta.changes.notices[1].reader, READER)
                test.eq(meta.changes.notices[1].target, T .. "stores")
                test.eq(type(meta.version), "string")
                test.eq(#meta.version, 64)
            end)

            test.it("is partial with row_cap when more rows exist than the limit", function()
                local result, err = read("plain", nil, 10)
                test.is_nil(err)
                test.eq(#result.rows, 10)
                local meta = meta_of(result)
                test.eq(meta.completeness, "partial")
                test.eq(warning_codes(meta)[1], "row_cap")
                local full = read("plain", nil, 30)
                test.eq(meta_of(full).completeness, "complete")
            end)

            test.it("refuses a limit outside 1 to 1000", function()
                invalid(read("plain", nil, 0))
                invalid(read("plain", nil, 1001))
                invalid(read("plain", nil, 1.5))
            end)

            test.it("returns every column of a wide table", function()
                local result, err = read("wide")
                test.is_nil(err)
                local count = 0
                for _ in pairs(result.rows[1]) do count = count + 1 end
                test.eq(count, 18)
                test.eq(#warning_codes(meta_of(result)), 0)
                test.eq(meta_of(result).completeness, "complete")
                local described = call("describe", { target = target("wide") })
                test.eq(#described.columns, 18)
                test.eq(#described.sample.rows, 1)
            end)

            test.it("gives a fixed message for a failing reader", function()
                local value, err = read("broken")
                test.is_nil(value)
                test.not_nil(err)
                test.eq(err:kind(), errors.INTERNAL)
                test.is_true(tostring(err):find("Private source detail", 1, true) == nil)
            end)

            test.it("returns the same version as the version function", function()
                local result = read("stores", nil, nil, { v_stores = "9" })
                local version = call("version", { target = target("stores") }, { v_stores = "9" })
                test.eq(meta_of(result).version, version)
            end)
        end)

        test.describe("a read with a query", function()
            test.it("gives the grouped sums of the table", function()
                local result, err = read("sales", sum_revenue_by_month())
                test.is_nil(err)
                test.eq(#result.rows, 3)
                test.eq(result.rows[1].month, "2026-01")
                test.eq(result.rows[1].revenue, 150)
                test.eq(result.rows[2].revenue, 300)
                test.eq(result.rows[3].revenue, 70)
                test.eq(meta_of(result).completeness, "complete")
            end)

            test.it("applies filters, buckets and an order", function()
                local result, err = read("sales", { group_by = { field = "booked_on", bucket = "month" },
                    measures = { { op = "count", as = "orders" } }, filters = { { field = "region", op = "eq", value = "NA" } },
                    order = { { field = "booked_on" } } })
                test.is_nil(err)
                test.eq(#result.rows, 2)
                test.eq(result.rows[1].booked_on, "2026-01")
                test.eq(result.rows[1].orders, 1)
            end)

            test.it("groups by a text column in the object form", function()
                local query = { group_by = "region", measures = { { op = "count", as = "orders" } } }
                local short, short_err = read("sales", query)
                query.group_by = { field = "region" }
                local long, long_err = read("sales", query)
                test.is_nil(short_err)
                test.is_nil(long_err)
                test.gt(#long.rows, 0)
                test.eq(#long.rows, #short.rows)
                for i, row in ipairs(long.rows) do
                    test.eq(row.region, short.rows[i].region)
                    test.eq(row.orders, short.rows[i].orders)
                end
                local top, top_err = read("sales", { group_by = { field = "month" }, limit = 1,
                    measures = { { op = "sum", field = "revenue", as = "revenue" } } })
                test.is_nil(top_err)
                test.eq(#top.rows, 1)
                test.eq(top.rows[1].revenue, 300)
            end)

            test.it("refuses a bucket on a column that is not a date", function()
                invalid(read("sales", { group_by = { field = "region", bucket = "month" },
                    measures = { { op = "count", as = "orders" } } }))
            end)

            test.it("gives a complete top-N with an explicit limit", function()
                local result, err = read("big", { group_by = "code", measures = { { op = "sum", field = "amount", as = "total" } },
                    order = { { field = "total", direction = "desc" } }, limit = 5 })
                test.is_nil(err)
                test.eq(#result.rows, 5)
                test.eq(result.rows[1].total, 1200)
                test.eq(meta_of(result).completeness, "complete")
                test.eq(#warning_codes(meta_of(result)), 0)
            end)

            test.it("is partial with group_cap past the cap of 1000 groups", function()
                local result, err = read("big", { group_by = "code", measures = { { op = "sum", field = "amount", as = "total" } } })
                test.is_nil(err)
                test.eq(#result.rows, 1000)
                local meta = meta_of(result)
                test.eq(meta.completeness, "partial")
                test.eq(warning_codes(meta)[1], "group_cap")
            end)

            test.it("holds the cap of the store when it is lower than 1000", function()
                local result, err = read("big", { group_by = "code", measures = { { op = "count", as = "n" } } }, nil,
                    { max_groups = "50" })
                test.is_nil(err)
                test.eq(#result.rows, 50)
                test.eq(warning_codes(meta_of(result))[1], "group_cap")
            end)

            test.it("caps the groups at the limit of the read", function()
                local result, err = read("big", { group_by = "code", measures = { { op = "count", as = "n" } } }, 10)
                test.is_nil(err)
                test.eq(#result.rows, 10)
                test.eq(warning_codes(meta_of(result))[1], "group_cap")
            end)

            test.it("refuses a limit of the query above the limit of the read, and a text limit", function()
                local query = sum_revenue_by_month({ limit = 100 })
                invalid(read("sales", query, 20))
                test.is_nil(select(2, read("sales", query, 100)))
                invalid(read("sales", sum_revenue_by_month({ limit = "10" })))
                invalid(read("sales", sum_revenue_by_month({ limit = 1001 })))
            end)

            test.it("is partial when the store gives fewer groups than an explicit limit asked for", function()
                local query = { group_by = "code", measures = { { op = "count", as = "n" } }, limit = 100 }
                local result, err = read("big", query, nil, { max_groups = "50" })
                test.is_nil(err)
                test.eq(#result.rows, 50)
                test.eq(warning_codes(meta_of(result))[1], "group_cap")
            end)

            test.it("refuses an invalid query", function()
                for _, bad in ipairs({
                    { measures = {} }, { measures = { { op = "median", as = "x" } } },
                    { dataset = "demo_sales", measures = { { op = "count", as = "n" } } },
                    { measures = { { op = "count", as = "n" } }, order = { { field = "unknown" } } },
                    { measures = { { op = "count", as = "n" } }, filters = { { field = "a", op = "like", value = "x" } } },
                    { measures = { { op = "count", as = "n", of = "nobody" } } },
                    "text",
                }) do
                    invalid(read("sales", bad))
                end
            end)
        end)

        test.describe("notice keys and versions", function()
            local function with_join(extra)
                local query = sum_revenue_by_month({ group_by = "store_name", order = { { field = "store_name" } } })
                query.joins = { { target = T .. "stores", as = "st", on = { { left = { col = "store_id" }, right = "store_id" } } } }
                for key, value in pairs(extra or {}) do query[key] = value end
                return query
            end

            test.it("gives one notice key for each table that a read uses, joins included", function()
                local result, err = read("sales", with_join())
                test.is_nil(err)
                local meta = meta_of(result)
                test.eq(#meta.changes.notices, 2)
                local seen = {}
                for _, key in ipairs(meta.changes.notices) do
                    test.eq(key.reader, READER)
                    seen[key.target] = true
                end
                test.is_true(seen[T .. "sales"])
                test.is_true(seen[T .. "stores"])
                -- The joined column is grouped: Berlin has 400, Austin has 120.
                test.eq(#result.rows, 2)
                test.eq(result.rows[1].store_name, "Austin")
                test.eq(result.rows[1].revenue, 120)
                test.eq(result.rows[2].revenue, 400)
            end)

            test.it("names the same table once", function()
                local query = with_join()
                query.joins[2] = { target = T .. "stores", as = "st2", on = { { left = { col = "store_id" }, right = "store_id" } } }
                local result, err = read("sales", query, nil, { max_joins = "3" })
                test.is_nil(err)
                test.eq(#meta_of(result).changes.notices, 2)
            end)

            test.it("changes the version when only the joined table changes", function()
                local request = { target = target("sales"), query = with_join() }
                local first = call("version", request)
                test.eq(#first, 64)
                test.eq(call("version", request), first)
                test.neq(call("version", request, { v_stores = "2" }), first)
                test.neq(call("version", request, { v_sales = "2" }), first)
                -- Without the join the version ignores the other table.
                local plain = call("version", { target = target("sales") })
                test.eq(call("version", { target = target("sales") }, { v_stores = "2" }), plain)
                test.neq(plain, first)
            end)

            test.it("changes the version when only the columns of a table change", function()
                local plain = { target = target("sales") }
                local first = call("version", plain)
                test.neq(call("version", plain, { c_sales = "2" }), first)
                local joined = { target = target("sales"), query = with_join() }
                test.neq((call("version", joined, { c_stores = "2" })), (call("version", joined)))
            end)

            test.it("gives a read version that follows a change of the columns", function()
                local before = meta_of(read("sales", with_join(), nil, { max_joins = "3" })).version
                local context = { max_joins = "3", c_stores = "2" }
                local after = meta_of(read("sales", with_join(), nil, context)).version
                test.neq(after, before)
                test.eq(after, (call("version", { target = target("sales"), query = with_join() }, context)))
                local plain_before = meta_of(read("sales")).version
                local plain_after = meta_of(read("sales", nil, nil, { c_sales = "3" })).version
                test.neq(plain_after, plain_before)
                test.eq(plain_after, (call("version", { target = target("sales") }, { c_sales = "3" })))
            end)

            test.it("gives the version of the read as meta.version of the same tables", function()
                local context = { v_sales = "4", v_stores = "7" }
                local result = read("sales", with_join(), nil, context)
                local version = call("version", { target = target("sales"), query = with_join() }, context)
                test.eq(meta_of(result).version, version)
            end)

            test.it("gives denied for a joined table that the viewer may not read", function()
                local query = with_join()
                query.joins[1].target = T .. "denied"
                refused_denied(read("sales", query))
                refused_denied(call("version", { target = target("sales"), query = query }))
            end)

            test.it("refuses more joins than the table allows", function()
                invalid(read("sales", with_join(), nil, { max_joins = "0" }))
                invalid(call("version", { target = target("sales"), query = with_join() }, { max_joins = "0" }))
            end)

            test.it("gives false and the refresh mode when a table has no data version", function()
                test.eq(call("version", { target = target("stores") }, { v_stores = "missing" }), false)
                local result = read("stores", nil, nil, { v_stores = "missing" })
                local meta = meta_of(result)
                test.eq(meta.changes.by, "refresh")
                test.eq(meta.changes.min_refresh_ms, 60000)
                test.eq(meta.version, nil)
                test.eq(#meta.changes.notices, 1)
            end)

            test.it("refuses a joined table before it gives false for a missing version", function()
                local query = with_join()
                query.joins[1].target = T .. "denied"
                refused_denied(call("version", { target = target("sales"), query = query }, { v_sales = "missing" }))
            end)

            test.it("refuses malformed joins", function()
                local base = { measures = { { op = "count", as = "n" } } }
                local on = { { left = { col = "store_id" }, right = "store_id" } }
                for _, joins in ipairs({
                    { { target = T .. "stores", as = "s", via = "shop", of = "missing" } },
                    { { target = T .. "stores", as = "s", on = on, of = "from_t" } },
                    { { target = T .. "stores", as = "s", on = { { left = { col = "a", of = "later" }, right = "b" } } },
                      { target = T .. "plain", as = "later", on = on } },
                    { { target = T .. "stores", as = "s" } },
                    { { target = T .. "stores", as = "s", via = "x", on = on } },
                    { { target = T .. string.rep("a", 520), as = "s", on = on } },
                    { { target = T .. "stores", as = "s", on = on }, { target = T .. "plain", as = "s", on = on } },
                }) do
                    local query = { measures = base.measures, from_as = "from_t", joins = joins }
                    invalid(read("sales", query))
                    invalid(call("version", { target = target("sales"), query = query }))
                end
            end)

            test.it("refuses a version call with an invalid query", function()
                invalid(call("version", { target = target("sales"), query = { measures = {} } }))
            end)
        end)

        test.describe("data age", function()
            test.it("gives the oldest time when every table has one", function()
                local query = { group_by = "store_name", measures = { { op = "count", as = "n" } },
                    joins = { { target = T .. "stores", as = "st", on = { { left = { col = "store_id" }, right = "store_id" } } } } }
                local result = read("sales", query, nil, { at_sales = "2026-12-10T10:00:00Z", at_stores = "2026-12-08T09:30:00Z" })
                test.eq(meta_of(result).data_as_of, "2026-12-08T09:30:00Z")
                local partial = read("sales", query, nil, { at_sales = "2026-12-10T10:00:00Z" })
                test.eq(meta_of(partial).data_as_of, nil)
            end)

            test.it("gives no time when the store gives none", function()
                test.eq(meta_of(read("stores")).data_as_of, nil)
            end)
        end)

        test.describe("describe", function()
            test.it("gives the columns, the change mode and a sample read", function()
                local result, err = call("describe", { target = target("sales") })
                test.is_nil(err)
                test.eq(result.columns[1].name, "month")
                test.eq(result.columns[1].type, "string")
                test.eq(result.columns[4].type, "number")
                test.eq(result.columns[5].type, "date")
                test.eq(result.changes.by, "version")
                test.eq(#result.sample.rows, 4)
                test.not_nil(result.sample["$meta"])
            end)

            test.it("describes a query: its columns, its tables and the access to each", function()
                local query = with_join_describe()
                local result, err = call("describe", { target = target("sales"), query = query })
                test.is_nil(err)
                test.eq(result.columns[1].name, "store_name")
                test.eq(result.columns[2].name, "revenue")
                test.eq(result.columns[2].type, "number")
                test.eq(#result.sample.rows, 2)
                test.eq(#result.sample["$meta"].changes.notices, 2)
                query.joins[1].target = T .. "denied"
                refused_denied(call("describe", { target = target("sales"), query = query }))
            end)

            test.it("keeps a smaller explicit limit of a grouped query in the sample", function()
                local query = { group_by = "month", limit = 2, measures = { { op = "sum", field = "revenue", as = "revenue" } } }
                local result, err = call("describe", { target = target("sales"), query = query })
                test.is_nil(err)
                test.eq(#result.sample.rows, 2)
                query.limit = nil
                local all = call("describe", { target = target("sales"), query = query })
                test.eq(#all.sample.rows, 3)
            end)

            test.it("keeps the notice keys of the read in the changes of the describe", function()
                local result, err = call("describe", { target = target("sales") })
                test.is_nil(err)
                test.eq(result.changes.by, "version")
                test.eq(#result.changes.notices, 1)
                test.eq(result.changes.notices[1].target, T .. "sales")
                test.eq(result.changes.notices[1].reader, READER)
                local joined = call("describe", { target = target("sales"), query = with_join_describe() }, { max_joins = "3" })
                test.eq(#joined.changes.notices, 2)
                local refresh = call("describe", { target = target("sales") }, { v_sales = "missing" })
                test.eq(refresh.changes.by, "refresh")
                test.not_nil(refresh.changes.min_refresh_ms)
                test.eq(#refresh.changes.notices, 1)
            end)

            test.it("limits the sample to 20 rows and says partial", function()
                local result, err = call("describe", { target = target("big") })
                test.is_nil(err)
                test.eq(#result.sample.rows, 20)
                test.eq(result.sample["$meta"].completeness, "partial")
            end)
        end)


        test.describe("relative dates, measure filters and ratio", function()
            local FEB_10, FEB_11, MAR_10 = 1770714000, 1770768001, 1773133200
            local function month(shift)
                return { date = "month_start", shift = shift }
            end
            local function two_months()
                return { measures = {
                    { op = "sum", field = "revenue", as = "value", filters = {
                        { field = "booked_on", op = "gte", value = month() },
                        { field = "booked_on", op = "lt", value = month({ months = 1 }) } } },
                    { op = "sum", field = "revenue", as = "previous", filters = {
                        { field = "booked_on", op = "gte", value = month({ months = -1 }) },
                        { field = "booked_on", op = "lt", value = month() } } },
                } }
            end

            test.it("reads one row with this month against the last month", function()
                local result, err = read("sales", two_months(), nil, { clock_unix = FEB_10 })
                test.is_nil(err)
                test.eq(#result.rows, 1)
                test.eq(result.rows[1].value, 300)
                test.eq(result.rows[1].previous, 150)
                local march = read("sales", two_months(), nil, { clock_unix = MAR_10 })
                test.eq(march.rows[1].value, 70)
                test.eq(march.rows[1].previous, 300)
            end)

            test.it("puts the resolved dates in the version of the read and of the version call", function()
                local request = { target = target("sales"), query = two_months() }
                local day = call("version", request, { clock_unix = FEB_10 })
                test.eq(#day, 64)
                test.eq(call("version", request, { clock_unix = FEB_10 }), day)
                -- The next day gives the same dates, so the same token. A new month gives another one.
                test.eq(call("version", request, { clock_unix = FEB_11 }), day)
                test.neq(call("version", request, { clock_unix = MAR_10 }), day)
                local result = read("sales", two_months(), nil, { clock_unix = FEB_10 })
                test.eq(meta_of(result).version, day)
                local today = { target = target("sales"), query = { measures = { { op = "count", as = "n" } },
                    filters = { { field = "booked_on", op = "lte", value = { date = "today" } } } } }
                test.neq((call("version", today, { clock_unix = FEB_10 })), (call("version", today, { clock_unix = FEB_11 })))
                local fixed = { target = target("sales"), query = { measures = { { op = "count", as = "n" } },
                    filters = { { field = "booked_on", op = "lte", value = "2026-02-10" } } } }
                test.eq((call("version", fixed, { clock_unix = FEB_10 })), (call("version", fixed, { clock_unix = MAR_10 })))
            end)

            test.it("reads a relative date on a datetime column, also in the filter of a measure", function()
                local plain, err = read("events", { measures = { { op = "count", as = "n" } },
                    filters = { { field = "created", op = "gte", value = { date = "today" } } } }, nil, { clock_unix = FEB_10 })
                test.is_nil(err)
                test.eq(plain.rows[1].n, 2)
                local measure, measure_err = read("events", { measures = { { op = "sum", field = "revenue", as = "r", filters = {
                    { field = "created", op = "lt", value = { date = "today" } } } } } }, nil, { clock_unix = FEB_10 })
                test.is_nil(measure_err)
                test.eq(measure.rows[1].r, 10)
            end)

            test.it("gives a datetime column a type that the frame check accepts", function()
                local described, err = call("describe", { target = target("events") })
                test.is_nil(err)
                local fields, row = {}, {}
                local result = read("events", { measures = { { op = "count", as = "n" } }, group_by = "created" })
                test.not_nil(result)
                test.eq(described.columns[1].name, "created")
                test.eq(described.columns[1].type, "string")
                for i, column in ipairs(described.columns) do
                    fields[i] = { name = column.name, type = column.type, nullable = column.nullable }
                end
                row[1] = result.rows[1].created
                row[2] = "EMEA"
                row[3] = 1
                local ok, why = shape.check({ shape = "table" },
                    { schema = shape.FRAME, fields = fields, rows = { row } })
                test.ok(ok, tostring(why))
            end)

            test.it("shows the author the reason when the store refuses the form of a fixed filter value", function()
                local value, err = read("events", { measures = { { op = "count", as = "n" } },
                    filters = { { field = "created", op = "gte", value = "2026-02-10T00:00:00Z" } } })
                test.is_nil(value)
                test.eq(err:kind(), errors.INVALID)
                test.eq(err:details().code, "invalid_query")
                test.contains(tostring(err:message()), "does not fit datetime created")
                test.is_nil((string.find(tostring(err:message()), "Private source detail", 1, true)))
            end)

            test.it("refuses a relative date on a column that is not a date", function()
                local query = { measures = { { op = "count", as = "n" } },
                    filters = { { field = "region", op = "eq", value = { date = "today" } } } }
                invalid(read("sales", query, nil, { clock_unix = FEB_10 }))
                invalid(call("version", { target = target("sales"), query = query }, { clock_unix = FEB_10 }))
            end)

            test.it("refuses a filter on a measure when the reader has no filtered aggregates", function()
                local result, err = read("sales", two_months(), nil, { clock_unix = FEB_10, no_filtered = "1" })
                test.is_nil(result)
                test.eq(err:kind(), errors.INVALID)
                test.contains(tostring(err:message()), "filter on a measure")
                local plain = read("sales", { measures = { { op = "sum", field = "revenue", as = "r" } } }, nil, { no_filtered = "1" })
                test.eq(plain.rows[1].r, 520)
            end)

            test.it("reads a ratio of two sums and gives null when the second sum is 0", function()
                local query = { measures = { { op = "ratio", field = "revenue", over = "store_id", as = "per_store" } } }
                local result, err = read("sales", query)
                test.is_nil(err)
                test.eq(math.floor(result.rows[1].per_store * 100), 8666)
                query.measures[1].filters = { { field = "region", op = "eq", value = "APAC" } }
                local empty = read("sales", query)
                test.eq(empty.rows[1].per_store["$null"], true)
                local refused, refused_err = read("sales", query, nil, { no_derived = "1" })
                test.is_nil(refused)
                test.eq(refused_err:kind(), errors.INVALID)
                test.contains(tostring(refused_err:message()), "ratio")
            end)

            test.it("describes a query with a relative date", function()
                local result, err = call("describe", { target = target("sales"), query = two_months() }, { clock_unix = FEB_10 })
                test.is_nil(err)
                test.eq(#result.sample.rows, 1)
                test.eq(result.columns[1].name, "value")
            end)
        end)


        test.describe("plain rows with a query and the codes of query mistakes", function()
            local function newest(extra)
                local query = { order = { { field = "booked_on", direction = "desc" } }, limit = 2 }
                for key, value in pairs(extra or {}) do query[key] = value end
                return query
            end

            test.it("reads the newest rows with all the columns of the plain read", function()
                local result, err = read("sales", newest())
                test.is_nil(err)
                test.eq(#result.rows, 2)
                test.eq(result.rows[1].booked_on, "2026-03-01")
                test.eq(result.rows[2].booked_on, "2026-02-05")
                test.eq(result.rows[1].region, "NA")
                test.not_nil(result.rows[1].month)
                test.not_nil(result.rows[1].revenue)
                test.eq(meta_of(result).completeness, "complete")
            end)

            test.it("orders by a column that the result does not hold", function()
                local result, err = read("sales", newest({ columns = { "revenue" } }))
                test.is_nil(err)
                test.eq(result.rows[1].revenue, 70)
                test.eq(result.rows[2].revenue, 300)
                test.is_nil(result.rows[1].booked_on)
            end)

            test.it("puts the row id last in the order, so a tie gives the same rows on each read", function()
                local query = { order = { { field = "region" } }, limit = 2, columns = { "revenue", "region" } }
                for _ = 1, 4 do
                    local result = read("sales", query)
                    test.eq(result.rows[1].revenue, 100)
                    test.eq(result.rows[2].revenue, 300)
                end
                local without = { order = { { field = "region" } }, limit = 2, columns = { "revenue", "region" } }
                local result = read("sales", without, nil, { no_row_ids = "1" })
                test.eq(#result.rows, 2)
            end)

            test.it("gives a joined column with its own name", function()
                local query = { order = { { field = "booked_on" } }, limit = 2,
                    columns = { "revenue", { field = "store_name", of = "st", as = "store" } },
                    joins = { { target = T .. "stores", as = "st", on = { { left = { col = "store_id" }, right = "store_id" } } } } }
                local result, err = read("sales", query, nil, { max_joins = "3" })
                test.is_nil(err)
                test.eq(result.rows[1].store, "Berlin")
                test.eq(result.rows[1].revenue, 100)
                test.eq(#meta_of(result).changes.notices, 2)
            end)

            test.it("says partial with row_cap when more rows match than the read limit", function()
                local result, err = read("big", { order = { { field = "code" } } }, 5)
                test.is_nil(err)
                test.eq(#result.rows, 5)
                test.eq(meta_of(result).completeness, "partial")
                test.eq(warning_codes(meta_of(result))[1], "row_cap")
            end)

            test.it("reads plain rows for an empty query", function()
                local result, err = read("sales", {})
                test.is_nil(err)
                test.eq(#result.rows, 4)
            end)

            test.it("describes a plain query with a sample", function()
                local result, err = call("describe", { target = target("sales"), query = newest({ limit = 50 }) })
                test.is_nil(err)
                test.eq(#result.sample.rows, 4)
                test.eq(result.columns[1].name, "month")
            end)

            local function query_mistake(value, err, word)
                test.is_nil(value)
                test.eq(err:kind(), errors.INVALID)
                test.eq(err:details().code, "invalid_query")
                test.contains(tostring(err:message()), word)
                test.is_nil((string.find(tostring(err:message()), "Private source detail", 1, true)))
            end

            test.it("answers with the sentence of the store for an unknown column and keeps other store text private", function()
                local value, err = read("sales", { measures = { { op = "sum", field = "nope", as = "r" } } })
                query_mistake(value, err, "nope")
                test.contains(tostring(err:message()), "did you mean revenue?")
                local secret, secret_err = read("sales", { measures = { { op = "sum", field = "secret_col", as = "r" } } })
                test.is_nil(secret)
                test.eq(secret_err:kind(), errors.INTERNAL)
                test.is_nil((string.find(tostring(secret_err), "Private source detail", 1, true)))
            end)

            test.it("gives the code invalid_query to mistakes of the query that the source finds", function()
                local value, err = read("sales", { measures = { { op = "sum", field = "revenue", as = "v", filters = { { field = "region", op = "eq", value = "NA" } } } } }, nil, { no_filtered = "1", clock_unix = 1770714000 })
                query_mistake(value, err, "filter on a measure")
                local bad_date, date_err = read("sales", { measures = { { op = "count", as = "n" } },
                    filters = { { field = "region", op = "eq", value = { date = "today" } } } }, nil, { clock_unix = 1770714000 })
                query_mistake(bad_date, date_err, "region")
                local limit, limit_err = read("sales", { measures = { { op = "count", as = "n" } }, limit = 0 })
                query_mistake(limit, limit_err, "limit")
                local describe_value, describe_err = call("describe", { target = target("sales"), query = { measures = {} } })
                query_mistake(describe_value, describe_err, "measures")
            end)
        end)

        test.describe("the order of groups and the buckets month_of_year and day_of_week", function()
            local FEB_10 = 1770714000
            local function query_mistake(value, err, word)
                test.is_nil(value)
                test.eq(err:kind(), errors.INVALID)
                test.eq(err:details().code, "invalid_query")
                test.contains(tostring(err:message()), word)
            end
            local function names(result, key)
                local out = {}
                for _, row in ipairs(result.rows) do
                    local value = row[key]
                    out[#out + 1] = type(value) == "table" and value["$null"] and "nil" or tostring(value)
                end
                return table.concat(out, ",")
            end
            local function year_filter(from_shift, to_shift)
                local filters = { { field = "booked_on", op = "gte", value = { date = "year_start", shift = { years = from_shift } } } }
                if to_shift then filters[2] = { field = "booked_on", op = "lt", value = { date = "year_start", shift = { years = to_shift } } } end
                return filters
            end
            local function two_years(extra)
                local query = { group_by = { field = "booked_on", bucket = "month_of_year" }, measures = {
                    { op = "sum", field = "revenue", as = "this_year", filters = year_filter(0) },
                    { op = "sum", field = "revenue", as = "last_year", filters = year_filter(-1, 0) } } }
                for key, value in pairs(extra or {}) do query[key] = value end
                return query
            end

            test.it("sorts a group by a text field by the first measure, largest first, when the query has no order", function()
                local result, err = read("sales", { group_by = "month", measures = { { op = "sum", field = "revenue", as = "revenue" } } })
                test.is_nil(err)
                test.eq(names(result, "month"), "2026-02,2026-01,2026-03")
            end)

            test.it("breaks a tie with the group name", function()
                local result = read("sales", { group_by = "region", measures = { { op = "count", as = "n" } } })
                test.eq(names(result, "region"), "EMEA,NA")
                local reverse = read("sales", { group_by = "month", measures = { { op = "count", as = "n" } } })
                test.eq(names(reverse, "month"), "2026-01,2026-02,2026-03")
            end)

            test.it("keeps the order of the author", function()
                local result = read("sales", { group_by = "month", measures = { { op = "sum", field = "revenue", as = "revenue" } },
                    order = { { field = "month" } } })
                test.eq(names(result, "month"), "2026-01,2026-02,2026-03")
                local low = read("sales", { group_by = "month", measures = { { op = "sum", field = "revenue", as = "revenue" } },
                    order = { { field = "revenue", direction = "asc" } } })
                test.eq(names(low, "month"), "2026-03,2026-01,2026-02")
            end)

            test.it("keeps a time bucket in time order", function()
                local result = read("sales", { group_by = { field = "booked_on", bucket = "month" },
                    measures = { { op = "sum", field = "revenue", as = "revenue" } } })
                test.eq(names(result, "booked_on"), "2026-01,2026-02,2026-03")
            end)

            test.it("gives this year and last year on one axis of Jan to Dec", function()
                local result, err = read("yearly", two_years(), nil, { clock_unix = FEB_10 })
                test.is_nil(err)
                test.eq(names(result, "booked_on"), "Jan,Feb,Mar")
                test.eq(names(result, "this_year"), "15,25,nil")
                test.eq(names(result, "last_year"), "15,20,30")
                test.eq(meta_of(result).completeness, "complete")
            end)

            test.it("gives no value, not 0, for a count of a month that has not come yet", function()
                local query = two_years()
                query.measures = { { op = "count", as = "n", filters = year_filter(0) }, { op = "count", as = "before", filters = year_filter(-1, 0) } }
                local result, err = read("yearly", query, nil, { clock_unix = FEB_10 })
                test.is_nil(err)
                test.eq(names(result, "n"), "1,1,nil")
                test.eq(names(result, "before"), "2,1,1")
            end)

            test.it("gives the days of the week as Mon to Sun", function()
                local result, err = read("yearly", { group_by = { field = "booked_on", bucket = "day_of_week" },
                    measures = { { op = "sum", field = "revenue", as = "revenue" } } })
                test.is_nil(err)
                test.eq(names(result, "booked_on"), "Mon,Fri,Sat,Sun")
                test.eq(names(result, "revenue"), "75,10,15,5")
            end)

            test.it("keeps the version token of a folded read the same for the same clock day", function()
                local request = { target = target("yearly"), query = two_years() }
                test.eq((call("version", request, { clock_unix = FEB_10 })), (call("version", request, { clock_unix = FEB_10 + 60 })))
            end)

            test.it("says that the folded values are partial when the store gave only some of its groups", function()
                local result, err = read("yearly", two_years(), nil, { clock_unix = FEB_10, max_groups = 2 })
                test.is_nil(err)
                test.eq(meta_of(result).completeness, "partial")
                test.eq(warning_codes(meta_of(result))[1], "group_cap")
            end)

            test.it("reads all the groups of a fold, and marks a cut by the limit of the read as partial", function()
                local query = { group_by = { field = "booked_on", bucket = "month_of_year" },
                    measures = { { op = "sum", field = "revenue", as = "revenue" } } }
                local point, err = read("months24", query, 12)
                test.is_nil(err)
                test.eq(#point.rows, 12)
                test.eq(meta_of(point).completeness, "complete")
                test.is_nil(meta_of(point).warnings)
                test.eq(point.rows[1].revenue, 14)
                -- A cut by the limit of the read is partial. A limit that the query sets is a top-N and stays complete.
                local small = read("months24", query, 5)
                test.eq(#small.rows, 5)
                test.eq(meta_of(small).completeness, "partial")
                test.eq(warning_codes(meta_of(small))[1], "group_cap")
                local top = read("months24", { group_by = query.group_by, measures = query.measures, limit = 5 }, 12)
                test.eq(#top.rows, 5)
                test.eq(meta_of(top).completeness, "complete")
                test.is_nil(meta_of(top).warnings)
                local with_limit = { group_by = query.group_by, measures = query.measures, limit = 12 }
                local limited, limited_err = read("months24", with_limit, 12)
                test.is_nil(limited_err)
                test.eq(#limited.rows, 12)
                test.eq(meta_of(limited).completeness, "complete")
                local described, describe_err = call("describe", { target = target("months24"), query = query })
                test.is_nil(describe_err)
                test.eq(#described.sample.rows, 12)
                test.eq(meta_of(described.sample).completeness, "complete")
                -- The store really has more groups than it gives: partial.
                local capped = read("months24", query, 12, { max_groups = 10 })
                test.eq(meta_of(capped).completeness, "partial")
            end)

            test.it("gives null, not 0 and not an error, for a ratio of a month with a zero divisor", function()
                local query = { group_by = { field = "booked_on", bucket = "month_of_year" }, measures = {
                    { op = "sum", field = "revenue", as = "revenue", filters = year_filter(0, 1) },
                    { op = "ratio", field = "revenue", over = "returns", as = "per_return", filters = year_filter(0, 1) } } }
                local result, err = read("yearly", query, nil, { clock_unix = FEB_10 })
                test.is_nil(err)
                test.eq(names(result, "booked_on"), "Jan,Feb")
                test.eq(names(result, "revenue"), "15,25")
                test.eq(names(result, "per_return"), "nil,5")
            end)

            test.it("refuses an average and a ratio by day_of_week with a filter that keeps one year", function()
                for _, measure in ipairs({
                    { op = "avg", field = "revenue", as = "a", filters = year_filter(0, 1) },
                    { op = "ratio", field = "revenue", over = "returns", as = "r", filters = year_filter(0, 1) } }) do
                    local value, err = read("yearly", { group_by = { field = "booked_on", bucket = "day_of_week" },
                        measures = { measure } }, nil, { clock_unix = FEB_10 })
                    query_mistake(value, err, "day_of_week")
                end
            end)

            test.it("names the wrong part of a folded query", function()
                local value, err = read("yearly", two_years({ order = { { field = "booked_on" } } }), nil, { clock_unix = FEB_10 })
                query_mistake(value, err, "order")
                local avg, avg_err = read("yearly", { group_by = { field = "booked_on", bucket = "month_of_year" },
                    measures = { { op = "avg", field = "revenue", as = "a" } } })
                query_mistake(avg, avg_err, "filter")
                local text, text_err = read("sales", { group_by = { field = "region", bucket = "month_of_year" },
                    measures = { { op = "count", as = "n" } } })
                query_mistake(text, text_err, "region")
            end)

            test.it("shows the rules and one full example in the query schema", function()
                local entry = registry.get(NS .. "readable")
                local description = entry.meta.query_schema.description
                test.contains(description, "largest first")
                test.contains(description, "month_of_year")
                test.contains(description, "day_of_week")
                test.contains(description, "this_year")
                test.contains(description, "last_year")
                local bucket = entry.meta.query_schema.properties.group_by.oneOf[2].properties.bucket.enum
                test.eq(bucket[5], "month_of_year")
                test.eq(bucket[6], "day_of_week")
            end)
        end)

        test.describe("the source entry", function()
            test.it("shows the relative dates, the filters of a measure and the ratio in the query schema", function()
                local entry = registry.get(NS .. "readable")
                local properties = entry.meta.query_schema.properties
                local measure = properties.measures.items.properties
                test.not_nil(measure.filters)
                test.not_nil(measure.over)
                test.eq(measure.op.enum[4], "ratio")
                local value = properties.filters.items.properties.value
                test.eq(value.oneOf[2].properties.date.enum[3], "month_start")
                test.not_nil(value.oneOf[2].properties.shift.properties.months)
                test.eq(measure.filters.items.properties.value.oneOf[2].properties.date.enum[3], "month_start")
                test.contains(properties.filters.description, "this month against the same days of last month")
                test.contains(properties.filters.description, "month_start")
                test.contains(properties.filters.description, "ratio")
                test.contains(entry.meta.query_schema.description, "newest rows")
                test.contains(entry.meta.query_schema.description, "booked_on")
                test.not_nil(properties.columns)
                test.not_nil(properties.order.items.properties.of)
            end)

            test.it("declares the source of the contract", function()
                local entry = registry.get(NS .. "readable")
                test.not_nil(entry)
                test.eq(entry.meta.type, "kickside.dashboards.source")
                test.eq(entry.meta.implements, "kickside.dashboards:source")
                test.eq(entry.meta.shared, true)
                test.eq(entry.meta.changes.by, "version")
                test.eq(entry.meta.max_rows, 1000)
                for _, field in ipairs({ "list", "describe", "read", "version" }) do
                    test.eq(entry.meta[field], NS .. "readable_" .. field)
                    local function_entry = registry.get(entry.meta[field])
                    test.not_nil(function_entry)
                end
                test.eq(entry.meta.target_schema.required[1], "reader")
                test.not_nil(entry.meta.query_schema.properties.joins)
            end)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
