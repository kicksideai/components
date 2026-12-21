-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")
local registry = require("registry")
local json = require("json")
local uuid = require("uuid")
local reconcile = require("reconcile")

type Map = fixture.Map
type Tree = { [unknown]: unknown }
type Entry = { id: string, kind: string, meta: Map, data: Map }
local EXPECTED_FIELDS = "title,description,assignee,priority,due,labels,version,artifact"
local EXPECTED_TYPES = "release"
local EXPECTED_VIEWS = "backlog,board,list,table"
local EXPECTED_PROCESS = "release"
local EXPECTED_STARTERS = 3

local function subset(expected: unknown, actual: unknown, path: string)
    if type(expected) ~= "table" then test.eq(actual, expected, path); return end
    test.eq(type(actual), "table", path)
    for key, value in pairs(expected :: Tree) do
        subset(value, (actual :: Tree)[key], path .. "." .. tostring(key))
    end
end

local function keys(entries: { Map }, key: string): string
    local result: { string } = {}
    for _, entry in ipairs(entries) do result[#result + 1] = entry[key] :: string end
    table.sort(result)
    return table.concat(result, ",")
end

local function data(): Map
    return assert(registry.get(fixture.PACK)).data :: Map
end

local function schema(board: fixture.Board): Map
    return fixture.call(board.session, "get_schema", {}, board.id)
end

local function define()
    test.describe("pack declaration", function()
        test.before_all(function()
            fixture.security_ready()
            assert(reconcile.trigger({ source = "pack_test" }))
        end)
        test.after_each(fixture.cleanup)

        test.it("discovers the exact pack through list_packs under a member scope", function()
            local member = fixture.session("member")
            local listed = fixture.call(member, "list_packs", {}).packs :: { Map }
            local found: Map? = nil
            for _, pack in ipairs(listed) do if pack.id == fixture.PACK then found = pack end end
            test.not_nil(found)
            local visible = found :: Map
            local meta = assert(registry.get(fixture.PACK)).meta :: Map
            for _, key in ipairs({ "title", "version", "description", "icon" }) do test.eq(visible[key], meta[key]) end
            test.eq(visible.version, "1.0.0")
            test.eq(visible.ui_app, data().ui_app)
            test.eq(#(visible.digest :: string), 64)
            test.eq(#(visible.requires :: { string }), 0)
            test.eq(#(visible.plugins :: { Map }), 0)
            local result, err = fixture.session("outsider").call("list_packs", {})
            test.is_nil(result)
            test.not_nil(err)
            test.eq((err :: error):kind(), errors.PERMISSION_DENIED)
        end)

        test.it("declares the complete product shape with valid integral configuration", function()
            local pack = data()
            local declaration = pack.schema :: Map
            local names: { string } = {}
            for name in EXPECTED_FIELDS:gmatch("[^,]+") do names[#names + 1] = name end
            table.sort(names)
            test.eq(keys(declaration.fields :: { Map }, "code"), table.concat(names, ","))
            test.eq(keys(declaration.item_types :: { Map }, "id"), EXPECTED_TYPES)
            test.eq(keys(pack.processes :: { Map }, "id"), EXPECTED_PROCESS)
            test.eq(keys(pack.views :: { Map }, "id"), EXPECTED_VIEWS)
            test.eq(#((pack.starter :: Map).items :: { Map }), EXPECTED_STARTERS)
            test.is_false((pack.starter :: Map).default)
            test.eq(#(pack.requires :: { string }), 0)
            test.eq(#(pack.automations :: { Map }), 0)
            test.eq(#(pack.traits :: { string }), 0)
            for _, field in ipairs(declaration.fields :: { Map }) do test.is_true(#(field.title :: string) > 0) end
            local limits = (declaration.policy :: Map).wip :: Map
            for _, rule in pairs(limits) do
                local limit = (rule :: Map).limit
                test.eq(type(limit), "number")
                test.eq(math.tointeger(limit :: number), 5)
                local valid, err = json.validate({ type = "integer", minimum = 0 }, limit)
                test.is_nil(err)
                test.is_true(valid)
            end
        end)

        test.it("plans an additive install on a new empty board without writing schema", function()
            local board = fixture.board()
            local result, err = board.session.call("pack_plan", {
                board_id = board.id, pack = fixture.PACK, expected_generation = 1,
            })
            test.is_nil(err, fixture.detail(err))
            local plan = assert(result)
            test.eq(plan.class, "additive")
            test.eq(plan.version, "1.0.0")
            test.eq(#(plan.conflicts :: { Map }), 0)
            test.eq(#(plan.refused :: { Map }), 0)
            test.eq(#(plan.plugins :: { string }), 0)
            subset(data().schema, (plan.declaration :: Map), "planned schema")
            subset(data().processes, (plan.declaration :: Map).processes, "planned processes")
            test.eq(#(fixture.call(board.session, "list_view", { board_id = board.id }).views :: { Map }), 0)
            local rejected, err = fixture.session("member").call("pack_plan", {
                board_id = board.id, pack = fixture.PACK, expected_generation = 1,
            })
            test.is_nil(rejected)
            test.eq((err :: error):kind(), errors.PERMISSION_DENIED)
        end)

        test.it("creates the declared titled fields types process and starter values with provenance", function()
            local board = fixture.board(true, true)
            local installed = schema(board)
            local declaration = installed.declaration :: Map
            local pack = data()
            subset(pack.schema, declaration, "installed schema")
            subset(pack.processes, declaration.processes, "installed processes")
            local names: { string } = {}
            for name in EXPECTED_FIELDS:gmatch("[^,]+") do names[#names + 1] = name end
            table.sort(names)
            test.eq(keys(declaration.fields :: { Map }, "code"), table.concat(names, ","))
            test.eq(keys(declaration.item_types :: { Map }, "id"), EXPECTED_TYPES)
            test.eq(keys(declaration.processes :: { Map }, "id"), EXPECTED_PROCESS)
            for _, field in ipairs(declaration.fields :: { Map }) do test.is_true(#(field.title :: string) > 0) end
            local provenance = installed.pack :: Map
            test.eq(provenance.id, fixture.PACK)
            test.eq(provenance.version, "1.0.0")
            test.is_false(installed.outdated)
            local starters = (pack.starter :: Map).items :: { Map }
            test.eq(#starters, EXPECTED_STARTERS)
            local items = fixture.call(board.session, "query", { order = { { field = "number" } } }, board.id).items :: { Map }
            test.eq(#items, EXPECTED_STARTERS)
            for index, starter in ipairs(starters) do
                test.eq(items[index].type, starter.type)
                subset(starter.values, items[index].values, "starter " .. tostring(index))
                test.eq(items[index].state, ((pack.processes :: { Map })[1]).initial)
            end
        end)

        test.it("installs runnable shared views readable by a granted member", function()
            local board = fixture.board(true, true)
            local member = fixture.session("member")
            fixture.call(board.session, "grant", { subject_id = member.id, mask = 1 }, board.id)
            local saved = fixture.call(member, "list_view", { board_id = board.id }).views :: { Map }
            local declared = data().views :: { Map }
            test.eq(keys(declared, "id"), EXPECTED_VIEWS)
            test.eq(#saved, #declared)
            for _, expected in ipairs(declared) do
                local found: Map? = nil
                for _, view in ipairs(saved) do if view.title == expected.title then found = view end end
                test.not_nil(found)
                local view = found :: Map
                subset(expected.view, view.view, "saved view")
                test.eq(view.board_id, board.id)
                local result = fixture.call(member, "run_view", { view_id = view.view_id })
                test.not_nil(result.as_of)
            end
        end)

        test.it("installs the build stage unbound so the board administrator binds a Flow", function()
            local board = fixture.board(true, false)
            local building: Map? = nil
            for _, process in ipairs((schema(board).declaration :: Map).processes :: { Map }) do
                for _, state in ipairs(process.states :: { Map }) do
                    if state.id == "building" then building = state end
                end
            end
            local run = assert(building, "building state is installed").run :: Map
            test.eq(run.stage, "build")
            test.is_nil(run.flow_ref)
            test.eq((run.retry :: Map).max, 3)
            test.eq(run.on_fail, "failed")
        end)

        test.it("keeps starter content optional for both default and explicit opt out", function()
            for _, board in ipairs({ fixture.board(true), fixture.board(true, false) }) do
                test.eq(fixture.call(board.session, "count", {}, board.id).total, 0)
                test.eq((schema(board).pack :: Map).id, fixture.PACK)
                test.is_true(#(fixture.call(board.session, "list_view", { board_id = board.id }).views :: { Map }) > 0)
            end
        end)

        test.it("plans and applies a version bump without duplicating views or starter items", function()
            local board = fixture.board(true, true)
            local entry = assert(registry.get(fixture.PACK))
            local original = { id = tostring(entry.id), kind = entry.kind, meta = entry.meta, data = entry.data }
            local changed = assert(json.decode(json.encode(original))) :: Entry
            ;(changed.meta :: Map).version = "1.1.0"
            local fields = ((changed.data :: Map).schema :: Map).fields :: { Map }
            fields[1].title = "Updated title"
            local changes = assert(registry.snapshot()):changes()
            changes:update(changed)
            assert(changes:apply())
            local ok, failure = pcall(function()
                test.is_true(schema(board).outdated)
                local request = { board_id = board.id, pack = fixture.PACK, expected_generation = 1 }
                local plan = fixture.call(board.session, "pack_plan", request)
                test.eq(plan.version, "1.1.0")
                test.eq(plan.class, "cosmetic")
                test.eq(#(plan.conflicts :: { Map }), 0)
                test.eq(#(plan.refused :: { Map }), 0)
                request.key = uuid.v4()
                local applied = fixture.call(board.session, "pack_apply", request)
                test.eq(applied.status, "done")
                local upgraded = schema(board)
                test.eq((upgraded.pack :: Map).version, "1.1.0")
                test.is_false(upgraded.outdated)
                test.eq(fixture.call(board.session, "count", {}, board.id).total, EXPECTED_STARTERS)
                test.eq(#(fixture.call(board.session, "list_view", { board_id = board.id }).views :: { Map }), #(data().views :: { Map }))
            end)
            local restore = assert(registry.snapshot()):changes()
            restore:update(original)
            assert(restore:apply())
            assert(ok, tostring(failure))
        end)
    end)
end

return { run = test.run_cases(define) }
