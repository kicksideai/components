-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The parser of the params of a request (src/params.lua; data point contract section 4.1.1).
local test = require("test")
local params = require("params")

local DECLS = {
    sel = { type = "select" },
    str = { type = "string" },
    day = { type = "date" },
    num = { type = "number" },
    flag = { type = "boolean" },
}

-- A sample value of each type, and a value of another kind that the type refuses.
local SAMPLE = {
    sel = { json = '"a"', value = "a", wrong = "1" },
    str = { json = '"a"', value = "a", wrong = "true" },
    day = { json = '"2026-02-03"', value = "2026-02-03", wrong = '"2026-02-30"' },
    num = { json = "5", value = 5, wrong = '"5"' },
    flag = { json = "true", value = true, wrong = "0" },
}

local function parse(raw)
    return params.parse(raw, DECLS)
end

local function refused(raw, field)
    local out, err = parse(raw)
    test.ok(out == nil, "must be refused")
    test.not_nil(err)
    test.eq(err.code, "invalid_args")
    test.eq(err.field, field)
end

local function define_tests()
    test.describe("params.parse", function()
        test.it("gives no params for an absent or an empty text", function()
            for _, raw in ipairs({ "" }) do
                local out = parse(raw)
                test.eq(out.present, false)
                test.is_nil(out.text)
            end
            test.eq(parse(nil).present, false)
            local none = parse("{}")
            test.eq(none.present, true)
            test.is_nil(next(none.values))
            test.is_nil(next(none.empty))
            test.eq(none.text, "{}")
        end)

        for name, sample in pairs(SAMPLE) do
            test.it("takes a value, null, an empty text and a missing name of type " .. DECLS[name].type, function()
                local value = parse('{"' .. name .. '":' .. sample.json .. "}")
                test.eq(value.values[name], sample.value)
                test.is_nil(value.empty[name])
                local null = parse('{"' .. name .. '":null}')
                test.is_nil(null.values[name])
                test.eq(null.empty[name], true)
                local blank = parse('{"' .. name .. '":""}')
                test.eq(blank.values[name], "")
                test.eq(blank.empty[name], true)
                local missing = parse("{}")
                test.is_nil(missing.values[name])
                test.is_nil(missing.empty[name])
            end)

            test.it("refuses a value of the wrong kind for type " .. DECLS[name].type .. " and names the parameter", function()
                refused('{"' .. name .. '":' .. sample.wrong .. "}", "params." .. name)
                refused('{"' .. name .. '":{"a":null}}', "params." .. name)
                refused('{"' .. name .. '":[null]}', "params." .. name)
                refused('{"' .. name .. '":[]}', "params." .. name)
                refused('{"' .. name .. '":{}}', "params." .. name)
            end)
        end

        test.it("keeps false and 0 as values, and not as empty", function()
            local out = parse('{"flag":false,"num":0}')
            test.eq(out.values.flag, false)
            test.eq(out.values.num, 0)
            test.is_nil(out.empty.flag)
            test.is_nil(out.empty.num)
        end)

        test.it("refuses an unknown name with a value and with null, without echoing the name", function()
            refused('{"unknown":"x"}', "params")
            refused('{"unknown":null}', "params")
            refused('{"sel":"a","unknown":null}', "params")
        end)

        test.it("refuses text that is not an object, and a name that occurs twice", function()
            refused("[]", "params")
            refused('["a"]', "params")
            refused("null", "params")
            refused('"text"', "params")
            refused("5", "params")
            refused("{", "params")
            refused("not json", "params")
            refused('{"sel":"a","sel":"b"}', "params")
            refused('{"sel":"a","sel":null}', "params")
            refused('{"sel":null,"sel":null}', "params")
        end)

        test.it("refuses a number that is not finite and a date that is not on the calendar", function()
            refused('{"num":1e400}', "params")
            refused('{"day":"2026-13-01"}', "params.day")
            refused('{"day":"2026-02-30"}', "params.day")
            refused('{"day":"2026-2-3"}', "params.day")
            refused('{"day":"2026-02-03T10:00:00Z"}', "params.day")
            test.eq(parse('{"day":"2028-02-29"}').values.day, "2028-02-29")
        end)

        test.it("refuses a text of more than 8192 bytes", function()
            local big = '{"str":"' .. string.rep("a", params.MAX_BYTES) .. '"}'
            refused(big, "params")
            local limit = '{"str":"' .. string.rep("a", params.MAX_BYTES - 10) .. '"}'
            test.eq(parse(limit).values.str, string.rep("a", params.MAX_BYTES - 10))
        end)

        test.it("refuses a name that comes twice, also with the same value, and text that is not JSON", function()
            refused('{"str":"a","str":"b"}', "params")
            refused('{"str":"a","str":"a"}', "params")
            refused('{"str":null,"str":"a"}', "params")
            refused("{", "params")
        end)

        test.it("keeps the text as it came", function()
            for _, raw in ipairs({ '{"str":null,"sel":"a b","num":2.5,"flag":false,"day":""}', '{ "sel": "<&>" }' }) do
                test.eq(parse(raw).text, raw)
            end
        end)

        test.it("parses against a page that declares no parameter", function()
            local out = params.parse("{}", {})
            test.eq(out.present, true)
            local err
            out, err = params.parse('{"a":1}', {})
            test.ok(out == nil, "must be refused")
            test.eq(err.field, "params")
            test.eq(params.parse("{}", nil).present, true)
        end)
    end)

    test.describe("params.parse_member", function()
        local function member(body)
            return params.parse_member(body, DECLS)
        end

        test.it("reads the member params of a body and leaves the other members alone", function()
            local out = member('{"args":{"x":1},"tile":"t","params":{"sel":"a","num":null,"str":""}}')
            test.eq(out.present, true)
            test.eq(out.values.sel, "a")
            test.eq(out.empty.num, true)
            test.is_nil(out.values.num)
            test.eq(out.values.str, "")
            test.eq(out.empty.str, true)
        end)

        test.it("gives no params for a body without the member", function()
            test.eq(member('{"args":{}}').present, false)
            test.eq(member("{}").present, false)
            test.eq(member("").present, false)
        end)

        test.it("refuses a member that is null, a list or a text, and an unknown name", function()
            for _, body in ipairs({
                '{"params":null}', '{"params":[]}', '{"params":"x"}', '{"params":5}',
                '{"params":{"unknown":null}}', '{"params":{"sel":1}}', '{"params":{"sel":{"a":null}}}',
            }) do
                local out, err = member(body)
                test.ok(out == nil, "must be refused")
                test.eq(err.code, "invalid_args", body)
            end
            local _, err = member('{"params":{"num":"x"}}')
            test.eq(err.field, "params.num")
        end)

        test.it("refuses a member of more than 8192 bytes", function()
            test.not_nil((member('{"params":{"sel":"' .. string.rep("a", 8000) .. '"}}')))
            local out, err = member('{"params":{"sel":"' .. string.rep("a", 8200) .. '"}}')
            test.ok(out == nil, "must be refused")
            test.eq(err.field, "params")
        end)

        test.it("counts the size without JSON escapes, so it takes each value that a read takes", function()
            for _, char in ipairs({ "\\\\", '\\"', "<", "\\u0001" }) do
                local out = member('{"params":{"sel":"' .. string.rep(char, 8000) .. '"}}')
                test.not_nil(out, char)
                test.eq(#out.values.sel, 8000, char)
                test.ok((member('{"params":{"sel":"' .. string.rep(char, 8190) .. '"}}')) == nil, "must be refused: " .. char)
            end
        end)

        test.it("refuses a name that occurs twice anywhere in the body, and text that is not JSON", function()
            test.ok((member('{"params":{"sel":"a"},"params":{"sel":"b"}}')) == nil, "must be refused")
            test.ok((member('{"params":{"sel":"a","sel":"b"}}')) == nil, "must be refused")
            test.ok((member('{"args":{"x":1,"x":2},"params":{}}')) == nil, "must be refused")
            test.ok((member("{")) == nil, "must be refused")
            test.ok((member("[]")) == nil, "must be refused")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
