-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local broker = require("broker")
local client = require("df_client")
local node_reader = require("node_reader")
local data_reader = require("data_reader")
local json = require("json")
local time = require("time")
local uuid = require("uuid")
local commit = require("commit")
local consts = require("consts")
local dataflow_repo = require("dataflow_repo")
local logic = require("logic")
local read_page = require("read_page")
local identity = require("identity")
local clock = require("clock")
local sql = require("sql")
local activation_repo = require("activation_repo")
local database = require("database")
local publish_keys = require("publish_keys")
local security = require("security")
local logger = require("logger")
local records = require("records")
local browsers = require("browsers")

local SUPERSEDED_MESSAGE = "Polish was superseded because a newer page revision was published. It does not start again by itself."
local PAGE_WAIT_MESSAGE = "Open the page to start polishing."
local PAGE_AGAIN_MESSAGE = "Open the page again to continue polishing. The run keeps its rounds, time and tokens."
local STOPPED_MESSAGE = "Polish was stopped. It does not start again by itself."
local FIRST_PICTURES_MESSAGE = "Polish has an open page and takes the first pictures."
local CLAIM_TIMEOUT = 10 * 60
local ROUND = "kickside.dashboards.agent:polish_round"
local failure = read_page.failure

local function stored_run(run_id)
    local nodes, err = node_reader.with_dataflow(run_id)
        :with_node_types("userspace.dataflow.node.cycle:cycle")
        :fetch_options({ config = true }):all()
    if not nodes then return nil, err end
    -- A polish workflow has one root cycle. Never operate on other workflows owned by the caller.
    if #nodes ~= 1 or nodes[1].config.func_id ~= ROUND then return nil end
    local node = nodes[1]
    local rows, read_err = data_reader.with_dataflow(run_id):with_nodes(node.node_id)
        :with_data_types("cycle.state"):with_data_keys("cycle_state")
        :fetch_options({ replace_references = true }):all()
    if not rows then return nil, read_err end
    local latest, iteration = nil, 0
    for _, row in ipairs(rows) do
        local number = row.metadata and row.metadata.iteration or 0
        if number > iteration then latest, iteration = row, number end
    end
    if not latest then return node.config.initial_state end
    local content = latest.content
    if type(content) == "string" then content = json.decode(content) end
    if type(content) == "table" then return content.state, nil, content.last_result end
end

local function open_run(params)
    if type(params) ~= "table" or type(params.run_id) ~= "string" or not params.run_id:find("%S") then
        return nil, failure("invalid_polish", "Give a non-empty run_id.")
    end
    for key in pairs(params) do
        if key ~= "run_id" then return nil, failure("invalid_polish", "Unknown input field.") end
    end
    local actor = security.actor()
    local actor_id = actor and actor:id()
    if not actor_id or actor_id == "" then return nil, failure("denied", "Run unavailable.") end
    local workflow = dataflow_repo.get_by_user(params.run_id, actor_id)
    if not workflow or workflow.actor_id ~= actor_id then
        return nil, failure("not_found", "Polish run unavailable.")
    end
    local run, err = stored_run(params.run_id)
    if err then return nil, failure("internal", "Could not read the polish run.") end
    if not run then return nil, failure("not_found", "Polish run unavailable.") end
    return { status = workflow.status, run = run }
end

local function continuation(run_id)
    local workflow, err = dataflow_repo.get(run_id)
    if not workflow then return nil, err or "Workflow unavailable" end
    return workflow.metadata and workflow.metadata.polish_continuation
end

