-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Key prefixes stay with their board through renames and become reusable after purge.
local test = require("test")
local time = require("time")
local channel = require("channel")
local fixture = require("fixture")
local steps = require("steps")
local funcs = require("funcs")
local probe = require("probe")
local scoped = require("scoped")
local identifiers = require("identifiers")
local admission = require("admission")

type Map = { [string]: unknown }

local function refused(prefix: string)
    local squatter = fixture.board({ bare = true })
    local _, err = squatter.call("apply_schema", { declaration = fixture.declaration(prefix) })
    test.not_nil(err)
    test.eq((err :: error):details().code, "key_prefix_taken")
end

local function refuse_first_create(): (scoped.Session, string, string, Map)
    fixture.bind_threads()
    local admin = scoped.admin()
    local key = fixture.fresh_prefix()
    local id = assert(identifiers.uuid("kickside.work.create.v1" .. "\0" .. admin.id .. "\0" .. key))
    local request = { idempotency_key = key, declaration = { key_prefix = key } }
    probe.arm(id, { fault = "before_commit" })
    local _, err = admin.call("create", request)
    test.eq(assert(err):details().code, "fixture_append_fault")
    return admin, id, key, request
end

-- apply_schemas runs one apply_schema per board at once and returns result and error per board.
local function apply_schemas(boards: { fixture.Handle }, declaration: Map): { { result: Map?, err: error? } }
    local pending = {}
    for i, h in ipairs(boards) do
        local cmd, err = h.executor:async("app:work_call", { op = "apply_schema", board_id = h.id, request = { declaration = declaration } })
        assert(not err, tostring(err))
        pending[i] = cmd
    end
    local out = {}
    for i, cmd in ipairs(pending) do
        local deadline = time.after("120s")
        local selected = channel.select({ cmd:response():case_receive(), deadline:case_receive() })
        assert(selected.channel ~= deadline, "apply_schema timed out")
        local payload, err = cmd:result()
        if err then
            out[i] = { err = err }
        else
            local data, derr = payload:data()
            assert(not derr, tostring(derr))
            out[i] = { result = data :: Map }
        end
    end
    return out
end

