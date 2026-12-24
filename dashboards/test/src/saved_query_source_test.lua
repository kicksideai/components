-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local security = require("security")
local test = require("test")
local lib = require("saved_query_lib")

local NS = "kickside.dashboards.data:"

-- Fake ports. calls holds each Block call; denied lists the component ids that the caller may not read.
local function ports(options)
    options = options or {}
    local state = { calls = {}, logs = {}, denied = options.denied or {} }
    state.ports = {
        available = function() return options.available ~= false end,
        list_queries = function() return options.rows or {}, options.list_error end,
        query_meta = function(id)
            if state.denied[id] then return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "no" }) end
            return (options.metas or {})[id] or { connection_id = "conn-1", title = "Query " .. id }
        end,
        can_read = function(id) return not state.denied[id] end,
        call = function(args)
            state.calls[#state.calls + 1] = args
            if options.fail then return nil, options.fail end
            return options.output or { columns = { "month", "revenue", "paid" },
                rows = { { month = "2026-01", revenue = 10, paid = true }, { month = "2026-02", paid = false } },
                truncated = false, row_count = 2, has_rows = true }
        end,
        log = function(message, fields) state.logs[#state.logs + 1] = { message = message, fields = fields } end,
    }
    state.source = lib.new(state.ports)
    return state
end

local function row(id, connection, extra)
    local meta = { title = "Query " .. id, connection_id = connection, description = "About " .. id }
    for key, value in pairs(extra or {}) do meta[key] = value end
    return { component_id = id, meta = meta }
end

local function denied(value, err)
    test.is_nil(value)
    test.not_nil(err)
    test.eq(err:kind(), errors.PERMISSION_DENIED)
    test.eq(err:details().code, "denied")
end

local function define_tests()
    test.describe("saved_query source", function()
        test.describe("list", function()
            test.it("lists the queries that the caller may read with a readable connection", function()
                local state = ports({
                    rows = { row("q2", "conn-1"), row("q1", "conn-1"), row("q3", "conn-denied"), row("q4", nil),
                        row("q5", "conn-1", { title = "Gone" }) },
                    denied = { ["conn-denied"] = true },
                })
                state.ports.list_queries = function()
                    local rows = { row("q2", "conn-1"), row("q1", "conn-1"), row("q3", "conn-denied"), row("q4", nil), row("q5", "conn-1") }
                    rows[5].deleting_at = "2026-12-14T10:00:00Z"
                    return rows
                end
                state.source = lib.new(state.ports)
                local result, err = state.source.list({})
                test.is_nil(err)
                test.eq(#result.targets, 2)
                test.eq(result.targets[1].id, "q1")
                test.eq(result.targets[2].id, "q2")
                test.eq(result.targets[1].title, "Query q1")
                test.eq(result.targets[1].description, "About q1")
            end)

            test.it("filters by title and description text", function()
                local state = ports({ rows = { row("alpha", "c"), row("beta", "c", { description = "monthly sales" }) } })
                local by_title = state.source.list({ query = "ALPH" })
                test.eq(#by_title.targets, 1)
                test.eq(by_title.targets[1].id, "alpha")
                local by_description = state.source.list({ query = "sales" })
                test.eq(by_description.targets[1].id, "beta")
                local none = state.source.list({ query = "zzz" })
                test.eq(#none.targets, 0)
            end)

            test.it("is empty when Database Explorer is absent", function()
                local state = ports({ available = false, rows = { row("q1", "c") } })
                local result, err = state.source.list({})
                test.is_nil(err)
                test.eq(#result.targets, 0)
            end)

            test.it("returns at most 200 targets", function()
                local rows = {}
                for i = 1, 250 do rows[i] = row(string.format("q%03d", i), "c") end
                local state = ports({ rows = rows })
                test.eq(#state.source.list({}).targets, 200)
            end)

            test.it("fails with a fixed message and logs the reason when the component list fails", function()
                local state = ports({ list_error = errors.new({ kind = errors.INTERNAL, message = "Private detail" }) })
                local value, err = state.source.list({})
                test.is_nil(value)
                test.is_true(tostring(err):find("Private detail", 1, true) == nil)
                test.eq(#state.logs, 1)
            end)

            test.it("refuses a filter that is not text", function()
                for _, bad in ipairs({ 5, false, {} }) do
                    local value, err = ports().source.list({ query = bad })
                    test.is_nil(value)
                    test.eq(err:kind(), errors.INVALID)
                end
            end)
        end)

        test.describe("read", function()
            test.it("calls the Block function with the query id and the limit and returns typed rows", function()
                local state = ports()
                local result, err = state.source.read({ target = "q1" })
                test.is_nil(err)
                test.eq(#state.calls, 1)
                test.eq(state.calls[1].input.query_id, "q1")
                test.eq(state.calls[1].config.max_rows, 1000)
                test.eq(#result.rows, 2)
                test.eq(result.rows[1].month, "2026-01")
                test.eq(result.rows[1].revenue, 10)
                test.eq(result.rows[1].paid, true)
                test.eq(result.rows[2].revenue["$null"], true)
                test.eq(result["$meta"].completeness, "complete")
            end)

            test.it("cuts rows above the limit itself and says partial", function()
                local state = ports({ output = { columns = { "n" }, rows = { { n = 1 }, { n = 2 }, { n = 3 } },
                    truncated = false, row_count = 3, has_rows = true } })
                local result, err = state.source.read({ target = "q1", limit = 2 })
                test.is_nil(err)
                test.eq(#result.rows, 2)
                test.eq(result["$meta"].completeness, "partial")
                test.eq(result["$meta"].warnings[1].code, "row_cap")
            end)

            test.it("is partial with row_cap when the Block says truncated", function()
                local state = ports({ output = { columns = { "n" }, rows = { { n = 1 }, { n = 2 } },
                    truncated = true, row_count = 2, has_rows = true } })
                local result, err = state.source.read({ target = "q1", limit = 100 })
                test.is_nil(err)
                test.eq(state.calls[1].config.max_rows, 100)
                test.eq(result["$meta"].completeness, "partial")
                test.eq(result["$meta"].warnings[1].code, "row_cap")
            end)

            test.it("gives an empty result for a query with no rows", function()
                local state = ports({ output = { columns = {}, rows = {}, truncated = false, row_count = 0, has_rows = false } })
                local result, err = state.source.read({ target = "q1" })
                test.is_nil(err)
                test.eq(#result.rows, 0)
            end)

            test.it("refuses a connection that the viewer may not read, before the Block call", function()
                local state = ports({ denied = { ["conn-1"] = true } })
                denied(state.source.read({ target = "q1" }))
                test.eq(#state.calls, 0)
            end)

            test.it("refuses a saved query that the viewer may not read, before the Block call", function()
                local state = ports({ denied = { q1 = true } })
                denied(state.source.read({ target = "q1" }))
                test.eq(#state.calls, 0)
            end)

            test.it("refuses a saved query with no connection", function()
                local state = ports({ metas = { q1 = { title = "No connection" } } })
                local value, err = state.source.read({ target = "q1" })
                test.is_nil(value)
                test.eq(err:kind(), errors.INVALID)
                test.eq(#state.calls, 0)
            end)

            test.it("maps the failures of the Block with fixed messages", function()
                local cases = {
                    { fail = errors.new({ kind = errors.PERMISSION_DENIED, message = "Private detail" }), kind = errors.PERMISSION_DENIED },
                    { fail = "query_unreadable: Private detail", kind = errors.PERMISSION_DENIED },
                    { fail = "query_unreadable: Private detail deadline exceeded", kind = errors.PERMISSION_DENIED },
                    { fail = "query_failed: Private detail context deadline exceeded", code = "timeout" },
                    { fail = "query_failed: Private detail", code = "call_failed" },
                    { fail = "engine_mismatch: Private detail", code = "call_failed" },
                    { fail = "something else: Private detail", code = "call_failed" },
                }
                for _, case in ipairs(cases) do
                    local state = ports({ fail = case.fail })
                    local value, err = state.source.read({ target = "q1" })
                    test.is_nil(value)
                    test.not_nil(err)
                    test.is_true(tostring(err):find("Private detail", 1, true) == nil)
                    if case.kind then test.eq(err:kind(), case.kind) end
                    if case.code then test.eq(err:details().code, case.code) end
                    test.eq(#state.logs, 1)
                end
            end)

            test.it("refuses an invalid output of the Block", function()
                local state = ports({ output = { columns = "x", rows = {} } })
                local value, err = state.source.read({ target = "q1" })
                test.is_nil(value)
                test.eq(err:details().code, "invalid_output")
            end)

            test.it("fails with a fixed message and logs when Database Explorer is absent", function()
                local state = ports({ available = false })
                local value, err = state.source.read({ target = "q1" })
                test.is_nil(value)
                test.eq(err:details().code, "source_error")
                test.eq(#state.logs, 1)
                test.eq(#state.calls, 0)
            end)

            test.it("refuses invalid targets, limits and a query", function()
                local state = ports()
                for _, request in ipairs({ {}, { target = 5 }, { target = "a b" }, { target = string.rep("a", 129) },
                    { target = "q1", limit = 0 }, { target = "q1", limit = 1001 }, { target = "q1", limit = 2.5 },
                    { target = "q1", query = { measures = {} } } }) do
                    local value, err = state.source.read(request)
                    test.is_nil(value)
                    test.eq(err:kind(), errors.INVALID)
                end
                test.eq(#state.calls, 0)
            end)
        end)

        test.describe("describe", function()
            test.it("gives the typed columns, the refresh mode and a sample of at most 20 rows", function()
                local state = ports()
                local result, err = state.source.describe({ target = "q1" })
                test.is_nil(err)
                test.eq(result.columns[1].name, "month")
                test.eq(result.columns[1].type, "string")
                test.eq(result.columns[2].type, "number")
                test.eq(result.columns[2].nullable, true)
                test.eq(result.columns[3].type, "boolean")
                test.eq(result.changes.by, "refresh")
                test.eq(result.changes.min_refresh_ms, 60000)
                test.eq(#result.sample.rows, 2)
                test.eq(state.calls[1].config.max_rows, 20)
            end)

            test.it("keeps the column names of a query with no rows", function()
                local state = ports({ output = { columns = { "total" }, rows = {}, truncated = false, row_count = 0, has_rows = false } })
                local result, err = state.source.describe({ target = "q1" })
                test.is_nil(err)
                test.eq(result.columns[1].name, "total")
                test.eq(#result.sample.rows, 0)
            end)

            test.it("refuses the same cases as a read", function()
                denied(ports({ denied = { ["conn-1"] = true } }).source.describe({ target = "q1" }))
                local value, err = ports().source.describe({ target = "q1", query = {} })
                test.is_nil(value)
                test.eq(err:kind(), errors.INVALID)
            end)
        end)

        test.describe("the registered functions without Database Explorer", function()
            local function call(name, request)
                local caller = funcs.new():with_actor(security.new_actor("source-viewer"))
                return caller:call(NS .. "saved_query_" .. name, request)
            end

            test.it("lists no targets", function()
                local result, err = call("list", {})
                test.is_nil(err)
                test.eq(#result.targets, 0)
            end)

            test.it("fails a read with a fixed message", function()
                local value, err = call("read", { target = "q1" })
                test.is_nil(value)
                test.not_nil(err)
                test.eq(err:kind(), errors.INTERNAL)
                test.eq(err:details().code, "source_error")
            end)
        end)

        test.describe("the entry", function()
            test.it("declares the source of the contract with the refresh mode", function()
                local entry = registry.get(NS .. "saved_query")
                test.not_nil(entry)
                test.eq(entry.meta.type, "kickside.dashboards.source")
                test.eq(entry.meta.implements, "kickside.dashboards:source")
                test.eq(entry.meta.changes.by, "refresh")
                test.eq(entry.meta.changes.min_refresh_ms, 60000)
                test.eq(entry.meta.max_rows, 1000)
                test.eq(entry.meta.shared, nil)
                test.eq(entry.meta.version, nil)
                for _, field in ipairs({ "list", "describe", "read" }) do
                    test.eq(entry.meta[field], NS .. "saved_query_" .. field)
                    local function_entry = registry.get(entry.meta[field])
                    test.not_nil(function_entry)
                end
            end)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
