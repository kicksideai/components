-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local mapper_call = require("mapper_call")
local test = require("test")
local time = require("time")

local REF = "kickside.dashboards.data:project_series"

local months = {
    { spent_on = "2025-12", total = 3236.91, complete = 30 },
    { spent_on = "2026-01", total = 2492.45, complete = 27 },
    { spent_on = "2026-02", total = 2675.94, complete = 27 },
    { spent_on = "2026-03", total = 2598.89, complete = 27 },
    { spent_on = "2026-04", total = 3260.44, complete = 29 },
    { spent_on = "2026-05", total = 2688.59, complete = 27 },
    { spent_on = "2026-06", total = 2714.86, complete = 27 },
    { spent_on = "2026-07", total = 3500.71, complete = 32 },
    { spent_on = "2026-08", total = 3620.58, complete = 31 },
    { spent_on = "2026-09", total = 2678.82, complete = 27 },
    { spent_on = "2026-10", total = 2619.36, complete = 27 },
    { spent_on = "2026-11", total = 2729.62, complete = 27 },
}

local actual = {
    { "2025-12-01", "actual", 3236.91 },
    { "2026-01-01", "actual", 2492.45 },
    { "2026-02-01", "actual", 2675.94 },
    { "2026-03-01", "actual", 2598.89 },
    { "2026-04-01", "actual", 3260.44 },
    { "2026-05-01", "actual", 2688.59 },
    { "2026-06-01", "actual", 2714.86 },
    { "2026-07-01", "actual", 3500.71 },
    { "2026-08-01", "actual", 3620.58 },
    { "2026-09-01", "actual", 2678.82 },
    { "2026-10-01", "actual", 2619.36 },
    { "2026-11-01", "actual", 2729.62 },
}

