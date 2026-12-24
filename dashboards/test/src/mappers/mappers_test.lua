-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The six mappers of the adapter (src/mappers). For each mapper, in the registry as the read path
-- finds it (type kickside.dashboards.mapper):
--   - every example: the function gives exactly the stated output;
--   - every expected failure (meta.expected_failures): an error that holds a text, or parameters that
--     params_schema refuses;
--   - valid_params: parameters that params_schema accepts (the edges of a range);
--   - the conformance check of kickside/dashboards (check_mappers.validate_mapper).
-- Copied from the demo app self-test (wippyai/app demo/dashboards 7dba233, src/mock_mappers/selftest.lua),
-- which names the demo's host ids and stays out of this module.
local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local check_mappers = require("check_mappers")
local shape = require("shape")

local NS = "kickside.dashboards.data:"
local MAPPERS = { "rows_to_frame", "bucket_by_time", "sum_by", "top_n", "first_row_to_record", "project_series" }

local function same(a, b)
    if type(a) ~= type(b) then return false end
    if type(a) ~= "table" then return a == b end
    for k, v in pairs(a) do
        if not same(v, b[k]) then return false end
    end
    for k in pairs(b) do
        if a[k] == nil then return false end
    end
    return true
end

local function entry_of(name)
    local e, err = registry.get(NS .. name)
    test.is_nil(err)
    test.not_nil(e, NS .. name .. " is missing")
    return e
end

local function meta_of(e)
    if type(e.meta) == "table" then return e.meta end
    return e.data and e.data.meta or {}
end

local function call(meta, params, input, context, args)
    context = type(context) == "table" and context or {}
    return funcs.new():call(meta.func, {
        rows = input or {},
        params = params or {},
        args = type(args) == "table" and args or {},
        context = { time_zone = context.time_zone or "UTC", output = context.output },
    })
end

