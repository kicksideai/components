-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Commands that reach Core together either commit independently or report contention.
local test = require("test")
local fixture = require("fixture")
local steps = require("steps")
local database = require("database")
local time = require("time")
local channel = require("channel")
local types = require("types")
local faults = require("faults")
local process = require("process")
local funcs = require("funcs")

type Map = { [string]: unknown }

-- together runs requests of op concurrently and returns each result and error.
local function together(h: fixture.Handle, calls: { { unknown } }): { { out: Map?, err: error? } }
    local pending: { unknown } = {}
    for i, c in ipairs(calls) do
        local cmd, err = h.async(c[1] :: string, c[2])
        assert(not err, tostring(err))
        pending[i] = cmd
    end
    local results: { { out: Map?, err: error? } } = {}
    for i, cmd in ipairs(pending) do
        local deadline = time.after("60s")
        local selected = channel.select({ cmd:response():case_receive(), deadline:case_receive() })
        assert(selected.channel ~= deadline, "command timed out")
        local payload, err = cmd:result()
        if err then
            results[i] = { err = err }
        else
            results[i] = { out = payload:data() :: Map }
        end
    end
    return results
end

local function apply_item(item: Map): { unknown }
    return { "apply", { items = { item } } }
end

local function across_append(h: fixture.Handle, first: { unknown }, second: { unknown }, checking: string?): ({ out: Map?, err: error? }, Map?, error?)
    local mode = checking and "pause_release_check" or "pause_append"
    local address = checking or h.id
    local topic = mode .. ":" .. address
    local paused = assert(process.listen(topic))
    faults.track_appends(h.id, nil, checking and "kickside.pim.events:product.changed" or nil)
    faults.arm(address, mode, nil, { pid = tostring(process.pid()), topic = topic })
    local pending = assert(h.async(first[1] :: string, first[2]))
    local timeout = time.after("10s")
    local response = pending:response()
    local signal = channel.select({ paused:case_receive(), response:case_receive(), timeout:case_receive() })
    if signal.channel == response then
        local _, err = pending:result()
        error("first command returned before append: " .. tostring(err))
    end
    assert(signal.channel == paused, "first command did not reach append")
    local out, err = h.call(second[1] :: string, second[2])
    assert(process.send(signal.value, topic, true))
    process.unlisten(paused)
    local deadline = time.after("60s")
    local finished = channel.select({ pending:response():case_receive(), deadline:case_receive() })
    assert(finished.channel ~= deadline, "command timed out")
    local payload, first_err = pending:result()
    return { out = payload and payload:data() :: Map, err = first_err }, out, err
end

local function contention(loser: { out: Map?, err: error? })
    test.is_nil(loser.out)
    local err = assert(loser.err)
    test.eq(err:kind(), errors.CONFLICT)
    test.eq(err:details().code, "catalog_contention")
    test.is_true(err:retryable())
end

local function claim(h: fixture.Handle, first: { unknown }, second: { unknown }, success: string)
    local loser, winner, err = across_append(h, first, second)
    test.is_nil(err)
    test.eq(winner.outcomes[1].outcome, success)
    contention(loser)
    test.eq(faults.append_count(h.id), 2)
    local fresh = assert(h.call(first[1] :: string, first[2]))
    test.eq(fresh.outcomes[1].outcome, "conflict")
    test.eq(faults.append_count(h.id), 2)
end

local function weigh(sku: string, version: integer | string, value: number, key: string?): { unknown }
    return { "apply", { items = { { product = { sku = sku }, expect_version = version,
        set = { { attr = "logistics.net_weight", value = value } } } },
        idempotency = key and { namespace = "race", key = key } or nil } }
end

local function concurrent_creates(h: fixture.Handle, calls: { { unknown } })
    local results = together(h, calls)
    local function finish_rebuild()
        if steps.query(h, { limit = 1 }).rebuilding then steps.rebuilt(h) end
    end
    finish_rebuild()
    for i, result in ipairs(results) do
        if result.err then
            contention(result)
            local call = calls[i]
            local out, err = h.call(call[1] :: string, call[2])
            test.is_nil(err)
            test.not_nil(out)
            if call[1] == "apply_schema" then finish_rebuild() end
        else
            test.not_nil(result.out)
        end
    end
end

