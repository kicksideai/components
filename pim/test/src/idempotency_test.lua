-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Idempotency keys: replay, conflicts, namespaces and what is stored.
local test = require("test")
local faults = require("faults")
local fixture = require("fixture")
local database = require("database")
local types = require("types")
local retention = require("retention")
local time = require("time")
local receipt_repo = require("receipt_repo")

local function apply(h: fixture.Handle, items: { types.ApplyItem }, ns: string, key: string, extra: { [string]: unknown }?): (types.ApplyResult?, error?)
    local request: { [string]: unknown } = { items = items, idempotency = { namespace = ns, key = key } }
    for k, v in pairs(extra or {}) do request[k] = v end
    local out, err = h.call("apply", request)
    return out :: types.ApplyResult?, err
end

local function create(sku: string): types.ApplyItem
    return { product = { sku = sku }, create = { family = "generic" } }
end

local function define()
    test.describe("idempotency", function()
        test.it("lets two authorized actors use the same command key independently", function()
            local h = fixture.catalog()
            local other, other_id = fixture.user(h)
            assert(h.call("grant", { subject_id = other_id, mask = 3 }))
            local first = assert(apply(h, { create("CATALOG-A") }, "agent", "create"))
            local request = { items = { create("CATALOG-B") }, idempotency = { namespace = "agent", key = "create" } }
            local second, err = other("apply", request)
            test.is_nil(err, tostring(err))
            test.eq(assert(second).outcomes[1].outcome, "created")
            test.is_nil(second.replayed)
            test.is_true(second.seq > first.seq)
            test.eq(assert(other("apply", request)).seq, second.seq)
            test.eq(assert(apply(h, { create("CATALOG-A") }, "agent", "create")).seq, first.seq)

            local edit = { items = { { product = { sku = "CATALOG-A" }, expect_version = "any", status = "draft" } },
                idempotency = { namespace = "agent", key = "draft" } }
            test.eq(assert(h.call("apply", edit)).outcomes[1].outcome, "updated")
            local unchanged = assert(other("apply", edit))
            test.eq(unchanged.outcomes[1].outcome, "unchanged")
            test.is_nil(unchanged.replayed)
            test.is_true(assert(other("apply", edit)).replayed)
            test.eq(assert(h.call("apply", edit)).outcomes[1].outcome, "updated")
        end)

        test.it("requires current source permission for apply and proposal receipt replay", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local actor, id = fixture.user(h)
            assert(h.call("grant", { subject_id = id, mask = 3 }))
            assert(h.call("apply_schema", { declaration = { sources = {
                { id = "erp", writes = { "core", "logistics" }, principals = { id } },
            } } }))
            local apply_request = { source = "erp", idempotency = { namespace = "agent", key = "apply" },
                items = { { product = { sku = "RDG" }, expect_version = "any", status = "draft" } } }
            local proposal_request = { source = "erp", idempotency = { namespace = "agent", key = "propose" },
                items = { { product = { sku = "RDG" }, set = { { attr = "core.care", value = "Review" } } } } }
            test.eq(assert(actor("apply", apply_request)).outcomes[1].outcome, "updated")
            test.is_true(assert(actor("apply", apply_request)).replayed)
            local proposal = assert(actor("propose", proposal_request))
            test.eq(assert(actor("propose", proposal_request)).proposal_id, proposal.proposal_id)
            assert(h.call("apply_schema", { declaration = { sources = {
                { id = "erp", writes = { "core", "logistics" }, principals = { h.actor:id() } },
            } } }))
            for _, case in ipairs({ { method = "apply", request = apply_request }, { method = "propose", request = proposal_request } }) do
                local out, err = actor(case.method, case.request)
                test.is_nil(out)
                test.eq(assert(err):kind(), errors.PERMISSION_DENIED)
                test.eq(assert(err):details().code, "source_access_denied")
            end
        end)

        test.it("keys commands per namespace and refuses empty parts", function()
            local h = fixture.catalog()
            local a = assert(apply(h, { create("A") }, "ui", "k1"))
            local b = assert(apply(h, { create("B") }, "sync", "k1"))
            test.is_nil(b.replayed)
            test.eq(b.outcomes[1].outcome, "created")
            test.not_nil(select(2, apply(h, { create("C") }, "", "k")))
            test.not_nil(select(2, apply(h, { create("C") }, "ui", "")))
            test.not_nil(a.seq)
        end)

        test.it("replays the stored result after the schema moved on", function()
            local h = fixture.catalog()
            local first = assert(apply(h, { create("A") }, "ui", "k"))
            h.call("apply_schema", { declaration = { aspects = { { namespace = "marketing", attributes = { { code = "x", type = "kickside.pim.types:text" } } } } } })
            local again = assert(apply(h, { create("A") }, "ui", "k"))
            test.is_true(again.replayed)
            test.eq(again.outcomes[1].product_id, first.outcomes[1].product_id)
            test.is_true((again.as_of :: integer) >= (first.seq :: integer))
        end)

        test.it("replays a guarded command after schema edits and fingerprints its generation", function()
            local h = fixture.catalog({ bare = true })
            local generation = assert(h.call("get_schema", {})).schema_generation
            local items = { create("GUARDED") }
            local first = assert(apply(h, items, "ui", "guarded", { expected_generation = generation }))
            local current = assert(h.call("apply_schema", { declaration = { vocabularies = { { code = "extras" } } } }))
            test.eq(current.generation, generation + 1)
            local replay = assert(apply(h, items, "ui", "guarded", { expected_generation = generation }))
            test.is_true(replay.replayed)
            test.eq(replay.seq, first.seq)
            test.eq(replay.outcomes[1].product_id, first.outcomes[1].product_id)
            for _, change in ipairs({ {}, { expected_generation = current.generation } }) do
                local result, err = apply(h, items, "ui", "guarded", change)
                test.is_nil(result)
                test.eq(assert(err):kind(), errors.CONFLICT)
                test.eq(assert(err):details().code, "idempotency_conflict")
            end
        end)

        test.it("replays a matching guarded receipt published after the first lookup", function()
            local h = fixture.catalog({ bare = true })
            local generation = assert(h.call("get_schema", {})).schema_generation
            local request = { expected_generation = generation, items = { create("CONCURRENT-GUARDED") },
                idempotency = { namespace = "ui", key = "concurrent-guarded" } }
            faults.arm(h.id, "guarded_winner", { vocabularies = { { code = "concurrent_schema" } } }, request)
            local duplicate, duplicate_err = h.call("apply", request)
            local control = assert(h.call("apply", request))
            test.is_true(control.replayed, "ordinary retry must see the committed matching receipt")
            test.eq(control.outcomes[1].outcome, "created")
            local stale, stale_err = apply(h, { create("NEVER-COMMITTED") }, "ui", "never-committed", { expected_generation = generation })
            test.is_nil(stale)
            test.eq(assert(stale_err):details().code, "schema_generation_conflict")
            test.is_nil(duplicate_err, duplicate_err and tostring(duplicate_err:details().code) or "interleaved receipt error")
            test.is_true(assert(duplicate).replayed)
            test.eq(assert(duplicate).seq, control.seq)
            test.eq(assert(duplicate).outcomes[1].product_id, control.outcomes[1].product_id)
        end)

        test.it("refuses the same key for a different request shape", function()
            local h = fixture.catalog()
            fixture.boot(h)
            assert(apply(h, { create("A"), create("B") }, "ui", "k"))
            test.not_nil(select(2, apply(h, { create("A"), create("B") }, "ui", "k", { mode = "independent" })))
            test.not_nil(select(2, apply(h, { create("B"), create("A") }, "ui", "k")))
            test.not_nil(select(2, apply(h, { create("A"), create("B") }, "ui", "k", { source = "erp" })))
            local _, rel = h.call("release", { items = { { product = { sku = "RDG-moss-40" }, expect_version = 1 } },
                idempotency = { namespace = "ui", key = "k" } })
            test.not_nil(rel)
        end)

        test.it("returns an idempotency conflict when retried with another producer", function()
            local h = fixture.catalog()
            test.eq(assert(h.call("apply", { items = { create("KEYED") } })).outcomes[1].outcome, "created")
            local request: types.ApplyRequest = {
                idempotency = { namespace = "audit", key = "change" },
                origin = { type = "feed", id = "first" },
                provenance = { evidence = "counted" },
                items = { { product = { sku = "KEYED" }, expect_version = 1, status = "draft" } },
            }
            local first = assert(h.call("apply", request)) :: types.ApplyResult
            test.eq(first.outcomes[1].outcome, "updated")
            local replay = assert(h.call("apply", request)) :: types.ApplyResult
            test.is_true(replay.replayed)
            test.eq(replay.seq, first.seq)
            local function conflict()
                local outcome, err = h.call("apply", request)
                test.is_nil(outcome)
                test.eq(assert(err):kind(), errors.CONFLICT)
                test.eq(assert(err):details().code, "idempotency_conflict")
            end
            request.origin = { type = "feed", id = "different" }
            conflict()
            request.origin = { type = "feed", id = "first" }
            request.provenance = { evidence = "estimated" }
            conflict()
        end)

        test.it("keeps refusals retryable and receipts successful unchanged commands", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local failed = assert(apply(h, { create("X"), { product = { sku = "RDG" }, expect_version = 0, status = "draft" } }, "ui", "f"))
            test.is_false(failed.applied)
            local fixed = assert(apply(h, { create("X"), { product = { sku = "RDG" }, expect_version = 0, status = "draft" } }, "ui", "f"))
            test.is_nil(fixed.replayed)
            local same = assert(apply(h, { { product = { sku = "RDG" }, expect_version = 1, status = "active" } }, "ui", "u"))
            test.is_nil(same.seq)
            local rerun = assert(apply(h, { { product = { sku = "RDG" }, expect_version = 1, status = "active" } }, "ui", "u"))
            test.is_true(rerun.replayed)
        end)

        test.it("keeps fresh receipt keys reserved on replay", function()
            local h = fixture.catalog({ bare = true })
            local first = assert(apply(h, { create("ORIGINAL") }, "expiry", "event"))
            local unchanged = { { product = { sku = "ORIGINAL" }, expect_version = 1, status = "active" } }
            test.is_nil(assert(apply(h, unchanged, "expiry", "noop")).seq)
            test.is_true(assert(apply(h, { create("ORIGINAL") }, "expiry", "event")).replayed)
            test.is_true(assert(apply(h, unchanged, "expiry", "noop")).replayed)
            local reused, conflict = apply(h, { create("REUSED") }, "expiry", "event")
            test.is_nil(reused)
            test.eq(assert(conflict):details().code, "idempotency_conflict")
            test.eq(assert(h.call("get", { product = { sku = "ORIGINAL" } })).product.product_id, first.outcomes[1].product_id)
        end)

        test.it("expires keyed eventful and no-op receipts and permits both keys to be reused", function()
            local h = fixture.catalog({ bare = true })
            local first = assert(apply(h, { create("ORIGINAL") }, "expiry", "event"))
            local unchanged = { { product = { sku = "ORIGINAL" }, expect_version = 1, status = "active" } }
            test.is_nil(assert(apply(h, unchanged, "expiry", "noop")).seq)
            test.is_true(assert(apply(h, { create("ORIGINAL") }, "expiry", "event")).replayed)
            test.is_true(assert(apply(h, unchanged, "expiry", "noop")).replayed)

            local function expire(before, limit)
                return assert(database.with_tx("expire receipts", function(tx)
                    return receipt_repo.expire_orphans(tx, limit, before)
                end))
            end
            local actor = h.actor:id()
            local marker = "r:6:expiry"
            local suffix = #actor .. ":" .. actor
            local function stored(key)
                local receipt, err = database.with_db(function(ex)
                    return receipt_repo.get(ex, h.id, marker .. #key .. ":" .. key .. suffix)
                end)
                assert(not err, tostring(err))
                return receipt
            end
            local expires_at = assert(database.with_db(function(db)
                local rows = assert(db:query("SELECT expires_at FROM kickside_pim_receipt WHERE catalog_id=$1 AND marker LIKE $2",
                    { h.id, marker .. "%" }))
                test.eq(#rows, 2)
                return math.max(assert(time.parse(time.RFC3339, rows[1].expires_at)):unix(),
                    assert(time.parse(time.RFC3339, rows[2].expires_at)):unix()), nil
            end))
            test.is_false(assert(stored("event")).receipt.noop)
            test.is_true(assert(stored("noop")).receipt.noop)
            expire(retention.at(expires_at - retention.DAY), 5000)
            test.not_nil(stored("event"))
            test.not_nil(stored("noop"))
            local before = retention.at(expires_at + 1)
            test.eq(expire(before, 1), 1)
            expire(before, 5000)
            test.is_nil(stored("event"))
            test.is_nil(stored("noop"))
            local reused = assert(apply(h, unchanged, "expiry", "event"))
            test.eq(reused.outcomes[1].outcome, "unchanged")
            test.is_nil(reused.replayed)
            local created = assert(apply(h, { create("REUSED") }, "expiry", "noop"))
            test.eq(created.outcomes[1].outcome, "created")
            test.is_nil(created.replayed)
            local original = assert(h.call("get", { product = { sku = "ORIGINAL" } })) :: types.GetResult
            test.eq(original.product.product_id, first.outcomes[1].product_id)
            test.eq(original.product.version, 1)
        end)

        test.it("rejects different edit and no-op requests under the same key in either order", function()
            for _, edit_first in ipairs({ true, false }) do
                local h = fixture.catalog({ bare = true })
                assert(h.call("apply", { items = { create("ORDER") } }))
                local key = { namespace = "test", key = "edit-or-noop" }
                local edit = { items = { { product = { sku = "ORDER" }, expect_version = 1, status = "draft" } }, idempotency = key }
                local noop = { items = { { product = { sku = "ORDER" }, expect_version = 1, status = "active" } }, idempotency = key }
                if edit_first then
                    faults.arm(h.id, "receipt_peer", nil, { command = noop, conflict = true })
                    test.eq(assert(h.call("apply", edit)).outcomes[1].outcome, "updated")
                else
                    test.eq(assert(h.call("apply", noop)).outcomes[1].outcome, "unchanged")
                    local result, err = h.call("apply", edit)
                    test.is_nil(result)
                    test.eq(assert(err):details().code, "idempotency_conflict")
                end
            end
        end)

        test.it("replays the winner when a same-key creation reaches append first", function()
            local h = fixture.catalog({ bare = true })
            local request = { items = { create("TWIN") }, idempotency = { namespace = "test", key = "twin" } }
            faults.arm(h.id, "receipt_peer", nil, { command = request })
            local result = assert(h.call("apply", request))
            test.is_true(result.replayed)
            test.eq(result.outcomes[1].outcome, "created")
            test.eq(assert(h.call("get", { product = { sku = "TWIN" } })).product.product_id, result.outcomes[1].product_id)
            local events = fixture.events(h)
            test.eq(#events, 2)
            test.eq(result.seq, events[2].seq)
        end)

        test.it("recovers the committed receipt after losing the append reply before the fold", function()
            local h = fixture.catalog({ bare = true })
            local items = { create("COMMITTED-FIRST"), create("COMMITTED-LAST") }
            faults.arm(h.id, "receipt_append_reply")
            local failed, err = apply(h, items, "test", "lost-append")
            test.is_nil(failed)
            test.eq(assert(err):kind(), errors.UNAVAILABLE)
            local events = fixture.events(h)
            test.eq(#events, 3)
            test.eq(assert(h.call("resume_plugin_projection", { kind = "kickside.pim:catalog_model" })).status, "active")
            test.is_true(assert(h.call("settle", {})).done)
            local replay = assert(apply(h, items, "test", "lost-append"))
            test.is_true(replay.replayed)
            test.eq(replay.seq, events[3].seq)
            test.eq(replay.outcomes[1].product_id, events[2].body.product_id)
            test.eq(replay.outcomes[2].product_id, events[3].body.product_id)
            test.eq(#fixture.events(h), 3)
        end)

        test.it("finalizes the idempotency receipt immediately on projection_behind and replays cleanly", function()
            local h = fixture.catalog({ bare = true })
            local items = { create("PENDING-RECEIPT-A"), create("PENDING-RECEIPT-B") }
            faults.arm(h.id, "pause_on_append_cover")
            local first, err = apply(h, items, "test", "pending-receipt")
            test.is_nil(err, tostring(err))
            test.not_nil(first)
            test.is_true(assert(first).applied)
            test.is_true(first.projection_pending)
            test.not_nil(first.seq)
            test.not_nil(first.token)
            test.eq(first.outcomes[1].outcome, "created")
            test.eq(first.outcomes[2].outcome, "created")

            -- While the projection is still paused, the stored receipt must already be finalized (not an uncommitted event_count=0 placeholder).
            local actor = h.actor:id()
            local marker = "r:4:test15:pending-receipt" .. #actor .. ":" .. actor
            local stored, read_err = database.with_db(function(ex)
                return receipt_repo.get(ex, h.id, marker)
            end)
            test.is_nil(read_err, tostring(read_err))
            test.not_nil(stored)
            test.eq(assert(stored).first_seq, (first.seq :: integer) - 1)
            test.eq(stored.receipt.event_count, 2)
            test.is_false(stored.receipt.noop)
            test.eq((stored.receipt.result :: types.ApplyResult).outcomes[1].product_id, first.outcomes[1].product_id)
            test.eq((stored.receipt.result :: types.ApplyResult).outcomes[2].product_id, first.outcomes[2].product_id)
            test.is_nil((stored.receipt.result :: { [string]: unknown }).projection_pending)

            -- Same-payload replay while the projection is still paused hits the finalized receipt and returns retryable projection_behind without appending duplicate events.
            faults.arm(h.id, "await_pending")
            local paused_replay, paused_err = apply(h, items, "test", "pending-receipt")
            test.is_nil(paused_replay)
            test.eq(assert(paused_err):kind(), errors.UNAVAILABLE)
            test.eq(paused_err:retryable(), true)
            test.eq(paused_err:details().code, "projection_behind")
            test.eq(#fixture.events(h), 3)

            -- Reusing the same idempotency key for a different payload conflicts on request_hash before waiting on the projection.
            local conflict_out, conflict_err = apply(h, { create("DIFFERENT") }, "test", "pending-receipt")
            test.is_nil(conflict_out)
            test.eq(assert(conflict_err):kind(), errors.CONFLICT)
            test.eq(conflict_err:details().code, "idempotency_conflict")

            -- Resume projection, let fold settle cleanly over the already-finalized receipt, and replay.
            test.eq(assert(h.call("resume_plugin_projection", { kind = "kickside.pim:catalog_model" })).status, "active")
            test.is_true(assert(h.call("settle", {})).done)
            local replay, replay_err = apply(h, items, "test", "pending-receipt")
            test.is_nil(replay_err, tostring(replay_err))
            test.is_true(assert(replay).replayed)
            test.eq(replay.seq, first.seq)
            test.is_nil((replay :: { [string]: unknown }).projection_pending)
            test.eq(replay.outcomes[1].product_id, first.outcomes[1].product_id)
            test.eq(replay.outcomes[2].product_id, first.outcomes[2].product_id)
            test.eq(#fixture.events(h), 3)
        end)

        test.it("replays a receipt for five hundred unchanged items without appending", function()
            local h = fixture.catalog({ bare = true })
            local created = assert(h.call("apply", { items = { create("NOOP") } }))
            local items = {}
            for i = 1, 500 do
                items[i] = { product = { sku = "NOOP" }, expect_version = 1, status = "active" }
            end
            local first = assert(apply(h, items, "test", "large-noop"))
            local replay = assert(apply(h, items, "test", "large-noop"))
            test.is_nil(first.seq)
            test.is_nil(replay.seq)
            test.is_true(replay.replayed)
            test.eq(#replay.outcomes, 500)
            for _, outcome in ipairs(replay.outcomes) do test.eq(outcome.outcome, "unchanged") end
            local events = fixture.events(h)
            test.eq(#events, 2)
            test.eq(events[2].seq, created.seq)
        end)

        test.it("replays independent failures and marks every event of the command", function()
            local h = fixture.catalog()
            local first = assert(apply(h, { create("A"), create("A"), create("B") }, "ui", "multi", { mode = "independent" }))
            test.eq(first.outcomes[2].outcome, "conflict")
            local again = assert(apply(h, { create("A"), create("A"), create("B") }, "ui", "multi", { mode = "independent" }))
            test.is_true(again.replayed)
            test.eq(again.outcomes[2].outcome, "conflict")
            test.eq(#((again.outcomes[2].findings :: { types.Finding })), 1)
            local page = h.call("events", {}) :: { events: { { external_id: string? } } }
            local marked: { [string]: boolean } = {}
            for _, e in ipairs(page.events) do if e.external_id then marked[e.external_id :: string] = true end end
            local actor = h.actor:id()
            local marker = "r:2:ui5:multi" .. #actor .. ":" .. actor
            test.is_true(marked[marker])
            test.is_true(marked["e:" .. #marker .. ":" .. marker .. ":2"])
        end)

        test.it("replays schema applies and withdrawals", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local decl = { aspects = { { namespace = "marketing", attributes = { { code = "x", type = "kickside.pim.types:text" } } } } }
            local s1 = h.call("apply_schema", { declaration = decl, idempotency = { namespace = "admin", key = "s" } }) :: types.SchemaResult
            local s2 = h.call("apply_schema", { declaration = decl, idempotency = { namespace = "admin", key = "s" } }) :: types.SchemaResult
            test.is_true(s2.replayed)
            test.eq(s2.generation, s1.generation)
            local _, cerr = h.call("apply_schema", { declaration = { aspects = { { namespace = "marketing", attributes = {
                { code = "y", type = "kickside.pim.types:text" } } } } }, idempotency = { namespace = "admin", key = "s" } })
            test.not_nil(cerr)
            h.call("release", { items = { { product = { sku = "RDG-moss-40" }, expect_version = 1, channels = { "web" } } } })
            local w1 = h.call("withdraw", { items = { { product = { sku = "RDG-moss-40" } } }, idempotency = { namespace = "ui", key = "w" } }) :: types.ApplyResult
            local w2 = h.call("withdraw", { items = { { product = { sku = "RDG-moss-40" } } }, idempotency = { namespace = "ui", key = "w" } }) :: types.ApplyResult
            test.is_true(w2.replayed)
            test.eq(w2.outcomes[1].outcome, w1.outcomes[1].outcome)
        end)
    end)
    test.describe("idempotency", function()
        test.it("keeps distinct idempotency tuples and event ordinals separate", function()
            local h = fixture.catalog()
            local function apply(namespace, key, sku, second)
                local items = { { product = { sku = sku }, create = {} } }
                if second then items[2] = { product = { sku = second }, create = {} } end
                return h.call("apply", { idempotency = { namespace = namespace, key = key }, items = items })
            end
            local first, err = apply("a/b", "c", "one", "two")
            test.is_nil(err)
            local other, oerr = apply("a", "b/c", "three")
            test.is_nil(oerr)
            test.eq(other.outcomes[1].outcome, "created")
            local ordinal, ierr = apply("a/b", "c/2", "four")
            test.is_nil(ierr)
            test.eq(ordinal.outcomes[1].outcome, "created")
            local replay, rerr = apply("a/b", "c", "one", "two")
            test.is_nil(rerr)
            test.eq(replay.seq, first.seq)
            test.is_true(replay.replayed)
        end)
    end)

end

return { run = test.run_cases(define) }
