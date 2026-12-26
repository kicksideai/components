-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local status_handler = require("status_handler")
local detail_handler = require("detail_handler")

local function make_req(opts)
    local params = opts and opts.params or {}
    local queries = opts and opts.queries or {}
    return {
        param = function(_, k) return params[k] end,
        query = function(_, k) return queries[k] end,
    }
end

local function make_res()
    local out = { status = nil, content_type = nil, body = nil }
    return out, {
        set_content_type = function(_, ct) out.content_type = ct end,
        set_status = function(_, code) out.status = code end,
        write_json = function(_, body) out.body = body end,
    }
end

local function define_tests()
    test.describe("Research HTTP 5xx error redaction", function()
        test.it("redacts internal DB error from GET /research/list", function()
            local actor = security.new_actor("research-user", {})
            local out, res = make_res()
            status_handler.handle_with(make_req({}), res, actor, {
                list = function()
                    return nil, "pq: relation pg_secret_research_table does not exist"
                end,
            })
            test.eq(out.status, 500)
            test.eq(out.body.success, false)
            test.eq(out.body.error, "failed to list research runs")
            test.is_nil(tostring(out.body.error):find("pg_secret_research_table", 1, true))
        end)

        test.it("redacts internal thread resolution error from GET /research/{id}/events", function()
            local actor = security.new_actor("research-user", {})
            local out, res = make_res()
            detail_handler.handle_with(make_req({ params = { id = "r-1" } }), res, actor, {
                resolve_thread_id = function()
                    return nil, "sqlite3: no such table: pg_secret_research_table"
                end,
                summary = function() return nil end,
            }, function()
                return { events = {} }, nil
            end)
            test.eq(out.status, 500)
            test.eq(out.body.success, false)
            test.eq(out.body.error, "failed to load research")
            test.is_nil(tostring(out.body.error):find("pg_secret_research_table", 1, true))
        end)

        test.it("redacts internal event listing error from GET /research/{id}/events", function()
            local actor = security.new_actor("research-user", {})
            local out, res = make_res()
            detail_handler.handle_with(make_req({ params = { id = "r-2" } }), res, actor, {
                resolve_thread_id = function() return "thread-2", nil end,
                summary = function() return nil end,
            }, function()
                return nil, "internal db error on pg_secret_events_table"
            end)
            test.eq(out.status, 500)
            test.eq(out.body.success, false)
            test.eq(out.body.error, "failed to load research events")
            test.is_nil(tostring(out.body.error):find("pg_secret_events_table", 1, true))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {
    run = function(options)
        return run_cases(options)
    end,
}