local function define_tests()
    test.describe("The adapter ships the six mappers", function()
        test.it("finds them by type, with the contract in implements", function()
            local found, err = registry.find({ ["meta.type"] = "kickside.dashboards.mapper" })
            test.is_nil(err)
            local ids = {}
            for _, e in ipairs(found) do ids[e.id] = meta_of(e).implements end
            for _, name in ipairs(MAPPERS) do
                test.eq(ids[NS .. name], "kickside.dashboards:mapper", name)
            end
        end)

        test.it("gives each mapper a function in its own namespace and at least three examples", function()
            for _, name in ipairs(MAPPERS) do
                local m = meta_of(entry_of(name))
                test.eq(m.func, NS .. name .. "_func", name)
                test.ok(type(m.examples) == "table" and #m.examples >= 3, name .. " needs three examples")
            end
        end)

        test.it("marks the mappers that are wrong on a part of the rows", function()
            local wrong_on_a_part = { bucket_by_time = true, sum_by = true, top_n = true, project_series = true }
            for _, name in ipairs(MAPPERS) do
                test.eq(meta_of(entry_of(name)).needs_all_rows, wrong_on_a_part[name], name)
            end
        end)

        test.it("names no host id of the demo app", function()
            for _, name in ipairs(MAPPERS) do
                local m = meta_of(entry_of(name))
                test.ok(not tostring(m.func):find("mock.mappers", 1, true), name)
            end
        end)
    end)

    for _, name in ipairs(MAPPERS) do
        test.describe("Mapper " .. name, function()
            test.it("gives exactly the stated output for every example", function()
                local m = meta_of(entry_of(name))
                for i, example in ipairs(m.examples) do
                    local data, err = call(m, example.params, example.input, example.context, example.args)
                    test.is_nil(err, name .. " example " .. i)
                    test.ok(same(data, example.output), name .. " example " .. i .. " differs from the stated output")
                end
            end)

            test.it("fails every expected failure", function()
                local m = meta_of(entry_of(name))
                local cases = type(m.expected_failures) == "table" and m.expected_failures or {}
                for i, case in ipairs(cases) do
                    local label = name .. " failure " .. (case.name or i)
                    if case.params_invalid then
                        test.ok(not shape.validates(m.params_schema, case.params or {}), label .. ": the parameters were accepted")
                    else
                        local data, err = call(m, case.params, case.input, case.context, case.args)
                        test.not_nil(err, label .. ": the mapper gave no error")
                        if case.error then
                            test.ok(tostring(err):find(case.error, 1, true) ~= nil, label .. ": the error does not hold '" .. case.error .. "': " .. tostring(err))
                        end
                    end
                end
            end)

            test.it("accepts the valid edge parameters", function()
                local m = meta_of(entry_of(name))
                for i, params in ipairs(type(m.valid_params) == "table" and m.valid_params or {}) do
                    test.ok(shape.validates(m.params_schema, params), name .. " valid_params " .. i)
                end
            end)

            test.it("meets the conformance check of the core", function()
                local ok, err = check_mappers.validate_mapper(entry_of(name))
                test.ok(ok == true, name .. " fails validate_mapper: " .. tostring(err and err.message))
            end)
        end)
    end

    test.describe("Mapper rules of the copy", function()
        test.it("keeps the no-rows rule: a frame with its fields and no rows", function()
            local m = meta_of(entry_of("sum_by"))
            local data, err = call(m, { by = "k", values = { "v" } }, {})
            test.is_nil(err)
            test.eq(#data.rows, 0)
            test.eq(#data.fields, 2)
        end)

        test.it("puts a row with an empty group cell into a group named (empty) in sum_by, and keeps the sum complete", function()
            local m = meta_of(entry_of("sum_by"))
            local data, err = call(m, { by = "region", values = { "v" } }, {
                { region = "north", v = 1 },
                { region = { ["$null"] = true }, v = 2 },
                { v = 4 },
                { region = "", v = 8 },
                { region = "(empty)", v = 16 },
            })
            test.is_nil(err)
            test.eq(#data.rows, 2)
            test.eq(data.rows[1][1], "(empty)")
            test.eq(data.rows[1][2], 30)
            test.eq(data.rows[2][1], "north")
            local total = 0
            for _, r in ipairs(data.rows) do total = total + r[2] end
            test.eq(total, 31)
        end)

        test.it("still refuses a group cell that is not text and not empty", function()
            local m = meta_of(entry_of("sum_by"))
            local data, err = call(m, { by = "region", values = { "v" } }, { { region = 5, v = 1 } })
            test.is_nil(data)
            test.ok(tostring(err):find("column 'region' must hold text", 1, true) ~= nil)
        end)

        test.it("puts a row with an empty group cell into (empty) in bucket_by_time", function()
            local m = meta_of(entry_of("bucket_by_time"))
            local data, err = call(m, { time = "at", bucket = "day", value = "*", group = "model" }, {
                { at = "2026-11-18", model = "a" },
                { at = "2026-11-18" },
                { at = "2026-11-18", model = { ["$null"] = true } },
            })
            test.is_nil(err)
            local seen = {}
            for _, r in ipairs(data.rows) do seen[r[2]] = r[3] end
            test.eq(seen["a"], 1)
            test.eq(seen["(empty)"], 2)
        end)

        test.it("puts a row with an empty group cell into (empty) in top_n", function()
            local m = meta_of(entry_of("top_n"))
            local output = { shape = "category", fields = { { name = "v", type = "number", role = "measure", additive = true } } }
            local data, err = call(m, { by = "k", value = "v", n = 5 }, { { k = "a", v = 1 }, { v = 3 }, { k = { ["$null"] = true }, v = 2 } }, { output = output })
            test.is_nil(err)
            test.ok(same(data.rows, { { "(empty)", 5 }, { "a", 1 } }))
        end)

        test.it("sums the rows with the same name in top_n before it ranks them", function()
            local m = meta_of(entry_of("top_n"))
            local output = { shape = "category", fields = { { name = "k", type = "string", role = "dimension" },
                { name = "v", type = "number", role = "measure", additive = true } } }
            local rows = { { k = "rent", v = 10 }, { k = "food", v = 7 }, { k = "food", v = 6 }, { k = "rent", v = 1 }, { k = "bus", v = 2 }, { k = "bus", v = 1 } }
            local data, err = call(m, { by = "k", value = "v", n = 2, other = true }, rows, { output = output })
            test.is_nil(err)
            test.ok(same(data.rows, { { "food", 13 }, { "rent", 11 }, { "Other", 3 } }))
        end)

        test.it("keeps the rest apart from a name Other of the data in top_n", function()
            local m = meta_of(entry_of("top_n"))
            local output = { shape = "category", fields = { { name = "v", type = "number", role = "measure", additive = true } } }
            local rows = { { k = "Other", v = 9 }, { k = "a", v = 2 }, { k = "b", v = 1 } }
            local data, err = call(m, { by = "k", value = "v", n = 1, other = true }, rows, { output = output })
            test.is_nil(err)
            test.ok(same(data.rows, { { "Other", 9 }, { "All other names", 3 } }))
        end)

        test.it("refuses a repeated name in top_n when the value cannot be summed", function()
            local m = meta_of(entry_of("top_n"))
            local data, err = call(m, { by = "k", value = "v", n = 2 }, { { k = "a", v = 1 }, { k = "b", v = 3 }, { k = "a", v = 2 } })
            test.is_nil(data)
            test.ok(tostring(err):find("the name 'a' in column 'k' is in more than one row", 1, true) ~= nil, tostring(err))
        end)

        test.it("refuses a decimal value and names the column", function()
            local m = meta_of(entry_of("sum_by"))
            local data, err = call(m, { by = "k", values = { "v" } }, { { k = "a", v = "12.50" } })
            test.is_nil(data)
            test.ok(tostring(err):find("column 'v'", 1, true) ~= nil)
        end)
    end)
end

local cases = test.run_cases(define_tests)
return { run = function(options) return cases(options) end }
