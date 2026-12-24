-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- polish_round: one iteration of the polish run's cycle (function mode). The decisions are in logic.lua. This
-- file reads the run (Stop, its nodes, the page) and makes the next round: one polisher agent node per round,
-- created with the control command that flow:run() returns inside a cycle.
local ctx = require("ctx")
local funcs = require("funcs")
local time = require("time")
local client = require("df_client")
local node_reader = require("node_reader")
local flow = require("flow")
local identity = require("identity")
local logic = require("logic")
local clock = require("clock")
local capture_client = require("capture_client")
local database = require("database")
local publish_keys = require("publish_keys")
local security = require("security")
local records = require("records")
local browsers = require("browsers")

local POLISHER = "kickside.dashboards.agent:polisher"
local AGENT_NODE = "userspace.dataflow.node.agent:node"
local TOOL_CALL = "tool.call"
local MAX_ROUND_STEPS = 60
local MEASURE_DEADLINE_MS = 60000

local EXIT_SCHEMA = {
    type = "object",
    additionalProperties = false,
    required = { "status", "notes" },
    properties = {
        status = {
            type = "string", enum = { "ok", "needs_owner", "no_open_browser", "capture_dropped", "revision_conflict" },
            description = "ok when the round ended with a design review of the revision it published (or of the unchanged page).",
        },
        published_revision = {
            type = "integer",
            description = "The last revision this round published. Leave it out when the round published nothing.",
        },
        review = {
            type = "object",
            description = "The review object of the last ReviewDashboardPage answer, copied without change. Leave it out when you have no review.",
        },
        start_review = {
            type = "object",
            description = "When the round began without a review of its page, copy the first review of that page here.",
        },
        review_tokens = {
            type = "integer",
            description = "Sum of tokens from all ReviewDashboardPage answers in the round. Omit if none report tokens.",
        },
        capture_retries = { type = "integer", minimum = 0 },
        capture_lost = { type = "integer", minimum = 0 },
        capture_dropped = { type = "integer", minimum = 0 },
        question = { type = "string", description = "For needs_owner: the one question for the owner." },
        consent_key = { type = "string", pattern = "^[a-f0-9]{64}$", description = "Copy the key from a confirmation_required error." },
        notes = { type = "string", description = "What you changed and what is left, in one or two plain sentences." },
    },
}

local function tokens_of(row)
    local state = type(row.metadata) == "table" and row.metadata.state or nil
    local total = type(state) == "table" and state.total_tokens or nil
    if type(total) == "table" then total = total.total_tokens end
    return type(total) == "number" and total or nil
end

local function tool_error(result)
    return (result and result.errors and result.errors[1] and result.errors[1].code) or "round_failed"
end

