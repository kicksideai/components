-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- args.resolve, args.check_places and args.valid_places (src/args.lua; data point contract section 4.1.1).
local test = require("test")
local json = require("json")
local args = require("args")
local params = require("params")
local publish_keys = require("publish_keys")

local DECLS = {
    owner = { type = "select" },
    row = { type = "string" },
    day = { type = "date", default = "2026-01-01" },
    num = { type = "number", default = 0 },
    flag = { type = "boolean", default = false },
    named = { type = "select", default = "all" },
    blank = { type = "string", default = "" },
}

local function marker(name, when_empty)
    return { ["$param"] = name, when_empty = when_empty }
end

-- Stored arguments of a point: a fixed source, a fixed mode and a query with fixed and marked parts.
local function stored(query)
    return { source = "app.tests.params:source", mode = "fixed", query = query }
end

local function filter(field, op, value)
    return { field = field, op = op, value = value }
end

local function parsed(raw)
    local out, err = params.parse(raw, DECLS)
    assert(out, tostring(err and err.message))
    return out
end

-- The canonical text of a resolved value, so that the tests compare structure and not key order.
local function show(value)
    return (publish_keys.canonical(json.encode(value)))
end

local function resolve(page_args, raw, request_args)
    return args.resolve(page_args, DECLS, { args = request_args, params = raw and parsed(raw) or nil })
end

local function query_of(page_args, raw)
    local out, code, field = resolve(page_args, raw)
    test.not_nil(out, tostring(code) .. " " .. tostring(field))
    return out.query or (out.args and show(out.args.query))
end

