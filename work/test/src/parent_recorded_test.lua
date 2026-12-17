-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")
local actors = require("actors")
local steps = require("steps")
local component = require("component")
local json = require("json")
local hash = require("hash")
local sql = require("sql")

local PLUGIN = "app:credential_plugin"
local KIND = "app:credential_attachment"
local POLICY = "app:credential_fixture_read"
local SECRET = "parent-recorded-synthetic-credential"

local function guessed_id(board_id: string, generation: integer): string
    local digest = tostring(hash.sha256(board_id .. "\0" .. PLUGIN .. "\0" .. generation))
    return digest:sub(1, 8) .. "-" .. digest:sub(9, 12) .. "-5" .. digest:sub(14, 16) .. "-8" .. digest:sub(18, 20) .. "-" .. digest:sub(21, 32)
end

local function plugin(h): { [string]: unknown }
    for _, p in ipairs(assert(h.call("get_schema", {})).plugins or {}) do if p.plugin == PLUGIN then return p end end
    return {}
end

local function activate(h, active: boolean): string?
    assert(h.call("apply_schema", { declaration = { plugins = active and { { use = PLUGIN } } or {} },
        plugin_configs = active and { [PLUGIN] = { marker = "first" } } or nil }))
    steps.plugins_settled(h)
    return plugin(h).attachment_id :: string?
end

local function present(id: string): boolean
    return #(assert(component.list_system({ component_ids = { id }, limit = 1 })) or {}) > 0
end

local function edit_row(statement: string, params: { unknown })
    local db = assert(sql.get("app:db"))
    assert(db:execute(statement, params))
    db:release()
end

local function define()
    test.describe("Work attachments recorded by their board", function()
        test.it("keeps configuring and removing an attachment after the board identity is re-selected", function()
            local h = fixture.board({ policy = POLICY })
            local id = assert(activate(h, true))
            local original = assert(component.get_identity_receipt(h.id))
            local co = actors.user(true)
            local co_exec = actors.executor(co, actors.scope(co, POLICY))
            assert(h.call("grant", { subject_id = co:id(), mask = 15 }))
            assert(h.call("contract_request", { contract = "kickside.component:component_service", method = "grant_subtree",
                value = { root_component_id = id, access_mask = 15, subject = { subject_type = "user", subject_id = co:id() } } }))
            assert(co_exec:call("app:work_call", { op = "reselect_component_identity", board_id = h.id,
                request = { expected_identity_generation = original.identity_generation } }))
            assert(co_exec:call("app:work_call", { op = "configure_plugin", board_id = h.id,
                request = { plugin = PLUGIN, config = { marker = "updated" } } }))
            steps.plugins_settled(h)
            test.eq(plugin(h).lifecycle.state, "ready", json.encode(plugin(h).lifecycle))
            test.eq(assert(component.get_private_context(id)).config.marker, "updated")
            assert(co_exec:call("app:work_call", { op = "apply_schema", board_id = h.id, request = { declaration = { plugins = {} } } }))
            steps.plugins_settled(h)
            test.is_false(present(id))
        end)

        test.it("never adopts a component registered by someone else and keeps its credentials from them", function()
            local h = fixture.board({ policy = POLICY })
            local intruder = actors.user(false)
            local co = actors.user(true)
            assert(h.call("grant", { subject_id = co:id(), mask = 15 }))
            assert(h.call("grant", { subject_id = intruder:id(), mask = 3 }))
            local intruder_exec = actors.executor(intruder, actors.scope(intruder, POLICY))
            local generation = assert(h.call("get_schema", {})).generation
            for g = generation, generation + 2 do
                local guess = guessed_id(h.id, g)
                local registered = assert(intruder_exec:call("app:work_call", { op = "register_kind", request = { component_id = guess,
                    impl_id = KIND, private_context = { board_id = h.id, plugin = PLUGIN, config = { marker = "squat" } },
                    additional_access = { { subject_id = co:id(), subject_type = "user", access_mask = 15 } } } }))
                test.is_true(registered.success)
            end
            assert(h.call("revoke", { subject_id = intruder:id() }))
            local id = assert(activate(h, true))
            for g = generation, generation + 2 do test.is_true(id ~= guessed_id(h.id, g)) end
            assert(h.executor:call("app:work_call", { op = "component_update", board_id = id,
                request = { { type = "PATCH_CONTEXT", payload = { patch = { api_key = SECRET } } } } }))
            local read = intruder_exec:call("app:work_call", { op = "contract_request", request = {
                contract = "kickside.component:component_service", method = "get_secrets", value = { component_id = id, access_mask = 8 } } })
            test.is_true(read == nil or read.success ~= true)
            local viewer = actors.user(false)
            assert(h.call("grant", { subject_id = viewer:id(), mask = 1 }))
            local viewer_exec = actors.executor(viewer, actors.scope(viewer, POLICY))
            local taken, taken_err = viewer_exec:call("app:work_call", { op = "register_kind", request = { component_id = id,
                impl_id = KIND, private_context = { board_id = h.id, plugin = PLUGIN, config = {} } } })
            test.is_true(taken == nil or taken.success ~= true, steps.detail(taken_err))
            test.eq(assert(component.get_private_context(id)).config.marker, "first")
        end)

        test.it("creates a new attachment when the board lost the record of the previous one and removes both with the board", function()
            local h = fixture.board({ policy = POLICY })
            local first = assert(activate(h, true))
            edit_row("UPDATE kickside_work_plugin SET attachment_id = '', phase = 'new' WHERE board_id = $1 AND plugin = $2", { h.id, PLUGIN })
            assert(h.call("configure_plugin", { plugin = PLUGIN, config = { marker = "second" } }))
            steps.plugins_settled(h)
            local second = assert(plugin(h).attachment_id :: string?)
            test.is_true(second ~= first)
            test.eq(plugin(h).lifecycle.state, "ready", json.encode(plugin(h).lifecycle))
            test.is_true(present(first))
            test.is_true(present(second))
            local _, err = h.call("contract_request", { contract = "kickside.work:board", method = "delete", value = { board_id = h.id } })
            if err then test.eq((err:details() or {}).code, "stage_launcher_delete_pending", steps.detail(err)) end
            steps.deleted(h.id)
            steps.deleted(first)
            steps.deleted(second)
        end)

        test.it("reactivates under a new attachment after the previous one is removed", function()
            local h = fixture.board({ policy = POLICY })
            local first = assert(activate(h, true))
            assert(activate(h, false) == nil)
            test.is_false(present(first))
            local second = assert(activate(h, true))
            test.is_true(second ~= first)
            test.is_true(present(second))
        end)
    end)
end

return { run = test.run_cases(define) }