local function append(base, extra)
    local result = {}
    for _, row in ipairs(base) do result[#result + 1] = row end
    for _, row in ipairs(extra) do result[#result + 1] = row end
    return result
end

local fixtures = {
    {
        name = "complete months, average",
        params = { time = "spent_on", value = "total", complete = "complete" },
        rows = months,
        expected = append(actual, {
            { "2026-12-01", "projected", 2977.33 },
            { "2027-01-01", "projected", 2977.33 },
            { "2027-02-01", "projected", 2977.33 },
        }),
    },
    {
        name = "complete months, trend",
        params = { time = "spent_on", value = "total", complete = "complete", method = "trend" },
        rows = months,
        expected = append(actual, {
            { "2026-12-01", "projected", 2626.12 },
            { "2027-01-01", "projected", 2525.78 },
            { "2027-02-01", "projected", 2425.44 },
        }),
    },
    {
        name = "current month not complete, average",
        params = { time = "spent_on", value = "total", complete = "complete" },
        rows = append(months, {
            { spent_on = "2026-12", total = 812.4, complete = 0 },
        }),
        expected = append(actual, {
            { "2026-12-01", "so far", 812.4 },
            { "2026-12-01", "projected", 2977.33 },
            { "2027-01-01", "projected", 2977.33 },
            { "2027-02-01", "projected", 2977.33 },
        }),
    },
    {
        name = "negative totals, trend",
        params = { time = "spent_on", value = "total", complete = "complete", method = "trend" },
        rows = {
            { spent_on = "2026-01", total = -1000.0, complete = 1 },
            { spent_on = "2026-02", total = -1100.0, complete = 1 },
            { spent_on = "2026-03", total = -1200.0, complete = 1 },
        },
        expected = {
            { "2026-01-01", "actual", -1000.0 },
            { "2026-02-01", "actual", -1100.0 },
            { "2026-03-01", "actual", -1200.0 },
            { "2026-04-01", "projected", -1300.0 },
            { "2026-05-01", "projected", -1400.0 },
            { "2026-06-01", "projected", -1500.0 },
        },
    },
}

local function check(params, rows, expected, label)
    local data, err = mapper_call.run(REF, params, rows, {}, {})
    test.is_nil(err, err and err.message)
    test.eq(#data.rows, #expected, label)
    for i, row in ipairs(expected) do
        for j, value in ipairs(row) do
            test.eq(data.rows[i][j], value, (label or "series") .. " row " .. i .. " field " .. j)
        end
    end
end

local function fails(params, rows, text)
    local data, err = mapper_call.run(REF, params, rows, {}, {})
    test.is_nil(data)
    test.eq(err.code, "mapping_failed")
    test.ok(err.message:find(text, 1, true) ~= nil, err.message)
end

local function define_tests()
    test.describe("Project series", function()
        test.it("returns the expected rows for all four fixture cases", function()
            for _, case in ipairs(fixtures) do
                check(case.params, case.rows, case.expected, case.name)
            end
        end)

        test.it("counts every period as complete when complete is omitted", function()
            check({ time = "spent_on", value = "total" }, fixtures[3].rows, append(actual, {
                { "2026-12-01", "actual", 812.4 },
                { "2027-01-01", "projected", 2660.25 },
                { "2027-02-01", "projected", 2660.25 },
                { "2027-03-01", "projected", 2660.25 },
            }))
        end)

        test.it("changes December from so far to actual and moves the projection to January", function()
            local p = { time = "t", value = "v", complete = "c", ahead = 1 }
            local rows = { { t = "2026-10", v = 2, c = 1 }, { t = "2026-11", v = 4, c = 1 }, { t = "2026-12", v = 9, c = 0 } }
            local previous = { { "2026-10-01", "actual", 2 }, { "2026-11-01", "actual", 4 } }
            check(p, rows, append(previous, { { "2026-12-01", "so far", 9 }, { "2026-12-01", "projected", 3 } }))
            rows[3].c = 2
            check(p, rows, append(previous, { { "2026-12-01", "actual", 9 }, { "2027-01-01", "projected", 5 } }))
        end)

        test.it("counts a missing month as zero in the average of unsorted rows", function()
            check({ time = "t", value = "v", ahead = 1 }, { { t = "2027-01", v = 6 }, { t = "2026-11-30", v = 3 } }, {
                { "2026-11-01", "actual", 3 }, { "2026-12-01", "actual", 0 },
                { "2027-01-01", "actual", 6 }, { "2027-02-01", "projected", 3 },
            })
        end)

        test.it("returns one complete period without a projection", function()
            check({ time = "t", value = "v" }, { { t = "2026-01", v = 1 } }, { { "2026-01-01", "actual", 1 } })
        end)

        test.it("names missing columns and empty times and rejects 9999-12-31 in under one second", function()
            local p = { time = "t", value = "v" }
            for _, key in ipairs({ "time", "value", "complete" }) do
                local params = { time = "t", value = "v" }
                params[key] = "unknown"
                fails(params, { { t = "2026-01", v = 1 } }, "column 'unknown'")
            end
            for _, date in ipairs({ "", { ["$null"] = true }, "2025-02-29", "2026-04-31", "2026-13" }) do
                fails(p, { { t = date, v = 1 } }, "column 't'")
            end
            local started = time.now()
            fails(p, { { t = "2026-01", v = 1 }, { t = "9999-12-31", v = 2 } }, "9999-12-31")
            test.ok(time.now():sub(started):seconds() < 1)
        end)

        test.it("groups days across leap day and weeks from Monday across New Year", function()
            local p = { time = "t", value = "v", ahead = 1, period = "day" }
            check(p, { { t = "2024-02-28", v = 1 }, { t = "2024-02-29", v = 3 } }, {
                { "2024-02-28", "actual", 1 }, { "2024-02-29", "actual", 3 }, { "2024-03-01", "projected", 2 },
            })
            p.period = "week"
            check(p, { { t = "2024-12-30", v = 1 }, { t = "2025-01-05", v = 3 }, { t = "2025-01-06", v = 6 } }, {
                { "2024-12-30", "actual", 4 }, { "2025-01-06", "actual", 6 }, { "2025-01-13", "projected", 5 },
            })
        end)

        test.it("keeps a period incomplete when one of its rows is zero or empty in complete", function()
            for _, mark in ipairs({ 0, "", { ["$null"] = true } }) do
                check({ time = "t", value = "v", complete = "c", ahead = 1 }, {
                    { t = "2026-01", v = 1, c = 1 }, { t = "2026-02", v = 3, c = 1 },
                    { t = "2026-03-01", v = 2, c = mark }, { t = "2026-03-31", v = 5, c = 1 },
                }, {
                    { "2026-01-01", "actual", 1 }, { "2026-02-01", "actual", 3 },
                    { "2026-03-01", "so far", 7 }, { "2026-03-01", "projected", 2 },
                })
            end
        end)

        test.it("keeps consecutive partial months in date order", function()
            check({ time = "t", value = "v", complete = "c", ahead = 2 }, {
                { t = "2026-01", v = 1, c = 1 }, { t = "2026-02", v = 3, c = 1 },
                { t = "2026-03", v = 5, c = 0 }, { t = "2026-04", v = 7 },
            }, {
                { "2026-01-01", "actual", 1 }, { "2026-02-01", "actual", 3 },
                { "2026-03-01", "so far", 5 }, { "2026-03-01", "projected", 2 },
                { "2026-04-01", "so far", 7 }, { "2026-04-01", "projected", 2 },
            })
        end)

        test.it("rejects a gap that would exceed the calendar limit", function()
            fails({ time = "t", value = "v", period = "day" }, {
                { t = "2000-01-01", v = 1 }, { t = "2100-01-01", v = 1 },
            }, "10000 periods")
        end)

        test.it("projects below zero using only the requested window", function()
            check({ time = "t", value = "v", method = "trend", window = 2, ahead = 1 }, {
                { t = "2026-01", v = 1 }, { t = "2026-02", v = 5 }, { t = "2026-03", v = 2 },
            }, {
                { "2026-01-01", "actual", 1 }, { "2026-02-01", "actual", 5 },
                { "2026-03-01", "actual", 2 }, { "2026-04-01", "projected", -1 },
            })
        end)

        test.it("rounds positive and negative half cents away from zero", function()
            check({ time = "t", value = "v", ahead = 1 }, { { t = "2026-01", v = 2977.325 }, { t = "2026-02", v = -2977.325 } }, {
                { "2026-01-01", "actual", 2977.33 }, { "2026-02-01", "actual", -2977.33 }, { "2026-03-01", "projected", 0 },
            })
        end)

        test.it("keeps an empty month after the running month out of the average", function()
            check({ time = "t", value = "v", complete = "c", ahead = 3 }, {
                { t = "2026-10", v = 100, c = 1 }, { t = "2026-11", v = 100, c = 1 },
                { t = "2026-12", v = 40, c = 0 }, { t = "2027-03", v = 500, c = 0 },
            }, {
                { "2026-10-01", "actual", 100 }, { "2026-11-01", "actual", 100 },
                { "2026-12-01", "so far", 40 }, { "2026-12-01", "projected", 100 },
                { "2027-01-01", "so far", 0 }, { "2027-01-01", "projected", 100 },
                { "2027-02-01", "so far", 0 }, { "2027-02-01", "projected", 100 },
                { "2027-03-01", "so far", 500 },
            })
        end)

        test.it("fits the trend to the calendar when a month in the middle is not complete", function()
            check({ time = "t", value = "v", complete = "c", method = "trend", ahead = 1 }, {
                { t = "2026-01", v = 10, c = 1 }, { t = "2026-02", v = 20, c = 1 }, { t = "2026-03", v = 999, c = 0 },
                { t = "2026-04", v = 40, c = 1 }, { t = "2026-05", v = 50, c = 1 },
            }, {
                { "2026-01-01", "actual", 10 }, { "2026-02-01", "actual", 20 }, { "2026-03-01", "so far", 999 },
                { "2026-04-01", "actual", 40 }, { "2026-05-01", "actual", 50 }, { "2026-06-01", "projected", 60 },
            })
        end)

        test.it("counts whole cents exactly when the amounts nearly cancel", function()
            check({ time = "t", value = "v", ahead = 1 }, { { t = "2026-01", v = 10.01 }, { t = "2026-02", v = -10 } }, {
                { "2026-01-01", "actual", 10.01 }, { "2026-02-01", "actual", -10 }, { "2026-03-01", "projected", 0.01 },
            })
        end)

        test.it("counts an empty month before a complete month in the average", function()
            check({ time = "t", value = "v", complete = "c", ahead = 1 }, {
                { t = "2026-01", v = 100, c = 1 }, { t = "2026-02", v = 40, c = 0 },
                { t = "2026-03", v = 100, c = 1 }, { t = "2026-05", v = 100, c = 1 },
            }, {
                { "2026-01-01", "actual", 100 }, { "2026-02-01", "so far", 40 }, { "2026-03-01", "actual", 100 },
                { "2026-04-01", "actual", 0 }, { "2026-05-01", "actual", 100 }, { "2026-06-01", "projected", 75 },
            })
        end)

        test.it("keeps very large totals as they are", function()
            check({ time = "t", value = "v", ahead = 1 }, { { t = "2026-01", v = 1e15 }, { t = "2026-02", v = 3e15 } }, {
                { "2026-01-01", "actual", 1e15 }, { "2026-02-01", "actual", 3e15 }, { "2026-03-01", "projected", 2e15 },
            })
        end)

        test.it("rounds a small negative total to zero without a sign", function()
            local data, err = funcs.new():call(REF .. "_func", { params = { time = "t", value = "v" }, rows = { { t = "2026-01", v = -0.001 } } })
            test.is_nil(err)
            test.eq(1 / data.rows[1][3], 1 / 0)
        end)

        test.it("rejects ahead and window outside their limits", function()
            for key, values in pairs({ ahead = { 0, 13, 1.5 }, window = { 1, 25, 2.5 } }) do
                for _, value in ipairs(values) do
                    fails({ time = "t", value = "v", [key] = value }, {}, "params_schema")
                end
            end
        end)

        test.it("names the allowed periods and methods when a page asks for another one", function()
            fails({ time = "t", value = "v", period = "quarter" }, {}, "month")
            fails({ time = "t", value = "v", method = "median" }, {}, "trend")
        end)

        test.it("refuses NaN and text as values and unsupported periods and methods", function()
            local caller = funcs.new()
            for _, value in ipairs({ 0 / 0, "4" }) do
                local data, err = caller:call(REF .. "_func", { params = { time = "t", value = "v" }, rows = { { t = "2026-01", v = value } } })
                test.is_nil(data)
                test.ok(tostring(err):find("column 'v'", 1, true) ~= nil, tostring(err))
            end
            for _, key in ipairs({ "period", "method" }) do
                local data, err = caller:call(REF .. "_func", { params = { time = "t", value = "v", [key] = "unknown" }, rows = {} })
                test.is_nil(data)
                test.ok(tostring(err):find("not_supported", 1, true) ~= nil)
            end
        end)
    end)
end

local cases = test.run_cases(define_tests)
return { run = function(options) return cases(options) end }
