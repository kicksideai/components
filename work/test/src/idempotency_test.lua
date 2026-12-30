-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Idempotency keys: replay, conflicts, namespaces and what is stored.
local channel = require("channel")
local test = require("test")
local time = require("time")
local fixture = require("fixture")
local steps = require("steps")
local schema_guard = require("schema_guard")
local receipt_probe = require("receipt_probe")

type Map = { [string]: unknown }
type Outcome = { result: Map?, err: error? }

local function create(title: string): Map
    return { op = "create", type = "task", values = { title = title } }
end

local function parallel_outcomes(h: fixture.Handle, requests: { Map }): { Outcome }
    local pending = {}
    for i, request in ipairs(requests) do
        local cmd, err = h.executor:async("app:work_call", { op = "apply", board_id = h.id, request = request })
        assert(not err, tostring(err))
        pending[i] = cmd
    end
    local out: { Outcome } = {}
    for i, cmd in ipairs(pending) do
        local deadline = time.after("120s")
        local selected = channel.select({ cmd:response():case_receive(), deadline:case_receive() })
        assert(selected.channel ~= deadline, "writer timed out")
        local payload, err = cmd:result()
        if err then
            out[i] = { err = err }
        else
            local result, derr = payload:data()
            out[i] = { result = result :: Map?, err = derr }
        end
    end
    return out
end

