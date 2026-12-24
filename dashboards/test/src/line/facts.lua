-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixtures = require("fixtures")
local values = require("values")
local check = require("check")

local function indexed(body)
    local result = {}
    for _, fact in ipairs(values.collect(body, "expenses")) do result[fact.name] = fact.value end
    return result
end

local function cases()
    test.describe("Summary facts", function()
        test.it("sums all 338 amounts and omits aggregates after a cut", function()
            local rows = {}
            for i, amount in ipairs(fixtures.amounts) do rows[i] = { "group", amount } end
            test.eq(#rows, 338)
            local body = { completeness = "complete", data = { fields = {
                { name = "category", role = "dimension" }, { name = "amount", type = "number", additive = true },
            }, rows = rows } }
            test.eq(indexed(body)["amount sum"], "34,817.17")
            body.warnings = { { code = "preview_cut" } }
            test.is_nil(indexed(body)["amount sum"])
            body.warnings, body.completeness = {}, "partial"
            local facts = indexed(body)
            for _, name in ipairs({ "sum", "average", "largest group", "share" }) do
                test.is_nil(facts["amount " .. name])
            end
            test.is_nil(facts["amount last"])
            body.completeness, body.data.fields[2].additive = "complete", false
            test.is_nil(indexed(body)["amount sum"])
        end)

        test.it("excludes December so far and projections from actual totals", function()
            local body = { completeness = "complete", data = { fields = {
                { name = "period", type = "date" }, { name = "kind", type = "string" },
                { name = "total", type = "number" },
            }, rows = fixtures.december } }
            local facts = indexed(body)
            test.eq(facts["total sum of complete periods"], "34,817.17")
            test.is_nil(facts["total sum"])
            test.eq(facts["total average"], "2,901.43")
            test.eq(facts["total last"], "2,729.62")
            test.eq(facts["total previous group"], "October 2026")
            test.eq(facts["total change"], "4.21%")
            test.eq(facts["total largest group"], "August 2026")
            test.eq(facts["total share"], "10.40%")
            test.eq(facts["total so far"], "812.40")
            test.eq(facts["total next projected"], "2,977.33")
            test.eq(facts["total next period"], "December 2026")
            test.eq(facts["total number of complete periods"], "12")
            local list = values.collect(body, "a")
            test.eq(#values.merge({ list, list, list, list }), 40)
        end)

        test.it("checks exact numbers, currency, plain text and character count", function()
            local list = { { name = "amount EUR", value = "34,817.17" }, { name = "month", value = "October 2026" } }
            test.is_nil(check.rule("October 2026 saw EUR 34,817.17.", list))
            test.is_nil(check.rule("£34,817.17", list, "cost in £"))
            test.is_nil(check.rule(string.rep("界", 200), list))
            test.eq(check.rule(string.rep("界", 201), list), "length")
            for _, line in ipairs({ "34817.17", "34,817.170", "-34,817.17", "2026%", "817", "２０２６", "−2026", ".2026" }) do
                test.eq(check.rule(line, list), "number", line)
            end
            test.eq(check.rule("USD 34,817.17", list), "currency")
            test.eq(check.rule("₹34,817.17", list), "currency")
            test.eq(check.rule("two\nlines", list), "one_line")
            test.eq(check.rule("**bold**", list), "markdown")
            test.eq(check.rule("example.org", list), "link")
        end)

        test.it("reads the complete sentence of a stored answer", function()
            for _, line in ipairs({ "6 requests were opened.", "-5% is the change.", '"Food" was the largest group.', "true costs rose",
                '"Food" was larger than "Rent"', "[6] is the number", "null" }) do
                test.eq(check.sentence(line), line)
            end
            test.eq(check.sentence('"6 requests were \\"opened\\"."'), '6 requests were "opened".')
            test.eq(check.sentence('{"result":"6 requests were opened."}'), "6 requests were opened.")
            local cut = '{"result":"6 requests were opened."} Another 999 were closed.'
            test.eq(check.sentence(cut), cut)
            test.is_nil(check.sentence(nil))
        end)

        test.it("accepts other ways to write the same value", function()
            local list = { { name = "sales change", value = "-16.67%" }, { name = "cost change", value = "4.21%" },
                { name = "last", value = "2,500" }, { name = "least", value = "2,100" }, { name = "last group", value = "2025" },
                { name = "period", value = "2026-11-01" } }
            for _, line in ipairs({ "Sales fell 16.67% to 2,500.", "Costs rose 4.21 % (+4.21%).", "Costs rose 4.21 percent.",
                "Sales were 2,100-2,500 in 2025.", "A cup costs 2,500 cups.", "Hotel: 2,500 on 2026-11-01.", "Bob had a cup of 2,500.", "Try to spend 2,100." }) do
                test.is_nil(check.rule(line, list), line)
            end
            for _, line in ipairs({ "Sales rose 16.67 to 2,500.", "Costs rose -4.21%.", "On 2026-11-02 sales were 2,500.",
                "Sales were two thousand.", "About 3 million.", "Sales were 2,500K.", "Sales were 2,500 bn.",
                "Sales reached 11.", "Sales rose 16.67% to 2,500.", "Costs fell 4.21%." }) do
                test.eq(check.rule(line, list), "number", line)
            end
            test.eq(check.rule("tel:2,500", list), "link")
        end)

        test.it("knows a currency by its code, its sign and its word", function()
            local list = { { name = "sum", value = "42" } }
            for _, about in ipairs({ "My money in euros", "EUR", "€" }) do
                for _, line in ipairs({ "42 euros", "€42", "EUR 42", "42 eur" }) do
                    test.is_nil(check.rule(line, list, about), about .. ": " .. line)
                end
                for _, line in ipairs({ "42 dollars", "$42", "42 zł", "42 usd", "£42", "42 pounds" }) do
                    test.eq(check.rule(line, list, about), "currency", about .. ": " .. line)
                end
            end
            test.is_nil(check.rule("$42", { { name = "currency", value = "CAD" }, list[1] }))
            test.eq(check.rule("42 euros", list), "currency")
            local yen = { { name = "currency", value = "JPY" }, list[1] }
            test.is_nil(check.rule("¥42", yen))
            test.eq(check.rule("CNY 42", yen), "currency")
        end)

        test.it("takes no number from the name of a group", function()
            local list = { { name = "largest group", value = "Top 1,000,000 shops" }, { name = "sum", value = "42" } }
            test.eq(check.rule("Sales reached 1,000,000.", list), "number")
            test.is_nil(check.rule("Top 1,000,000 shops sold 42.", list))
        end)

        test.it("removes characters without a picture before the check", function()
            local list = { { name = "a", value = "3" }, { name = "b", value = "4" } }
            local line = check.clean("  It is 3\226\128\1394.\n")
            test.eq(line, "It is 34.")
            test.eq(check.rule(line, list), "number")
            test.eq(check.clean("\226\128\174One\239\187\191 \194\173two"), "One two")
        end)

        test.it("reads decimal text, plain kind columns, years and limited tiles", function()
            local body = { completeness = "complete", data = { fields = {
                { name = "kind", type = "string", role = "dimension" }, { name = "cost", type = "decimal", additive = true },
            }, rows = { { "food", "10.50" }, { "rent", "31.50" } } } }
            local facts = indexed(body)
            test.eq(facts["cost sum"], "42")
            test.eq(facts["cost largest group"], "rent")
            test.eq(facts["cost share"], "75%")
            test.is_nil(facts["cost change"])
            local limited = {}
            for _, fact in ipairs(values.collect(body, "a", 2)) do limited[fact.name] = fact.value end
            test.is_nil(limited["cost sum"])
            test.is_nil(limited["cost last"])
            body.data.rows[2][2] = "1234567890123456.5"
            test.is_nil(indexed(body)["cost sum"])
            test.is_nil(indexed(body)["cost largest group"])

            local years = { completeness = "complete", data = { fields = {
                { name = "year", type = "number", role = "dimension" }, { name = "cost", type = "number", additive = true },
            }, rows = { { 2025, 1500 }, { 2026, 2500 } } } }
            test.eq(indexed(years)["cost last group"], "2026")
            test.eq(indexed(years)["cost last"], "2,500")
        end)

        test.it("names the largest category and not the last one", function()
            local facts = indexed({ completeness = "complete", data = { fields = {
                { name = "category", type = "string", role = "dimension" }, { name = "total", type = "number", additive = true },
            }, rows = { { "Food", 30 }, { "Travel", 10 } } } })
            test.eq(facts["total largest group"], "Food")
            test.eq(facts["total largest value"], "30")
            test.eq(facts["total share"], "75%")
            test.is_nil(facts["total last"])
            test.is_nil(facts["total last group"])
        end)

        test.it("adds the rows of one period and reads the newest period last", function()
            local body = { completeness = "complete", data = { fields = {
                { name = "month", type = "date", role = "dimension" }, { name = "category", type = "string", role = "dimension" },
                { name = "total", type = "number", additive = true },
            }, rows = { { "2026-11-01", "Food", 30 }, { "2026-11-01", "Rent", 60 }, { "2026-10-01", "Food", 45 } } } }
            local facts = indexed(body)
            test.eq(facts["total last"], "90")
            test.eq(facts["total last group"], "2026-11-01")
            test.eq(facts["total change"], "100%")
            test.eq(facts["total number of complete periods"], "2")
            body.data.fields[3].additive = false
            test.is_nil(next(indexed(body)))
        end)

        local function dated(today, length, rows, additive)
            local result = {}
            for _, fact in ipairs(values.collect({ completeness = "complete", data = { fields = {
                { name = "period", type = "date", role = "dimension" }, { name = "count", type = "number", additive = additive ~= false },
            }, rows = rows } }, "requests", nil, nil, today, length)) do result[fact.name] = fact.value end
            return result
        end

        test.it("names the running period so far and gives it no change", function()
            local weeks = { { "2026-11-23", 10 }, { "2026-11-30", 5 }, { "2026-12-07", 6 }, { "2026-12-14", 3 } }
            local found = dated("2026-12-17", "week", weeks)
            test.eq(found["count so far"], "3")
            test.eq(found["count so far period"], "2026-12-14")
            test.eq(found["count last group"], "2026-12-07")
            test.eq(found["count change"], "20%")
            test.eq(found["count sum"], "24")
            test.eq(found["count average"], "7")
            test.eq(dated("2026-12-20", "week", weeks)["count so far"], "3")
            test.is_nil(dated("2026-12-21", "week", weeks)["count so far"])
            test.eq(dated("2026-12-21", "week", weeks)["count change"], "-50%")
        end)

        test.it("gives no value of the future as actual", function()
            local found = dated("2026-12-13", "week", { { "2026-11-23", 10 }, { "2026-11-30", 5 }, { "2026-12-07", 6 }, { "2026-12-14", 3 } })
            test.eq(found["count so far"], "6")
            test.eq(found["count last"], "5")
            test.eq(found["count change"], "-50%")
            test.eq(found["count number of complete periods"], "2")
            test.is_nil(found["count sum"])
            test.is_nil(found["count share"])
        end)

        test.it("takes the length of a period from the tile and not from the distance of the rows", function()
            local sparse = { { "2026-12-02", 10 }, { "2026-12-09", 8 }, { "2026-12-16", 4 } }
            local found = dated("2026-12-17", "day", sparse)
            test.is_nil(found["count so far"])
            test.eq(found["count last"], "4")
            test.eq(found["count change"], "-50%")
            local cases = {
                { "2026-12-17", "month", { { "2026-11-01", 8 }, { "2026-12-01", 4 } }, true },
                { "2027-01-01", "month", { { "2026-11-01", 8 }, { "2026-12-01", 4 } }, false },
                { "2026-12-17", "quarter", { { "2026-10-01", 40 } }, true },
                { "2027-01-01", "quarter", { { "2026-10-01", 40 } }, false },
                { "2026-12-17", "quarter", { { "2026-Q3", 8 }, { "2026-Q4", 4 } }, true },
                { "2026-12-17", "day", { { "2026-Q3", 8 }, { "2026-Q4", 4 } }, true },
                { "2026-12-17", nil, { { "2026-11", 8 }, { "2026-12", 4 } }, true },
                { "2026-12-17", "year", { { "2025", 8 }, { "2026", 4 } }, true },
                { "2026-12-17", nil, { { 2025, 8 }, { 2026, 4 } }, true },
                { "2027-01-01", "year", { { "2025", 8 }, { "2026", 4 } }, false },
                { "2026-12-17", "day", { { "2026-12-16", 8 }, { "2026-12-17", 4 } }, true },
                { "2026-03-01", "week", { { "2026-02-15", 8 }, { "2026-02-22", 4 } }, false },
                { "2028-02-29", "week", { { "2028-02-16", 8 }, { "2028-02-23", 4 } }, true },
            }
            for i, case in ipairs(cases) do
                local result = dated(case[1], case[2], case[3])
                test.eq(result["count so far"] ~= nil, case[4], "case " .. i)
                test.eq(result["count last"] ~= nil, #case[3] > 1 or not case[4], "last of case " .. i)
            end
        end)

        test.it("does not call a period complete when its length is not known", function()
            local rows = { { "2026-12-02", 10 }, { "2026-12-09", 8 }, { "2026-12-16", 4 } }
            local found = dated("2026-12-17", nil, rows)
            test.eq(found["count newest"], "4")
            test.eq(found["count newest period"], "2026-12-16")
            test.eq(found["count last"], "8")
            test.eq(found["count change"], "-20%")
            test.is_nil(found["count so far"])
            table.insert(rows, 1, { "2026-11-25", 5 })
            test.eq(dated("2026-12-17", nil, rows)["count so far"], "4")
            test.eq(dated("2026-12-17", nil, { { "2026-09-01", 1 }, { "2026-10-01", 2 }, { "2026-11-01", 3 }, { "2026-12-01", 4 } })["count so far"], "4")
        end)

        test.it("gives all measures of a tile the same state of a period", function()
            local result = {}
            for _, fact in ipairs(values.collect({ completeness = "complete", data = { fields = {
                { name = "day", type = "date", role = "dimension" }, { name = "requests", type = "number", additive = true },
                { name = "errors", type = "number", additive = true },
            }, rows = { { "2026-12-14", 10, 4 }, { "2026-12-15", 11, nil }, { "2026-12-16", 12, 2 } } } }, "a", nil, nil, "2026-12-17", "day")) do
                result[fact.name] = fact.value
            end
            test.eq(result["requests last"], "12")
            test.eq(result["errors last"], "2")
            test.is_nil(result["errors so far"])
        end)

        test.it("adds no amounts of two currencies", function()
            local body = { completeness = "complete", data = { fields = {
                { name = "shop", type = "string" }, { name = "currency", type = "string" },
                { name = "cost", type = "number", additive = true },
            }, rows = { { "A", "PLN", 10 }, { "B", "EUR", 20 } } } }
            local facts = indexed(body)
            test.is_nil(facts["cost sum"])
            test.is_nil(facts.currency)
            body.data.rows[2][2] = "PLN"
            facts = indexed(body)
            test.eq(facts["cost sum"], "30")
            test.eq(facts.currency, "PLN")
        end)
    end)
end

return { run = test.run_cases(cases) }
