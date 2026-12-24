-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The database plan of every statement a counted text query runs: the count,
-- the full page and the bounded walk.
local test = require("test")
local fixture = require("fixture")
local database = require("database")
local index_query = require("index_query")
local layout = require("layout")
local types = require("types")

type Map = { [string]: unknown }

local function text_plans(catalog_id: string): (string, string, { { Map } })
    local db = assert(database.open())
    local names = assert(layout.from_base(tostring(assert(database.catalog(db, catalog_id)).item_table)))
    local generated = { names = names, layout = { search = { {} } } }
    local resolve = function(_field: string, _ctx: unknown) return nil, nil end
    local plan = assert(index_query.plan({ catalog_id = catalog_id } :: types.Reader, generated, db:type(),
        { text = "boot", count = 100 } :: types.ItemQuery, resolve :: types.Resolver, {}, {}, {}))
    local range = plan.ranges(nil)[1]
    local statements = { assert(plan.count), plan.page(range, nil, 11), plan.page(range, 2048, 11) }
    local explain = db:type() == "postgres" and "EXPLAIN " or "EXPLAIN QUERY PLAN "
    local plans: { { Map } } = {}
    for _, statement in ipairs(statements) do
        plans[#plans + 1] = assert(db:query(explain .. statement.statement, statement.args)) :: { Map }
    end
    local dialect = db:type()
    db:release()
    return dialect, names.fts, plans
end

local function define()
    test.describe("text query plan", function()
        test.it("runs the text match once per statement, whatever the row count", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local dialect, fts, plans = text_plans(h.id)
            for _, rows in ipairs(plans) do
                if dialect == "postgres" then
                    for _, row in ipairs(rows) do
                        test.is_nil(tostring(row["QUERY PLAN"]):find("SubPlan", 1, true))
                    end
                else
                    local parents: { [integer]: Map } = {}
                    for _, row in ipairs(rows) do parents[math.tointeger(row.id) :: integer] = row end
                    local matches = 0
                    for _, row in ipairs(rows) do
                        if tostring(row.detail):find(fts, 1, true) then
                            matches = matches + 1
                            local node: Map? = row
                            while node do
                                test.is_nil(tostring(node.detail):find("CORRELATED", 1, true), tostring(node.detail))
                                node = parents[math.tointeger(node.parent) :: integer]
                            end
                        end
                    end
                    test.eq(matches, 1)
                end
            end
        end)
    end)
end

return { run = test.run_cases(define) }
