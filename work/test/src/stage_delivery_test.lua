-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test=require("test")
local fixture=require("fixture")
local steps=require("steps")
local refold=require("refold")
local actors=require("actors")
local rows=require("rows")
local uuid=require("uuid")
local json=require("json")
local channel = require("channel")
local time = require("time")
local jobs = require("jobs")
local clock = require("clock")
local registry = require("registry")
local function actor(h,a)
    a.board_id=h.id
    return h.call("direct",{target="app:stage_delivery_actor",input=a})
end
local function binding(h,a)
    a.board_id=h.id
    return h.call("direct",{target="app:flow_binding_actor",input=a})
end
local function setup(opts)
    opts=opts or {}
    local h=fixture.board({ bare = true, policy = "app:stage_fixture_calls" })
    local ref=opts.ref or assert(binding(h,{op="flow",crash=opts.crash,schema=opts.schema}))
    if opts.ref then assert(binding(opts.owner, { op = "grant_flow_read", ref = ref, subject_id = h.actor:id() })) end
    local d={key_prefix=h.prefix,fields={},item_types={{id="task",process="p",fields={}}},processes={{id="p",initial="ready",migration=opts.follow and "follow" or "pin",states={
        {id="ready",category="unstarted"},
        {id="build",category="started",kind="automated",run={stage="Build",flow_ref=ref,on_pass="passed",on_fail="failed",on_cancel="canceled",retry=opts.retry and {max=2,backoff=opts.backoff or "PT0.1S"} or nil}},
        {id="done",category="completed"},{id="failed",category="canceled"},{id="canceled",category="canceled"}},transitions={
        {id="start",from={"ready"},to="build"},{id="passed",from={"build"},to="done"},{id="failed",from={"build"},to="failed"},
        {id="canceled",from={"build"},to="canceled"},{id="again",from={"done","failed","canceled"},to="build"}}}}}
    d.policy = opts.policy
    if opts.capacity_states then
        local p = d.processes[1]
        p.states[2].run.timeout = "PT1M"
        for _, state in ipairs({ "review", "verify" }) do
            p.states[#p.states + 1] = { id = state, category = "started", kind = "automated",
                run = { stage = state, flow_ref = ref, on_pass = "passed" },
                timers = state == "review" and { { id = "sla", after = "PT7S", ["then"] = { emit = "sla.breached" } } } or nil }
            p.transitions[#p.transitions + 1] = { id = state, from = { "ready" }, to = state }
            table.insert(p.transitions[2].from, state)
        end
    end
    if opts.regional then
        local p=d.processes[1]
        p.states[#p.states+1]={id="parallel",kind="parallel",category="started",join="all",regions={{id="lane",initial="build"}}}
        p.transitions[1].to="parallel"
    end
    if opts.ineligible_failure then
        d.fields = { { code = "points", form = "int", index = "number" } }
        d.item_types[1].fields = { "points" }
        d.processes[1].transitions[3].when = { field = "points", op = "gte", value = 1 }
    end
    if opts.required_state then
        d.fields = { { code = "points", title = "Story points", form = "int" }, { code = "note", title = "Note", form = "text" } }
        d.item_types[1].fields = { "points", "note" }
        for _, state in ipairs(d.processes[1].states) do
            if state.id == opts.required_state and not opts.optional_result then state.require = opts.required_fields or { "points" } end
        end
    end
    if opts.reserved_route then d.processes[1].transitions[2].people = false end
    if opts.members_route then
        d.plugins = { { use = "app:model_plugin" }, { use = "app:work_plugin" } }
        d.processes[1].transitions[2].guards = { "app:model_group_guard" }
    end
    if opts.no_cancel_route then
        d.processes[1].states[2].run.on_cancel = nil
        table.remove(d.processes[1].transitions, 4)
    end
    if opts.backoff then
        d.processes[1].states[2].run.retry = { max = 2, backoff = opts.backoff }
    end
    if opts.unbound then
        local states = d.processes[1].states
        states[2].run.flow_ref = nil
        states[#states + 1] = { id = "bound", category = "started", kind = "automated",
            run = { stage = "Bound", flow_ref = ref } }
    end
    assert(h.call("apply_schema",{declaration=d}))
    if not opts.real or opts.manual then assert(binding(h,{op="pause_launcher"})) end
    assert(actor(h,{op="probe",mode=opts.real and "real" or "success"}))
    if opts.unstarted then return h,nil,ref,d end
    local item=steps.create(h,"task",opts.ineligible_failure and { points = 0 } or nil)
    if opts.projection_lag then
        assert(actor(h, { op = "probe", mode = "pause_before_stage_entry" }))
        local result, err = steps.apply(h, { { op = "transition", item = item, transition = "start" } })
        assert(not result and err, "projection pause did not block command catch-up")
    else
        local result = steps.one(h,{op="transition",item=item,transition="start"})
        test.eq(result.status, "applied")
    end
    local entry
    for _,e in ipairs(steps.events(h)) do if e.type=="kickside.work.events:stage.entered" then entry=e.body end end
    assert(entry)
    return h,entry,ref,d
end
local function envelope(e,ref,status)
    return {token={board_id=e.board_id,item=e.item,visit=e.visit,attempt=e.attempt},run_id=uuid.v4(),dataflow_id=uuid.v4(),flow_ref=ref,status=status or "failed",ended_at="2026-11-17T00:00:00Z"}
end
local function launch(h,e,generation)
    local launcher=assert(binding(h,{op="launcher_id"}))
    return actor(h,{op="deliver",request={config={board_id=h.id},input=e,sink_op="upsert",origin=launcher,
        automation_ref={kind="automation",id=launcher,revision=generation or 1},identity_key="delivery",idempotency_key="delivery/"..(generation or 1)}})
end
local function reports(h,item)
    local count = 0
    for _, run in ipairs(steps.call(h, "list_stage_runs", { item = { id = item } }).stage_runs) do
        if run.outcome then count = count + 1 end
    end
    return count
end

local function stage_facts(h, name)
    local found = {}
    for _, event in ipairs(steps.events(h)) do
        if event.type == "kickside.work.events:" .. name then found[#found + 1] = event.body end
    end
    return found
end

-- stopped_item returns a board whose item holds a finished run with a refused route.
local function stopped_item(opts, status)
    opts = opts or {}
    opts.required_state = opts.required_state or "done"
    local h, entry, ref, d = setup(opts)
    if opts.members_route then actors.set_groups(h.actor:id(), { actors.ADMIN }) end
    local input = envelope(entry, ref, status or "completed")
    assert(actor(h, { op = "complete", envelope = input }))
    return h, entry, ref, d
end
-- offered lists the moves that a caller can choose for an item.
local function offered(call, item)
    local out, err = call("get", { item = { id = item }, include = { "transitions" } })
    assert(out, steps.detail(err))
    return out.transitions or {}
end
local function moves(h, item, from)
    local count = 0
    for _, body in ipairs(stage_facts(h, "item.transitioned")) do
        if body.item == item and body.from == from then count = count + 1 end
    end
    return count
end

local function timer_due(h, entry)
    local stored = rows.query("SELECT process_data FROM kickside_work_item WHERE board_id = $1 AND item_id = $2", { h.id, entry.item })[1]
    local work = assert(json.decode(stored.process_data))
    return (work.timer_due or {})["$stage:" .. entry.attempt]
end

local function wait_launcher(launcher, check)
    local owner = { kind = "automation", id = launcher }
    local round = assert(assert(jobs.list_owner_jobs(owner, { job_type = "kickside.automation:round" }, 1))[1])
    steps.wait_for_job(round.id, check, "40s")
end

local function wake_flows(launcher)
    -- The restricted fixture actor can reserve activation. Deliver its wake
    -- from the test runner so CI need not wait for the overseer's safety scan.
    for _, active in ipairs(rows.query([[SELECT r.dataflow_id, a.generation FROM workflow_runs r
        JOIN dataflow_activations a ON CAST(a.dataflow_id AS TEXT) = r.dataflow_id
        WHERE r.trigger_id = $1 AND a.owner_epoch IS NULL AND a.desired_active]], { launcher })) do
        assert(require("process").send("dataflow.overseer", "dataflow.activation.changed",
            { dataflow_id = active.dataflow_id, generation = active.generation }))
    end
end

local function release_flows(h, launcher)
    assert(actor(h, { op = "hold_runs", hold = false }))
    for _, active in ipairs(rows.query([[SELECT p.mode AS pid FROM workflow_runs r
        JOIN work_delivery_probe p ON p.board_id = r.dataflow_id WHERE r.trigger_id = $1]], { launcher })) do
        process.send(active.pid, "work.fixture.release_run", {})
    end
end

local function bounded_drain(cap)
    local h, _, ref = setup({ real = true, manual = true, unstarted = true, capacity_states = true,
        policy = { stage_max_active_runs = cap, stage_timeout = "PT6S" } })
    local other, other_entry = setup({ real = true, manual = true, ref = ref, owner = h,
        policy = { stage_max_active_runs = 1 } })
    local launcher = assert(binding(h, { op = "launcher_id" }))
    local function runs()
        return rows.query([[SELECT r.run_id, r.status, d.status AS engine_status, a.requested_at FROM workflow_runs r
            LEFT JOIN dataflow_activations a ON CAST(a.dataflow_id AS TEXT) = r.dataflow_id
            LEFT JOIN dataflows d ON d.dataflow_id = a.dataflow_id
            WHERE r.trigger_id = $1 ORDER BY a.requested_at, r.started_at]], { launcher })
    end
    local function waiting()
        return rows.query("SELECT item_key, attempts FROM kickside_trigger_item_ledger WHERE owner_id = $1 AND state = 'waiting'", { launcher })
    end
    for i = 1, 8 do
        local item = steps.create(h, "task")
        local transition = i <= cap and "start" or (i % 2 == 0 and "review" or "verify")
        test.eq(steps.one(h, { op = "transition", item = item, transition = transition }).status, "applied")
    end
    local entries = stage_facts(h, "stage.entered")
    test.eq(#entries, 8)
    assert(actor(h, { op = "hold_runs", hold = true }))
    assert(binding(h, { op = "resume_launcher" }))
    wait_launcher(launcher, function(job)
        wake_flows(launcher)
        local engines = 0
        for _, run in ipairs(runs()) do if run.engine_status == "running" then engines = engines + 1 end end
        return job.status == "pending" and #waiting() == 1 and engines == cap
    end)
    local blocked = waiting()[1]
    test.eq(blocked.attempts, 0)
    local full = runs()
    test.eq(#full, cap)
    for _, run in ipairs(full) do
        test.eq(run.status, "running")
        test.not_nil(run.requested_at)
    end
    -- Restart the launcher with a committed wait and a full gate.
    assert(binding(h, { op = "pause_launcher" }))
    assert(binding(h, { op = "resume_launcher" }))
    assert(binding(other, { op = "resume_launcher" }))
    local other_launcher = assert(binding(other, { op = "launcher_id" }))
    wait_launcher(other_launcher, function()
        wake_flows(other_launcher)
        return reports(other, other_entry.item) == 1
    end)
    local head = entries[cap + 1]
    steps.wait_for("the waiting entry's business timer beyond its stage timeout", function()
        for _, fact in ipairs(stage_facts(h, "timer.fired")) do
            if fact.item == head.item and fact.timer == "sla" then return true end
        end
        return false
    end, time.now():add(25 * time.SECOND))
    test.eq(waiting()[1].item_key, blocked.item_key)
    test.eq(#runs(), cap)
    test.eq(reports(h, head.item), 0)
    test.is_nil(timer_due(h, head))
    release_flows(h, launcher)
    wait_launcher(launcher, function()
        wake_flows(launcher)
        local active, engines = 0, 0
        for _, run in ipairs(runs()) do
            if run.status == "pending" or run.status == "running" then active = active + 1 end
            if run.engine_status == "running" then engines = engines + 1 end
        end
        test.is_true(active <= cap and engines <= cap)
        return #stage_facts(h, "stage.reported") == #entries
    end)
    local launched = runs()
    test.eq(#launched, #entries)
    for i, run in ipairs(launched) do
        local item = { id = entries[i].item }
        local stages = steps.call(h, "list_stage_runs", { item = item }).stage_runs
        test.eq(#stages, 1)
        test.eq(stages[1].flow_run, run.run_id)
        test.eq(stages[1].outcome, "passed")
        test.eq(stages[1].outputs.result.answer, 42)
    end
end

local function bounded()
    test.describe("Work bounded stage delivery", function()
        for _, cap in ipairs({ 1, 3 }) do
            test.it("drains stages in committed order with a board cap of " .. cap, function() bounded_drain(cap) end)
        end
        test.it("changes launcher pacing only across zero and positive caps through schema apply", function()
            local h, entry = setup()
            local original = assert(binding(h, { op = "launcher" }))
            local function drive()
                return rows.query("SELECT event_seq, revision, pin_generation FROM kickside_automation_drive WHERE automation_id = $1 AND drive_key = 'main'",
                    { original.id })[1]
            end
            local original_cursor = drive().event_seq
            test.is_nil(original.artifact.spec.input.trigger.poll)
            test.is_nil(entry.defer_stage_timeout)
            test.not_nil(timer_due(h, entry))
            test.is_true(assert(launch(h, entry)).success)
            local sent = assert(json.decode(assert(actor(h, { op = "observed" })).request))
            test.is_nil(sent.config.max_active_runs)
            test.eq(#stage_facts(h, "stage.progressed"), 0)
            assert(h.call("report", { item = entry.item, visit = entry.visit, attempt = entry.attempt, outcome = "passed" }))
            for _, invalid in ipairs({ -1, 10001, 0.5, "1", false }) do
                local result, err = h.call("apply_schema", { declaration = { policy = { stage_max_active_runs = invalid } } })
                test.is_nil(result)
                test.eq(err:details().code, "invalid_shape")
            end
            local writer, user = fixture.user(h, "admin", "app:stage_fixture_calls")
            assert(h.call("grant", { subject_id = user, mask = 3 }))
            local result, denied = writer("apply_schema", { declaration = { policy = { stage_max_active_runs = 1 } } })
            test.is_nil(result)
            test.eq(denied:kind(), errors.PERMISSION_DENIED)
            assert(binding(h, { op = "resume_launcher" }))
            wait_launcher(original.id, function(job) return job.status == "pending" and drive().event_seq > original_cursor end)
            local drained = drive()
            local revision = drained.revision
            for _, cap in ipairs({ 1, 10000, 0 }) do
                assert(h.call("apply_schema", { declaration = { policy = { stage_max_active_runs = cap } } }))
                local configured = assert(binding(h, { op = "launcher" }))
                test.eq(configured.id, original.id)
                test.eq(configured.identity.principal.id, original.identity.principal.id)
                local policy = configured.artifact.spec.input.trigger.poll
                if cap == 0 then
                    test.is_nil(policy)
                else
                    test.eq(policy.page_size, 1)
                    test.eq(policy.max_unresolved, 1)
                end
                local current = drive()
                test.is_true(current.event_seq >= drained.event_seq)
                test.eq(current.pin_generation, drained.pin_generation)
                if cap == 10000 then test.eq(current.revision, revision) end
                revision = current.revision
            end
            assert(binding(h, { op = "pause_launcher" }))
            local item = steps.create(h, "task")
            test.eq(steps.one(h, { op = "transition", item = item, transition = "start" }).status, "applied")
            local fresh = stage_facts(h, "stage.entered")[2]
            test.is_nil(fresh.defer_stage_timeout)
            test.not_nil(timer_due(h, fresh))
        end)
        test.it("arms once from a replayed reservation using the timeout frozen on entry", function()
            local h, entry = setup({ real = true, manual = true,
                policy = { stage_max_active_runs = 1, stage_timeout = "PT20S" } })
            assert(actor(h, { op = "hold_runs", hold = true }))
            assert(actor(h, { op = "probe", mode = "lose_ack" }))
            test.is_true(entry.defer_stage_timeout)
            test.is_nil(timer_due(h, entry))
            test.is_false(assert(launch(h, entry)).success)
            local launcher = assert(binding(h, { op = "launcher_id" }))
            local reserved = rows.query("SELECT run_id, started_at FROM workflow_runs WHERE trigger_id = $1", { launcher })[1]
            test.not_nil(reserved)
            assert(h.call("report", { item = entry.item, visit = entry.visit, attempt = entry.attempt,
                kind = "progress", key = "checkpoint", progress = { step = 1 } }))
            assert(h.call("apply_schema", { declaration = { policy = { stage_max_active_runs = 2, stage_timeout = "PT1H" } } }))
            assert(actor(h, { op = "probe", mode = "real" }))
            for i = 2, 3 do test.is_true(assert(launch(h, entry, i)).success) end
            local facts = stage_facts(h, "stage.progressed")
            test.eq(#facts, 2)
            test.eq(facts[2].admission.run_id, reserved.run_id)
            test.eq(facts[2].admission.started_at, reserved.started_at)
            local expected = clock.timestamp(assert(time.parse(time.RFC3339, reserved.started_at)):add(20 * time.SECOND))
            test.eq(timer_due(h, entry), expected)
            local stage = steps.call(h, "list_stage_runs", { item = { id = entry.item } }).stage_runs[1]
            test.eq(stage.progress.step, 1)
            release_flows(h, launcher)
            wait_launcher(launcher, function()
                wake_flows(launcher)
                return reports(h, entry.item) == 1
            end)
            test.eq(steps.call(h, "list_stage_runs", { item = { id = entry.item } }).stage_runs[1].outcome, "passed")
        end)
    end)
end

local function define()
    local extension_case = fixture.bare_profile() and test.it_skip or test.it
    test.describe("Work stage delivery and completion",function()
        test.it("reuses attempt identity across Automation delivery generations and selects only the fixed envelope",function()
            local h,e=setup()
            local one=assert(launch(h,e,1));test.is_true(one.success)
            local first=json.decode(assert(actor(h,{op="observed"})).request)
            local two=assert(launch(h,e,2));test.is_true(two.success)
            local second=json.decode(assert(actor(h,{op="observed"})).request)
            test.eq(first.idempotency_key,second.idempotency_key)
            test.eq(second.automation_ref.revision,2)
            test.eq(second.origin,assert(binding(h,{op="launcher_id"})))
            test.is_nil(second.input.flow_ref)
            test.is_nil(second.input.at)
            test.eq(second.config.completion.component_id,h.id)
            test.eq(#second.config.completion.token_fields,4)
        end)
        test.it("acknowledges terminal failure when the named outcome transition is ineligible", function()
            local h, entry, ref = setup({ ineligible_failure = true })
            local result, err = actor(h, { op = "complete", envelope = envelope(entry, ref, "failed") })
            assert(result, steps.detail(err))
            test.is_true(result.acknowledged)
            local run = assert(h.call("list_stage_runs", { item = { id = entry.item } })).stage_runs[1]
            test.eq(run.outcome, "failed")
            test.eq(assert(h.call("get", { item = { id = entry.item } })).item.state, "build")
        end)
        test.it("keeps a committed stage delivery pending while Work projection lags", function()
            local h, entry = setup({ projection_lag = true })
            local projected = rows.scalar("SELECT COUNT(*) AS n FROM kickside_work_stage_run WHERE board_id = $1 AND item_id = $2",
                { h.id, entry.item })
            local first, err = launch(h, entry)
            assert(actor(h, { op = "resume_work_projection" }))
            test.eq(projected, 0, "the committed stage must be absent from the paused projection")
            steps.wait_for("stage entry projection", function()
                return #steps.call(h, "list_stage_runs", { item = { id = entry.item } }).stage_runs == 1
            end)
            local recovered = assert(launch(h, entry))
            test.is_true(recovered.success)
            test.eq(assert(actor(h, { op = "observed" })).calls, 1)
            assert(first, steps.detail(err))
            test.is_false(first.success, "acknowledging a pending stage as " .. tostring(first.result) .. " discards its delivery")
            test.eq(first.error.kind, errors.CONFLICT)
            test.is_true(first.error.retriable)
        end)
        test.it("rejects stage launch outside the owned Automation execution frame", function()
            local h, entry = setup()
            local launcher = assert(binding(h, { op = "launcher_id" }))
            local out = assert(actor(h, { op = "launch", request = { config = { board_id = h.id },
                input = entry, sink_op = "upsert", origin = launcher,
                automation_ref = { kind = "automation", id = launcher, revision = 1 } } }))
            test.is_false(out.success)
            test.eq(out.error.code, "stage_launcher_mismatch")
            test.eq(assert(actor(h, { op = "observed" })).calls, 0)
        end)
        test.it("uses the recorded attempt's Flow reference and state for launch", function()
            local h, entry, ref = setup()
            local state = entry.state
            entry.state = "ready"
            entry.flow_ref = { kind = "flow", id = ref.id, version = ref.version + 1 }
            test.is_true(assert(launch(h, entry)).success)
            local write = json.decode(assert(actor(h, { op = "observed" })).request)
            test.eq(write.config.flow_ref.id, ref.id)
            test.eq(write.config.flow_ref.version, ref.version)
            test.eq(write.input.state, state)
        end)
        test.it("preserves the entered Flow when the item follows a new process generation", function()
            local h, entry, frozen = setup({ follow = true })
            local declaration = assert(h.call("get_schema", {})).declaration
            local replacement = assert(binding(h, { op = "flow" }))
            declaration.processes[1].states[2].run.flow_ref = replacement
            local updated = assert(h.call("apply_schema", { declaration = { processes = declaration.processes } }))
            steps.wait_for("following process generation", function()
                return steps.get(h, entry.item).item.process_generation == updated.generation
            end)
            test.is_true(assert(launch(h, entry)).success)
            local write = json.decode(assert(actor(h, { op = "observed" })).request)
            test.eq(write.config.flow_ref.id, frozen.id)
            test.eq(write.config.flow_ref.version, frozen.version)
            test.eq(write.input.state, entry.state)
        end)
        test.it("keeps capacity and uncertain admission retryable while board reports can commit",function()
            for _,mode in ipairs({"capacity","uncertain"}) do
                local h,e=setup()
                assert(actor(h,{op="probe",mode=mode}))
                local out=assert(launch(h,e));test.is_false(out.success);test.is_true(out.error.retriable)
                test.eq(out.error.code,mode=="capacity" and "rate_limited" or "provider_unavailable")
                test.eq(assert(actor(h,{op="observed"})).calls,1)
                test.eq(reports(h,e.item),0)
                assert(h.call("report",{item=e.item,visit=e.visit,attempt=e.attempt,outcome="passed",outputs={answer=42}}))
                test.eq(reports(h,e.item),1)
            end
        end)
        test.it("keeps an admission with no acknowledgement or definite refusal pending",function()
            for _,mode in ipairs({"no_verdict","no_ack"}) do
                local h,e=setup()
                assert(actor(h,{op="probe",mode=mode}))
                local out=assert(launch(h,e))
                test.is_false(out.success);test.is_true(out.error.retriable)
                test.eq(reports(h,e.item),0)
            end
        end)
        test.it("preserves a native refusal from the Flow sink", function()
            local h, entry = setup()
            assert(actor(h, { op = "probe", mode = "native_refusal" }))
            local result = assert(launch(h, entry))
            test.is_false(result.success)
            test.eq(result.error.kind, errors.PERMISSION_DENIED)
            test.eq(result.error.code, "flow_access_denied")
            test.eq(result.error.message, "Flow access denied")
            test.is_false(result.error.retriable)
            test.eq(reports(h, entry.item), 0)
        end)
        test.it("replays the admitted Flow through the public sink after a lost acknowledgement", function()
            local h, entry = setup({ real = true, manual = true })
            assert(actor(h, { op = "probe", mode = "lose_ack" }))
            local first = assert(launch(h, entry))
            test.is_false(first.success)
            test.is_true(first.error.retriable)

            assert(actor(h, { op = "probe", mode = "replay_ack" }))
            local replayed = assert(launch(h, entry, 2))
            test.is_true(replayed.success, steps.detail(replayed.error))
            test.eq(replayed.result, "noop")
            test.not_nil(replayed.dest_ref.run_id)
            local duplicate = assert(launch(h, entry, 3))
            test.eq(duplicate.result, "noop")
            test.eq(duplicate.dest_ref.run_id, replayed.dest_ref.run_id)
            assert(actor(h, { op = "probe", mode = "real" }))
        end)
        test.it("fails the stage when its launcher loses Flow read access before replay", function()
            local h, entry, ref = setup({ real = true, manual = true })
            assert(actor(h, { op = "probe", mode = "lose_ack" }))
            local first = assert(launch(h, entry))
            test.is_false(first.success)
            test.is_true(first.error.retriable)
            local sent = assert(json.decode(assert(actor(h, { op = "observed" })).request))
            local _, successor_id = fixture.user(h, "admin", "app:stage_fixture_calls")
            assert(binding(h, { op = "grant_flow_read", ref = ref, subject_id = successor_id, mask = 15 }))
            assert(binding(h, { op = "revoke_flow_read", ref = ref, subject_id = h.actor:id() }))
            local refused = assert(actor(h, { op = "replay_workflow", request = sent }))
            test.is_false(refused.success)
            test.eq(refused.error.code, "permission_denied")
            test.is_false(refused.error.retriable)
            assert(actor(h, { op = "probe", mode = "replay_ack" }))
            local second = assert(launch(h, entry, 2))
            test.is_true(second.success)
            local runs = assert(h.call("list_stage_runs", { item = { id = entry.item } })).stage_runs
            test.eq(runs[1].outcome, "failed")
            test.eq(runs[1].outputs.error, "flow_launch_rejected")
            test.eq(assert(steps.get(h, entry.item)).item.state, "failed")
        end)
        test.it("returns the native error when the Workflows writable binding is missing", function()
            local h, entry = setup()
            local binding = assert(registry.get("kickside.workflows:run"))
            local changes = assert(registry.snapshot()):changes()
            changes:delete(binding.id)
            assert(changes:apply())
            local result, err = launch(h, entry)
            changes = assert(registry.snapshot()):changes()
            changes:create(binding)
            assert(changes:apply())

            assert(result, steps.detail(err))
            test.is_false(result.success)
            test.eq(result.error.kind, errors.NOT_FOUND)
            test.is_false(result.error.retriable)
            test.eq(reports(h, entry.item), 0)
        end)
        test.it("closes a definite pre-admission rejection through the finisher",function()
            local h,e=setup()
            assert(actor(h,{op="probe",mode="reject"}))
            test.is_true(assert(launch(h,e)).success)
            local runs=assert(h.call("list_stage_runs",{item={id=e.item}})).stage_runs
            test.eq(runs[1].outcome,"failed")
            test.eq(runs[1].outputs.error,"flow_launch_rejected")
            test.eq(assert(h.call("get",{item={id=e.item}})).item.state,"failed")
        end)
        test.it("closes the stage when the real Flow rejects its Start input", function()
            local h, entry = setup({ real = true, manual = true,
                schema = { type = "object", required = { "custom" } } })
            test.is_true(assert(launch(h, entry)).success)
            local run = assert(h.call("list_stage_runs", { item = { id = entry.item } })).stage_runs[1]
            test.eq(run.outcome, "failed")
            test.eq(run.outputs.error, "flow_launch_rejected")
            test.eq(assert(h.call("get", { item = { id = entry.item } })).item.state, "failed")
        end)
        test.it("launches a bound attempt when the delivery omits its Flow reference", function()
            local h, entry, ref = setup()
            entry.flow_ref = nil
            test.is_true(assert(launch(h, entry)).success)
            local observation = assert(actor(h, { op = "observed" }))
            test.eq(observation.calls, 1)
            local launched = assert(json.decode(observation.request)).config.flow_ref
            test.eq(launched.id, ref.id)
            test.eq(launched.version, ref.version)
        end)
        test.it("acknowledges a genuinely unbound attempt without calling Workflows", function()
            local h, entry, ref = setup({ unbound = true })
            test.is_nil(entry.board_id)
            test.is_nil(entry.flow_ref)
            local unbound = assert(launch(h, entry))
            test.eq(unbound.result, "noop")
            entry.flow_ref = ref
            local result = assert(launch(h, entry))
            test.is_true(result.success, result.error and result.error.code)
            test.eq(result.result, "noop")
            test.eq(assert(actor(h, { op = "observed" })).calls, 0)
        end)
        test.it("acknowledges an obsolete attempt without calling Workflows", function()
            local h, entry = setup()
            entry.visit = entry.visit + 100
            local result = assert(launch(h, entry))
            test.is_true(result.success)
            test.eq(result.result, "noop")
            test.eq(assert(actor(h, { op = "observed" })).calls, 0)
        end)
        for _,status in ipairs({"completed","failed","cancelled","terminated"}) do
            test.it("finishes silent "..status.." through the matching stage route",function()
                local h,e,ref=setup()
                local out,err=actor(h,{op="complete",envelope=envelope(e,ref,status)})
                test.is_nil(err);test.is_true(out and out.acknowledged)
                local expected=status=="completed" and "done" or status=="cancelled" and "canceled" or "failed"
                test.eq(assert(h.call("get",{item={id=e.item}})).item.state,expected)
                test.eq(reports(h,e.item),1)
                local run = steps.call(h, "list_stage_runs", { item = { id = e.item } }).stage_runs[1]
                test.is_nil(run.outputs)
            end)
        end
        test.it("says on the item why its completed run could not move it", function()
            local h, entry = stopped_item()
            local item = steps.get(h, entry.item).item
            test.eq(item.state, "build")
            local runs = steps.call(h, "list_stage_runs", { item = { id = entry.item } }).stage_runs
            test.eq(#runs, 1)
            test.eq(runs[1].outcome, "passed")
            local stop = assert(item.stopped, "the item does not say that its route is refused")[1]
            test.eq(stop.visit, entry.visit)
            test.eq(stop.outcome, "passed")
            test.eq(stop.to, "done")
            test.eq(stop.code, "required_field")
            test.eq(stop.field, "points")
            test.eq(stop.message, "Stopped: set Story points to move on to done.")
        end)
        test.it("names every field that is still missing", function()
            local h, entry = stopped_item({ required_fields = { "points", "note" } })
            test.eq(steps.get(h, entry.item).item.stopped[1].message, "Stopped: set Story points and Note to move on to done.")
            test.eq(steps.one(h, { op = "set", item = entry.item, values = { points = 3 } }).status, "applied")
            local item = steps.get(h, entry.item).item
            test.eq(item.state, "build")
            test.eq(item.stopped[1].message, "Stopped: set Note to move on to done.")
        end)
        test.it("keeps an edit that leaves the route refused and the reason with it", function()
            local h, entry = stopped_item()
            test.eq(steps.one(h, { op = "set", item = entry.item, values = { note = "Later" } }).status, "applied")
            local item = steps.get(h, entry.item).item
            test.eq(item.state, "build")
            test.eq(item.values.note, "Later")
            test.eq(item.stopped[1].field, "points")
        end)
        test.it("moves a stopped item as soon as the missing field is filled", function()
            for _, regional in ipairs({ false, true }) do
                local h, entry = stopped_item({ regional = regional })
                test.eq(steps.get(h, entry.item).item.stopped[1].visit, entry.visit)
                test.eq(steps.one(h, { op = "set", item = entry.item, values = { points = 3 } }).status, "applied")
                local item = steps.get(h, entry.item).item
                if regional then test.eq(item.state.lane, "done") else test.eq(item.state, "done") end
                test.is_nil(item.stopped)
                test.eq(#steps.call(h, "list_stage_runs", { item = { id = entry.item } }).stage_runs, 1)
            end
        end)
        test.it("continues on the route of the outcome that the run reported", function()
            for status, target in pairs({ failed = "failed", cancelled = "canceled" }) do
                local h, entry = stopped_item({ required_state = target }, status)
                test.eq(steps.get(h, entry.item).item.stopped[1].to, target)
                test.eq(steps.one(h, { op = "set", item = entry.item, values = { points = 3 } }).status, "applied")
                test.eq(steps.get(h, entry.item).item.state, target)
            end
        end)
        test.it("moves a stopped item once when two edits fill the field at the same time", function()
            local h, entry = stopped_item()
            local pending = {}
            for i = 1, 2 do
                pending[i] = assert(h.executor:async("app:work_call", { op = "apply", board_id = h.id,
                    request = { ops = { { op = "set", item = entry.item, values = { points = i } } } } }))
            end
            for _, call in ipairs(pending) do
                local selected = channel.select({ call:response():case_receive(), time.after("120s"):case_receive() })
                test.is_true(selected.ok)
                call:result()
            end
            local item = steps.get(h, entry.item).item
            test.eq(item.state, "done")
            test.is_nil(item.stopped)
            test.eq(moves(h, entry.item, "build"), 1)
        end)
        test.it("moves an item only where the person puts it when one command fills the field and moves it", function()
            local h, entry = stopped_item()
            local out = assert(steps.apply(h, { { op = "set", item = entry.item, values = { points = 3 } },
                { op = "transition", item = entry.item, transition = "failed" } }))
            test.is_true(out.applied)
            local item = steps.get(h, entry.item).item
            test.eq(item.state, "failed")
            test.is_nil(item.stopped)
            test.eq(moves(h, entry.item, "build"), 1)
        end)
        test.it("takes the route that the board declares when the stopped item is edited", function()
            local h, entry, _, d = stopped_item({ follow = true })
            d.processes[1].states[2].run.on_pass = "failed"
            assert(h.call("apply_schema", { declaration = d }))
            steps.wait_for("the stage with its new route", function()
                return steps.get(h, entry.item).item.stopped[1].to == "failed"
            end)
            test.eq(steps.get(h, entry.item).item.stopped[1].code, "reason_changed")
            test.eq(steps.one(h, { op = "set", item = entry.item, values = { note = "Later" } }).status, "applied")
            test.eq(steps.get(h, entry.item).item.state, "failed")
        end)
        test.it("never takes a route that the board has replaced for an item with a pinned process", function()
            local h, entry, _, d = stopped_item()
            d.processes[1].states[2].run.on_pass = "failed"
            assert(h.call("apply_schema", { declaration = d }))
            test.eq(steps.one(h, { op = "set", item = entry.item, values = { points = 3 } }).status, "applied")
            local item = steps.get(h, entry.item).item
            test.eq(item.state, "build")
            test.eq(item.stopped[1].message, "Stopped: the settings of this stage have changed. Move the item by hand.")
        end)
        test.it("ends the stop and leaves the item when the board has no route for the outcome", function()
            for _, follow in ipairs({ true, false }) do
                local h, entry, _, d = stopped_item({ follow = follow })
                d.processes[1].states[2].run.on_pass = nil
                d.processes[1].transitions[2].id = "finish"
                assert(h.call("apply_schema", { declaration = d }))
                steps.wait_for("the stage without its route", function()
                    return steps.get(h, entry.item).item.stopped == nil
                end)
                test.eq(steps.one(h, { op = "set", item = entry.item, values = { points = 3 } }).status, "applied")
                local item = steps.get(h, entry.item).item
                test.eq(item.state, "build")
                test.is_nil(item.stopped)
            end
        end)
        test.it("asks for a move by hand when the target is full, and moves the item with an edit once there is room", function()
            local h, entry = stopped_item({ policy = { wip = { done = { limit = 0, hard = true } } }, optional_result = true })
            local stop = steps.get(h, entry.item).item.stopped[1]
            test.eq(stop.code, "wip_limit")
            test.eq(stop.message, "Stopped: done is full. Move the item when there is room.")
            test.eq(#offered(h.call, entry.item), 0)
            assert(h.call("apply_schema", { declaration = { policy = { wip = { done = { limit = 1, hard = true } } } } }))
            test.eq(steps.get(h, entry.item).item.state, "build")
            test.eq(offered(h.call, entry.item)[1].id, "passed")
            test.eq(steps.one(h, { op = "set", item = entry.item, values = { note = "Room" } }).status, "applied")
            test.eq(steps.get(h, entry.item).item.state, "done")
        end)
        extension_case("waits for a person who may take the route and moves the item with that person's edit", function()
            local h, entry = stopped_item({ optional_result = true, members_route = true })
            local stop = steps.get(h, entry.item).item.stopped[1]
            test.eq(stop.code, "model_group_required")
            test.eq(stop.message, "Stopped: a person with the right to make this move has to move the item to done.")
            test.eq(steps.one(h, { op = "set", item = entry.item, values = { note = "Mine" } }).status, "applied")
            test.eq(steps.get(h, entry.item).item.state, "build")
            local member, id = fixture.user(h, "member", "app:stage_fixture_calls")
            assert(h.call("grant", { subject_id = id, mask = 3 }))
            local out, err = member("apply", { ops = { { op = "set", item = entry.item, values = { note = "Theirs" } } } })
            assert(out, steps.detail(err))
            test.is_true(out.applied)
            test.eq(steps.get(h, entry.item).item.state, "done")
        end)
        test.it("offers only the refused route, only while the item is stopped and only to people who may write", function()
            local running, held = setup({ required_state = "done" })
            test.eq(#offered(running.call, held.item), 0)

            local h, entry = stopped_item()
            local list = offered(h.call, entry.item)
            test.eq(#list, 1)
            test.eq(list[1].id, "passed")
            local reader, reader_id = fixture.user(h, "member", "app:stage_fixture_calls")
            assert(h.call("grant", { subject_id = reader_id, mask = 1 }))
            test.eq(#offered(reader, entry.item), 0)
            test.eq(steps.one(h, { op = "transition", item = entry.item, transition = "canceled" }).status, "applied")
            test.eq(steps.one(h, { op = "transition", item = entry.item, transition = "again" }).status, "applied")
            test.eq(steps.get(h, entry.item).item.state, "build")
            test.eq(#offered(h.call, entry.item), 0)
        end)
        extension_case("offers a guarded route only to the people its guard admits", function()
            local guarded, waiting = stopped_item({ optional_result = true, members_route = true })
            test.eq(#offered(guarded.call, waiting.item), 0)
            local member, member_id = fixture.user(guarded, "member", "app:stage_fixture_calls")
            assert(guarded.call("grant", { subject_id = member_id, mask = 3 }))
            local list = offered(member, waiting.item)
            test.eq(#list, 1)
            test.eq(list[1].id, "passed")
        end)
        test.it("never offers a refused route that the board reserves for the process or has replaced", function()
            local h, entry = stopped_item({ reserved_route = true })
            test.eq(steps.get(h, entry.item).item.stopped[1].to, "done")
            test.eq(#offered(h.call, entry.item), 0)

            local other, held, _, d = stopped_item()
            d.processes[1].states[2].run.on_pass = "failed"
            assert(other.call("apply_schema", { declaration = d }))
            test.eq(#offered(other.call, held.item), 0)
        end)
        test.it("ends the stop with a move by hand", function()
            local h, entry = stopped_item()
            test.eq(steps.one(h, { op = "transition", item = entry.item, transition = "canceled" }).status, "applied")
            test.is_nil(steps.get(h, entry.item).item.stopped)
            test.eq(steps.one(h, { op = "transition", item = entry.item, transition = "again" }).status, "applied")
            local item = steps.get(h, entry.item).item
            test.eq(item.state, "build")
            test.is_nil(item.stopped)
        end)
        test.it("shows no stop on an archived item and tries no route for it", function()
            local h, entry = stopped_item()
            test.eq(steps.one(h, { op = "delete", item = entry.item }).status, "applied")
            local archived = steps.get(h, entry.item)
            test.is_nil(archived and archived.item.stopped)
            test.eq(steps.one(h, { op = "restore", item = entry.item }).status, "applied")
            test.eq(steps.get(h, entry.item).item.stopped[1].field, "points")
        end)
        test.it("rebuilds the stop of an item from the board's history", function()
            local h, entry = stopped_item()
            local before = json.decode(rows.query("SELECT process_data FROM kickside_work_item WHERE board_id = $1 AND item_id = $2",
                { h.id, entry.item })[1].process_data)
            test.eq(before.stopped.field, "points")
            local after = json.decode(assert(refold.item(h.id, entry.item, steps.events(h))))
            test.eq(after.stopped.outcome, "passed")
            test.eq(after.stopped.field, "points")
            test.eq(after.attempt, before.attempt)
        end)
        test.it("takes the cancellation route when a completed run is declined, and stays in the stage without one", function()
            for _, routed in ipairs({ true, false }) do
                local h, entry, ref = setup({ no_cancel_route = not routed, backoff = "PT0.1S" })
                local input = envelope(entry, ref, "completed")
                input.outputs = { result = { outcome = "reject" } }
                input.declined = true
                local ack, err = actor(h, { op = "complete", envelope = input })
                assert(ack, steps.detail(err))
                test.is_true(ack.acknowledged)
                test.eq(steps.get(h, entry.item).item.state, routed and "canceled" or "build")
                local count = #steps.events(h)
                test.is_true(assert(actor(h, { op = "complete", envelope = input })).acknowledged)
                time.sleep("500ms")
                test.eq(#steps.events(h), count)
                local runs = steps.call(h, "list_stage_runs", { item = { id = entry.item } }).stage_runs
                test.eq(#runs, 1)
                test.eq(runs[1].outcome, "canceled")
                test.is_nil(runs[1].retry_at)
                test.eq(runs[1].outputs.reason, "declined")
                test.eq(runs[1].outputs.result.outcome, "reject")
            end
        end)
        test.it("stores the completed Flow output map and acknowledges redelivery after commit", function()
            local h, entry, ref = setup()
            local input = envelope(entry, ref, "completed")
            input.outputs = json.decode('{"result":{"object":{},"list":[],"nested":[0,false,{"value":"answer"}]}}')
            local ack, err = actor(h, { op = "complete", envelope = input })
            assert(ack, steps.detail(err))
            test.is_true(ack.acknowledged)
            local item = { id = entry.item }
            local runs = steps.call(h, "list_stage_runs", { item = item }).stage_runs
            test.eq(#runs, 1)
            test.eq(runs[1].outcome, "passed")
            test.eq(runs[1].flow_run, input.run_id)
            test.eq(json.encode(runs[1].outputs.result.object), "{}")
            test.eq(json.encode(runs[1].outputs.result.list), "[]")
            test.eq(json.encode(runs[1].outputs.result.nested), '[0,false,{"value":"answer"}]')
            test.eq(steps.get(h, entry.item).item.state, "done")
            local count = #steps.events(h)
            test.is_true(assert(actor(h, { op = "complete", envelope = input })).acknowledged)
            test.eq(#steps.events(h), count)
        end)
        test.it("accepts the stage output limit and applies the configured retry policy above it", function()
            for _, case in ipairs({
                { oversized = false, backoff = "PT1H" },
                { oversized = true, backoff = "PT1H" },
                { oversized = true },
            }) do
                local oversized = case.oversized
                local h, entry, ref = setup({ backoff = case.backoff })
                local input = envelope(entry, ref, "completed")
                input.outputs = { result = string.rep("x", 65536 - #'{"result":""}' + (oversized and 1 or 0)) }
                local ack, err = actor(h, { op = "complete", envelope = input })
                assert(ack, steps.detail(err))
                test.is_true(ack.acknowledged)
                local runs = steps.call(h, "list_stage_runs", { item = { id = entry.item } }).stage_runs
                test.eq(#runs, 1)
                test.eq(runs[1].flow_run, input.run_id)
                test.eq(runs[1].outcome, oversized and "failed" or "passed")
                test.eq(runs[1].outputs.error, oversized and "stage_outputs_limit" or nil)
                test.eq(runs[1].outputs.result, not oversized and input.outputs.result or nil)
                local state = steps.get(h, entry.item).item.state
                if oversized and case.backoff then
                    local finished = assert(time.parse(time.RFC3339, runs[1].finished_at))
                    test.eq(runs[1].retry_at, finished:utc():add(time.HOUR):format("2006-01-02T15:04:05.000000000Z"))
                    test.eq(state, "build")
                else
                    test.is_nil(runs[1].retry_at)
                    test.eq(state, oversized and "failed" or "done")
                end
                local count = #steps.events(h)
                test.is_true(assert(actor(h, { op = "complete", envelope = input })).acknowledged)
                test.eq(#steps.events(h), count)
            end
        end)
        test.it("rejects malformed Flow outputs before settling the attempt", function()
            local h, entry, ref = setup()
            local input = envelope(entry, ref, "completed")
            for _, invalid in ipairs({ '{}', '[]', '[1]', '"result"' }) do
                input.outputs = json.decode(invalid)
                local ack, err = actor(h, { op = "complete", envelope = input })
                test.is_nil(ack)
                test.not_nil(err)
                test.eq(err:kind(), errors.INVALID)
            end
            test.eq(reports(h, entry.item), 0)
        end)
        test.it("recovers a crash before report and acknowledges duplicates without another append",function()
            local h,e,ref=setup()
            test.eq(reports(h,e.item),0)
            local env=envelope(e,ref)
            assert(actor(h,{op="probe",mode="crash_before_report"}))
            local out,err=actor(h,{op="complete",envelope=env})
            test.is_nil(out);test.not_nil(err);test.eq(err:details().code,"completion_interrupted")
            test.eq(reports(h,e.item),0)
            assert(actor(h,{op="complete",envelope=env}))
            local n=#steps.events(h)
            assert(actor(h,{op="complete",envelope=env}))
            test.eq(#steps.events(h),n)
        end)
        test.it("lets a committed report win against every terminal status",function()
            for _,status in ipairs({"completed","failed","cancelled","terminated"}) do
                local h,e,ref=setup()
                assert(h.call("report",{item=e.item,visit=e.visit,attempt=e.attempt,outcome="passed",outputs={answer=42}}))
                local n=#steps.events(h)
                assert(actor(h,{op="complete",envelope=envelope(e,ref,status)}))
                test.eq(#steps.events(h),n)
                test.eq(assert(h.call("list_stage_runs",{item={id=e.item}})).stage_runs[1].outputs.answer,42)
            end
        end)
        test.it("returns a retryable item conflict when a concurrent report commits first",function()
            local h,e,ref=setup()
            assert(actor(h,{op="probe",mode="cas_report"}))
            local result, err = actor(h,{op="complete",envelope=envelope(e,ref)})
            test.is_nil(result)
            test.eq(err:kind(), errors.CONFLICT)
            test.eq(err:details().code, "version_mismatch")
            test.is_true(err:retryable())
            test.is_true(assert(actor(h, { op = "complete", envelope = envelope(e, ref) })).acknowledged)
            local runs=assert(h.call("list_stage_runs",{item={id=e.item}})).stage_runs
            test.eq(#runs,1);test.eq(runs[1].outcome,"passed");test.eq(runs[1].outputs.answer,42)
        end)
        test.it("commits only the winning route for two competing terminal callbacks", function()
            local h, entry, ref = setup()
            local pending = {}
            for i, status in ipairs({ "completed", "failed" }) do
                pending[i] = assert(h.executor:async("app:work_call", { op = "direct", board_id = h.id,
                    request = { target = "app:stage_delivery_actor",
                        input = { op = "complete", board_id = h.id, envelope = envelope(entry, ref, status) } } }))
            end
            local acknowledged = 0
            for _, callback in ipairs(pending) do
                local deadline = time.after("120s")
                local selected = channel.select({ callback:response():case_receive(), deadline:case_receive() })
                assert(selected.channel ~= deadline, "terminal callback timed out")
                local payload, err = callback:result()
                if err then
                    test.eq(err:kind(), errors.CONFLICT)
                    test.eq(err:details().code, "version_mismatch")
                else
                    test.is_true(assert(payload:data()).acknowledged)
                    acknowledged = acknowledged + 1
                end
            end
            test.is_true(acknowledged > 0)
            local stage = assert(h.call("list_stage_runs", { item = { id = entry.item } })).stage_runs[1]
            local routed = ({ passed = "done", failed = "failed" })[stage.outcome]
            test.not_nil(routed, stage.outcome)
            test.eq(assert(h.call("get", { item = { id = entry.item } })).item.state, routed)
            test.eq(reports(h, entry.item), 1)
            local transitions = 0
            for _, event in ipairs(steps.events(h)) do
                if event.type == "kickside.work.events:item.transitioned" and event.body.item == entry.item
                    and event.body.from == "build" then
                    transitions = transitions + 1
                    test.eq(event.body.transition, stage.outcome)
                end
            end
            test.eq(transitions, 1)
        end)
        test.it("anchors a failing callback's retry at its finish plus backoff", function()
            local h, entry, ref = setup({ backoff = "PT1H" })
            local result = assert(actor(h, { op = "complete", envelope = envelope(entry, ref, "failed") }))
            test.is_true(result.acknowledged)
            local runs = assert(h.call("list_stage_runs", { item = { id = entry.item } })).stage_runs
            test.eq(#runs, 1)
            test.eq(runs[1].outcome, "failed")
            local finished = assert(time.parse(time.RFC3339, runs[1].finished_at))
            test.eq(runs[1].retry_at, finished:utc():add(3600000000000):format("2006-01-02T15:04:05.000000000Z"))
            for _, event in ipairs(steps.events(h)) do
                if event.type == "kickside.work.events:stage.entered" and event.body.item == entry.item then
                    test.eq(event.body.attempt, 1)
                end
            end
        end)
        test.it("acknowledges a retired stage row while its item locator still exists",function()
            local h,e,ref=setup()
            local report = steps.call(h, "report", { item = e.item, visit = e.visit, attempt = e.attempt, outcome = "passed" })
            test.eq(report.outcomes[1].status, "applied")
            test.eq(steps.call(h, "get", { item = { id = e.item } }).item.state, "done")
            local until_at = clock.deadline(0, time.now():add(366 * 24 * time.HOUR))
            test.is_false(steps.retention_prune(h.id, 500, nil, until_at).more)
            test.eq(#steps.call(h, "list_stage_runs", { item = { id = e.item } }).stage_runs, 0)
            local n=#steps.events(h)
            assert(actor(h,{op="complete",envelope=envelope(e,ref)}))
            test.eq(#steps.events(h),n)
        end)
        test.it("ignores stale visits, stale attempts and missing items",function()
            for _,mode in ipairs({"visit","attempt","missing"}) do
                local h,e,ref=setup()
                local env=envelope(e,ref)
                if mode=="visit" then env.token.visit=e.visit+100
                elseif mode=="attempt" then env.token.attempt=e.attempt+1
                else env.token.item=uuid.v4() end
                local n=#steps.events(h)
                assert(actor(h,{op="complete",envelope=env}))
                test.eq(#steps.events(h),n)
            end
        end)
        test.it("preserves a stage delivery in trash and launches the retained attempt on restore", function()
            local h, entry = setup()
            test.eq(steps.one(h, { op = "delete", item = entry.item }).status, "applied")
            local deferred = assert(launch(h, entry))
            test.eq(assert(actor(h, { op = "observed" })).calls, 0)
            test.eq(steps.one(h, { op = "restore", item = entry.item }).status, "applied")
            test.is_false(deferred.success, "the launcher acknowledged its only delivery while the visit was in trash")
            test.is_true(deferred.error.retriable)
            test.is_true(assert(launch(h, entry)).success)
            test.eq(assert(actor(h, { op = "observed" })).calls, 1)
            test.eq(rows.scalar("SELECT COUNT(*) AS n FROM kickside_work_stage_run WHERE board_id = $1 AND item_id = $2",
                { h.id, entry.item }), 1)
        end)
        test.it("redelivers a trashed attempt through the owned launcher after restore", function()
            local h, entry = setup({ real = true, manual = true })
            local item = { id = entry.item }
            test.eq(steps.one(h, { op = "delete", item = item.id }).status, "applied")
            local launcher = assert(binding(h, { op = "launcher_id" }))
            local owner = { kind = "automation", id = launcher }
            local filter = { job_type = "kickside.automation:round" }
            local before = assert(jobs.list_owner_jobs(owner, filter, 1))[1]
            assert(binding(h, { op = "resume_launcher" }))
            local round = assert(assert(jobs.list_owner_jobs(owner, filter, 1))[1], "launcher round is enrolled")
            steps.wait_for_job(round.id :: string, function(job): boolean
                return job.execution_seq > (before and before.execution_seq or 0)
                    and job.status == "pending" and job.scheduled_at ~= nil and job.last_error == nil
            end)
            local pending = steps.call(h, "list_stage_runs", { item = item }).stage_runs
            test.eq(#pending, 1)
            test.eq(pending[1].visit, entry.visit)
            test.eq(pending[1].attempt, entry.attempt)
            test.is_nil(pending[1].outcome)
            test.is_nil(pending[1].flow_run)

            test.eq(steps.one(h, { op = "restore", item = item.id }).status, "applied")
            steps.wait_for_meta(h.id, "the retained Flow to complete after restore", function()
                return reports(h, item.id) == 1 and steps.call(h, "get", { item = item }).item.state == "done"
            end)
            local completed = steps.call(h, "list_stage_runs", { item = item }).stage_runs
            test.eq(#completed, 1)
            test.eq(completed[1].visit, entry.visit)
            test.eq(completed[1].attempt, entry.attempt)
            test.eq(completed[1].outcome, "passed")
            test.not_nil(completed[1].flow_run)
        end)
        test.it("records a terminal callback in trash and preserves it on restore", function()
            for _, regional in ipairs({ false, true }) do
                local h, entry, ref = setup({ regional = regional })
                test.is_true(assert(launch(h, entry)).success)
                test.eq(steps.one(h, { op = "delete", item = entry.item }).status, "applied")
                local completion = envelope(entry, ref, "completed")
                test.is_true(assert(actor(h, { op = "complete", envelope = completion })).acknowledged)
                test.eq(reports(h, entry.item), 1)
                local head = #steps.events(h)
                test.is_true(assert(actor(h, { op = "complete", envelope = completion })).acknowledged)
                test.eq(#steps.events(h), head)
                test.eq(steps.one(h, { op = "restore", item = entry.item }).status, "applied")
                local stage = assert(h.call("list_stage_runs", { item = { id = entry.item } })).stage_runs[1]
                test.eq(stage.outcome, "passed")
                test.is_true(assert(launch(h, entry)).success)
                test.eq(assert(actor(h, { op = "observed" })).calls, 1)
            end
        end)
        test.it("fences regional visits and completes the active region",function()
            local h,e,ref=setup({regional=true})
            local env=envelope(e,ref,"completed");env.token.visit=e.visit-1
            assert(actor(h,{op="complete",envelope=env}));test.eq(reports(h,e.item),0)
            env.token.visit=e.visit
            assert(actor(h,{op="complete",envelope=env}));test.eq(reports(h,e.item),1)
        end)
        test.it("routes retry completion and fences the preceding attempt",function()
            local h,e,ref=setup({retry=true, policy={stage_max_active_runs=1}})
            test.is_true(e.defer_stage_timeout)
            local env=envelope(e,ref)
            assert(actor(h,{op="complete",envelope=env}))
            steps.wait_for("completion retry",function()
                for _,event in ipairs(steps.events(h)) do
                    if event.type=="kickside.work.events:stage.entered" and event.body.attempt==2 then
                        test.is_true(event.body.defer_stage_timeout)
                        test.is_nil(timer_due(h, event.body))
                        return true
                    end
                end
                return false
            end)
            local n=#steps.events(h)
            assert(actor(h,{op="complete",envelope=env}));test.eq(#steps.events(h),n)
            env.token.attempt=2
            assert(actor(h,{op="complete",envelope=env}))
            test.eq(assert(h.call("get",{item={id=e.item}})).item.state,"failed")
        end)
        test.it("anchors callback retry to the first attempt's recorded finish", function()
            local h, entry, ref = setup({ retry = true, backoff = "PT0.2S" })
            assert(actor(h, { op = "complete", envelope = envelope(entry, ref) }))
            local function runs()
                return assert(h.call("list_stage_runs", { item = { id = entry.item } })).stage_runs
            end
            steps.wait_for("retry after callback", function() return #runs() == 2 end)
            local attempts = runs()
            local finished = assert(time.parse(time.RFC3339, attempts[2].finished_at))
            local expected = finished:utc():add(200 * time.MILLISECOND):format("2006-01-02T15:04:05.000000000Z")
            test.is_true(attempts[1].started_at >= expected)
            local scheduled
            for _, event in ipairs(steps.events(h)) do
                if event.type == "kickside.work.events:timer.fired" and event.body.timer == "$retry:2" then
                    scheduled = event.body.scheduled_at
                end
            end
            test.eq(scheduled, expected)
        end)
        test.it("rejects foreign board tokens unknown fields and invalid locators",function()
            local h,e,ref=setup()
            for _,mode in ipairs({"board","unknown","uuid","visit","attempt","envelope","ref","run","error"}) do
                local env=envelope(e,ref)
                if mode=="board" then env.token.board_id=uuid.v4()
                elseif mode=="unknown" then env.token.input={secret=true}
                elseif mode=="uuid" then env.token.item="no"
                elseif mode=="envelope" then env.input={private=true}
                elseif mode=="ref" then env.flow_ref.extra=true
                elseif mode=="run" then env.run_id=nil
                elseif mode=="error" then env.error={code="failed",message=string.rep("x",4097)}
                else env.token[mode]=0 end
                local out,err=actor(h,{op="complete",envelope=env})
                test.is_nil(out);test.not_nil(err)
            end
            test.eq(reports(h,e.item),0)
        end)
        test.it("enforces live board WRITE on completion",function()
            local h,e,ref=setup()
            local other=fixture.user(h, "admin", "app:stage_fixture_calls")
            assert(h.call("grant",{subject_id=h.actor:id(),mask=15}))
            local out,err=other("direct",{target="app:stage_delivery_actor",input={op="complete",board_id=h.id,envelope=envelope(e,ref)}})
            test.is_nil(out);test.not_nil(err)
            test.eq(reports(h,e.item),0)
        end)
        test.it("refuses another authorized user's principal before completion",function()
            local h,e,ref=setup()
            local other,id=fixture.user(h, "admin", "app:stage_fixture_calls")
            assert(h.call("grant",{subject_id=id,mask=3}))
            local out,err=other("direct",{target="app:stage_delivery_actor",input={op="complete",board_id=h.id,envelope=envelope(e,ref)}})
            test.is_nil(out);test.not_nil(err);test.eq(err:details().code,"stage_launch_principal_denied")
            test.eq(reports(h,e.item),0)
        end)
        test.it("launches the pinned Flow version on retry and the rebound version for a new item", function()
            local h, _, v1, decl = setup({ real = true, manual = true, unstarted = true, retry = true, crash = true })
            local old = steps.create(h, "task")
            local v2 = assert(binding(h, { op = "publish_success_version", id = v1.id }))
            test.eq(v2.version, 2)
            decl.processes[1].states[2].run.flow_ref = v2
            assert(h.call("apply_schema", { declaration = decl }))
            local fresh = steps.create(h, "task")
            assert(binding(h, { op = "resume_launcher" }))
            for _, item in ipairs({ old, fresh }) do
                test.eq(steps.one(h, { op = "transition", item = item, transition = "start" }).status, "applied")
            end
            steps.wait_for("launcher completion of both generations", function()
                return assert(steps.get(h, old)).item.state == "failed" and assert(steps.get(h, fresh)).item.state == "done"
            end)
            for version, count in ipairs({ 2, 1 }) do
                test.eq(rows.scalar("SELECT COUNT(*) AS n FROM workflow_runs WHERE workflow_id = $1 AND version = $2",
                    { v1.id, version }), count)
            end
        end)
        test.it("admits one real run across delivery replay and publishes completion without a report",function()
            local h,e,ref=setup({real=true,manual=true})
            local launcher=assert(binding(h,{op="launcher"}))
            local req={config={board_id=h.id},input=e,sink_op="upsert",origin=launcher.id,
                automation_ref={kind="automation",id=launcher.id,revision=1},identity_key="replay",idempotency_key="generation/1"}
            local one=assert(actor(h,{op="deliver",request=req}));test.is_true(one.success)
            req.idempotency_key="generation/2"
            local two=assert(actor(h,{op="deliver",request=req}));test.is_true(two.success)
            if two.dest_ref then test.eq(one.dest_ref.run_id,two.dest_ref.run_id) else test.eq(two.result,"noop") end
            steps.wait_for("real run completion",function() return reports(h,e.item)==1 end)
            test.eq(rows.scalar("SELECT COUNT(*) AS n FROM workflow_runs WHERE workflow_id=$1",{ref.id}),1)
            test.eq(assert(h.call("get",{item={id=e.item}})).item.state,"done")
            local runs = steps.call(h, "list_stage_runs", { item = { id = e.item } }).stage_runs
            test.eq(#runs, 1)
            test.eq(runs[1].outcome, "passed")
            test.eq(runs[1].flow_run, one.dest_ref.run_id)
            test.eq(runs[1].outputs.result.answer, 42)
            test.eq(json.encode(runs[1].outputs.result.object), "{}")
            test.eq(json.encode(runs[1].outputs.result.list), "[]")
            test.eq(json.encode(runs[1].outputs.result.values), "[1,null,3]")
        end)
        test.it("routes a real launcher-driven crash immediately without waiting for the stage timeout",function()
            local h, entry = setup({ real = true, crash = true })
            local item = { id = entry.item }
            steps.wait_for_meta(h.id, "crashing Flow completion", function()
                local runs = steps.call(h, "list_stage_runs", { item = item }).stage_runs
                return #runs == 1 and runs[1].outcome == "failed"
                    and steps.call(h, "get", { item = item }).item.state == "failed"
            end)
            local runs = steps.call(h, "list_stage_runs", { item = item }).stage_runs
            test.eq(#runs, 1)
            test.eq(runs[1].outcome, "failed")
            test.eq(steps.call(h, "get", { item = item }).item.state, "failed")
        end)
        test.it("deletes the real owned launcher with its board in one generic delete",function()
            local h=fixture.board({ bare = true, policy = "app:stage_fixture_calls" })
            local ref=assert(binding(h,{op="flow"}))
            local d={key_prefix=h.prefix,fields={},item_types={{id="task",process="p",fields={}}},processes={{id="p",initial="ready",states={{id="ready",category="unstarted"},{id="build",category="started",kind="automated",run={stage="Build",flow_ref=ref}}}}}}
            assert(h.call("apply_schema",{declaration=d}))
            local launcher=assert(binding(h,{op="launcher"}))
            test.eq(assert(binding(h,{op="launcher_owner"})),h.id)
            local accepted=assert(actor(h,{op="teardown"}))
            test.is_true(accepted.in_progress)
            steps.deleted(h.id, "board deletion")
            test.is_false(steps.exists(launcher.id))
        end)
        test.it("deletes the board and its launcher through the board contract's delete",function()
            local h=fixture.board({ bare = true, policy = "app:stage_fixture_calls" })
            local ref=assert(binding(h,{op="flow"}))
            local d={key_prefix=h.prefix,fields={},item_types={{id="task",process="p",fields={}}},processes={{id="p",initial="ready",states={{id="ready",category="unstarted"},{id="build",category="started",kind="automated",run={stage="Build",flow_ref=ref}}}}}}
            assert(h.call("apply_schema",{declaration=d}))
            local launcher=assert(binding(h,{op="launcher"}))
            local deletion=steps.call(h,"delete",{})
            test.is_true(deletion.in_progress)
            steps.deleted(h.id,"board deletion",deletion.job_id :: string)
            test.is_false(steps.exists(launcher.id))
        end)
        test.it("refuses deleting a board whose launcher its operator owns, naming the launcher",function()
            local h=fixture.board({ bare = true, policy = "app:stage_fixture_calls" })
            local launcher=assert(binding(h,{op="operator_launcher"}))
            local refused,err=actor(h,{op="teardown"})
            test.is_nil(err)
            test.is_false(refused.success)
            test.eq(refused.kind,errors.CONFLICT)
            test.eq(refused.details.code,"component_delete_blocked_by_child")
            test.eq(refused.details.reason,"not_owned")
            test.eq(refused.details.child.component_id,launcher)
            test.is_true(steps.exists(h.id))
            test.is_true(steps.exists(launcher))
        end)
    end)
end
return {run=test.run_cases(define), bounded=test.run_cases(bounded)}
