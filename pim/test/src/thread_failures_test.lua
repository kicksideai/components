-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")
local catalog_fixture = require("catalog_fixture")
local identity = require("identity")
local faults = require("faults")
local test = require("test")
local channel = require("channel")
local funcs = require("funcs")
local process = require("process")
local time = require("time")

local function define()
    test.describe("committed event waits", function()
        test.it("returns an event committed before the thread subscription", function()
            local h = fixture.catalog()
            local hub = process.registry.lookup("user." .. h.actor:id())
            test.is_nil(hub)
            local result = assert(h.call("apply", { items = {
                { product = { sku = "COMMITTED" }, create = {} },
            } }))
            test.eq(result.outcomes[1].outcome, "created")
            local events = assert(h.call("events", {})).events
            local event = events[#events]
            test.eq(event.seq, result.seq)
            local committed = fixture.watch_thread(h, assert(event.subject), 0)
            test.eq(committed(), event.seq)
        end)
    end)

    test.describe("Threads failures through catalog commands", function()
        test.it("returns the append refusal and leaves the idempotent command retryable", function()
            local h = fixture.catalog()
            faults.arm(h.id, "append")
            local request = { idempotency = { namespace = "test", key = "append-fault" }, items = { { product = { sku = "RETRY" }, create = {} } } }
            local result, err = h.call("apply", request)
            test.is_nil(result)
            test.eq(assert(err):kind(), errors.UNAVAILABLE)
            test.eq(err:details().code, "append_failed")

            local product, read_err = h.call("get", { product = { sku = "RETRY" } })
            test.is_nil(product)
            test.eq(assert(read_err):kind(), errors.NOT_FOUND)
            local committed = assert(h.call("apply", request))
            test.eq(committed.outcomes[1].outcome, "created")
            test.eq(assert(h.call("apply", request)).seq, committed.seq)
        end)

        test.it("refuses to adopt a catalog registered without PIM creation provenance", function()
            local h = fixture.catalog({ bare = true })
            catalog_fixture.delete(h)
            local registered = assert(h.call("register_component", {
                component_id = h.id,
                impl_id = "kickside.pim.binding:catalog",
                meta = { title = "Fixture catalog" },
            }))
            test.is_true(registered.success, tostring(registered.error))
            local created, err = h.call("create", { idempotency_key = "fixture", title = "Fixture catalog" })
            test.is_nil(created)
            test.eq(assert(err):kind(), errors.CONFLICT)
            test.eq(err:details().code, "idempotency_conflict")
        end)

        test.it("returns committed projection_pending on post-append cover timeout and replays cleanly", function()
            local h = fixture.catalog()
            faults.arm(h.id, "acknowledgement")
            local request = {
                idempotency = { namespace = "test", key = "projection-replay" },
                items = { { product = { sku = "ACK" }, create = {} } },
            }
            local result, err = h.call("apply", request)
            test.is_nil(err, tostring(err))
            test.not_nil(result)
            test.is_true(result.applied)
            test.is_true(result.projection_pending)
            test.not_nil(result.seq)
            test.not_nil(result.token)
            test.eq(result.outcomes[1].outcome, "created")
            local replay = assert(h.call("apply", request))
            test.is_true(replay.replayed)
            test.eq(replay.seq, result.seq)
            test.eq(replay.outcomes[1].outcome, "created")
            local product = assert(h.call("get", { product = { sku = "ACK" }, token = result.token })).product
            test.eq(product.version, 1)
            test.eq(product.product_id, replay.outcomes[1].product_id)
        end)

        test.it("accepts command_deadline_ms up to 60000 in catalog policy", function()
            local h = fixture.catalog()
            local ok, err = h.call("apply_schema", { declaration = { policy = { command_deadline_ms = 60000 } } })
            test.is_nil(err, tostring(err))
            test.not_nil(ok)
            local bad, over_err = h.call("apply_schema", { declaration = { policy = { command_deadline_ms = 60001 } } })
            test.is_nil(bad)
            test.eq(assert(over_err):kind(), errors.INVALID)
        end)

        test.it("returns the retryable append contention when the append takes longer than the command deadline", function()
            local h = fixture.catalog()
            local deadline_ms = 2000
            assert(h.call("apply_schema", { declaration = { policy = { command_deadline_ms = deadline_ms } } }))
            faults.arm(h.id, "contention", nil, { duration = tostring(deadline_ms) .. "ms" })
            local request = { items = { { product = { sku = "BUSY" }, create = {} } } }
            local result, err = h.call("apply", request)
            test.is_nil(faults.take(h.id, { contention = true }), "the command reached the contested append")
            test.is_nil(result)
            test.eq(assert(err):kind(), errors.CONFLICT)
            test.eq(err:details().code, "catalog_contention")
            test.eq(err:details().reason, "head_mismatch")
            test.is_true(err:retryable())
            local _, missing = h.call("get", { product = { sku = "BUSY" } })
            test.eq(assert(missing):kind(), errors.NOT_FOUND)
            test.eq(assert(h.call("apply", request)).outcomes[1].outcome, "created")
        end)

        test.it("returns a public metadata refusal from the post-commit hook", function()
            local result, err = funcs.call("kickside.pim.binding:projection_committed", {})
            test.is_nil(result)
            test.eq(assert(err):kind(), errors.INVALID)
            test.eq(err:details().code, "catalog_id_required")
        end)

        test.it("acknowledges a committed product when its metadata notification is refused", function()
            local h = fixture.catalog()
            local topic = "meta_refused:" .. h.id
            local publication = assert(process.listen(topic))
            faults.arm(h.id, "meta_refused", nil, { pid = tostring(process.pid()), topic = topic })
            local written = assert(h.call("apply", { items = { { product = { sku = "META" }, create = {} } } }))
            local observed = channel.select({ publication:case_receive(), time.after("10s"):case_receive() })
            process.unlisten(publication)
            test.eq(observed.channel, publication, "realtime refused the committed metadata notification")
            test.eq(written.outcomes[1].outcome, "created")
            test.eq(assert(h.call("get", { product = { sku = "META" } })).product.product_id, written.outcomes[1].product_id)
            test.eq(tonumber(assert(h.call("component_meta", {})).product_count), 1)
        end)

        test.it("keeps a registered catalog unusable until the same create finishes its initial Threads setup", function()
            local h = fixture.catalog({ bare = true })
            local key = "interrupted"
            local id = assert(identity.catalog_id(h.actor:id(), key))
            faults.arm(id, "ensure")
            local created, err = h.call("create", { idempotency_key = key })
            test.is_nil(created)
            test.eq(assert(err):kind(), errors.UNAVAILABLE)
            test.eq(err:details().code, "thread_ensure_failed")

            local function call(op, request)
                return h.executor:call("app:pim_call", { op = op, catalog_id = id, request = request })
            end
            for _, op in ipairs({ "get_catalog", "get_schema", "apply_schema" }) do
                local result, unavailable = call(op, op == "apply_schema" and { declaration = {} } or {})
                test.is_nil(result, op)
                test.eq(assert(unavailable):details().code, "catalog_not_initialized", op)
            end
            local repeated = assert(h.call("create", { idempotency_key = key }))
            test.eq(repeated.catalog_id, id)
            test.eq(repeated.generation, 1)
            test.not_nil(assert(call("get_schema", {})))
            test.is_true(assert(call("delete_component", {})).success)
        end)

        test.it("keeps the caller's other catalogs usable beside unfinished ones", function()
            local h = fixture.catalog({ bare = true })
            local function call(op, catalog_id)
                return h.executor:call("app:pim_call", { op = op, catalog_id = catalog_id, request = {} })
            end
            local ids = {}
            for i = 1, 3 do
                local key = "unfinished-" .. i
                local id = assert(identity.catalog_id(h.actor:id(), key))
                faults.arm(id, "ensure")
                local created, err = h.call("create", { idempotency_key = key, title = "Shoes" })
                test.is_nil(created)
                test.eq(assert(err):details().code, "thread_ensure_failed")
                ids[i] = id
            end

            local listed, list_err = call("list")
            test.is_nil(list_err, tostring(list_err))
            test.eq(#listed.catalogs, 1)
            test.eq(listed.catalogs[1].catalog_id, h.id)
            local schema, schema_err = call("get_schema")
            test.is_nil(schema_err, tostring(schema_err))
            test.eq(schema.schema_generation, 1)

            local fresh = assert(h.call("create", { idempotency_key = "again", title = "Shoes" }))
            test.is_false(fresh.replayed)
            local finished = assert(h.call("create", { idempotency_key = "unfinished-1", title = "Shoes" }))
            test.eq(finished.catalog_id, ids[1])
            test.eq(#assert(call("list")).catalogs, 3)

            test.is_true(assert(call("delete_component", ids[2])).success)
            test.eq(#assert(call("list")).catalogs, 3)
        end)

        test.it("answers a repeated create as still being prepared while the projection is behind", function()
            local h = fixture.catalog({ bare = true })
            local key = "lagging"
            local id = assert(identity.catalog_id(h.actor:id(), key))
            faults.arm(id, "receipt_append_reply")
            local created, err = h.call("create", { idempotency_key = key })
            test.is_nil(created)
            test.is_true(assert(err):retryable(), tostring(err))
            local repeated, repeated_err = h.call("create", { idempotency_key = key })
            test.is_nil(repeated)
            test.is_true(assert(repeated_err):details().code ~= "catalog_not_initialized", tostring(repeated_err))
            test.is_true(repeated_err:retryable(), tostring(repeated_err))

            assert(h.executor:call("app:pim_call", { op = "resume_plugin_projection", catalog_id = id,
                request = { kind = "kickside.pim:catalog_model" } }))
            local finished = assert(fixture.settled(function(): (unknown, error?)
                return h.call("create", { idempotency_key = key })
            end))
            test.eq(finished.catalog_id, id)
            test.is_true(finished.replayed)
        end)
    end)
end

return { run = test.run_cases(define) }
