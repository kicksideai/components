-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local time = require("time")
local channel = require("channel")
local funcs = require("funcs")
local fixture = require("fixture")
local steps = require("steps")
local scoped = require("scoped")
type Map = { [string]: unknown }

local PORT = "kickside.work.sink:items_port"
local FIELD = "outside"

local function write_method(): string
    local port = assert(registry.get(PORT))
    return assert(registry.get(port.data.binding)).data.contracts[1].methods.write
end

local function declaration(): Map
    local d = fixture.declaration(fixture.fresh_prefix())
    local fields = d.fields :: { Map }
    fields[#fields + 1] = { code = FIELD, form = "text", index = "key" }
    for _, item_type in ipairs(d.item_types :: { Map }) do
        local carried = item_type.fields :: { string }
        carried[#carried + 1] = FIELD
    end
    return d
end

local function linked_board(): fixture.Handle
    return fixture.board({ declaration = declaration() })
end

local delivery = 0
local function request(h: fixture.Handle, input: Map, origin: string?): Map
    delivery = delivery + 1
    return { config = { board_id = h.id, match = FIELD }, origin = origin or "tracker-in", sink_op = "upsert",
        identity_key = "4:auto6:source5:rec-10:", idempotency_key = "delivery-" .. delivery, input = input }
end

local function write(h: fixture.Handle, body: Map): Map
    local out, err = h.executor:call(write_method(), body)
    assert(not err, tostring(err))
    return out :: Map
end

local function write_as(session: scoped.Session, body: Map): Map
    local out, err = funcs.new():with_actor(session.actor):with_scope(session.scope):call(write_method(), body)
    assert(not err, tostring(err))
    return out :: Map
end

local function deliver(h: fixture.Handle, input: Map): Map
    return write(h, request(h, input))
end

local function holders(h: fixture.Handle, value: string): { Map }
    local found = steps.call(h, "query", { where = { field = FIELD, op = "eq", value = value }, include_trashed = true })
    return found.items :: { Map }
end

local function refused(result: Map, code: string): Map
    test.is_false(result.success)
    local failure = result.error :: Map
    test.eq(failure.code, code, tostring(failure.message))
    return failure
end

local function define()
    test.describe("Work item sink with a match field", function()
        local hold_settings, reset_settings = steps.held_settings({ "command_deadline_ms" })
        test.after_each(reset_settings)

        test.it("creates an item for a new record and updates the same item afterwards", function()
            local h = linked_board()
            local first = deliver(h, { type = "task", values = { [FIELD] = "rec-1", title = "Before" } })
            test.is_true(first.success == true, tostring((first.error or {}).message))
            test.eq(first.result, "created")
            local id = (first.dest_ref :: Map).item_id :: string
            test.eq(steps.values(h, id).title, "Before")
            local second = deliver(h, { type = "task", values = { [FIELD] = "rec-1", title = "After" } })
            test.eq(second.result, "updated")
            test.eq((second.dest_ref :: Map).item_id, id)
            test.eq(steps.values(h, id).title, "After")
            local version = steps.version(h, id)
            test.eq(deliver(h, { type = "task", values = { [FIELD] = "rec-1", title = "After" } }).result, "noop")
            test.eq(steps.version(h, id), version)
            test.eq(#holders(h, "rec-1"), 1)
        end)

        test.it("finds the created item when a delivery arrives again", function()
            local h = linked_board()
            local body = request(h, { type = "task", values = { [FIELD] = "rec-1", title = "Once" } })
            local first, again = write(h, body), write(h, body)
            test.is_true(again.success == true, tostring((again.error or {}).message))
            test.eq((again.dest_ref :: Map).item_id, (first.dest_ref :: Map).item_id)
            test.eq(#holders(h, "rec-1"), 1)
        end)

        test.it("makes one item from parallel deliveries of one record", function()
            local h = linked_board()
            local method, pending = write_method(), {}
            for n = 1, 20 do
                local body = request(h, { type = "task", values = { [FIELD] = "rec-1", title = "Parallel" } },
                    n % 2 == 0 and "tracker-in" or "tracker-again")
                pending[n] = assert(h.executor:async(method, body))
            end
            local created = 0
            for _, command in ipairs(pending) do
                local deadline = time.after("120s")
                local selected = channel.select({ command:response():case_receive(), deadline:case_receive() })
                assert(selected.channel ~= deadline, "a delivery timed out")
                local payload = assert(command:result())
                local result = assert(payload:data()) :: Map
                if result.success then
                    if result.result == "created" then created = created + 1 end
                else
                    test.is_true((result.error :: Map).retriable == true, tostring((result.error :: Map).message))
                end
            end
            test.eq(created, 1)
            test.eq(#holders(h, "rec-1"), 1)
        end)

        test.it("links the item the record names", function()
            local h = linked_board()
            local id = steps.create(h, "task", { title = "Ours" })
            local key = steps.item(h, id).key
            local linked = deliver(h, { type = "task", item = key, values = { [FIELD] = "rec-1", title = "Theirs" } })
            test.eq(linked.result, "updated", tostring((linked.error or {}).message))
            test.eq((linked.dest_ref :: Map).item_id, id)
            test.eq(steps.values(h, id)[FIELD], "rec-1")
            test.eq(steps.values(h, id).title, "Theirs")
            local other = deliver(h, { type = "task", item = key, values = { [FIELD] = "rec-2", title = "Other" } })
            refused(other, "item_linked")
            test.eq(steps.values(h, id)[FIELD], "rec-1")
        end)

        test.it("leaves the choice between several items to a person", function()
            local h = linked_board()
            local first = steps.create(h, "task", { title = "One", [FIELD] = "rec-1" })
            local named = steps.create(h, "task", { title = "Named" })
            local differs = refused(deliver(h, { item = named, values = { [FIELD] = "rec-1", title = "New" } }), "match_ambiguous")
            test.eq(#(differs.details :: Map).items :: { string }, 2)
            local second = steps.create(h, "task", { title = "Two", [FIELD] = "rec-1" })
            local failure = refused(deliver(h, { type = "task", values = { [FIELD] = "rec-1", title = "New" } }), "match_ambiguous")
            local listed = (failure.details :: Map).items :: { string }
            table.sort(listed)
            local expected = { first, second }
            table.sort(expected)
            test.eq(listed[1], expected[1])
            test.eq(listed[2], expected[2])
            test.is_false(failure.retriable)
            test.eq(steps.values(h, first).title, "One")
            test.eq(steps.values(h, second).title, "Two")
        end)

        test.it("does not bring an item back from the trash", function()
            local h = linked_board()
            local id = steps.create(h, "task", { title = "Gone", [FIELD] = "rec-1" })
            steps.one(h, { op = "delete", item = id })
            local failure = refused(deliver(h, { type = "task", values = { [FIELD] = "rec-1", title = "Back" } }), "item_trashed")
            test.is_false(failure.retriable)
            test.eq(#holders(h, "rec-1"), 1)
            test.eq(holders(h, "rec-1")[1].life, "trashed")
        end)

        test.it("leaves a named item in the trash as it is", function()
            local h = linked_board()
            local id = steps.create(h, "task", { title = "Gone" })
            steps.one(h, { op = "delete", item = id })
            local failure = refused(deliver(h, { type = "task", item = id, values = { [FIELD] = "rec-1", title = "Back" } }), "item_trashed")
            test.is_false(failure.retriable)
            test.eq(#holders(h, "rec-1"), 0)
        end)

        test.it("refuses a record without a value for the match field, without a type, or on a field without an index", function()
            local h = linked_board()
            refused(deliver(h, { type = "task", values = { title = "None" } }), "match_required")
            refused(deliver(h, { type = "task", values = { [FIELD] = " ", title = "None" } }), "match_required")
            refused(deliver(h, { values = { [FIELD] = "rec-1", title = "None" } }), "type_required")
            local body = request(h, { type = "task", values = { title = "None" } })
            body.config = { board_id = h.id, match = "title" }
            refused(write(h, body), "field_unindexed")
            test.eq(#holders(h, "rec-1"), 0)
        end)

        test.it("does not create a second item beside one the caller cannot see", function()
            local owner, member = scoped.admin(), scoped.member()
            local d = declaration()
            local fields = d.fields :: { Map }
            fields[#fields + 1] = { code = "level", type = "option", index = "key", options = { { id = "internal", label = "Internal" } } }
            for _, item_type in ipairs(d.item_types :: { Map }) do
                local carried = item_type.fields :: { string }
                carried[#carried + 1] = "level"
            end
            d.visibility = { field = "level", bypass = "admin", levels = { { id = "internal", holders = { { group = "app.security:work_admin" } } } } }
            local h = scoped.board(owner, d)
            assert(h.call("grant", { subject_id = member.id, mask = 3 }))
            steps.create(h, "task", { title = "Hidden", level = "internal", [FIELD] = "rec-1" })
            local result = write_as(member, request(h, { type = "task", values = { [FIELD] = "rec-1", title = "Copy" } }))
            refused(result, "selection_restricted")
            test.eq(#holders(h, "rec-1"), 1)
        end)

        test.it("serves a member of the board without a source of its own", function()
            local owner, member = scoped.admin(), scoped.member()
            local h = scoped.board(owner, declaration())
            assert(h.call("grant", { subject_id = member.id, mask = 3 }))
            local result = write_as(member, request(h, { type = "task", values = { [FIELD] = "rec-1", title = "Member" } }))
            test.eq(result.result, "created", tostring((result.error or {}).message))
            local outsider = scoped.member()
            local denied = write_as(outsider, request(h, { type = "task", values = { [FIELD] = "rec-2", title = "Outsider" } }))
            test.is_false(denied.success)
            test.eq(#holders(h, "rec-2"), 0)
        end)

        test.it("refuses a source that is unknown or not granted to the person", function()
            local owner, member = scoped.admin(), scoped.member()
            local h = scoped.board(owner, declaration())
            assert(h.call("grant", { subject_id = member.id, mask = 3 }))
            for _, source in ipairs({ "app:missing_write_source", "app:work_write_source" }) do
                local body = request(h, { type = "task", values = { [FIELD] = "rec-1", title = "Foreign" } });
                (body.config :: Map).source = source
                local failure = refused(write_as(member, body), "source_denied")
                test.eq(failure.kind, errors.PERMISSION_DENIED)
            end
            local allowed = fixture.board({ declaration = declaration(), policy = "app:sink_fixture_sources" })
            local unknown = request(allowed, { type = "task", values = { [FIELD] = "rec-1", title = "Unknown" } });
            (unknown.config :: Map).source = "app:missing_write_source"
            refused(write(allowed, unknown), "source_unregistered")
            test.eq(#holders(h, "rec-1") + #holders(allowed, "rec-1"), 0)
        end)

        test.it("keeps a reader of the board from creating or changing items", function()
            local owner, reader = scoped.admin(), scoped.member()
            local h = scoped.board(owner, declaration())
            assert(h.call("grant", { subject_id = reader.id, mask = 1 }))
            local id = steps.create(h, "task", { title = "Before", [FIELD] = "rec-1" })
            for _, record in ipairs({ "rec-1", "rec-2" }) do
                local result = write_as(reader, request(h, { type = "task", values = { [FIELD] = record, title = "Changed" } }))
                test.is_false(result.success)
                test.eq((result.error :: Map).kind, errors.PERMISSION_DENIED)
            end
            test.eq(steps.values(h, id).title, "Before")
            test.eq(#holders(h, "rec-2"), 0)
        end)

        test.it("says that the next try comes by itself when the board leaves no turn", function()
            local h = linked_board()
            hold_settings(h)
            assert(h.call("set_setting", { namespace = "kickside.work", key = "command_deadline_ms", value = 1 }))
            local failure = refused(deliver(h, { type = "task", values = { [FIELD] = "rec-1", title = "Late" } }), "busy")
            test.is_true(failure.retriable)
            test.contains(failure.message, "The next try comes by itself.")
        end)

        test.it("updates the item an input names when no match field is set", function()
            local h = linked_board()
            local id = steps.create(h, "task", { title = "Before" })
            local body = request(h, { item = steps.item(h, id).key, values = { title = "After" } })
            body.config = { board_id = h.id }
            test.eq(write(h, body).result, "updated")
            test.eq(steps.values(h, id).title, "After")
        end)

        test.it("states the rule for fields where they are mapped", function()
            local setting = assert(registry.get(PORT)).data.config_schema
            test.is_nil(setting.source.required)
            test.eq(setting.match.type, "string")
            test.contains(setting.match.description, "The outside record always wins for the fields mapped here.")
        end)
    end)
end
return { run = test.run_cases(define) }