local function define_tests()
    test.describe("args.resolve with one marker", function()
        local page = stored({ filters = { filter("a", "eq", "fixed"), filter("owner", "eq", marker("owner")) } })

        test.it("leaves a fixed list with an empty slot as it is", function()
            local query = json.decode('{"bounds":[0,null,10],"filters":[]}')
            query.filters = { filter("owner", "eq", marker("owner")) }
            test.eq(show(resolve(stored(query), '{"owner":"Kim"}').args.query),
                '{"bounds":[0,null,10],"filters":[{"field":"owner","op":"eq","value":"Kim"}]}')
        end)

        test.it("puts the value of the viewer into the marker and keeps the fixed part", function()
            local out = resolve(page, '{"owner":"Kim"}')
            test.eq(out.no_rows, false)
            test.eq(out.args.source, "app.tests.params:source")
            test.eq(out.args.mode, "fixed")
            test.eq(show(out.args.query), '{"filters":[{"field":"a","op":"eq","value":"fixed"},{"field":"owner","op":"eq","value":"Kim"}]}')
            test.eq(#out.inner, 1)
            test.eq(out.inner[1].path, "query.filters[].value")
            test.eq(out.inner[1].name, "owner")
        end)

        test.it("does not change the stored arguments", function()
            local before = show(page)
            resolve(page, '{"owner":"Kim"}')
            resolve(page, '{"owner":null}')
            test.eq(show(page), before)
            test.ok(show(page):find('"$param":"owner"', 1, true) ~= nil)
        end)

        test.it("removes the item for null, for an empty text and for a missing name without a default", function()
            for _, raw in ipairs({ '{"owner":null}', '{"owner":""}', "{}", '{"row":"x"}' }) do
                local out = resolve(page, raw)
                test.eq(show(out.args.query), '{"filters":[{"field":"a","op":"eq","value":"fixed"}]}', raw)
            end
            -- no params at all: the default of the parameter applies, and there is none
            test.eq(show(resolve(page).args.query), '{"filters":[{"field":"a","op":"eq","value":"fixed"}]}')
        end)

        test.it("keeps the list as an empty list when no item is left", function()
            local only = stored({ filters = { filter("owner", "eq", marker("owner")) } })
            local out = resolve(only, '{"owner":null}')
            test.eq(json.encode(out.args.query.filters), "[]")
            test.eq(show(out.args.query), '{"filters":[]}')
        end)

        test.it("keeps an empty object of the query as an object", function()
            local query = { filters = { filter("owner", "eq", marker("owner")) }, options = table.create(0, 1) }
            local page_args = stored(query)
            -- the stored arguments come from decoded JSON
            page_args = json.decode((json.encode(page_args)))
            local out = resolve(page_args, '{"owner":"x"}')
            test.eq(json.encode(out.args.query.options), "{}")
        end)
    end)

    test.describe("args.resolve defaults and empty values", function()
        local function one(name, extra)
            return stored({ filters = { filter("f", "eq", marker(name, extra)) } })
        end
        -- The value of the one filter that is left. A filter that was removed fails the test, also for false.
        local function kept(page_args, raw)
            local out = resolve(page_args, raw)
            test.eq(out.no_rows, false)
            test.eq(#out.args.query.filters, 1)
            return out.args.query.filters[1].value
        end

        test.it("gives a missing name its default, also false and 0", function()
            test.eq(kept(one("day"), "{}"), "2026-01-01")
            test.eq(kept(one("named"), "{}"), "all")
            test.eq(kept(one("num"), "{}"), 0)
            test.eq(kept(one("flag"), "{}"), false)
            test.eq(kept(one("day")), "2026-01-01")
        end)

        test.it("does not give a name that is present and empty its default", function()
            for _, name in ipairs({ "day", "named", "num", "flag" }) do
                local out = resolve(one(name), '{"' .. name .. '":null}')
                test.eq(#out.args.query.filters, 0, name .. " null")
                out = resolve(one(name), '{"' .. name .. '":""}')
                test.eq(#out.args.query.filters, 0, name .. " empty text")
            end
        end)

        test.it("counts a default that is itself empty as no default", function()
            test.eq(#resolve(one("blank"), "{}").args.query.filters, 0)
        end)

        test.it("takes false and 0 as values when the viewer sends them", function()
            test.eq(kept(one("flag"), '{"flag":false}'), false)
            test.eq(kept(one("num"), '{"num":0}'), 0)
            test.eq(kept(one("flag"), '{"flag":true}'), true)
            test.eq(kept(one("num"), '{"num":3}'), 3)
        end)

        test.it("takes a value over a default", function()
            test.eq(kept(one("named"), '{"named":"x"}'), "x")
        end)
    end)

    test.describe("args.resolve with several markers", function()
        test.it("removes several items of one list in one pass and keeps the order", function()
            local page = stored({ filters = {
                filter("a", "eq", marker("owner")),
                filter("b", "eq", "fixed"),
                filter("c", "eq", marker("row")),
                filter("d", "eq", marker("num")),
                filter("e", "eq", "last"),
            } })
            local out = resolve(page, '{"owner":null,"row":"r","num":null}')
            test.eq(show(out.args.query), '{"filters":[{"field":"b","op":"eq","value":"fixed"},{"field":"c","op":"eq","value":"r"},{"field":"e","op":"eq","value":"last"}]}')
            test.eq(json.encode(out.args.query.filters), '[{"field":"b","op":"eq","value":"fixed"},{"field":"c","op":"eq","value":"r"},{"field":"e","op":"eq","value":"last"}]')
        end)

        test.it("removes all items and leaves an empty list", function()
            local page = stored({ filters = { filter("a", "eq", marker("owner")), filter("b", "eq", marker("row")) } })
            local out = resolve(page, "{}")
            test.eq(json.encode(out.args.query.filters), "[]")
        end)

        test.it("removes an item that holds two markers when one of them is empty", function()
            local item = { field = "x", op = "between", value = marker("owner"), upper = marker("row") }
            local page = stored({ filters = { item, filter("keep", "eq", 1) } })
            test.eq(show(resolve(page, '{"owner":"a","row":"b"}').args.query),
                '{"filters":[{"field":"x","op":"between","upper":"b","value":"a"},{"field":"keep","op":"eq","value":1}]}')
            test.eq(show(resolve(page, '{"owner":"a"}').args.query), '{"filters":[{"field":"keep","op":"eq","value":1}]}')
            test.eq(show(resolve(page, '{"row":"b"}').args.query), '{"filters":[{"field":"keep","op":"eq","value":1}]}')
            test.eq(show(resolve(page, "{}").args.query), '{"filters":[{"field":"keep","op":"eq","value":1}]}')
        end)

        test.it("handles a marker in a list inside another list", function()
            local page = stored({
                measures = {
                    { name = "total", filters = { filter("a", "eq", marker("owner")), filter("b", "eq", "x") } },
                    { name = "count", filters = { filter("c", "eq", marker("owner")) } },
                },
                filters = { filter("top", "eq", marker("row")) },
            })
            local out = resolve(page, '{"row":"r"}')
            test.eq(show(out.args.query), '{"filters":[{"field":"top","op":"eq","value":"r"}],"measures":[{"filters":[{"field":"b","op":"eq","value":"x"}],"name":"total"},{"filters":[],"name":"count"}]}')
            test.eq(#out.inner, 3)
            test.eq(out.inner[2].path, "query.measures[].filters[].value")
        end)
    end)

    test.describe("args.resolve with when_empty", function()
        local page = stored({ filters = {
            filter("a", "eq", marker("owner")),
            filter("@id", "eq", marker("row", "no_rows")),
        } })

        test.it("gives no rows and no args for an empty value", function()
            for _, raw in ipairs({ '{"row":null}', '{"row":""}', "{}", '{"owner":"x"}' }) do
                local out = resolve(page, raw)
                test.eq(out.no_rows, true, raw)
                test.is_nil(out.args, raw)
                test.eq(#out.inner, 2)
            end
        end)

        test.it("puts the value in when it is not empty", function()
            local out = resolve(page, '{"row":"r1"}')
            test.eq(out.no_rows, false)
            test.eq(show(out.args.query), '{"filters":[{"field":"@id","op":"eq","value":"r1"}]}')
        end)

        test.it("gives no rows also when the same item would be removed by another marker", function()
            -- The order in which the members of an item are visited is not fixed, so more than one pair is used.
            for _, pair in ipairs({ { "value", "upper" }, { "upper", "value" }, { "a", "b" }, { "b", "a" } }) do
                local item = { field = "x", [pair[1]] = marker("owner"), [pair[2]] = marker("row", "no_rows") }
                test.eq(resolve(stored({ filters = { item } }), "{}").no_rows, true, pair[1])
                test.eq(resolve(stored({ filters = { item } }), '{"owner":"a"}').no_rows, true, pair[1])
            end
        end)

        test.it("uses the default of the parameter before it gives no rows", function()
            local with_default = stored({ filters = { filter("d", "eq", marker("day", "no_rows")) } })
            test.eq(resolve(with_default, "{}").no_rows, false)
            test.eq(resolve(with_default, '{"day":null}').no_rows, true)
        end)
    end)

    test.describe("args.resolve whole markers", function()
        local page = { source = "s", text = { ["$param"] = "row" }, number = { ["$param"] = "num" }, flag = { ["$param"] = "flag" } }

        test.it("takes values by name from params", function()
            local out = resolve(page, '{"row":"x","num":0,"flag":false}')
            test.eq(show(out.args), '{"flag":false,"number":0,"source":"s","text":"x"}')
            test.is_nil(out.inner)
        end)

        test.it("leaves the argument out for null and for a missing name without a default, and passes an empty text on", function()
            test.eq(show(resolve(page, '{"row":null}').args), '{"flag":false,"number":0,"source":"s"}')
            test.eq(show(resolve(page, '{"row":""}').args), '{"flag":false,"number":0,"source":"s","text":""}')
            test.eq(show(resolve(page, "{}").args), '{"flag":false,"number":0,"source":"s"}')
            test.eq(show(resolve(page, '{"num":null,"flag":null}').args), '{"source":"s"}')
        end)

        test.it("gives the same bytes as 0.0.11 for a request of the old form", function()
            local out = resolve(page, nil, { text = "x", number = 3, source = "other" })
            test.eq(show(out.args), '{"number":3,"source":"s","text":"x"}')
            -- an empty text and a missing key stay as the board sent them
            out = resolve(page, nil, { text = "" })
            test.eq(show(out.args), '{"source":"s","text":""}')
            test.eq(show(resolve(page, nil, nil).args), '{"source":"s"}')
            test.eq(show(resolve(page, nil, {}).args), '{"source":"s"}')
        end)

        test.it("refuses a key of the old form that the page does not bind", function()
            local out, code, field = resolve(page, nil, { text = "x", extra = 1 })
            test.ok(out == nil, "must be refused")
            test.eq(code, "invalid_args")
            test.eq(field, "extra")
        end)
    end)

    test.describe("args.resolve request forms", function()
        local inner = stored({ filters = { filter("a", "eq", marker("owner")) } })
        local plain = { source = "s", text = { ["$param"] = "row" } }

        test.it("refuses args together with an inner marker, for any key", function()
            for _, extra in ipairs({ { mode = "fixed" }, { query = { filters = {} } }, { other = 1 }, { owner = "x" } }) do
                local out, code = resolve(inner, nil, extra)
                test.ok(out == nil, "must be refused")
                test.eq(code, "invalid_args")
                out, code = resolve(inner, "{}", extra)
                test.ok(out == nil, "must be refused")
                test.eq(code, "invalid_args")
            end
        end)

        test.it("refuses params together with a key in args", function()
            local out, code, field = resolve(plain, "{}", { text = "x" })
            test.ok(out == nil, "must be refused")
            test.eq(code, "invalid_args")
            test.eq(field, "text")
            out, code = resolve(plain, "{}", { extra = 1 })
            test.ok(out == nil, "must be refused")
            test.eq(code, "invalid_args")
        end)

        test.it("takes args that is absent or empty as no key", function()
            test.not_nil((resolve(inner, nil, nil)))
            test.not_nil((resolve(inner, nil, {})))
            test.not_nil((resolve(inner, "{}", {})))
            test.not_nil((resolve(plain, "{}", {})))
            test.not_nil((resolve(plain, nil, {})))
        end)

        test.it("refuses a name in params that the page does not declare", function()
            local out, code, field = args.resolve(inner, DECLS, { params = { present = true, values = { ghost = "x" }, empty = {} } })
            test.ok(out == nil, "must be refused")
            test.eq(code, "invalid_args")
            test.eq(field, "params.ghost")
        end)
    end)

    test.describe("args.resolve stored arguments that cannot be bound", function()
        local function broken(page_args)
            local out, code = resolve(page_args, "{}")
            test.ok(out == nil, "must be refused")
            test.eq(code, "page_broken")
        end

        test.it("refuses a marker in another argument than query", function()
            broken({ source = "s", extra = { nested = { ["$param"] = "owner" } } })
            broken({ source = "s", extra = { { a = { ["$param"] = "owner" } } } })
        end)

        test.it("refuses a marker that is not a member of a list item", function()
            broken(stored({ value = { ["$param"] = "owner" } }))
            broken(stored({ inner = { value = { ["$param"] = "owner" } } }))
            broken(stored({ filters = { marker("owner") } }))
            broken(stored({ filters = { { nested = { value = { ["$param"] = "owner" } } } } }))
            broken(stored({ filters = { { { value = { ["$param"] = "owner" } } } } }))
            broken({ source = "s", query = { ["$param"] = "owner", when_empty = "no_rows" } })
            broken({ source = "s", query = { { value = { ["$param"] = "owner" } } } })
        end)

        test.it("leaves a fixed item of any form beside an item with a marker as it is", function()
            local page = stored(json.decode('{"clauses":[["fixed",[]],{"value":{"$param":"owner"}},{"Not a name":1,"deep":{"x":[]}}]}'))
            test.eq(show(resolve(page, '{"owner":"anna"}').args.query), '{"clauses":[["fixed",[]],{"value":"anna"},{"Not a name":1,"deep":{"x":[]}}]}')
            test.eq(show(resolve(page, '{"owner":null}').args.query), '{"clauses":[["fixed",[]],{"Not a name":1,"deep":{"x":[]}}]}')
        end)

        test.it("refuses a marker in a list with a null item, which would be lost", function()
            for _, text in ipairs({
                '{"filters":[null,{"value":{"$param":"owner"}}]}',
                '{"filters":[{"value":{"$param":"owner"}},null,{"value":1}]}',
                '{"measures":[null,{"filters":[{"value":{"$param":"owner"}}]}]}',
            }) do
                broken(stored(json.decode(text)))
            end
            -- A null in a list without a marker is no matter of the markers.
            local out = resolve(stored(json.decode('{"filters":[{"value":{"$param":"owner"},"range":[null,3]}]}')), '{"owner":"a"}')
            test.eq(show(out.args.query), '{"filters":[{"range":[null,3],"value":"a"}]}')
        end)

        test.it("refuses stored arguments that are no object", function()
            local out, code = args.resolve(7, DECLS, {})
            test.ok(out == nil, "must be refused")
            test.eq(code, "page_broken")
        end)

        test.it("refuses a key that imitates the path of a declared place", function()
            broken(stored({ measures = { { ["filters[].value"] = marker("owner") } } }))
            broken(stored({ ["measures[].filters"] = { { value = marker("owner") } } }))
            broken(stored({ ["a.b"] = { { value = marker("owner") } } }))
        end)

        test.it("refuses a marker with another member, a bad when_empty or a name that is not text", function()
            broken(stored({ filters = { filter("a", "eq", { ["$param"] = "owner", extra = 1 }) } }))
            broken(stored({ filters = { filter("a", "eq", { ["$param"] = "owner", when_empty = "drop" }) } }))
            broken(stored({ filters = { filter("a", "eq", { ["$param"] = 5 }) } }))
        end)

        test.it("refuses a marker for a parameter that the page does not declare", function()
            broken(stored({ filters = { filter("a", "eq", marker("ghost")) } }))
            broken({ source = "s", text = { ["$param"] = "ghost" } })
        end)

        test.it("refuses stored arguments that are nested too deeply", function()
            local deep = { ["$param"] = "owner" }
            local node = { value = deep }
            for _ = 1, 6 do
                node = { filters = { node } }
            end
            broken(stored(node))
        end)

        test.it("refuses values that have more than 65536 bytes in all their places together, whole markers included", function()
            local function text(n)
                return '{"row":"' .. string.rep("a", n) .. '"}'
            end
            local filters = {}
            for i = 1, 8 do
                filters[i] = filter("f" .. i, "eq", marker("row"))
            end
            test.not_nil((resolve(stored({ filters = filters }), text(8000))))
            filters[9] = filter("f9", "eq", marker("row"))
            local out, code, field = resolve(stored({ filters = filters }), text(8000))
            test.ok(out == nil, "must be refused")
            test.eq(code, "invalid_args")
            test.eq(field, "params")
            -- the same for whole markers, and for both kinds together
            local whole = {}
            for i = 1, 9 do
                whole["a" .. i] = marker("row")
            end
            out, code, field = resolve(whole, text(8000))
            test.ok(out == nil, "must be refused")
            test.eq(code, "invalid_args")
            test.eq(field, "params")
            filters[9] = nil
            local both = stored({ filters = filters })
            test.not_nil((resolve(both, text(8000))))
            both.region = marker("row")
            test.ok((resolve(both, text(8000))) == nil, "must be refused")
            -- a request of the old form is not counted: it has the limit of its address
            test.not_nil((resolve(whole, nil, { a1 = string.rep("a", 70000) })))
        end)

        test.it("takes a whole marker for query as a value of the old form", function()
            local out = resolve({ source = "s", query = { ["$param"] = "row" } }, nil, { query = { filters = {} } })
            test.not_nil(out)
            test.is_nil(out.inner)
        end)
    end)

    test.describe("args.check_places", function()
        local page = stored({
            filters = { filter("a", "eq", marker("owner")) },
            measures = { { filters = { filter("b", "eq", marker("row")) } } },
        })

        test.it("accepts markers in declared places", function()
            test.ok((args.check_places(page, { "query.filters[].value", "query.measures[].filters[].value" })))
            test.ok((args.check_places(stored({ filters = {} }), {})))
            test.ok((args.check_places({ source = "s" }, nil)))
        end)

        test.it("names the first marker outside the declared places", function()
            local ok, path = args.check_places(page, { "query.filters[].value" })
            test.ok(ok == nil, "must be refused")
            test.eq(path, "query.measures[].filters[].value")
            ok, path = args.check_places(page, {})
            test.ok(ok == nil, "must be refused")
            test.eq(path, "query.filters[].value")
        end)

        test.it("reports a marker in a form that is not allowed", function()
            local ok, path, problem = args.check_places(stored({ value = { ["$param"] = "owner" } }), { "query.value" })
            test.ok(ok == nil, "must be refused")
            test.is_nil(path)
            test.eq(problem, "mixed")
        end)
    end)

    test.describe("args.valid_places", function()
        test.it("refuses a place that needs more than 8 tables", function()
            test.not_nil(args.valid_places({ "query.a.b.c[].value" }))
            test.not_nil(args.valid_places({ "query.a.b.c.d[].value" }))
            test.is_nil(args.valid_places({ "query.a.b.c.d.e[].value" }))
            test.is_nil(args.valid_places({ "query.filters[].value", "query.a.b.c.d.e.f[].value" }))
        end)

        test.it("accepts places of one and of several lists", function()
            test.not_nil(args.valid_places({ "query.filters[].value" }))
            test.not_nil(args.valid_places({ "query.filters[].value", "query.measures[].filters[].value", "query.a.b[].c_1" }))
        end)

        test.it("refuses a list with one wrong text, so the entry has no places", function()
            for _, bad in ipairs({
                "filters[].value", "query.value", "query[].value", "query.filters[].value[]", "query.filters.value",
                "query.Filters[].value", "query.filters[].", "query..x", "query.1a[].b", "query.filters[][].value",
                "query.filters[]value", "", 5, "query.filters[].va lue",
            }) do
                test.is_nil(args.valid_places({ "query.filters[].value", bad }), tostring(bad))
            end
        end)

        test.it("takes 1 to 16 texts", function()
            local sixteen, seventeen = {}, {}
            for i = 1, 17 do
                local place = "query.f" .. i .. "[].value"
                if i <= 16 then sixteen[i] = place end
                seventeen[i] = place
            end
            test.not_nil(args.valid_places(sixteen))
            test.is_nil(args.valid_places(seventeen))
            test.is_nil(args.valid_places({}))
            test.is_nil(args.valid_places(json.decode('[null,"query.filters[].value"]')), "a null item is a wrong text")
            test.is_nil(args.valid_places("query.filters[].value"))
            test.is_nil(args.valid_places(nil))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