local function bulk_create(h: fixture.Handle, total: integer)
    local made = 0
    while made < total do
        local ops: { Map } = {}
        for _ = 1, math.min(200, total - made) do ops[#ops + 1] = { op = "create", type = "task", values = { title = "T" } } end
        local out, err = steps.apply(h, ops)
        assert(not err and out, steps.detail(err))
        made = made + #ops
    end
end

local function define()
    test.describe("prefix claims", function()
        test.it("keeps the prefix when Core commits the schema and answers an error", function()
            local holder = fixture.board()
            local prefix = fixture.fresh_prefix()
            probe.arm(holder.id, { fault = "after_commit" })
            local _, err = holder.call("apply_schema", { declaration = { key_prefix = prefix } })
            test.eq(assert(err):details().code, "fixture_append_fault")
            local other = fixture.board({ bare = true })
            local _, taken = other.call("apply_schema", { declaration = { key_prefix = prefix } })
            local _, resumed = holder.call("contract_request", { contract = "kickside.core:threads",
                method = "resume_projection", value = { thread_id = holder.id, kind = "kickside.work:board_model" } })
            test.is_nil(resumed, steps.detail(resumed))
            test.eq(assert(taken, "another board claimed the committed prefix"):details().code, "key_prefix_taken")
            test.is_true(steps.call(holder, "settle", {}).covered)
            test.eq(steps.call(holder, "get_schema", {}).key_prefix, prefix)
        end)

        test.it("takes over a refused reservation only after the owner projection passes its fence", function()
            local holder = fixture.board()
            local other = fixture.board({ bare = true })
            local request = { declaration = { key_prefix = fixture.fresh_prefix() } }
            probe.arm(holder.id, { fault = "before_commit" })
            local _, err = holder.call("apply_schema", request)
            test.eq(assert(err):details().code, "fixture_append_fault")
            local claimed, taken = other.call("apply_schema", request)
            test.is_nil(claimed, "another board claimed the prefix before projection evidence")
            test.eq(assert(taken):details().code, "key_prefix_taken")
            steps.call(holder, "update", { title = "Advance projection" })
            test.eq(steps.call(other, "apply_schema", request).generation, 2)
        end)

        test.it("refuses a same-board attempt at a different fence while the first can still commit", function()
            local session = scoped.admin()
            local holder = scoped.board(session)
            steps.create(holder, "task", { estimate = 3 })
            local prefix = fixture.fresh_prefix()
            local declaration = fixture.declaration(prefix)
            declaration.item_types[3].fields = { "title", "labels" }
            local plan = steps.call(holder, "plan_schema", { declaration = declaration })
            local request = { expected_generation = 1, declaration = declaration, resolutions = { [plan.refused[1].path] = "drop" } }
            probe.arm(holder.id, { wait = true })
            local pending = assert(session.async_call("apply_schema", request, holder.id))
            steps.wait_for("the first attempt to reserve the prefix", function() return probe.arrived(holder.id) end)
            local second, taken = holder.call("apply_schema", { declaration = { key_prefix = prefix } })
            probe.release(holder.id)
            local deadline = time.after("120s")
            local ready = channel.select({ pending:response():case_receive(), deadline:case_receive() })
            assert(ready.channel ~= deadline, "first schema attempt timed out")
            local result, err = pending:result()
            test.is_nil(second, "the second attempt passed the live reservation")
            test.eq(assert(taken):details().code, "key_prefix_taken")
            assert(result, steps.detail(err))
            test.eq(steps.call(holder, "get_schema", {}).key_prefix, prefix)
        end)

        test.it("retries the same first create after Core refuses the append", function()
            local admin, id, key, request = refuse_first_create()
            refused(key)
            local created, err = admin.call("create", request)
            local board = assert(created, steps.detail(err)) :: Map
            test.eq(board.board_id, id)
            test.eq(board.generation, 1)
            local schema = assert(admin.call("get_schema", {}, id)) :: Map
            test.eq(schema.key_prefix, key)
        end)

        test.it("keeps a first-create reservation without projection evidence until teardown", function()
            local admin, id, key, request = refuse_first_create()
            refused(key)
            local deleted = assert(admin.call("delete", {}, id))
            steps.deleted(id, nil, deleted.job_id)
            local other = fixture.board({ declaration = request.declaration })
            test.eq(steps.call(other, "get_schema", {}).key_prefix, key)
        end)

        test.it("waits through every possible drop position before taking over a refused schema", function()
            local holder = fixture.board()
            local other = fixture.board({ bare = true })
            local item = steps.create(holder, "task", { estimate = 3 })
            local prefix = fixture.fresh_prefix()
            local declaration = fixture.declaration(prefix)
            declaration.item_types[3].fields = { "title", "labels" }
            local plan = steps.call(holder, "plan_schema", { declaration = declaration })
            local request = { expected_generation = 1, declaration = declaration, resolutions = { [plan.refused[1].path] = "drop" } }
            probe.arm(holder.id, { fault = "before_commit" })
            local _, err = holder.call("apply_schema", request)
            test.eq(assert(err):details().code, "fixture_append_fault")
            test.eq(steps.one(holder, { op = "set", item = item, values = { title = "First event" } }).status, "applied")
            refused(prefix)
            test.eq(steps.one(holder, { op = "set", item = item, values = { title = "Second event" } }).status, "applied")
            test.eq(steps.call(other, "apply_schema", { declaration = { key_prefix = prefix } }).generation, 2)
        end)

        test.it("refuses a late prefix claim when teardown runs before the live-board check", function()
            local owner = scoped.admin()
            local holder = scoped.board(owner)
            local prefix = fixture.fresh_prefix()
            admission.arm(holder.id, owner.id, 8, 3)
            probe.arm(holder.id, { fault = "before_commit" })
            local pending = assert(owner.async_call("apply_schema", { declaration = { key_prefix = prefix } }, holder.id))
            steps.wait_for("schema admission before reservation", function() return admission.arrived(holder.id) end)
            local deletion = steps.call(holder, "delete", {})
            steps.deleted(holder.id, nil, deletion.job_id :: string)
            local _, err = admission.finish(holder.id, pending)
            test.eq(assert(err):kind(), errors.PERMISSION_DENIED)
            local other = fixture.board({ declaration = { key_prefix = prefix } })
            test.eq(steps.call(other, "get_schema", {}).key_prefix, prefix)
        end)

        test.it("applies a schema when another board is torn down during prefix admission", function()
            local owner = scoped.admin()
            local holder = scoped.board(owner)
            local other = scoped.board(owner)
            local prefix = fixture.fresh_prefix()
            admission.arm(holder.id, owner.id, 8, 4)
            local pending = assert(owner.async_call("apply_schema", { declaration = { key_prefix = prefix } }, holder.id))
            steps.wait_for("schema admission before reservation", function() return admission.arrived(holder.id) end)
            local deletion = steps.call(other, "delete", {})
            steps.deleted(other.id, nil, deletion.job_id :: string)
            local _, err = admission.finish(holder.id, pending)
            test.is_nil(err, steps.detail(err))
            test.eq(steps.call(holder, "get_schema", {}).key_prefix, prefix)
        end)

        test.it("lets exactly one of two boards claim a prefix applied at once and keeps both projections folding", function()
            for round = 1, 3 do
                local a = fixture.board({ bare = true })
                local b = fixture.board({ bare = true })
                local declaration = fixture.declaration(fixture.fresh_prefix())
                local results = apply_schemas({ a, b }, declaration)
                local applied, taken = 0, 0
                for _, r in ipairs(results) do
                    if r.err then
                        test.eq((r.err :: error):kind(), errors.INVALID, "round " .. round .. ": " .. steps.detail(r.err))
                        test.eq((r.err :: error):details().code, "key_prefix_taken", "round " .. round)
                        taken = taken + 1
                    else
                        applied = applied + 1
                    end
                end
                test.eq(applied, 1, "round " .. round)
                test.eq(taken, 1, "round " .. round)
                for _, h in ipairs({ a, b }) do
                    local caught, err = h.call("settle", {})
                    test.is_nil(err, steps.detail(err))
                    test.is_true((caught :: Map).covered == true, "projection caught up")
                end
            end
        end)

        test.it("refuses a prefix a board holds and frees every prefix it held once the board is deleted and released", function()
            local holder = fixture.board()
            local renamed = fixture.fresh_prefix()
            assert(holder.call("apply_schema", { declaration = fixture.declaration(renamed) }))
            local first = fixture.board({ bare = true })
            local second = fixture.board({ bare = true })
            for _, prefix in ipairs({ holder.prefix, renamed }) do
                local _, err = first.call("apply_schema", { declaration = fixture.declaration(prefix) })
                test.not_nil(err)
                test.eq((err :: error):details().code, "key_prefix_taken")
            end
            local deletion = steps.call(holder, "delete", {})
            steps.deleted(holder.id, nil, deletion.job_id :: string)
            local claims: { { board: fixture.Handle, prefix: string } } =
                { { board = first, prefix = holder.prefix }, { board = second, prefix = renamed } }
            for _, claim in ipairs(claims) do
                test.eq(steps.call(claim.board, "apply_schema", { declaration = fixture.declaration(claim.prefix) }).generation, 2)
            end
            test.eq(steps.call(first, "get_schema", {}).key_prefix, holder.prefix)
            refused(holder.prefix)
        end)

        test.it("keeps every prefix a board claimed so a renamed board cannot lose the old one", function()
            local h = fixture.board()
            local fresh = fixture.fresh_prefix()
            assert(h.call("apply_schema", { declaration = fixture.declaration(fresh) }))
            local squatter = fixture.board({ bare = true })
            local _, err = squatter.call("apply_schema", { declaration = fixture.declaration(h.prefix) })
            test.not_nil(err)
            test.eq((err :: error):details().code, "key_prefix_taken")
            assert(h.call("apply_schema", { declaration = fixture.declaration(h.prefix) }))
            refused(fresh)
        end)

        test.it("leaves the prefix available when local event size validation fails", function()
            local holder = fixture.board()
            local prefix = fixture.fresh_prefix()
            local declaration = fixture.declaration(prefix)
            local oversized = fixture.declaration(prefix)
            oversized.processes[1].name = string.rep("X", 128 * 1024 + 1)
            local _, err = holder.call("apply_schema", { declaration = oversized })
            test.not_nil(err)
            test.eq(assert(err):details().code, "event_too_large")
            test.eq(steps.call(holder, "get_schema", {}).key_prefix, holder.prefix)
            local next_board = fixture.board({ bare = true })
            test.eq(steps.call(next_board, "apply_schema", { declaration = declaration }).generation, 2)
        end)

        test.it("releases the attempted prefix when a competing schema wins", function()
            local first = fixture.board()
            local prefix = fixture.fresh_prefix()
            probe.arm(first.id, { method = "apply_schema", request = {
                declaration = { fields = { { code = "competing", form = "text" } } },
            } })
            local _, err = first.call("apply_schema", {
                expected_generation = 1, declaration = { key_prefix = prefix },
            })
            test.eq(assert(err):kind(), errors.CONFLICT)
            test.eq(steps.call(first, "get_schema", {}).key_prefix, first.prefix)
            local second = fixture.board({ declaration = fixture.declaration(prefix) })
            test.eq(steps.call(second, "get_schema", {}).key_prefix, prefix)
        end)

        test.it("lets an ADMIN-only member edit and rename the schema and denies a WRITE-only member", function()
            local h = fixture.board({ bare = true })
            local member, member_id = fixture.user(h, "member")
            local prefix = fixture.fresh_prefix()
            local request = { declaration = fixture.declaration(prefix) }
            assert(h.call("grant", { subject_id = member_id, mask = 2 }))
            local _, err = member("apply_schema", request)
            test.not_nil(err)
            test.eq((err :: error):kind(), errors.PERMISSION_DENIED)
            assert(h.call("grant", { subject_id = member_id, mask = 8 }))
            local edited, edit_err = member("apply_schema", { declaration = fixture.declaration(h.prefix) })
            test.is_nil(edit_err, steps.detail(edit_err))
            test.eq((edited :: Map).generation, 2)
            test.eq(steps.call(h, "get_schema", {}).key_prefix, h.prefix)
            local changed, change_err = member("apply_schema", request)
            test.is_nil(change_err, steps.detail(change_err))
            test.eq((changed :: Map).generation, 3)
            refused(prefix)
        end)
    end)

    test.describe("key derivation", function()
        test.it("renames the prefix of a board with many items by writing two rows", function()
            local h = fixture.board()
            bulk_create(h, 500)
            local last = steps.create(h, "task", { title = "Last" })
            local before = assert(h.call("get", { item = { id = last } })).as_of
            local fresh = fixture.fresh_prefix()
            assert(h.call("apply_schema", { declaration = fixture.declaration(fresh) }))
            test.eq(assert(h.call("count", { where = { field = "updated_seq", op = "gt", value = before } })).total, 0)
            test.eq(assert(h.call("get", { item = { key = h.prefix .. "-1" } })).item.key, fresh .. "-1")
            refused(h.prefix)
            refused(fresh)
            local old = assert(h.call("get", { item = { key = h.prefix .. "-501" } }))
            local new = assert(h.call("get", { item = { key = fresh .. "-501" } }))
            test.eq(old.item.id, last)
            test.eq(new.item.id, last)
            test.eq(new.item.key, fresh .. "-501")
        end)

        test.it("resolves a bare key across boards for readers only", function()
            local a = fixture.board()
            local b = fixture.board()
            local item_a = steps.create(a, "task", { title = "In A" })
            steps.create(b, "task", { title = "In B" })
            local anywhere = fixture.user(nil)
            local _, denied = anywhere("get", { item = { key = a.prefix .. "-1" } })
            test.not_nil(denied)
            test.eq((denied :: error):kind(), errors.NOT_FOUND)
            local _, missing = anywhere("get", { item = { key = fixture.fresh_prefix() .. "-1" } })
            test.not_nil(missing)
            test.eq((missing :: error):kind(), errors.NOT_FOUND)
            test.eq((denied :: error):details().code, (missing :: error):details().code)
            local reader, reader_id = fixture.user(nil)
            assert(a.call("grant", { subject_id = reader_id, mask = 1 }))
            local found = assert(reader("get", { item = { key = a.prefix .. "-1" } }))
            test.eq(found.item.id, item_a)
            local _, still = reader("get", { item = { key = b.prefix .. "-1" } })
            test.eq((still :: error):kind(), errors.NOT_FOUND)
            assert(b.call("grant", { subject_id = reader_id, mask = 1 }))
            test.eq(assert(reader("get", { item = { key = b.prefix .. "-1" } })).item.key, b.prefix .. "-1")
            test.eq(assert(reader("get", { item = { key = a.prefix .. "-1" } })).item.id, item_a)
        end)
    end)
end

return { run = test.run_cases(define) }