-- Keep the decision in the workflow, using its lifecycle lock and transaction.
-- In SQLite the dataflow and dashboard tables can share a single writer.
local function with_run_guard(run_id, decide)
    local db = sql.get(consts.APP_DB)
    if not db then return failure("internal", "Could not open the polish run guard.") end
    local tx = db:begin()
    if not tx then
        db:release()
        return failure("internal", "Could not open the polish run guard.")
    end
    local ok, result = pcall(function()
        local status = activation_repo.lock_workflow_tx(tx, run_id)
        if not status then return failure("internal", "Could not lock the polish run.") end
        local rows, read_err = sql.builder.select("metadata"):from("dataflows")
            :where("dataflow_id = ?", run_id):run_with(tx):query()
        if read_err or not rows or not rows[1] then
            return failure("internal", "Could not read the locked polish run.")
        end
        local metadata = type(rows[1].metadata) == "string" and json.decode(rows[1].metadata) or rows[1].metadata
        local decision = type(metadata) == "table" and metadata.polish_continuation or nil
        local reply, update, recovery = decide(status, decision, tx, metadata)
        if not update then return reply end
        local changes = { polish_continuation = update }
        if recovery then
            local recoveries = metadata.polish_claim_recoveries or {}
            recoveries[#recoveries + 1] = recovery
            changes.polish_claim_recoveries = recoveries
        end
        local _, err = commit.tx_execute(tx, run_id, uuid.v7(), {
            { type = consts.COMMAND_TYPES.UPDATE_WORKFLOW, payload = { metadata = changes } },
        }, { publish = false })
        if err then return failure("internal", "Could not record the polish run decision.") end
        local _, commit_err = tx:commit()
        if commit_err then return failure("internal", "Could not commit the polish run decision.") end
        return reply
    end)
    tx:rollback()
    db:release()
    if not ok then error(result) end
    return result
end

-- The run ended a round without a browser, or it never had one. It goes on when the person opens the page.
local function waiting_for_open(run)
    return run.state == "paused" and run.step == "waiting_for_page"
end

-- 24 hours after the last round, or after the start of a run without a round. A run from before waits_from counts from the build.
local function expired(run)
    if not waiting_for_open(run) then return false end
    if type(run.waits_from) == "number" then return run.waits_from <= clock.now() - records.WAITS end
    return type(run.built_at) == "string" and run.built_at <= clock.iso(clock.now() - records.WAITS)
end

local EXPIRED_MESSAGE = "Polish expired: nobody opened the page for 24 hours. It does not start again by itself."

local function stale_claim(decision)
    return decision and decision.state == "claimed"
        and (decision.claimed_at == nil or decision.claimed_at <= clock.now() - CLAIM_TIMEOUT)
end

local function can_claim(decision)
    return not decision or decision.state == "available" or stale_claim(decision)
end

local function claim_recovery(decision, action)
    if stale_claim(decision) then
        return { action = action, recovered_at = clock.now(), claimed_at = decision.claimed_at }
    end
end

local function paused_run(run_id)
    if type(run_id) ~= "string" or not run_id:find("%S") then
        return nil, failure("invalid_polish", "Give a non-empty continue_run_id.")
    end
    local info, err = open_run({ run_id = run_id })
    if not info then return nil, err end
    local decision, read_err = continuation(run_id)
    if read_err then return nil, failure("internal", "Could not check the polish run.") end
    if not can_claim(decision) then
        return nil, failure("run_not_paused", decision.message or "This polish run cannot continue.")
    end
    if info.status ~= "completed" or info.run.state ~= "paused" then
        local pending = info.status == "running" or info.status == "pending" or info.status == "waiting"
        return nil, failure("run_not_paused", "Only a paused polish run can continue."), pending
    end
    if expired(info.run) then return nil, failure("run_not_paused", EXPIRED_MESSAGE) end
    return info.run
end

local function claim_run(run_id)
    local run, err = paused_run(run_id)
    if not run then return err end
    return with_run_guard(run_id, function(status, decision)
        if status ~= "completed" or not can_claim(decision) then
            return failure("run_not_paused", "This polish run cannot continue.")
        end
        local token = uuid.v7()
        return { run = run, token = token }, { state = "claimed", claimed_at = clock.now(), token = token },
            claim_recovery(decision, "continue")
    end)
end

local function finish_continuation(run_id, token, result)
    local update = { state = "available" }
    if result.run_id then
        update = { state = "continued", run_id = result.run_id }
    elseif result.state == "superseded" then
        update = { state = result.state, message = result.message }
    end
    local reply = with_run_guard(run_id, function(_, decision, tx)
        if not decision or decision.state ~= "claimed" or decision.token ~= token then
            return failure("run_not_paused", "The continuation claim is no longer active.")
        end
        if result.run_id then
            -- Commit the launch and the parent link together. A claim can expire only before launch.
            local activation, err = commit.request_activation_tx(tx, result.run_id, {
                dataflow_id = result.run_id, init_func_id = "userspace.dataflow.session:artifact",
            })
            if err or not activation or activation.terminal then
                return failure("internal", "Could not activate the polish continuation.")
            end
            return { generation = activation.generation }, update
        end
        return result, update
    end)
    if not reply.generation then return reply end
    pcall(commit.notify_activation, result.run_id, reply.generation)
    return result
end

local function run_summary(run)
    local limits = run.limits
    if not limits then return nil end
    return ("Polish started from revision %s. Limits are %s rounds, %s active minutes and %s tokens. Say stop to stop polishing.")
        :format(run.start_revision, limits.rounds, limits.minutes, limits.tokens)
end

-- The public note of a failed run. The failed agent node's error carries a code (AGENT_LOAD_FAILED, AGENT_EXEC_FAILED)
-- and a message that can hold provider text, so only the code reaches the note (logic.failure_note); the raw detail
-- goes to the log. The cycle never runs again after a failed node, so the run state it saved still says "running".
local function failure_note(run_id, workflow)
    local code, detail
    local nodes = node_reader.with_dataflow(run_id):with_node_types("userspace.dataflow.node.agent:node")
        :fetch_options({ config = false }):all()
    for _, node in ipairs(nodes or {}) do
        local meta = node.status == "failed" and type(node.metadata) == "table" and node.metadata or nil
        if meta then
            local err = meta.error
            code = type(err) == "table" and err.code or nil
            detail = type(err) == "table" and err.message or err
            if type(detail) ~= "string" or not detail:find("%S") then detail = meta.status_message end
            if type(detail) == "string" and detail:find("%S") then break end
            detail = nil
        end
    end
    local meta = workflow and workflow.metadata
    if not detail and type(meta) == "table" and type(meta.status_message) == "string" then detail = meta.status_message end
    logger:warn("dashboards: a polish run failed", {
        run_id = run_id, code = tostring(code), detail = type(detail) == "string" and detail:sub(1, 1000) or nil,
    })
    return logic.failure_note(code)
end

local function live_page(page_id)
    local reply, err = identity.run("kickside.dashboards.agent:polish_snapshot", { page_id = page_id })
    if not reply then return nil, failure(err.code, err.message) end
    if not reply.result.ok then return nil, reply.result end
    return reply.result.page
end

-- The browser that takes the pictures now, for people.
local function browser_view(row)
    if not row or not row.browser then return nil end
    return { kind = row.browser, name = row.browser == browsers.USER and "The open page of the user" or row.browser_name or "A server browser" }
end

-- Why the page opener gave no page.
local function server_view(row)
    if not row or not row.browser_reason then return nil end
    return { unavailable = row.browser_reason, message = row.browser_message }
end

local function run_status(params, row)
    local info, err = open_run(params)
    if not info then return err end
    local run = info.run
    local state = run.state
    if info.status == "cancelled" or info.status == "terminated" then
        state = "stopped"
    elseif info.status == "failed" then
        state = "failed"
    elseif info.status == "completed" and state == "running" then
        state = "done"
    end
    local workflow, read_err = dataflow_repo.get(params.run_id)
    if read_err then return failure("internal", "Could not check the polish run.") end
    local metadata = workflow and workflow.metadata
    local decision = metadata and metadata.polish_continuation
    local stopped = metadata and metadata.polish_final
    if stopped then state = stopped.state or "stopped" end
    local continued = decision and decision.run_id
    if state == "paused" then
        if decision and decision.state == "superseded" then
            state = "superseded"
        elseif decision and decision.state == "stopping" then
            state = "stopped"
        elseif not continued and expired(run) then
            state = "expired"
        elseif not continued and waiting_for_open(run) then
            local page = live_page(run.page_id)
            if page and page.revision ~= (run.final_revision or run.last_published_revision or run.start_revision) then state = "superseded" end
        end
        if row and row.state == "waiting" and state ~= "paused" then
            browsers.changed(row, { state = state, reason = records.NONE })
        end
    end
    local step = run.step
    if step == "waiting_for_page" then
        step = nil
        if state == "paused" and waiting_for_open(run) and not continued then
            step = "waiting_for_page"
        elseif state == "running" then
            -- The cycle saves its round state after the polisher node ends.
            local nodes, read_err = node_reader.with_dataflow(params.run_id)
                :with_node_types("userspace.dataflow.node.agent:node"):all()
            if not nodes or read_err then return failure("internal", "Could not read the polish round.") end
            -- The row knows whether a page takes the pictures of this run.
            step = #nodes > 0 and "polish" or row and row.browser and "first_pictures" or "waiting_for_page"
        end
    end
    -- A later round can also wait for a page.
    if state == "running" and row and row.state == "running" and row.reason == browsers.NO_BROWSER then step = "waiting_for_page" end
    local final = stopped or run
    local restored = final.restored_from
    local paused = state == "paused"
    local capture_retries, capture_lost, capture_dropped = 0, 0, 0
    for _, entry in ipairs(run.log or {}) do
        capture_retries = capture_retries + (entry.capture_retries or 0)
        capture_lost = capture_lost + (entry.capture_lost or 0)
        capture_dropped = capture_dropped + (entry.capture_dropped or 0)
    end
    -- The rounds that had a browser.
    local made = 0
    for _, entry in ipairs(run.log or {}) do
        if entry.status ~= nil then made = made + 1 end
    end
    -- The workflow saves its state when a step ends, and its first step takes the first pictures. The row follows the round
    -- at once.
    local round, used = run.round, run.used
    if row and row.run_id == params.run_id and type(row.round) == "number" and row.round > (tonumber(round) or 0) then
        round, used = row.round, {}
        for key, value in pairs(run.used or {}) do used[key] = value end
        used.rounds = math.max(tonumber(used.rounds) or 0, row.round)
    end
    local review = run.last_review
    local pause_note = (paused or state == "done") and run.pause_note or nil
    if state == "stopped" then pause_note = final.note end
    if state == "failed" then pause_note = failure_note(params.run_id, workflow) end
    return {
        message = state == "superseded" and SUPERSEDED_MESSAGE
            or continued and (waiting_for_open(run) and "Polish continued when the page opened." or "Polish continued.")
            or state == "expired" and EXPIRED_MESSAGE
            or step == "waiting_for_page" and (made > 0 and PAGE_AGAIN_MESSAGE or PAGE_WAIT_MESSAGE)
            or step == "first_pictures" and FIRST_PICTURES_MESSAGE
            or state == "stopped" and STOPPED_MESSAGE or run_summary(run),
        run_id = params.run_id,
        browser = browser_view(row), server_browser = server_view(row),
        continued_run_id = continued,
        capture_retries = capture_retries, capture_lost = capture_lost, capture_dropped = capture_dropped,
        state = state, round = round, step = step, used = used, limits = run.limits,
        start_revision = run.start_revision, last_published_revision = final.final_revision or run.last_published_revision or run.start_revision,
        final_revision = final.final_revision,
        restored_from = restored and { run_id = params.run_id, round = restored.round, revision = restored.revision },
        pause_reason = paused and run.pause_reason or nil, pause_note = pause_note,
        below_goal = state == "done" and run.below_goal or nil,
        question = run.question,
        rounds = (type(run.log) == "table" and #run.log > 0) and run.log or nil, widths = run.widths, themes = run.themes, min_scores = run.min_scores,
        last_review = review and {
            revision = review.revision, beauty = review.beauty, task_fit = review.task_fit, impact = review.impact, findings = review.findings,
        } or nil,
    }
end

-- The status of a run that has no workflow: it is starting, or it could not start.
local ROW_MESSAGES = {
    starting = "Polish is starting.",
    not_started = "Polish did not start, because its model is not available on this host. An administrator can check the settings polisher_model and reviewer_model.",
    failed = "Polish could not start.",
}

local function row_status(row)
    local state = ROW_MESSAGES[row.state] and row.state or "failed"
    return { state = state, message = ROW_MESSAGES[state], start_revision = row.base_revision }
end

local MAX_WAIT = 45

-- Waits until the stored row changes. A run that ended, and a run without a row, has nothing to wait for.
local function wait_for_change(row, seconds: number)
    local deadline = time.now():unix_nano() + seconds * 1e9
    while records.is_active(row) and time.now():unix_nano() < deadline do
        time.sleep("500ms")
        local now = records.get(row.id)
        if now then now = records.refresh(now) end
        if not now or now.version ~= row.version then return now or row end
    end
    return row
end

local function status(params)
    if type(params) ~= "table" or (params.run_id == nil) == (params.page_id == nil) then
        return failure("invalid_polish", "Give exactly one of run_id and page_id.")
    end
    for key in pairs(params) do
        if key ~= "run_id" and key ~= "page_id" and key ~= "wait_seconds" then return failure("invalid_polish", "Unknown input field.") end
    end
    local wait = params.wait_seconds
    if wait ~= nil and (type(wait) ~= "number" or wait < 0 or wait > MAX_WAIT or wait ~= math.floor(wait)) then
        return failure("invalid_polish", "Give wait_seconds as a whole number from 0 to " .. MAX_WAIT .. ".")
    end
    local row
    local page_id, refused
    if params.page_id ~= nil then
        local actor = security.actor()
        if type(params.page_id) ~= "string" or not params.page_id:find("%S") then
            return failure("invalid_polish", "Give a non-empty page_id.")
        end
        -- A person without the view right gets the answer of a page without a run.
        local err
        if actor and read_page.can_view(params.page_id) then row, err = records.newest(actor:id(), params.page_id) end
        if err then return failure("internal", "Could not read the polish run.") end
        refused = failure("not_found", "There is no polish run on this page.")
        if not row then return refused end
        page_id = params.page_id
    else
        local info, err = open_run({ run_id = params.run_id })
        if not info then return err end
        page_id, refused = info.run.page_id, failure("not_found", "Polish run unavailable.")
        if not read_page.can_view(page_id) then return refused end
        row = records.by_run(params.run_id)
        if row then row = records.refresh(row) end
    end
    if row and type(wait) == "number" and wait > 0 then
        row = wait_for_change(row, wait)
        -- The person can lose the view right during the wait.
        if not read_page.can_view(page_id) then return refused end
    end
    local run_id = params.run_id or row.run_id
    if not run_id then return row_status(row) end
    return run_status({ run_id = run_id }, row)
end

local function workflow_active(status)
    return status == "running" or status == "pending" or status == "waiting"
end

-- Publish the start snapshot or the snapshot taken before a round.
local function restore(params)
    if ctx.get("dashboard_polish_page_id") then
        return failure("wrong_page", "A polish round may change only its own page.")
    end
    if type(params) == "table" and params.round ~= nil
        and (type(params.round) ~= "number" or params.round < 1 or params.round ~= math.floor(params.round)) then
        return failure("invalid_polish", "Give round as a whole number from 1, or leave it out for the start of the run.")
    end
    if type(params) == "table" then
        local base_revision = params.base_revision
        if base_revision ~= nil and (type(base_revision) ~= "number" or base_revision < 1
            or base_revision >= math.huge or base_revision ~= math.floor(base_revision)) then
            return failure("invalid_polish", "Give base_revision as a positive whole number.")
        end
        for key in pairs(params) do
            if key ~= "run_id" and key ~= "round" and key ~= "base_revision" then return failure("invalid_polish", "Unknown input field.") end
        end
    end
    local info, err = open_run(type(params) == "table" and { run_id = params.run_id } or params)
    if not info then return err end
    local run = info.run
    local checked = with_run_guard(params.run_id, function(status, decision, tx, metadata)
        if workflow_active(status) or (decision and decision.state == "claimed") then
            return failure("run_active", "Stop the active polish run before restoring a revision.")
        end
        if decision and decision.state == "continued" then
            local rows, read_err = sql.builder.select("status"):from("dataflows")
                :where("dataflow_id = ?", decision.run_id):run_with(tx):query()
            if read_err or not rows then
                return failure("internal", "Could not check the polish continuation.")
            end
            if rows[1] and workflow_active(rows[1].status) then
                return failure("run_active", "Stop the active polish continuation before restoring a revision.")
            end
        end
        local final = metadata and metadata.polish_final
        -- A superseded stop records the other publisher's revision for status only.
        local final_revision = final and final.state ~= "superseded" and final.final_revision
        return { ok = true, final_revision = final_revision }
    end)
    if not checked.ok then return checked end
    local base = run.start_revision
    if params.round ~= nil then
        local entry = run.log and run.log[params.round]
        if type(entry) ~= "table" or entry.base_revision == nil then
            return failure("not_found", "The run has no round " .. params.round .. ".")
        end
        base = entry.base_revision
    end
    local stored = run.snapshots and run.snapshots[tostring(base)]
    if type(stored) ~= "table" then return failure("not_found", "The run holds no stored page for revision " .. tostring(base) .. ".") end
    local reply, run_err = identity.run("kickside.dashboards.agent:polish_restore_run", {
        page_id = run.page_id, spec = stored,
        base_revision = params.base_revision or checked.final_revision or run.final_revision
            or run.last_published_revision or run.start_revision,
    })
    if not reply then
        if run_err.code == "denied" then return failure("denied", "You may not publish this page.") end
        return failure(run_err.code, run_err.message)
    end
    if not reply.result.ok then return reply.result end
    reply.result.restored_from = { run_id = params.run_id, round = params.round, revision = base }
    return reply.result
end

local function run_published_since(run_id, run, known, current)
    if current < known then return false end
    local db = database.get()
    if not db then return nil end
    local actor = security.actor()
    local revisions = publish_keys.run_revisions(db, actor:id(), run_id, run.page_id)
    db:release()
    if not revisions then return nil end
    for revision = known + 1, current do
        if not revisions[revision] then return false end
    end
    return true, revisions
end

local function stop_reply(run_id, final)
    local restored = final.restored_from
    return {
        state = final.state or "stopped",
        message = final.state == "superseded" and SUPERSEDED_MESSAGE or final.note,
        last_published_revision = final.final_revision,
        final_revision = final.final_revision,
        restored_from = restored and { run_id = run_id, round = restored.round, revision = restored.revision },
    }
end

local function restore_revision(page_id, spec, base_revision)
    local reply, err = identity.run("kickside.dashboards.agent:polish_restore_run", {
        page_id = page_id, spec = spec, base_revision = base_revision,
    })
    if not reply then return nil, err and err.code or "round_failed" end
    local result = reply.result
    if not result.ok then return nil, result.errors[1].code end
    return result.revision
end

local function stop_run(params, before_restore, on_guarded)
    if ctx.get("dashboard_polish_page_id") then
        return failure("wrong_page", "A polish round may change only its own page.")
    end
    local info, err = open_run(params)
    if not info then return err end
    local c = client.new()
    if not c then return failure("denied", "Run unavailable.") end
    local guarded = with_run_guard(params.run_id, function(status, decision)
        if decision and ((decision.state == "claimed" and not stale_claim(decision)) or decision.state == "continued") then
            return failure("cannot_stop", "This run already has a continuation. Stop the continuation instead.")
        end
        if decision and decision.state == "superseded" then
            return failure("cannot_stop", decision.message)
        end
        return { ok = true, status = status }, { state = "stopping" }, claim_recovery(decision, "stop")
    end)
    if not guarded.ok then return guarded end
    on_guarded()
    -- A paused cycle has already completed. Its stop marker prevents any new continuation.
    if guarded.status ~= "cancelled" and not (guarded.status == "completed" and info.run.state == "paused") then
        local cancelled = c:cancel(params.run_id)
        local now = not cancelled and c:get_status(params.run_id) or "cancelled"
        -- A run that paused at this moment has ended between the guard and the cancel. The stop marker holds for it too.
        if now ~= "cancelled" and not (now == "completed" and (stored_run(params.run_id) or {}).state == "paused") then
            return failure("cannot_stop", "Could not stop the polish run.")
        end
    end
    local run, _, last_result = stored_run(params.run_id)
    if not run then return failure("internal", "The run stopped, but its last revision could not be read.") end
    local workflow, read_err = dataflow_repo.get(params.run_id)
    if not workflow or read_err then return failure("internal", "Could not read the stopped polish run.") end
    local final = workflow.metadata and workflow.metadata.polish_final
    if final then return stop_reply(params.run_id, final) end

    -- The service answers status after any apply that already passed its stop check.
    if not broker.call("status", {}) then return failure("internal", "Could not wait for the pending publish.") end
    local page, page_err = live_page(run.page_id)
    if not page then return page_err end
    local known = run.final_revision or run.last_published_revision or run.start_revision
    local own, revisions = run_published_since(params.run_id, run, known, page.revision)
    if own == nil then return failure("internal", "Could not check the page's publish receipts.") end
    if own then
        if page.revision ~= known then
            run.final_revision, run.restored_from = nil, nil
        end
        -- The last round is counted from the page that it started from, so the live revision comes after it.
        logic.fold_stopped_review(run, last_result, clock.now(), revisions)
        run.last_published_revision = page.revision
        local ok, reason = logic.finalize(run, function(spec, base_revision)
            if before_restore then before_restore(base_revision) end
            return restore_revision(run.page_id, spec, base_revision)
        end)
        if ok then
            final = { final_revision = run.final_revision, restored_from = run.restored_from, note = run.low_contrast_note }
        elseif reason == "revision_conflict" then
            page, page_err = live_page(run.page_id)
            if not page then return page_err end
        else
            return failure(reason, "The run stopped, but its best reviewed revision could not be restored.")
        end
    end
    final = final or { state = "superseded", final_revision = page.revision }
    local _, err = commit.execute(params.run_id, uuid.v7(), {
        { type = consts.COMMAND_TYPES.UPDATE_WORKFLOW, payload = { metadata = { polish_final = final } } },
    })
    if err then return failure("internal", "The run stopped, but its final revision could not be recorded.") end
    return stop_reply(params.run_id, final)
end

-- The stored row follows the stop, so that the page of the person waits for the restored version and then shows it.
local function stop(params, before_restore)
    local row
    local result = stop_run(params, before_restore, function()
        row = records.by_run(params.run_id)
        if row then browsers.changed(row, { state = "stopping" }) end
    end)
    -- A run that goes on, or that had ended before, keeps its state.
    if row and result.ok == false and not (records.is_active(row) and records.ended_state(row)) then
        browsers.changed(row, { state = row.state })
    elseif row then
        browsers.stopped(row)
        browsers.end_round(row.id)
        browsers.changed(row, {
            state = result.state == "superseded" and "superseded" or "stopped", browser = records.NONE, round_started_at = records.NONE,
            last_revision = type(result.final_revision) == "number" and result.state ~= "superseded" and result.final_revision or nil,
        })
    end
    return result
end

-- True when the version of the page is the one that the run started from, or one that the run published. Nil when the
-- receipts cannot be read.
local function has_revision(row, revision): boolean?
    if row.base_revision == revision or row.last_revision == revision then return true end
    if not row.run_id then return false end
    local db = database.get()
    if not db then return nil end
    local revisions = publish_keys.run_revisions(db, row.user_id, row.run_id, row.page_id)
    db:release()
    if revisions == nil then return nil end
    return revisions[revision] == true
end

return { PAGE_WAIT_MESSAGE = PAGE_WAIT_MESSAGE, SUPERSEDED_MESSAGE = SUPERSEDED_MESSAGE, open_run = open_run, has_revision = has_revision, status = status, stop = function(params) return stop(params) end, stop_with_before_restore = stop, restore = restore, paused_run = paused_run, claim_run = claim_run, finish_continuation = finish_continuation, waiting_for_open = waiting_for_open, run_summary = run_summary }