local function define()
    test.describe("command receipt identity", function()
        test.it("checks the expected generation without rejecting intervening item writes", function()
            local h = fixture.board()
            local generation = steps.call(h, "get_schema", {}).generation
            steps.create(h, "task")
            local accepted, err = steps.apply(h, { create("Current schema") }, { expected_generation = generation })
            assert(accepted, steps.detail(err))
            test.eq(accepted.outcomes[1].status, "applied")

            local declaration = fixture.declaration(h.prefix)
            declaration.fields[#declaration.fields + 1] = { code = "extra", form = "text" }
            local updated = steps.call(h, "apply_schema", { declaration = declaration })
            local _, stale = steps.apply(h, { create("Stale schema") }, { expected_generation = generation })
            test.eq(assert(stale):kind(), errors.CONFLICT)
            test.eq(stale:details().code, "generation_changed")
            test.eq(stale:details().generation, updated.generation)
            test.eq(steps.call(h, "get_schema", {}).as_of, updated.as_of)
        end)

        test.it("fences the planned generation against a schema commit during append", function()
            local h = fixture.board()
            local before = steps.call(h, "get_schema", {})
            local declaration = fixture.declaration(h.prefix)
            declaration.fields[#declaration.fields + 1] = { code = "extra", form = "text" }
            schema_guard.arm(h.id, { method = "apply_schema", request = { declaration = declaration } })
            local result, err = steps.apply(h, { create("Concurrent schema change") }, { expected_generation = before.generation })
            test.is_nil(result)
            test.eq(assert(err):kind(), errors.CONFLICT)
            test.eq(err:details().code, "head_changed")
            test.eq(#schema_guard.calls(h.id), 1)
            test.eq(steps.call(h, "get_schema", {}).generation, (before.generation :: integer) + 1)
            test.eq(#steps.call(h, "list_changes", {}).items, 0)
        end)

        test.it("replays a known key across schema changes and refuses a fresh replay-only key", function()
            local h = fixture.board()
            local generation = steps.call(h, "get_schema", {}).generation
            local ops = { create("Occurrence") }
            local first, write_err = steps.apply(h, ops, { key = "occurrence", expected_generation = generation })
            assert(first, steps.detail(write_err))

            local declaration = fixture.declaration(h.prefix)
            declaration.fields[#declaration.fields + 1] = { code = "extra", form = "text" }
            local updated = steps.call(h, "apply_schema", { declaration = declaration })
            local replay, replay_err = steps.apply(h, ops,
                { key = "occurrence", expected_generation = generation, replay_only = true })
            assert(replay, steps.detail(replay_err))
            test.is_true(replay.replayed)
            test.eq(replay.seq, first.seq)
            test.eq(replay.outcomes[1].item, first.outcomes[1].item)

            local _, missing = steps.apply(h, ops, { key = "unknown-occurrence", replay_only = true })
            test.eq(assert(missing):kind(), errors.CONFLICT)
            test.eq(missing:details().code, "replay_unavailable")
            test.eq(steps.call(h, "get_schema", {}).as_of, updated.as_of)
        end)

        test.it("carries causal trace context on accepted events", function()
            local h = fixture.board()
            local trace = { trace_id = "trace-work", run_id = "run-work", caused_by_event_id = steps.events(h)[1].id }
            assert(steps.apply(h, { { op = "create", type = "task" } }, { trace_context = trace }))
            local events = steps.events(h)
            local context = events[#events].trace_context
            test.eq(context.trace_id, trace.trace_id)
            test.eq(context.run_id, trace.run_id)
            test.eq(context.caused_by_event_id, trace.caused_by_event_id)
        end)
        test.it("refuses a reused key across items and event families", function()
            local h = fixture.board()
            local a, b = steps.create(h, "task"), steps.create(h, "task")
            assert(steps.apply(h, { { op = "set", item = a, values = { title = "A" } } }, { key = "identity" }))
            for _, op in ipairs({ { op = "set", item = b, values = { title = "B" } }, { op = "delete", item = a } }) do
                local _, err = steps.apply(h, { op }, { key = "identity" })
                test.not_nil(err)
                test.eq(err:kind(), errors.CONFLICT)
                test.eq(err:details().code, "idempotency_conflict")
            end
        end)
        test.it("replays every outcome of a committed independent group", function()
            local h = fixture.board()
            local id = steps.create(h, "task", { title = "A" })
            local ops = { { op = "set", item = id, values = { title = "A" } }, { op = "set", item = id, values = { title = "B" } } }
            local first = assert(steps.apply(h, ops, { key = "outcomes", mode = "independent" }))
            local again = assert(steps.apply(h, ops, { key = "outcomes", mode = "independent" }))
            test.eq(#again.outcomes, 2)
            for i = 1, 2 do
                test.eq(again.outcomes[i].status, first.outcomes[i].status)
                test.eq(again.outcomes[i].version, first.outcomes[i].version)
            end
        end)
        test.it("replays invalid outcomes beside committed operations on the same item", function()
            local h = fixture.board()
            local id = steps.create(h, "task", { title = "A" })
            local ops = {
                { op = "set", item = id, values = { missing = "invalid" } },
                { op = "set", item = id, values = { title = "B" } },
            }
            local first = assert(steps.apply(h, ops, { key = "invalid-outcome", mode = "independent" }))
            test.eq(first.outcomes[1].status, "invalid")
            test.eq(first.outcomes[2].status, "applied")
            local again = assert(steps.apply(h, ops, { key = "invalid-outcome", mode = "independent" }))
            test.not_nil(again.outcomes[1])
            test.eq(#again.outcomes, 2)
            test.eq(again.outcomes[1].status, first.outcomes[1].status)
            test.eq(again.outcomes[1].findings[1].code, first.outcomes[1].findings[1].code)
            test.eq(again.outcomes[2].version, first.outcomes[2].version)
        end)
        test.it("concurrent independent retries return every winning outcome before a no-op", function()
            local h = fixture.board()
            local id = steps.create(h, "task", { title = "A" })
            local request = { key = "independent-concurrent", mode = "independent", ops = {
                { op = "set", item = id, values = { title = "B" }, expect_version = 1 },
                { op = "set", item = id, values = { title = "B" } },
            } }
            for _, result in ipairs(steps.parallel(h, { request, request, request, request, request, request })) do
                test.eq(#result.outcomes, 2)
                test.eq(result.outcomes[1].status, "applied")
                test.eq(result.outcomes[2].status, "unchanged")
                test.eq(result.outcomes[1].version, 2)
                test.eq(result.outcomes[2].version, 2)
                test.not_nil(result.seq)
            end
            test.eq(steps.version(h, id), 2)
        end)
        test.it("concurrent unversioned independent setters all recover the applied receipt", function()
            local h = fixture.board()
            local id = steps.create(h, "task", { title = "A" })
            local request = { key = "unversioned-concurrent", mode = "independent", ops = {
                { op = "set", item = id, values = { title = "B" } },
            } }
            local requests = {}
            for _ = 1, 32 do requests[#requests + 1] = request end
            for _, result in ipairs(steps.parallel(h, requests)) do
                test.eq(result.outcomes[1].status, "applied")
                test.eq(result.outcomes[1].version, 2)
                test.not_nil(result.seq)
            end
            test.eq(steps.version(h, id), 2)
        end)
        test.it("concurrent keyed mutations all return the winning receipt", function()
            local h = fixture.board()
            local id = steps.create(h, "task", { title = "A" })
            local request = { key = "concurrent", ops = { { op = "set", item = id, values = { title = "B" }, expect_version = 1 } } }
            for _, result in ipairs(steps.parallel(h, { request, request, request, request })) do
                test.eq(result.outcomes[1].status, "applied")
                test.eq(result.outcomes[1].version, 2)
                test.not_nil(result.seq)
            end
            test.eq(steps.version(h, id), 2)
        end)

        test.it("lets concurrent keyed transitions on distinct items succeed without head contention", function()
            local h0 = fixture.board()
            local target = steps.create(h0, "task", { title = "Before" })
            local other = steps.create(h0, "task", { title = "Other" })
            schema_guard.arm(h0.id, { method = "apply", request = {
                ops = { { op = "set", item = other, values = { title = "Disjoint" } } },
            } })
            local single, single_err = steps.apply(h0, { { op = "set", item = target, expect_version = 1, values = { title = "After" } } },
                { key = "cold-shard-no-head-fence" })
            assert(single, steps.detail(single_err))
            test.eq(single.outcomes[1].status, "applied")
            local calls = schema_guard.calls(h0.id)
            test.eq(#calls, 2, "cold keyed apply must commit in one append without retrying on disjoint board edits")
            local keyed_writes = calls[2].writes :: { Map }
            local claim_write = keyed_writes[#keyed_writes]
            local claim_expect = claim_write.expect :: Map
            test.is_nil(claim_expect.head, "cold keyed claim must not fence board head")
            local claim_subjects = claim_expect.subjects :: { Map }
            test.eq(#claim_subjects, 1)
            test.eq(claim_subjects[1].version, 0)

            for _, mode in ipairs({ "atomic", "independent" }) do
                local h = fixture.board({ declaration = fixture.workflow(fixture.fresh_prefix()) })
                local assignee = { kind = "user", id = h.actor:id() }
                local ids: { string } = {}
                for i = 1, 10 do
                    ids[i] = steps.create(h, "task", { title = "Task " .. i, assignee = assignee })
                end
                local requests: { Map } = {}
                for i, id in ipairs(ids) do
                    requests[i] = {
                        key = "start-" .. i,
                        mode = mode,
                        ops = { { op = "transition", item = id, transition = "start" } },
                    }
                end
                local results = steps.parallel(h, requests)
                for i, result in ipairs(results) do
                    test.is_true(result.applied, mode .. " item " .. i)
                    test.eq(result.outcomes[1].status, "applied", mode .. " item " .. i)
                    test.eq(result.outcomes[1].version, 2, mode .. " item " .. i)
                    test.not_nil(result.seq)
                end
                for i, id in ipairs(ids) do
                    local item = assert(steps.get(h, id)).item :: Map
                    test.eq(item.state, "doing", mode .. " item " .. i)
                    test.eq(item.version, 2, mode .. " item " .. i)
                end
                -- Replaying all 10 concurrently returns exact receipts with zero duplicate transitions.
                local replays = steps.parallel(h, requests)
                for i, replay in ipairs(replays) do
                    test.is_true(replay.replayed, mode .. " replay " .. i)
                    test.eq(replay.seq, results[i].seq, mode .. " replay seq " .. i)
                    test.eq(replay.outcomes[1].status, "applied")
                    test.eq(replay.outcomes[1].version, 2)
                end
                local transitioned = 0
                for _, event in ipairs(steps.events(h)) do
                    if event.type == "kickside.work.events:item.transitioned" then transitioned = transitioned + 1 end
                end
                test.eq(transitioned, 10)
            end
        end)

        test.it("lets concurrent keyed writes sharing a command shard succeed on cold and warm shards", function()
            -- All six keys hash "apply/<key>" to command:e0.
            local shard_keys = {
                "shard-collide-1", "shard-collide-306", "shard-collide-355",
                "shard-collide-377", "shard-collide-395", "shard-collide-566",
            }
            for _, mode in ipairs({ "atomic", "independent" }) do
                local h = fixture.board()
                local ids: { string } = {}
                for i = 1, 6 do ids[i] = steps.create(h, "task", { title = "S" .. i }) end
                -- Wave 1: cold shard (command:e0 absent in command_versions).
                local cold: { Map } = {}
                for i = 1, 3 do
                    cold[i] = {
                        key = shard_keys[i], mode = mode,
                        ops = { { op = "set", item = ids[i], expect_version = 1, values = { title = "Cold " .. i } } },
                    }
                end
                for i, result in ipairs(steps.parallel(h, cold)) do
                    test.is_true(result.applied, mode .. " cold " .. i)
                    test.eq(result.outcomes[1].status, "applied", mode .. " cold " .. i)
                    test.eq(result.outcomes[1].version, 2, mode .. " cold " .. i)
                end
                -- Wave 2: warm shard (command:e0 present in command_versions).
                local warm: { Map } = {}
                for i = 4, 6 do
                    warm[i - 3] = {
                        key = shard_keys[i], mode = mode,
                        ops = { { op = "set", item = ids[i], expect_version = 1, values = { title = "Warm " .. i } } },
                    }
                end
                for i, result in ipairs(steps.parallel(h, warm)) do
                    test.is_true(result.applied, mode .. " warm " .. i)
                    test.eq(result.outcomes[1].status, "applied", mode .. " warm " .. i)
                    test.eq(result.outcomes[1].version, 2, mode .. " warm " .. i)
                end
                for i = 1, 6 do
                    local expected = i <= 3 and ("Cold " .. i) or ("Warm " .. i)
                    test.eq((assert(steps.get(h, ids[i])).item :: Map).values.title, expected)
                end
            end
        end)

        test.it("handles concurrent duplicate-key replays and mismatched payloads without duplicating events", function()
            local h = fixture.board({ declaration = fixture.workflow(fixture.fresh_prefix()) })
            local assignee = { kind = "user", id = h.actor:id() }
            local id = steps.create(h, "task", { title = "Original", assignee = assignee })
            local matching: Map = {
                key = "dup-race-key",
                ops = { { op = "transition", item = id, transition = "start", values = { title = "Started" } } },
            }
            local mismatched: Map = {
                key = "dup-race-key",
                ops = { { op = "transition", item = id, transition = "start", values = { title = "Different" } } },
            }
            local outcomes = parallel_outcomes(h, { matching, matching, matching, matching, mismatched, mismatched })
            local succeeded: { Map } = {}
            local conflicts = 0
            for _, entry in ipairs(outcomes) do
                if entry.err then
                    test.eq(entry.err:kind(), errors.CONFLICT, steps.detail(entry.err))
                    test.eq((entry.err:details() or {}).code, "idempotency_conflict", steps.detail(entry.err))
                    conflicts = conflicts + 1
                else
                    local res = assert(entry.result)
                    test.is_true(res.applied)
                    test.eq(res.outcomes[1].status, "applied")
                    test.eq(res.outcomes[1].version, 2)
                    succeeded[#succeeded + 1] = res
                end
            end
            local final_title = steps.values(h, id).title :: string
            local expected_winners = ({ Started = 4, Different = 2 })[final_title]
            test.not_nil(expected_winners, "unexpected winning title: " .. tostring(final_title))
            test.eq(#succeeded, expected_winners)
            test.eq(conflicts, 6 - (expected_winners :: integer))
            for i = 2, #succeeded do
                test.eq(succeeded[i].seq, succeeded[1].seq)
            end
            local transitioned = 0
            for _, event in ipairs(steps.events(h)) do
                if event.type == "kickside.work.events:item.transitioned" then transitioned = transitioned + 1 end
            end
            test.eq(transitioned, 1)
            test.eq(steps.version(h, id), 2)
        end)
    end)

    test.describe("write acknowledgement", function()
        local late: fixture.Handle? = nil
        local function cover_now()
            if late then receipt_probe.cover_now(late.id) end
            late = nil
        end
        local function cover_late(h: fixture.Handle)
            receipt_probe.cover_late(h.id)
            late = h
        end
        local function commits(h: fixture.Handle): integer
            return #steps.events(h)
        end
        test.after_each(cover_now)

        test.it("acknowledges a committed item while its projection is late", function()
            local h = fixture.board()
            local ops = { create("Saved") }
            cover_late(h)
            local saved, err = steps.apply(h, ops, { key = "late" })
            assert(saved, steps.detail(err))
            local events = steps.events(h)
            test.is_true(saved.applied)
            test.is_nil(saved.replayed)
            test.eq(saved.seq, events[#events].seq)
            test.is_nil(saved.as_of)
            test.eq(#saved.outcomes, 1)
            test.eq(saved.outcomes[1].status, "applied")
            test.is_nil(saved.outcomes[1].item)
            test.is_nil(saved.outcomes[1].key)
            local token = assert(saved.token)
            local _, pending = h.call("query", { token = token })
            test.eq(assert(pending):details().code, "projection_pending")
            cover_now()

            local items = assert(h.call("query", { token = token })).items
            test.eq(#items, 1)
            test.eq(items[1].key, h.prefix .. "-1")
            test.eq(items[1].values.title, "Saved")
            local replay = assert(steps.apply(h, ops, { key = "late" }))
            test.is_true(replay.replayed)
            test.eq(replay.seq, saved.seq)
            test.eq(replay.outcomes[1].status, "applied")
            test.eq(replay.outcomes[1].item, items[1].id)
            test.eq(replay.outcomes[1].key, items[1].key)
            test.eq(steps.call(h, "count", {}).total, 1)
        end)

        test.it("keeps committed groups when a later group cannot reach its append", function()
            local h = fixture.board()
            local item = steps.create(h, "task", { title = "Before" })
            local ops = { { op = "set", item = item, values = { title = "After" } }, create("Second") }
            cover_late(h)
            local partial, err = steps.apply(h, ops, { key = "late-group", mode = "independent" })
            assert(partial, steps.detail(err))
            test.is_true(partial.applied)
            test.not_nil(partial.seq)
            test.not_nil(partial.token)
            test.eq(partial.outcomes[1].status, "applied")
            test.eq(partial.outcomes[2].status, "unavailable")
            test.eq(partial.outcomes[2].error.details.code, "projection_pending")
            test.is_true(partial.outcomes[2].error.retryable)
            cover_now()

            local resumed = assert(steps.apply(h, ops, { key = "late-group", mode = "independent" }))
            test.eq(resumed.outcomes[1].item, item)
            test.eq(resumed.outcomes[2].status, "applied")
            test.eq(steps.version(h, item), 2)
            test.eq(steps.call(h, "count", {}).total, 2)
        end)

        test.it("acknowledges committed board and schema changes while their projection is late", function()
            local h = fixture.board()
            local before = steps.call(h, "get_schema", {}).generation :: integer
            local declaration = fixture.declaration(h.prefix)
            declaration.fields[#declaration.fields + 1] = { code = "extra", form = "text" }
            cover_late(h)
            local renamed, update_err = h.call("update", { title = "Renamed" })
            assert(renamed, steps.detail(update_err))
            test.eq(renamed.status, "updated")
            test.not_nil(renamed.token)
            cover_now()
            assert(h.call("get_schema", { token = renamed.token }))

            cover_late(h)
            local applied, schema_err = h.call("apply_schema", { declaration = declaration, key = "late-schema" })
            assert(applied, steps.detail(schema_err))
            test.eq(applied.generation, before + 1)
            test.not_nil(applied.seq)
            test.is_nil(applied.as_of)
            cover_now()
            test.eq(assert(h.call("get_schema", { token = assert(applied.token) })).generation, before + 1)
        end)

        test.it("commits nothing when the deadline passes before the append", function()
            local h = fixture.board()
            local before = commits(h)
            for _, mode in ipairs({ "atomic", "independent" }) do
                local out, err = h.call("direct", { target = "app:bounded_apply", input = { offset_ms = -1, request = {
                    board_id = h.id, mode = mode, ops = { create("Too late") } } } })
                test.is_nil(out)
                test.eq(assert(err):kind(), errors.UNAVAILABLE, steps.detail(err))
                test.eq(err:details().code, "busy")
            end
            test.eq(commits(h), before)
            test.eq(steps.call(h, "count", {}).total, 0)
        end)
    end)

    test.describe("idempotency", function()
        test.it("keeps the acknowledged position when a later command commits", function()
            local h = fixture.board()
            local result, err = steps.apply(h, { create("A"), create("B") }, { key = "ack-append" })
            assert(result, steps.detail(err))
            local later = assert(steps.apply(h, { create("Later") }))
            test.is_true(later.seq > result.seq)
            test.is_true(result.as_of >= result.seq)
            test.eq(result.outcomes[1].status, "applied")
            test.eq(result.outcomes[2].key, h.prefix .. "-2")
        end)

        test.it("replays an atomic receipt after a later command commits", function()
            local h = fixture.board()
            local ops = { create("A"), create("B") }
            local first, first_err = steps.apply(h, ops, { key = "ack-replay" })
            assert(first, steps.detail(first_err))
            local later = assert(steps.apply(h, { create("Later") }))
            local result, err = steps.apply(h, ops, { key = "ack-replay" })
            assert(result, steps.detail(err))
            test.is_true(result.replayed)
            test.eq(result.seq, first.seq)
            test.is_true(later.seq > result.seq)
            test.is_true(result.as_of >= first.seq)
            test.eq(result.outcomes[1].item, first.outcomes[1].item)
            test.eq(result.outcomes[2].item, first.outcomes[2].item)
            test.eq(result.outcomes[2].key, first.outcomes[2].key)
        end)

        test.it("replays the stored result of an atomic command", function()
            local h = fixture.board()
            local first = assert(steps.apply(h, { create("A"), create("B") }, { key = "k1" }))
            test.is_nil(first.replayed)
            local again = assert(steps.apply(h, { create("A"), create("B") }, { key = "k1" }))
            test.is_true(again.replayed)
            test.eq(again.outcomes[1].item, first.outcomes[1].item)
            test.eq(again.outcomes[2].item, first.outcomes[2].item)
            test.eq(again.outcomes[2].key, h.prefix .. "-2")
            test.is_true(again.seq <= first.seq)
            test.is_true(again.as_of >= first.seq)
            test.eq(#assert(h.call("list_changes", {})).items, 2)
        end)

        test.it("refuses the same key for a different request", function()
            local h = fixture.board()
            assert(steps.apply(h, { create("A"), create("B") }, { key = "k" }))
            local cases = {
                { { create("A"), create("C") }, nil },
                { { create("B"), create("A") }, nil },
                { { create("A"), create("B") }, { mode = "independent" } },
                { { create("A"), create("B") }, { source = "import" } },
            }
            for i, c in ipairs(cases) do
                local extra: Map = { key = "k" }
                for k, v in pairs(c[2] or {}) do extra[k] = v end
                local _, err = steps.apply(h, c[1], extra)
                test.not_nil(err, "case " .. i)
                test.eq(err:kind(), errors.CONFLICT)
                test.eq(err:details().code, "idempotency_conflict")
            end
            test.eq(#assert(h.call("list_changes", {})).items, 2)
        end)

        test.it("scopes keys to the board and to the command kind", function()
            local h = fixture.board()
            local other = fixture.board()
            local a = assert(steps.apply(h, { create("A") }, { key = "shared" }))
            local b = assert(steps.apply(other, { create("A") }, { key = "shared" }))
            test.is_nil(b.replayed)
            test.not_nil(a.outcomes[1].item)
            local declaration = fixture.declaration(h.prefix)
            declaration.fields[#declaration.fields + 1] = { code = "extra", form = "text" }
            local schema = assert(h.call("apply_schema", { declaration = declaration, key = "shared" }))
            test.is_nil(schema.replayed)
        end)

        test.it("stores nothing for a failed or unchanged command so the key runs again", function()
            local h = fixture.board()
            local id = steps.create(h, "task", { title = "T" })
            local failed = assert(steps.apply(h, { create("N"), { op = "set", item = id, values = { assignee = { kind = "user", id = "u" } } } }, { key = "f" }))
            test.is_false(failed.applied)
            local fixed = assert(steps.apply(h, { create("N"), { op = "set", item = id, values = { title = "T2" } } }, { key = "f" }))
            test.is_nil(fixed.replayed)
            test.is_true(fixed.applied)
            local same = assert(steps.apply(h, { { op = "set", item = id, values = { title = "T2" } } }, { key = "u" }))
            test.is_nil(same.seq)
            local rerun = assert(steps.apply(h, { { op = "set", item = id, values = { title = "T3" } } }, { key = "u" }))
            test.is_nil(rerun.replayed)
            test.eq(rerun.outcomes[1].status, "applied")
        end)

        test.it("replays an independent command per group and runs what it has not stored", function()
            local h = fixture.board()
            local a = steps.create(h, "task", { title = "A" })
            local b = steps.create(h, "task", { title = "B" })
            local ops = {
                create("N"),
                { op = "set", item = a, values = { title = "A2" } },
                { op = "set", item = b, values = { assignee = { kind = "user", id = "u" } } },
            }
            local first = assert(steps.apply(h, ops, { key = "multi", mode = "independent" }))
            test.eq(first.outcomes[1].status, "applied")
            test.eq(first.outcomes[2].status, "applied")
            test.eq(first.outcomes[3].status, "invalid")
            local again = assert(steps.apply(h, ops, { key = "multi", mode = "independent" }))
            test.is_true(again.replayed)
            test.eq(again.outcomes[1].item, first.outcomes[1].item)
            test.eq(again.outcomes[2].version, 2)
            test.eq(again.outcomes[3].status, "invalid")
            test.eq(steps.version(h, a), 2)
            test.eq(#assert(h.call("list_changes", {})).items, 3)
            local _, err = steps.apply(h, { create("N"), { op = "set", item = a, values = { title = "other" } } }, { key = "multi", mode = "independent" })
            test.not_nil(err)
            test.eq(err:details().code, "idempotency_conflict")
        end)

        test.it("marks every event of the command with its external identity", function()
            local h = fixture.board()
            assert(steps.apply(h, { create("A"), create("B") }, { key = "marks" }))
            local page = assert(h.call("events", {})) :: { events: { { external_id: string? } } }
            local marked: { [string]: boolean } = {}
            for _, e in ipairs(page.events) do
                if e.external_id then marked[e.external_id :: string] = true end
            end
            test.is_true(marked["apply/marks/free"])
            test.is_true(marked["apply/marks/free/2"])
        end)

        test.it("refuses an empty or oversized key", function()
            local h = fixture.board()
            local _, e1 = steps.apply(h, { create("A") }, { key = "" })
            test.eq(e1:kind(), errors.INVALID)
            local _, e2 = steps.apply(h, { create("A") }, { key = string.rep("k", 256) })
            test.eq(e2:kind(), errors.INVALID)
        end)

        test.it("creates a board once per caller and key", function()
            local h = fixture.board()
            local again, err = h.call("create", { idempotency_key = h.create_key, title = "Fixture board", declaration = fixture.declaration(h.prefix) })
            test.is_nil(err)
            test.is_true(again.replayed)
            test.eq(again.board_id, h.id)
            local _, cerr = h.call("create", { idempotency_key = h.create_key, title = "Another title" })
            test.not_nil(cerr)
            test.eq(cerr:details().code, "idempotency_conflict")
            test.eq(#h.call("list", {}).boards, 1)
            local second = assert(h.call("create", { idempotency_key = "two", title = "Second" }))
            test.is_false(second.replayed)
            test.eq(#h.call("list", {}).boards, 2)
            local _, ambiguous = h.executor:call("app:work_call", { op = "get_schema", request = {} })
            test.eq(ambiguous:kind(), errors.CONFLICT)
            test.eq(ambiguous:details().code, "board_required")
            test.eq(#ambiguous:details().boards, 2)
        end)
    end)
end

return { run = test.run_cases(define) }