local function default_env(state)
    local dataflow_id = ctx.get("dataflow_id")
    local record_id, asked_at = state.record_id, nil
    local env = {
        -- False when another start took the place of this run while it was created. The first round can come before the start
        -- wrote the id of the run.
        owns_row = function()
            local row = record_id and records.get(record_id)
            if not row or row.run_id == dataflow_id then return true end
            return row.run_id == nil and records.update(record_id, { run_id = dataflow_id, state = "running" }, { state = "starting" })
                or (records.get(record_id) or {}).run_id == dataflow_id
        end,
        -- A page of the page opener for the new round. Without an opener nothing happens.
        open_browser = function()
            asked_at = clock.now()
            return browsers.start_round(record_id)
        end,
        close_browser = function() browsers.end_round(record_id) end,
        needs_page = function() return browsers.needs_user(record_id) end,
        page_wait = function() return browsers.wait_seconds(record_id) end,
        consent_summary = function(key)
            local reply = identity.run("kickside.dashboards.agent:change_page_run", {
                approval = { run_id = dataflow_id, round = state.round, key = key },
            })
            return reply and reply.result and reply.result.summary
        end,
        cancelled = function()
            local c = client.new()
            return c ~= nil and c:get_status(dataflow_id) == "cancelled"
        end,
        revisions = function()
            local actor = security.actor()
            if not actor or not dataflow_id then return nil end
            local db = database.get()
            if not db then return nil end
            local revisions = publish_keys.run_revisions(db, actor:id(), dataflow_id, state.page_id)
            db:release()
            return revisions
        end,
        nodes = function()
            local rows, err = node_reader.with_dataflow(dataflow_id):with_node_types(AGENT_NODE)
                :fetch_options({ config = false }):all()
            if not rows then return nil, err end
            local nodes = {}
            for _, row in ipairs(rows) do nodes[#nodes + 1] = { status = row.status, tokens = tokens_of(row), round = row.metadata and row.metadata.polish_round } end
            return nodes
        end,
        app_started = function() return capture_client.started_at() end,
        -- The end of the last tool call of the run between two times, in seconds.
        last_work = function(from, before)
            local rows = node_reader.with_dataflow(dataflow_id):with_node_types(TOOL_CALL)
                :fetch_options({ config = false, metadata = false }):all()
            local last
            for _, row in ipairs(rows or {}) do
                local at = logic.unix_of(row.updated_at)
                if at and at >= from and at < before and (not last or at > last) then last = math.floor(at) end
            end
            return last
        end,
        snapshot = function()
            local reply, err = identity.run("kickside.dashboards.agent:polish_snapshot", { page_id = state.page_id })
            if not reply then return nil, err and err.message end
            if not reply.result.ok then return nil, reply.result.errors and reply.result.errors[1].message end
            return reply.result.page
        end,
        restore = function(spec, base_revision)
            local reply, err = identity.run("kickside.dashboards.agent:polish_restore_run", {
                page_id = state.page_id, spec = spec, base_revision = base_revision, dataflow_id = dataflow_id,
            })
            if not reply then return nil, err and err.code or "round_failed" end
            if not reply.result.ok then return nil, tool_error(reply.result) end
            return reply.result.revision
        end,
        fit = function(revision, consent_key, consent_summary)
            local executor = funcs.new():with_context({
                dataflow_id = dataflow_id, dashboard_polish_record = state.record_id, dashboard_polish_fit = true, dashboard_polish_consent_key = consent_key,
                dashboard_polish_consent_summary = consent_summary,
            })
            local request = {
                page_id = state.page_id, base_revision = revision, changes = { { op = "fit_panels" } },
                check_only = true, widths = state.widths,
            }
            local checked = executor:call("kickside.dashboards.agent:change_dashboard_page", request)
            if not checked or not checked.ok then return nil, tool_error(checked) end
            request.check_only, request.confirmed = nil, consent_key ~= nil
            local published = executor:call("kickside.dashboards.agent:change_dashboard_page", request)
            if not published or not published.ok then
                local err = published and published.errors and published.errors[1]
                return nil, tool_error(published), err and err.consent_key, err and err.consent_summary
            end
            return published.revision
        end,
        now = clock.now,
        sleep = function(seconds) time.sleep(seconds .. "s") end,
    }
    -- One capture of the page, to see if a tab still takes them. The tool tries it a second time by itself.
    env.probe = function()
        local result = funcs.new():with_context({ dataflow_id = dataflow_id, dashboard_polish_record = state.record_id }):call("kickside.dashboards.agent:capture_dashboard_page", {
            page_id = state.page_id, width = state.widths[#state.widths], theme = state.themes[1], allow_unattended = true,
        })
        logic.count_captures(state.log[state.round], result)
        -- The next round can also wait for a page of the page opener.
        return (result ~= nil and result.ok == true) or browsers.opens_later(record_id)
    end
    env.capture = function(revision, first)
        local executor = funcs.new():with_context({ dataflow_id = dataflow_id, dashboard_polish_record = state.record_id })
        local measurements, taken = {}, {}
        local function next_width()
            -- The phone image comes first: it also tells the board width of the open window for the desktop image.
            local rest
            for _, width in ipairs(state.widths) do
                if not taken[width] then
                    if width < 1000 then return width end
                    rest = rest or width
                end
            end
            return rest
        end
        local width = next_width()
        while width do
            taken[width] = true
            for _, theme in ipairs(state.themes) do
                local request = { page_id = state.page_id, width = width, theme = theme, allow_unattended = true }
                local result, failure
                if first then
                    result, failure = logic.wait_for_first_capture(state, function(wait_ms)
                        asked_at = browsers.ask_again(record_id, asked_at)
                        local capture = funcs.new():with_context({
                            dataflow_id = dataflow_id, dashboard_polish_record = state.record_id, polish_first_capture_wait_ms = wait_ms,
                        }):call("kickside.dashboards.agent:capture_dashboard_page", request)
                        if capture and capture.ok then return capture end
                        local code = tool_error(capture)
                        if code == "no_open_browser" then browsers.missing(record_id) end
                        return nil, code
                    end, env)
                    first = false
                    if not result then return nil, failure end
                else
                    result = executor:call("kickside.dashboards.agent:capture_dashboard_page", request)
                    logic.count_captures(state.log[state.round], result)
                    if not result or not result.ok then return nil, tool_error(result) end
                end
                if result.revision ~= revision then return nil, "revision_conflict" end
                logic.use_board_width(state, result.board_width)
                measurements[#measurements + 1] = {
                    width = width, theme = theme, cut_tiles = result.cut_tiles, empty_tiles = result.empty_tiles,
                    panels = result.panel_measurements, board_px = result.board_px,
                }
            end
            width = next_width()
        end
        -- The width of the open window can replace a width that was already taken.
        local shown = {}
        for _, width in ipairs(state.widths) do shown[width] = true end
        for i = #measurements, 1, -1 do
            if not shown[measurements[i].width] then table.remove(measurements, i) end
        end
        -- The trees that no image shows, and the board width of the user's window: sizes only. A failure leaves them out.
        local reply = identity.run("kickside.dashboards.agent:measure_page_run",
            { page_id = state.page_id, polish_record = state.record_id }, MEASURE_DEADLINE_MS)
        local sizes = reply and reply.result or nil
        if sizes and sizes.ok and sizes.revision == revision then
            state.board_width = sizes.board_width or state.board_width
            for _, view in ipairs(sizes.captures) do
                if view.no_image then
                    measurements[#measurements + 1] = {
                        width = view.width, theme = view.theme, cut_tiles = view.cut_tiles, empty_tiles = view.empty_tiles,
                        panels = view.panel_measurements, no_image = true,
                    }
                end
            end
        end
        return measurements
    end
    return env
end

local function status_line(state)
    local used = state.used
    return ("Round %d of %d, %d min, %d tokens"):format(state.round, state.limits.rounds,
        math.floor(used.active_seconds / 60), used.tokens)
end

local function end_result(state, decision)
    local result = { run = state }
    if decision.state == "paused" then
        result.paused, result.reason, result.question = true, decision.reason, decision.question
    else
        result[decision.state] = true
    end
    return {
        continue = false, state = state, result = result,
        _metadata = { status_message = decision.state == "paused" and ("Paused: " .. decision.reason) or decision.state },
    }
end

-- A stop writes the row first, and the workflow can work on for a moment.
local STOPPED = { stopping = true, stopped = true, superseded = true }

-- The stored row of the run follows each step, so that the page of its owner and the search know the state.
local function save(state, changes)
    if not state.record_id then return end
    changes.run_id = ctx.get("dataflow_id")
    changes.first_run_id = state.first_run_id or changes.run_id
    changes.round, changes.active_seconds = state.round, state.used and state.used.active_seconds or 0
    changes.last_revision = state.final_revision or state.last_published_revision or state.start_revision
    -- The start of the run can write the row at the same moment.
    for _ = 1, 3 do
        local row = records.get(state.record_id)
        if not row or STOPPED[row.state] or browsers.changed(row, changes, { state = row.state }) then return end
    end
end

local function save_end(state, decision, now)
    save(state, {
        state = state.step == "waiting_for_page" and "waiting" or decision.state, reason = decision.reason or records.NONE,
        browser = records.NONE, round_started_at = records.NONE, active_at = state.waits_from or now,
    })
end

-- request: { state, last_result, iteration, input } from the cycle. env: for a test (see logic.lua).
local function run(request, env)
    local state = request.state
    env = env or default_env(state)
    if env.owns_row and not env.owns_row() then
        state.state, state.step = "stopped", nil
        return end_result(state, { state = "stopped" })
    end
    local decision
    -- A host that turned polish off ends a queued or running cycle at its next step, without a new round.
    -- A finished round is folded first, so its confirmed publish is kept.
    if logic.polish_mode() == "off" then
        logic.fold_stopped_review(state, request.last_result, env.now(), env.revisions and env.revisions() or nil)
        state.state, state.step, state.question = "paused", nil, nil
        state.pause_reason, state.pause_note = "polish_disabled", "Polish runs are turned off on this host."
        decision = { action = "end", state = "paused", reason = "polish_disabled" }
    else
        decision = logic.step(state, request.last_result, env)
    end
    if env.close_browser then env.close_browser() end
    if decision.action == "launch" then
        save(state, { state = "running", reason = records.NONE, round_started_at = state.round_started_at })
        if env.open_browser then
            -- The time that the page opener needs is no working time.
            local before = env.now()
            env.open_browser()
            state.round_started_at = state.round_started_at + env.now() - before
        end
        decision = logic.prepare(state, decision, env)
        if decision.action == "end" and env.close_browser then env.close_browser() end
    end
    if decision.action == "end" then
        -- A host that turned polish off gets no restore from the run by itself. RestorePolishRevision stays.
        if decision.reason ~= "revision_conflict" and decision.reason ~= "needs_owner" and decision.reason ~= "polish_disabled"
            and decision.state ~= "stopped" then
            local ok, failure = logic.finalize(state, env.restore)
            if not ok then
                -- The run is not done, so it holds no end below the goal.
                state.state, state.pause_reason, state.below_goal = "paused", failure, nil
                state.pause_note = "Could not restore the run’s best reviewed revision."
                decision = { state = "paused", reason = failure }
            end
        end
        save_end(state, decision, env.now())
        return end_result(state, decision)
    end
    decision.input.owner_consent = logic.take_consent(state, decision.input.base_revision, "round")
    -- The answer belongs to the first attempt from the approved revision.
    state.pending_consent = nil
    -- The pictures are there and the model starts. A run that was stopped in the meantime keeps its state.
    if state.record_id and records.update(state.record_id, { round = state.round }, { state = "running" }) then
        capture_client.polish_changed(state.page_id)
    end
    local built, err = flow.create():with_input(decision.input):agent(POLISHER, {
        arena = {
            max_iterations = MAX_ROUND_STEPS, exit_schema = EXIT_SCHEMA,
            context = {
                dashboard_polish_page_id = state.page_id,
                dashboard_polish_record = state.record_id,
                dashboard_polish_round = decision.round,
                dashboard_polish_base_revision = decision.input.base_revision,
                dashboard_polish_consent_summary = decision.input.owner_consent and decision.input.owner_consent.consent_summary,
                dashboard_polish_consent_key = decision.input.owner_consent and decision.input.owner_consent.consent_key,
            },
        },
        metadata = {
            polish_round = decision.round,
            title = ("Round %d from revision %s: polish"):format(decision.round, tostring(decision.input.base_revision)),
            status_message = "Round " .. decision.round .. ": read the page and the last review",
        },
    }):run()
    if not built or not built._control then
        local paused = { action = "end", state = "paused", reason = "round_failed" }
        state.state, state.pause_reason, state.step = "paused", "round_failed", nil
        state.pause_note = "Could not start round " .. decision.round .. ": " .. tostring(err)
        if env.close_browser then env.close_browser() end
        save_end(state, paused, env.now())
        return end_result(state, paused)
    end
    return {
        continue = true, state = state, _control = built._control,
        _metadata = { status_message = status_line(state) },
    }
end

-- The end hook of the workflow of a run (metadata on_complete). A round that fails ends the workflow at once, so its page
-- closes here, and the row gets the end state. Called as the person who owns the run.
local function ended(event)
    local row = type(event) == "table" and records.by_run(event.dataflow_id) or nil
    local actor = security.actor()
    if not row or not actor or row.user_id ~= actor:id() then return end
    browsers.end_round(row.id)
    local now = records.refresh(row)
    if now and now.state ~= row.state then capture_client.polish_changed(row.page_id) end
end

return { run = run, ended = ended, EXIT_SCHEMA = EXIT_SCHEMA }