local function define()
    test.describe("product append guards", function()
        test.it("commits disjoint keyed edits once each", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local family = steps.copy(fixture.DECLARATION.families[1]) :: types.FamilyDecl
            family.checks = { { check = "app:weight_check", reads = { "logistics.net_weight" }, enforce = "write", config = { max = 10 } } }
            assert(h.call("apply_schema", { declaration = { plugins = { { use = "app:seam_fixture" } }, families = { family } } }))
            local first = assert(steps.get(h, "RDG-moss-40")).product
            local a, b = first.version, steps.version(h, "RDG-moss-41")
            local paused, winner, err = across_append(h, weigh(first.sku, a, 2, "first"), weigh("RDG-moss-41", b, 3, "second"), first.product_id)
            test.is_nil(err)
            test.is_nil(paused.err)
            test.eq(winner.outcomes[1].version, b + 1)
            test.eq(paused.out.outcomes[1].version, a + 1)
            test.eq(faults.append_count(h.id), 2)
        end)

        test.it("fences every release against the ancestor version it used", function()
            local h = fixture.catalog()
            local family = steps.copy(fixture.DECLARATION.families[1]) :: types.FamilyDecl
            family.checks = { { check = "app:weight_check", reads = { "logistics.net_weight" }, cost = "release", config = { max = 2 } } }
            assert(h.call("apply_schema", { declaration = { plugins = { { use = "app:seam_fixture" } }, families = { family } } }))
            steps.rebuilt(h)
            fixture.boot(h)
            local first = assert(steps.get(h, "RDG-moss-40")).product
            local next_version = steps.version(h, "RDG-moss-41")
            local root = assert(steps.get(h, "RDG")).product
            local at_check = faults.hold(first.product_id, "pause_release_check")
            local releasing = assert(h.async("release", { items = {
                { product = { id = first.product_id }, expect_version = first.version, channels = { "web" } },
                { product = { sku = "RDG-moss-41" }, expect_version = next_version, channels = { "web" } },
            } }))
            local finish_check = at_check()
            local edited = steps.set(h, "RDG", "core.name", "Revised hiking boot", { locale = "en" })
            finish_check()
            test.eq(edited.version, root.version + 1)
            local done = releasing:response()
            local selected = channel.select({ done:case_receive(), time.after("10s"):case_receive() })
            test.eq(selected.channel, done)
            local result, err = releasing:result()
            contention({ out = result, err = err })
            test.eq(err:details().subject, "p:" .. root.product_id)
            test.eq(#assert(h.call("pull", { config = { channel = "web" } })).items, 0)
        end)

        for _, count in ipairs({ 64, 65 }) do
            test.it("uses Core's expectation limit for " .. count .. " product edits", function()
                local h = fixture.catalog({ bare = true })
                local creates, edits = {}, {}
                for n = 1, count + 1 do
                    local sku = "LIMIT-" .. n
                    creates[n] = { product = { sku = sku }, create = {} }
                    if n <= count then edits[n] = { product = { sku = sku }, expect_version = 1, status = "draft" } end
                end
                test.is_true(assert(h.call("apply", { items = creates })).applied)
                local other = apply_item({ product = { sku = "LIMIT-" .. (count + 1) }, expect_version = 1, status = "draft" })
                local paused, winner, err = across_append(h, { "apply", { items = edits, mode = "independent" } }, other)
                test.is_nil(err)
                test.is_true(winner.applied)
                test.eq(faults.append_count(h.id), 2)
                if count == 64 then
                    test.is_nil(paused.err)
                    test.is_true(paused.out.applied)
                    test.eq(#paused.out.outcomes, count)
                    test.eq(steps.version(h, "LIMIT-1"), 2)
                else
                    contention(paused)
                    test.eq(steps.version(h, "LIMIT-1"), 1)
                end
            end)
        end

        test.it("commits on the first append during a rebuild, checks and purge", function()
            local h = fixture.catalog()
            local family = steps.copy(fixture.DECLARATION.families[1]) :: types.FamilyDecl
            family.checks = { { check = "app:weight_check", reads = { "logistics.net_weight" }, config = { max = 2 } } }
            assert(h.call("apply_schema", { declaration = { plugins = { { use = "app:seam_fixture" } }, families = { family } } }))
            fixture.boot(h)
            steps.rebuilt(h)
            steps.checked(h)
            local first = steps.one(h, { product = { sku = "FOREGROUND" }, create = {} })
            local trash = steps.one(h, { product = { sku = "TRASH-CHECK" }, create = {} })
            test.eq(steps.one(h, { product = { id = trash.product_id }, expect_version = 1, delete = true }).outcome, "updated")
            local version = first.version
            local function edit_during(status: string, publish: () -> ())
                faults.track_appends(h.id, "p:" .. first.product_id)
                local at_edit = faults.hold(h.id, "pause_append")
                local editing = assert(h.async("apply", { idempotency = { namespace = "race", key = status }, items = { {
                    product = { id = first.product_id }, expect_version = version, status = status,
                } } }))
                local finish_edit = at_edit()
                publish()
                finish_edit()
                local done = editing:response()
                local selected = channel.select({ done:case_receive(), time.after("10s"):case_receive() })
                test.eq(selected.channel, done)
                local payload, err = editing:result()
                test.is_nil(err)
                version = version + 1
                test.eq(assert(payload):data().outcomes[1].version, version)
                test.eq(faults.append_count(h.id), 1)
            end

            local at_rebuild = faults.hold(h.id, "pause_rebuild", true)
            assert(h.call("apply_schema", { declaration = { aspects = { { namespace = "core", attributes = {
                { code = "care", type = "kickside.pim.types:text", default = "Wipe.", index = "key" },
            } } } } }))
            edit_during("draft", at_rebuild())
            steps.rebuilt(h)
            steps.checked(h)

            local at_check = faults.hold(h.id, "pause_check", true)
            test.eq(steps.set(h, "RDG", "core.care", "Check the descendants.").outcome, "updated")
            edit_during("active", at_check())
            steps.checked(h)

            local at_purge = faults.hold(h.id, "pause_purge", true)
            local sweeping = assert(funcs.new():async("app:retention_pass", { now = time.now():unix() + 2 * 86400,
                policy = { trash_days = 1, maintenance_catalogs = 1 }, cursor = {
                    catalog_id = h.id, inclusive = 1, product_after = "",
                } }))
            edit_during("archived", at_purge())
            local done = sweeping:response()
            local selected = channel.select({ done:case_receive(), time.after("10s"):case_receive() })
            test.eq(selected.channel, done)
            assert(sweeping:result())
            test.eq(steps.version(h, "FOREGROUND"), first.version + 3)
        end)

        test.it("returns a typed conflict for a stale edit at the append", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local product = assert(steps.get(h, "RDG-moss-40")).product
            local paused, winner, err = across_append(h, weigh(product.sku, product.version, 2, "first"), weigh(product.sku, product.version, 3, "second"))
            test.is_nil(err)
            test.eq(winner.outcomes[1].version, product.version + 1)
            test.is_nil(paused.out)
            local conflict = assert(paused.err)
            test.eq(conflict:kind(), errors.CONFLICT)
            test.is_false(conflict:retryable())
            local details = conflict:details()
            test.eq(details.code, "version_conflict")
            test.eq(details.product_id, product.product_id)
            test.eq(details.expected_version, product.version)
            test.eq(details.current_version, product.version + 1)
            test.eq(faults.append_count(h.id), 2)
        end)
        for _, mode in ipairs({ "any", "upsert", "sequence" }) do
            test.it("makes a lost product guard retryable for " .. mode, function()
                local h = fixture.catalog()
                fixture.boot(h)
                if mode == "sequence" then
                    assert(h.call("apply_schema", { declaration = { sources = {
                        { id = "race", ordering = "sequence", writes = { "logistics" } },
                    } } }))
                end
                local product = assert(steps.get(h, "RDG-moss-40")).product
                local edit = { product = { sku = product.sku }, expect_version = "any",
                    set = { { attr = "logistics.net_weight", value = 2 } } }
                if mode == "upsert" then
                    edit.create, edit.upsert, edit.expect_version = {}, true, nil
                elseif mode == "sequence" then
                    edit.seq, edit.expect_version = 1, nil
                end
                local request = { items = { edit }, source = mode == "sequence" and "race" or nil }
                local loser, winner, err = across_append(h, { "apply", request }, weigh(product.sku, product.version, 3))
                test.is_nil(err)
                test.eq(winner.outcomes[1].version, product.version + 1)
                contention(loser)
                test.eq(assert(loser.err):details().subject, "p:" .. product.product_id)
                test.eq(faults.append_count(h.id), 2)
                test.eq(assert(h.call("apply", request)).outcomes[1].version, product.version + 2)
            end)
        end
    end)
    test.describe("structural append guards", function()
        for _, delete_first in ipairs({ false, true }) do
            test.it("serializes a parent deletion and child creation, delete wins: " .. tostring(delete_first), function()
                local h = fixture.catalog()
                local parent = steps.one(h, { product = { sku = "PARENT" }, create = { family = "footwear" } })
                local delete = apply_item({ product = { id = parent.product_id }, expect_version = parent.version, delete = true })
                local create = apply_item({ product = { sku = "CHILD" }, create = { parent = { id = parent.product_id } },
                    set = { { attr = "core.color", value = { ref = { "term", "colors:moss" } } } } })
                local paused, winner, err = across_append(h, delete_first and create or delete, delete_first and delete or create)
                test.is_nil(err)
                test.is_true(winner.applied)
                test.is_nil(paused.out)
                test.eq(assert(paused.err):details().code, "catalog_contention")
                test.is_true(paused.err:retryable())
                test.eq(faults.append_count(h.id), 2)
                if delete_first then
                    test.is_nil(steps.get(h, "CHILD"))
                else
                    test.not_nil(assert(steps.get(h, "CHILD")).product)
                    test.not_nil(assert(steps.get(h, "PARENT")).product)
                end
            end)
        end

        for _, schema_first in ipairs({ false, true }) do
            test.it("serializes a destructive schema change and family occupancy, schema wins: " .. tostring(schema_first), function()
                local h = fixture.catalog()
                assert(h.call("apply_schema", { declaration = { families = { { code = "solo", aspects = { "core" } } } } }))
                local schema = { "apply_schema", { declaration = { remove = { families = { "solo" } } } } }
                local create = apply_item({ product = { sku = "OCCUPIED" }, create = { family = "solo" } })
                local paused, winner, err = across_append(h, schema_first and create or schema, schema_first and schema or create)
                test.is_nil(err)
                contention(paused)
                test.eq(faults.append_count(h.id), 2)
                if schema_first then
                    test.eq(winner.generation, 3)
                    test.is_nil(steps.get(h, "OCCUPIED"))
                else
                    test.is_true(winner.applied)
                    test.not_nil(assert(steps.get(h, "OCCUPIED")).product)
                end
            end)
        end

        test.it("keeps a draft reference safe when its term retires first", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local apply = apply_item({ product = { sku = "RDG" }, expect_version = steps.version(h, "RDG"),
                set = { { attr = "core.category", value = { ref = { "term", "categories:spare" } } } } })
            assert(steps.one(h, { term = { vocabulary = "categories", code = "spare" } }).outcome == "created")
            local retire = apply_item({ term = { vocabulary = "categories", code = "spare" }, retired = true })
            local paused, winner, err = across_append(h, apply, retire)
            test.is_nil(err)
            test.is_true(winner.applied)
            test.is_nil(paused.out)
            test.eq(assert(paused.err):details().code, "catalog_contention")
            test.eq(faults.append_count(h.id), 2)
        end)
    end)

    test.describe("conflicting commands", function()
        test.it("creates a sku once when two commands race", function()
            local h = fixture.catalog()
            local create = apply_item({ product = { sku = "RACE" }, create = {} })
            claim(h, create, create, "created")
            test.eq(assert(steps.get(h, "RACE")).product.version, 1)
        end)

        test.it("lets one of two unique edits at one version win", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local v = steps.version(h, "RDG-moss-40")
            claim(h,
                apply_item({ product = { sku = "RDG-moss-40" }, expect_version = v, set = { { attr = "core.gtin", value = "race-a" } } }),
                apply_item({ product = { sku = "RDG-moss-40" }, expect_version = v, set = { { attr = "core.gtin", value = "race-b" } } }),
                "updated")
            test.eq(steps.version(h, "RDG-moss-40"), v + 1)
        end)

        test.it("gives a unique value to one of two claimants", function()
            local h = fixture.catalog()
            fixture.boot(h)
            claim(h,
                apply_item({ product = { sku = "RDG-moss-40" }, expect_version = "any", set = { { attr = "core.gtin", value = "only-one" } } }),
                apply_item({ product = { sku = "RDG-moss-41" }, expect_version = "any", set = { { attr = "core.gtin", value = "only-one" } } }),
                "updated")
            test.eq(#h.call("query", { where = { field = "core.gtin", op = "eq", value = "only-one" } }).items, 1)
        end)

        test.it("gives a sibling axis slot to one of two claimants", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local function child(sku: string): { unknown }
                return apply_item({ product = { sku = sku }, create = { parent = { sku = "RDG-moss" } }, set = { { attr = "core.size", value = 88 } } })
            end
            claim(h, child("A88"), child("B88"), "created")
            test.not_nil(assert(steps.get(h, "B88")).product)
            test.is_nil(steps.get(h, "A88"))
        end)

        test.it("replays the original receipt for an identical keyed edit at append", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local sku = "RDG-moss-40"
            local version = steps.version(h, sku)
            local edit = weigh(sku, version, 2, "same")
            local twin, winner, err = across_append(h, edit, edit)
            test.is_nil(err)
            test.is_nil(twin.err)
            test.is_true(twin.out.replayed)
            test.eq(twin.out.seq, winner.seq)
            test.eq(twin.out.outcomes[1].version, version + 1)
            test.eq(steps.version(h, sku), version + 1)
            test.eq(faults.append_count(h.id), 2)
        end)

        test.it("refuses a different payload while a keyed edit is pending", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local a, b = steps.version(h, "RDG-moss-40"), steps.version(h, "RDG-moss-41")
            local first, other, err = across_append(h, weigh("RDG-moss-40", a, 2, "same"), weigh("RDG-moss-41", b, 3, "same"))
            test.is_nil(other)
            test.eq(assert(err):kind(), errors.CONFLICT)
            test.eq(err:details().code, "idempotency_conflict")
            test.is_nil(first.err)
            test.eq(first.out.outcomes[1].version, a + 1)
            test.eq(steps.version(h, "RDG-moss-41"), b)
            test.eq(faults.append_count(h.id), 1)
        end)

        test.it("holds a key to its payload after a refused append", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local sku = "RDG-moss-40"
            local version = steps.version(h, sku)
            local original = weigh(sku, version, 2, "refused")[2]
            faults.arm(h.id, "conflict")
            local out, err = h.call("apply", original)
            contention({ out = out, err = err })
            local changed, reuse_err = h.call("apply", weigh(sku, version, 3, "refused")[2])
            test.is_nil(changed)
            test.eq(assert(reuse_err):details().code, "idempotency_conflict")
            test.eq(assert(h.call("apply", original)).outcomes[1].version, version + 1)
        end)

        test.it("applies an idempotent command once when its key races itself", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local request = { idempotency = { namespace = "race", key = "k" },
                items = { { product = { sku = "RDG-moss-40" }, expect_version = "any", set = { { attr = "core.gtin", value = "once" } } } } }
            local before = steps.version(h, "RDG-moss-40")
            local results = together(h, { { "apply", request }, { "apply", request }, { "apply", request } })
            for _, r in ipairs(results) do
                test.is_nil(r.err)
                test.eq(((r.out :: Map).outcomes :: { types.Outcome })[1].outcome, "updated")
            end
            test.eq(steps.version(h, "RDG-moss-40"), before + 1)
        end)
    end)

    test.describe("proposals under race", function()
        test.it("admits only one submission when two requests race for the last quota slot", function()
            local h = fixture.catalog()
            fixture.boot(h)
            assert(h.call("apply_schema", { declaration = { policy = { proposal_count = 1 } } }))
            local function suggestion(value: string): Map
                return { items = { { product = { sku = "RDG" }, set = { { attr = "core.care", value = value } } } } }
            end
            local loser, winner, err = across_append(h, { "propose", suggestion("First") }, { "propose", suggestion("Second") })
            test.is_nil(err)
            test.eq(winner.status, "pending")
            contention(loser)
            test.eq(faults.append_count(h.id), 2)
            local denied, limit = h.call("propose", suggestion("First"))
            test.is_nil(denied)
            test.eq(assert(limit):details().code, "proposal_limit")
            test.eq(#assert(h.call("list_proposals", {})).proposals, 1)
        end)

        test.it("applies a proposal once when two admins accept it", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local p = h.call("propose", { items = { { product = { sku = "RDG" }, set = { { attr = "core.care", value = "Raced" } } } } })
            local before = steps.version(h, "RDG")
            local results = together(h, { { "decide", { proposal_id = p.proposal_id, decision = "accept" } }, { "decide", { proposal_id = p.proposal_id, decision = "accept" } } })
            local accepted = 0
            for _, r in ipairs(results) do
                if r.out and r.out.status == "accepted" then accepted = accepted + 1 end
            end
            test.is_true(accepted >= 1)
            test.eq(steps.version(h, "RDG"), before + 1)
        end)

        test.it("settles an accept racing a reject on one decision", function()
            for _, action in ipairs({ "accept", "reject" }) do
                local h = fixture.catalog()
                fixture.boot(h)
                local p = assert(h.call("propose", { items = {
                    { product = { sku = "RDG" }, set = { { attr = "core.care", value = "Either" } } },
                } }))
                local other = action == "accept" and "reject" or "accept"
                local loser, winner, err = across_append(h, { "decide", { proposal_id = p.proposal_id, decision = other } },
                    { "decide", { proposal_id = p.proposal_id, decision = action } })
                test.is_nil(err)
                local stored = h.call("list_proposals", { limit = 10 }).proposals[1]
                local care = assert(steps.get(h, "RDG")).values["core.care"].value
                test.eq(faults.append_count(h.id), 2)
                test.eq(stored.status, winner.status)
                if action == "accept" then
                    test.eq(stored.status, "accepted")
                    test.eq(care, "Either")
                    test.eq(assert(loser.err):details().code, "proposal_decided")
                else
                    test.eq(stored.status, "rejected")
                    test.is_false(care == "Either")
                    test.eq(loser.out.status, "rejected")
                end
            end
        end)

        test.it("records a captured product conflict without reapplying the proposal", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local proposal = assert(h.call("propose", { items = {
                { product = { sku = "RDG" }, set = { { attr = "core.care", value = "Review" } } },
                { product = { sku = "RDG-moss-40" }, set = { { attr = "logistics.net_weight", value = 3 } } },
            } }))
            local version = steps.version(h, "RDG")
            local action = { "decide", { proposal_id = proposal.proposal_id, decision = "accept" } }
            local other = apply_item({ product = { sku = "RDG" }, expect_version = version, status = "draft" })
            local decision, winner, err = across_append(h, action, other)
            test.is_nil(err)
            test.is_true(winner.applied)
            test.is_nil(decision.err)
            test.eq(decision.out.status, "conflict")
            test.is_false(decision.out.result.applied)
            test.eq(#decision.out.result.outcomes, 2)
            test.eq(decision.out.result.outcomes[1].findings[1].code, "version_conflict")
            test.eq(steps.version(h, "RDG"), version + 1)
            test.eq(steps.version(h, "RDG-moss-40"), 1)
            test.eq(faults.append_count(h.id), 3)
        end)

        test.it("records the winning position of a 500-item proposal", function()
            local h = fixture.catalog({ bare = true })
            local creates, items = {}, {}
            for i = 1, 500 do
                local product = { sku = "PROPOSAL-" .. i }
                creates[i] = { product = product, create = {} }
                items[i] = { product = product, expect_version = 1, status = "draft" }
            end
            test.is_true(assert(h.call("apply", { items = creates })).applied)
            faults.track_appends(h.id)
            local proposal = assert(h.call("propose", { items = items }))
            local decision = assert(h.call("decide", { proposal_id = proposal.proposal_id, decision = "accept" }))
            test.eq(decision.status, "accepted")
            test.eq(#decision.result.outcomes, 500)
            test.eq(faults.append_count(h.id), 2)
            test.eq(decision.result.as_of, decision.result.seq + 1)
            local last = assert(steps.get(h, "PROPOSAL-500")).product
            test.eq(last.status, "draft")
            test.eq(last.version, 2)
            local catalog = assert(h.call("get_catalog", {}))
            test.eq(catalog.last_event_seq, decision.result.as_of)
        end)

    end)

    test.describe("schema changes under race", function()
        test.it("returns a typed schema conflict when the caller pins the generation", function()
            local h = fixture.catalog()
            local first = { declaration = { vocabularies = { { code = "one" } } }, expected_generation = 1 }
            local second = { declaration = { vocabularies = { { code = "two" } } }, expected_generation = 1 }
            local loser, winner, err = across_append(h, { "apply_schema", first }, { "apply_schema", second })
            test.is_nil(err)
            test.eq(winner.generation, 2)
            test.is_nil(loser.out)
            local conflict = assert(loser.err)
            test.eq(conflict:kind(), errors.CONFLICT)
            test.is_false(conflict:retryable())
            test.eq(conflict:details().code, "schema_generation_conflict")
            test.eq(conflict:details().expected_generation, 1)
            test.eq(conflict:details().generation, 2)
            test.eq(faults.append_count(h.id), 2)
            test.eq(h.call("get_schema", {}).schema_generation, 2)
        end)

        test.it("makes a stale schema guard retryable when neither caller pins a generation", function()
            local h = fixture.catalog()
            local first = { declaration = { vocabularies = { { code = "one" } } } }
            local second = { declaration = { vocabularies = { { code = "two" } } } }
            local loser, winner, err = across_append(h, { "apply_schema", first }, { "apply_schema", second })
            test.is_nil(err)
            test.eq(winner.generation, 2)
            contention(loser)
            test.eq(assert(loser.err):details().subject, "schema")
            test.eq(faults.append_count(h.id), 2)
            test.eq(assert(h.call("apply_schema", first)).generation, 3)
            local schema = h.call("get_schema", {})
            test.eq(schema.schema_generation, 3)
            test.not_nil(schema.vocabularies.one)
            test.not_nil(schema.vocabularies.two)
        end)

        test.it("fences schema resolution against a concurrent plugin configuration", function()
            local h = fixture.catalog({ bare = true })
            local plugin = "app:dynamic_plugin"
            local declaration = { plugins = { { use = plugin } } }
            assert(h.call("apply_schema", { declaration = declaration }))
            local request = { declaration = { plugins = declaration.plugins, vocabularies = { { code = "new_vocab" } } } }
            local loser, configured, err = across_append(h, { "apply_schema", request },
                { "configure_plugin", { plugin = plugin, config = { namespace = "custom" } } })
            test.is_nil(err)
            test.not_nil(configured)
            contention(loser)
            test.eq(assert(loser.err):details().subject, "plugins")
            test.eq(assert(h.call("apply_schema", request)).generation, 3)
        end)

        test.it("keeps writes made while a schema change applies and its rebuild runs", function()
            local h = fixture.catalog()
            fixture.boot(h)
            local calls: { { unknown } } = { { "apply_schema", { declaration = { aspects = { { namespace = "core", attributes = {
                { code = "care", type = "kickside.pim.types:text", default = "Clean with a damp cloth.", index = "key" } } } } } } } }
            for n = 1, 6 do calls[#calls + 1] = apply_item({ product = { sku = "DURING-" .. n }, create = {}, set = { { attr = "core.care", value = "kept-" .. n } } }) end
            concurrent_creates(h, calls)
            steps.rebuilt(h)
            test.eq(#h.call("query", { family = "generic", limit = 50 }).items, 6)
            test.eq(#h.call("query", { where = { field = "core.care", op = "eq", value = "kept-3" } }).items, 1)
            test.eq(#h.call("query", { where = { field = "core.care", op = "eq", value = "Clean with a damp cloth." } }).items, 6)
        end)

        test.it("counts exactly after concurrent batches during a rebuild", function()
            local h = fixture.catalog()
            fixture.boot(h)
            h.call("apply_schema", { declaration = { aspects = { { namespace = "core", attributes = {
                { code = "care", type = "kickside.pim.types:text", default = "Wipe.", index = "key" } } } } } })
            local calls: { { unknown } } = {}
            for w = 1, 6 do
                local items: { Map } = {}
                for n = 1, 5 do items[n] = { product = { sku = "B" .. w .. "-" .. n }, create = {} } end
                calls[w] = { "apply", { items = items } }
            end
            concurrent_creates(h, calls)
            steps.rebuilt(h)
            local db = assert(database.open())
            local c = assert(database.catalog(db, h.id))
            db:release()
            test.eq(c.product_count, 9 + 30)
            test.eq(c.item_count, 6 + 30)
            test.eq(#h.call("query", { where = { field = "core.care", op = "eq", value = "Wipe." }, limit = 100 }).items, 36)
        end)
    end)
end

return { run = test.run_cases(define) }
