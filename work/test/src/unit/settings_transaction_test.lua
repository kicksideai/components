-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Settings reload from the database while their cache is empty, and SQLite has one connection. A request
-- that read them inside its transaction would wait for its own connection.
local channel = require("channel")
local funcs = require("funcs")
local security = require("security")
local time = require("time")
local actors = require("actors")
local fixture = require("fixture")
local operations = require("operations")
local rollup_fixture = require("rollup_fixture")
local steps = require("steps")
local test = require("test")

type Map = { [string]: unknown }
type Refusal = { namespace: string, readable: integer? }

local PLUGIN = "app:model_plugin"

local function answer(h: fixture.Handle, op: string, request: Map, refusal: Refusal?): (Map?, error?)
    request.board_id = h.id
    local scope = actors.scope(h.actor):with(assert(security.policy("app:settings_transaction_call")))
    local call = assert(funcs.new():with_actor(h.actor):with_scope(scope):async("app:settings_transaction_probe",
        { op = op, request = request, refused = refusal and refusal.namespace, readable = refusal and refusal.readable }))
    local limit = time.after("20s")
    local selected = channel.select({ call:response():case_receive(), limit:case_receive() })
    if selected.channel == limit then error(op .. " waits for a second database connection") end
    local payload, err = call:result()
    if err then return nil, err end
    return assert(payload):data() :: Map, nil
end

local function completes(h: fixture.Handle, op: string, request: Map): Map
    local answered = assert(answer(h, op, request))
    test.is_true((answered.emptied :: integer) > 0, op .. " opened its transaction over a filled cache")
    return answered.result :: Map
end

local function applied(h: fixture.Handle, op: Map): Map
    local outcome = (completes(h, "apply", { ops = { op } }).outcomes :: { Map })[1]
    test.eq(outcome.status, "applied")
    return outcome
end

local function plugin_board(): fixture.Handle
    local d = fixture.declaration(fixture.fresh_prefix())
    d.plugins = { { use = PLUGIN }, { use = "app:work_plugin" } }
    local h = fixture.board({ declaration = d })
    steps.plugins_settled(h)
    return h
end

local function plugin_view(result: Map): Map
    for _, view in ipairs(result.plugins :: { Map }) do
        if view.plugin == PLUGIN then return view end
    end
    error("the active plugin is listed")
end

local function define()
    local extension_case = fixture.bare_profile() and test.it_skip or test.it
    test.describe("Settings cache emptied while a transaction is open", function()
        test.it("answers an item query", function()
            local h = fixture.board()
            local id = steps.create(h, "task")
            local items = completes(h, "query", {}).items :: { Map }
            test.eq(#items, 1)
            test.eq(items[1].id, id)
        end)

        test.it("deletes and restores an item", function()
            local h = fixture.board()
            local id = steps.create(h, "task")
            applied(h, { op = "delete", item = id })
            applied(h, { op = "restore", item = id })
            test.eq(steps.item(h, id).life, "live")
        end)

        test.it("changes an item on a board with rollups", function()
            local h = fixture.board({ declaration = rollup_fixture.declaration() })
            local parent = steps.create(h, "parent")
            applied(h, { op = "create", type = "child", parent = parent, values = { points = 3 } })
            test.eq(steps.values(h, parent).total, 3)
        end)

        test.it("plans a move to a board with rollups", function()
            local source = fixture.board({ declaration = rollup_fixture.declaration() })
            local target = fixture.board({ declaration = rollup_fixture.declaration() })
            operations.grant(source, target)
            local id = steps.create(source, "child", { points = 3 })
            test.is_true(completes(source, "plan_move", operations.move_request(target, id, "emptied")).allowed)
        end)

        extension_case("reads the schema of a board whose plugin has deployment settings", function()
            local view = plugin_view(completes(plugin_board(), "get_schema", { include_extensions = true }))
            test.eq((view.lifecycle :: Map).state, "ready")
            test.eq((view.config :: Map).minimum, 2)
        end)
    end)

    test.describe("unreadable Settings", function()
        extension_case("fail the plugin that declares them and leave the schema readable", function()
            local answered = assert(answer(plugin_board(), "get_schema", {}, { namespace = "app.model_settings" }))
            local lifecycle = plugin_view(answered.result :: Map).lifecycle :: Map
            test.eq(lifecycle.state, "failed")
            test.eq((lifecycle.error :: Map).code, "settings_refused")
        end)

        test.it("do not plan a finished command again and refuse a new command", function()
            local h = fixture.board()
            local id = steps.create(h, "task")
            local request: Map = { key = "finished", ops = { { op = "delete", item = id } } }
            local first = completes(h, "apply", request)
            -- A repeated command reads its deadline and the grouping of its item keys.
            local repeated = assert(answer(h, "apply", request, { namespace = "kickside.work", readable = 2 })).result :: Map
            test.is_true(repeated.replayed)
            test.eq(repeated.seq, first.seq)
            test.eq((repeated.outcomes :: { Map })[1].status, "applied")
            local _, err = answer(h, "apply", { key = "new", ops = { { op = "restore", item = id } } },
                { namespace = "kickside.work", readable = 1 })
            test.eq(assert(err):details().code, "settings_refused")
        end)
    end)
end

return { run = test.run_cases(define) }
