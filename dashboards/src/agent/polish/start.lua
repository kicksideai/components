-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local funcs = require("funcs")
local logger = require("logger")
local registry = require("registry")
local flow = require("flow")
local compiler = require("compiler")
local client = require("df_client")
local identity = require("identity")
local read_page = require("read_page")
local spec = require("spec")
local run_tools = require("run_tools")
local logic = require("logic")
local models = require("models")
local time = require("time")
local records = require("records")
local browsers = require("browsers")
local security = require("security")
local clock = require("clock")

local ROUND = "kickside.dashboards.agent:polish_round"
local LIMITS = { rounds = 5, minutes = 30, tokens = 2000000 }
local DEFAULT_WIDTHS = { 1160, 390 }
local DEFAULT_THEMES = { "light", "dark" }
-- The goal of a run that nobody asked for.
local AUTOMATIC_GOAL = "Improve the layout and the look of this page. Keep its title, its content, its tiles and its data."
-- The hook that closes the page of a round that failed (round.lua).
local ENDED = "kickside.dashboards.agent:polish_ended"
local failure = read_page.failure

-- True when the note about a missing model was told before for this page and settings. Only polish_notice opens the store.
local function reported(page_id, settings)
    local ok, reply = pcall(function()
        return funcs.new():call("kickside.dashboards.agent:polish_notice", { page_id = page_id, settings = settings })
    end)
    return ok and type(reply) == "table" and reply.seen == true
end

local function positive_integer(value)
    return type(value) == "number" and value > 0 and value < math.huge and value == math.floor(value)
end

-- The limits of the host, or of the run that goes on, with lower values from the caller.
local function resolve_limits(overrides, previous: any)
    local entry = registry.get("kickside.dashboards:agent_settings")
    local settings = entry and entry.meta or {}
    local limits = {}
    for key, default in pairs(LIMITS) do
        local value = settings["polish_max_" .. key]
        limits[key] = previous and previous[key] or (positive_integer(value) and value or default)
    end
    for key, value in pairs(overrides) do
        local cap = limits[key]
        if not cap or not positive_integer(value) or value > cap then
            return nil, "Invalid limit override: " .. tostring(key)
        end
        limits[key] = value
    end
    return limits
end

local function allowed_list(value, allowed, default)
    if type(value) ~= "table" or #value == 0 then return default end
    local seen, out = {}, {}
    for _, item in ipairs(value) do
        if not allowed[item] or seen[item] then return default end
        seen[item] = true
        out[#out + 1] = item
    end
    return out
end

-- The quality bar of the run (FR-050, FR-051), read once at the start: widths, themes and the lowest scores. A
-- value that is not valid counts as the default.
local function resolve_bar()
    local entry = registry.get("kickside.dashboards:agent_settings")
    local settings = entry and entry.meta or {}
    local min = type(settings.polish_min_scores) == "table" and settings.polish_min_scores or {}
    local function score(value, default)
        return type(value) == "number" and value >= 0 and value <= 100 and value or default
    end
    local default = logic.default_min_scores()
    return {
        widths = allowed_list(settings.polish_widths, { [1440] = true, [1366] = true, [1280] = true, [1160] = true, [768] = true, [390] = true }, DEFAULT_WIDTHS),
        themes = allowed_list(settings.polish_themes, { light = true, dark = true }, DEFAULT_THEMES),
        min_scores = {
            beauty = score(min.beauty, default.beauty),
            task_fit = score(min.task_fit, default.task_fit),
            impact = score(min.impact, default.impact),
        },
    }
end

local function create_continuation(builder, metadata)
    local context = ctx.all() or {}
    if context.dataflow_id then return nil, "Cannot start a continuation from nested context" end
    local compiled, err = compiler.compile(builder.operations, context)
    if not compiled then return nil, err end
    local c
    c, err = client.new()
    if not c then return nil, err end
    return c:create_workflow(compiled.commands, { metadata = metadata })
end

local function read_snapshot(page_id)
    local snapshot, err = identity.run("kickside.dashboards.agent:polish_snapshot", { page_id = page_id })
    if not snapshot then return nil, failure(err.code, err.message) end
    if not snapshot.result.ok then return nil, snapshot.result end
    return snapshot.result.page
end

-- The answer for a page that has its run already.
local function running_already(row)
    -- The other start has stored its row and creates the workflow now.
    for _ = 1, 100 do
        if row.run_id or row.state ~= "starting" then break end
        time.sleep("50ms")
        row = records.get(row.id) or row
    end
    local info = row.run_id and run_tools.open_run({ run_id = row.run_id })
    if not info then
        return failure("run_starting", "Polish is starting on this page. Call PolishStatus with the page_id in a moment.")
    end
    return {
        run_id = row.run_id, start_revision = info.run.start_revision, limits = info.run.limits,
        message = (records.is_active(row) and "Polish already works on this page. " or "Polish has already worked on this version of the page. ")
            .. run_tools.run_summary(info.run),
    }
end

-- The active runs of the person on this page that the new run replaces: a run for an older version, and an automatic run when
-- the person asks for polish. Each stops with its best version. Returns true when one was stopped, and the ids of the others.
local function replace_others(user_id, page_id, replaces)
    local stopped, kept = false, {}
    for _, row in ipairs(records.active(user_id, page_id) or {}) do
        if row.run_id and replaces(row) then
            funcs.new():call("kickside.dashboards.agent:stop_polish", { run_id = row.run_id })
            stopped = true
        else
            kept[row.id] = true
        end
    end
    return stopped, kept
end

-- A run that holds the page now. A start that nobody finished holds it for STALE seconds.
local function holds_page(row)
    if row.state == "starting" then return clock.now() - row.updated_at <= records.STALE end
    return row.state == "running" or row.state == "stopping"
end

-- published: the version that a build or a change published, for the start that nobody asked for.
local function start(params, previous, limits, parent_id, trigger, published)
    local page_id = previous and previous.page_id or params.page_id
    local page, view_refusal = read_snapshot(page_id)
    if not page then return view_refusal end
    local actor = security.actor()
    local user_id = actor and actor:id()
    if not user_id then return failure("denied", "Run unavailable.") end
    -- The same build can come again after somebody else changed the page.
    if published and page.revision ~= published then return failure("not_current", "The page has a newer version.") end

    -- Both models must exist on this host. The check comes after the view check, so only a viewer of the page
    -- learns the settings. In the mode auto the agent calls StartPolish after every build or change, so the
    -- refusal is reported once for a page and settings; the next call gets a short answer without the note.
    local settings = models.settings()
    local unresolved = models.unresolved(settings)
    if #unresolved > 0 then
        local repeated = previous == nil and logic.polish_mode() == "auto" and reported(page_id, settings)
        -- The status of the page tells why its polish did not start.
        if published then
            records.insert({
                user_id = user_id, page_id = page_id, creation_id = page.creation_id, trigger_kind = trigger, state = "not_started",
                reason = "no_model", max_rounds = limits.rounds, base_revision = page.revision,
            })
        end
        if repeated then
            return failure("polish_unavailable",
                "Polish is still not available on this host. The user has already been told for this page. Do not mention polish unless the user asks for it.",
                { already_reported = true })
        end
        return failure("polish_unavailable", models.message(unresolved), { setting = unresolved[1].setting })
    end

    if previous and run_tools.waiting_for_open(previous)
        and page.revision ~= (previous.final_revision or previous.last_published_revision or previous.start_revision) then
        return { state = "superseded", message = run_tools.SUPERSEDED_MESSAGE }
    end
    local consent
    if params.confirmed == true then
        local entry = previous.log and previous.log[previous.round]
        -- Older pre-fit pauses had the same question and no polisher result.
        local fit = previous.consent_revision ~= nil or (previous.question == logic.FIT_CONSENT_QUESTION
            and entry and entry.status == nil)
        local base = previous.consent_revision or (fit and entry and entry.base_revision)
            or previous.final_revision or previous.last_published_revision or previous.start_revision
        if page.revision ~= base then
            return { state = "superseded", message = "Consent applies to the revision that raised the question. A newer revision was published." }
        end
        consent = {
            run_id = parent_id, base_revision = base, question = previous.question,
            confirmed = true, kind = fit and "fit" or "round", consent_key = previous.consent_key,
            consent_summary = previous.consent_summary,
        }
    end
    -- A run for another version of the page ends first, and so does an automatic run when the person asks for one. The end of a
    -- run can bring its best version back, so the page is read again.
    local kept = {}
    if not previous then
        local function replaces(row)
            -- A run whose receipts cannot be read keeps working.
            return (trigger == "user_request" and row.trigger_kind == "automatic") or run_tools.has_revision(row, page.revision) == false
        end
        local stopped
        stopped, kept = replace_others(user_id, page_id, replaces)
        if stopped then
            page, view_refusal = read_snapshot(page_id)
            if not page then return view_refusal end
        end
    end
    local run
    if previous then
        run = logic.resume(previous, page.revision)
        run.snapshots[tostring(page.revision)] = page.spec
        run.first_run_id = previous.first_run_id or parent_id
    else
        local bar = resolve_bar()
        run = {
            page_id = page_id, goal = params.goal, built_at = page.published_at, waits_from = clock.now(),
            state = "running", step = "waiting_for_page",
            start_revision = page.revision,
            snapshots = { [tostring(page.revision)] = page.spec },
            round = 0, log = {},
            widths = bar.widths,
            themes = params.theme and { params.theme } or bar.themes,
            min_scores = bar.min_scores,
            used = { rounds = 0, active_seconds = 0, tokens = 0, tokens_unknown_calls = 0 },
        }
    end
    run.limits, run.pending_consent = limits, consent
    -- The answer to the question is yes now. Without a yes, the next rounds leave the change out.
    if consent then run.question, run.declined = nil, nil end
    -- The row of the run. A continuation keeps the row of its first run. A run from before the rows existed gets one now, and
    -- counts as automatic, so that the choice of the person applies to it.
    local row = parent_id and records.by_run(parent_id) or nil
    if not row then
        local fields = {
            user_id = user_id, page_id = page_id, creation_id = page.creation_id, trigger_kind = trigger or "automatic",
            first_run_id = parent_id, first_version = records.is_first_version(page_id, page.revision) and 1 or 0,
            state = "starting", max_rounds = limits.rounds, base_revision = page.revision,
        }
        local id, other
        if parent_id then
            id = records.insert(fields)
        else
            id, other = records.reserve(fields, function(found)
                local same = kept[found.id] or found.base_revision == page.revision or found.last_revision == page.revision
                if records.is_active(found) then
                    return same and (found.state ~= "starting" or clock.now() - found.updated_at <= records.STALE)
                end
                -- A version that had its polish gets no second one by itself.
                return published and same and found.run_id ~= nil and found.creation_id == page.creation_id
            end)
            if other then return running_already(other) end
        end
        row = id and records.get(id)
        -- Without its row, the run could not tell whether the person allows it.
        if not row then return failure("internal", "Could not store the polish run.") end
    else
        local id, other = records.take(row, holds_page)
        if other then return failure("run_active", "Another polish run works on this page. Stop it, or wait for its end.") end
        if not id then return failure("internal", "Could not store the polish run.") end
    end
    run.record_id = row and row.id
    -- The metadata of the workflow of this run. The cleanup reads polish_first_run_id to keep a whole run.
    local metadata = {
        title = "Flow Builder Workflow", created_by = "flow_builder", on_complete = ENDED,
        polish_first_run_id = run.first_run_id,
    }
    local builder = flow.create():with_metadata(metadata):with_input({ page_id = run.page_id }):cycle({
        func_id = ROUND,
        initial_state = run,
        max_iterations = limits.rounds + 2,
        metadata = { title = "Polish " .. page.title },
    })
    local run_id, start_err
    if parent_id then
        run_id, start_err = create_continuation(builder, metadata)
    else
        run_id, start_err = builder:start()
    end
    if not run_id then
        logger:warn("dashboards: could not start polish run", { error = tostring(start_err) })
        if row and not parent_id then records.remove(row.id) end
        return failure("internal", "Could not start the polish run.")
    end

    -- A continuation is not active yet. The caller gives it the row.
    if not parent_id then
        records.update(row.id, { first_run_id = run_id })
        local now = not records.update(row.id, { run_id = run_id, state = "running" }, { state = "starting" }) and records.get(row.id)
        -- The first round can be faster and take the row itself. A row that lost its place was too slow, and another start has
        -- the page.
        if now and now.run_id ~= run_id then
            funcs.new():call("kickside.dashboards.agent:stop_polish", { run_id = run_id })
            return failure("run_starting", "Polish is starting on this page. Call PolishStatus with the page_id in a moment.")
        end
    end

    local result = {
        run_id = run_id, start_revision = page.revision, limits = limits,
        message = (run.round > 0 and "Polish continues. " or run_tools.PAGE_WAIT_MESSAGE .. " ") .. run_tools.run_summary(run),
    }
    return result, page.title
end

local function add_artifact(result, title)
    if not result.run_id or not title then return result end
    local run_id = result.run_id
    if ctx.get("session_id") then
        local artifact, err = funcs.new():call("userspace.dataflow.session:artifact", {
            dataflow_id = run_id,
            metadata = { title = "Polish " .. title .. " from revision " .. result.start_revision },
        })
        if err or not artifact or not artifact.success then
            logger:warn("dashboards: could not create polish artifact", { run_id = run_id })
        end
    end
    return result
end

local function continue(params, limits, run_id)
    local claim = run_tools.claim_run(run_id)
    if not claim.run then return claim end
    local row = records.by_run(run_id)
    local started, title = start(params, claim.run, limits, run_id)
    -- The row stands for the new workflow before this works, so its first round and a stop find it.
    if row and started.run_id then
        records.update(row.id, { run_id = started.run_id, state = "running", reason = records.NONE }, { run_id = run_id })
    end
    local result = run_tools.finish_continuation(run_id, claim.token, started)
    if row and result.state == "superseded" then
        browsers.changed(row, { state = "superseded", reason = records.NONE, browser = records.NONE, round_started_at = records.NONE })
    elseif row and not result.run_id then
        -- The run did not go on, so it waits as before.
        local now = records.get(row.id)
        if now and (now.state == "starting" or now.run_id == started.run_id) then
            records.update(row.id, { run_id = run_id, state = row.state, reason = row.reason or records.NONE }, { state = now.state, run_id = now.run_id })
        end
    end
    return add_artifact(result, title)
end

local function handler(params)
    if ctx.get("dataflow_id") then
        return failure("not_top_level", "StartPolish must be called from the top-level chat.")
    end
    -- The host setting polish_mode off: no new run and no continuation. Existing runs stay open to stop and restore.
    if logic.polish_mode() == "off" then
        return failure("polish_disabled", "Polish runs are turned off on this host.")
    end
    if type(params) ~= "table" then
        return failure("invalid_polish", "Give a page_id and goal, or a continue_run_id.")
    end
    for key in pairs(params) do
        if key ~= "page_id" and key ~= "goal" and key ~= "limits" and key ~= "continue_run_id" and key ~= "theme" and key ~= "confirmed" and key ~= "user_asked" then
            return failure("invalid_polish", "Unknown input field: " .. tostring(key))
        end
    end
    if params.confirmed ~= nil and (type(params.confirmed) ~= "boolean" or params.continue_run_id == nil) then
        return failure("invalid_polish", "Give confirmed as a boolean with continue_run_id.")
    end
    if params.user_asked ~= nil and type(params.user_asked) ~= "boolean" then
        return failure("invalid_polish", "Give user_asked as a boolean.")
    end
    local previous
    if params.continue_run_id ~= nil then
        if params.page_id ~= nil or params.goal ~= nil or params.theme ~= nil or params.user_asked ~= nil then
            return failure("invalid_polish", "Use continue_run_id without page_id, goal, theme or user_asked.")
        end
        local err
        previous, err = run_tools.paused_run(params.continue_run_id)
        if not previous then return err end
        if params.confirmed == true and (previous.pause_reason ~= "needs_owner" or type(previous.question) ~= "string"
            or not previous.question:find("%S")) then
            return failure("invalid_polish", "This run has no pending question to confirm.")
        end
    elseif not spec.is_page_id(params.page_id) then
        return failure("invalid_polish", "Give a valid page_id.")
    elseif type(params.goal) ~= "string" or not params.goal:find("%S") then
        return failure("invalid_polish", "Give a non-empty goal.")
    elseif params.theme ~= nil and params.theme ~= "light" and params.theme ~= "dark" then
        return failure("invalid_polish", "Give theme as light or dark.")
    end
    if params.limits ~= nil and type(params.limits) ~= "table" then
        return failure("invalid_polish", "Give limits as an object.")
    end
    local limits, limit_err = resolve_limits(params.limits or {}, previous and previous.limits)
    if not limits then return failure("invalid_polish", limit_err) end
    -- A continuation goes on with the same rounds, time and tokens.
    local reached = previous and logic.limit_reached(logic.resume(previous, previous.start_revision).used, limits)
    if reached then
        return failure("limit_reached", "This polish run has used its limit of " .. reached
            .. ". It cannot continue. To polish the page again, call StartPolish with its page_id and user_asked: true.")
    end

    if not previous then return add_artifact(start(params, nil, limits, nil, params.user_asked == true and "user_request" or "automatic")) end
    local result = continue(params, limits, params.continue_run_id)
    if result.state == "superseded" then return failure("run_not_paused", result.message) end
    return result
end

-- The browser sends only the page id. The waiting runs of the current actor on this page go on. The guard in the workflow of
-- a run lets only one of two pages continue it.
local function listener(page_id)
    if not spec.is_page_id(page_id) then return failure("invalid_polish", "Give a valid page_id.") end
    -- With polish off, a waiting run stays waiting. The owner can still stop it.
    if logic.polish_mode() == "off" then return { resumed = {} } end
    if not read_page.can_view(page_id) then return failure("denied", "You may not view this page.") end
    local resumed = {}
    local actor = security.actor()
    for _, row in ipairs(actor and records.active(actor:id(), page_id) or {}) do
        -- Without the models a continuation cannot start, and an automatic run needs the consent of the person. The run stays.
        if row.state == "waiting" and row.run_id and browsers.allows_user(row) and #models.unresolved() == 0 then
            -- The row is written just before the workflow ends.
            local previous, _, pending = run_tools.paused_run(row.run_id)
            for _ = 1, 40 do
                if not pending then break end
                time.sleep("50ms")
                previous, _, pending = run_tools.paused_run(row.run_id)
            end
            if previous and previous.page_id == page_id and run_tools.waiting_for_open(previous) then
                local result = continue({}, previous.limits, row.run_id)
                if result.run_id then resumed[#resumed + 1] = result.run_id end
            end
        end
    end
    return { resumed = resumed }
end

-- Starts polish after an agent built or changed a page (BuildDashboard, ChangeDashboardPage). Returns what the tool tells the
-- agent: { state = "started", run_id, message }, { state = "not_started", message }, or nothing. An error never reaches the tool.
local function published(request)
    local page_id, revision = request.page_id, request.revision
    if logic.polish_mode() ~= "auto" or ctx.get("dataflow_id") or not spec.is_page_id(page_id) then return nil end
    local actor = security.actor()
    -- The person turned automatic polish off, and there is no other browser.
    if not actor or not browsers.possible("automatic", actor:id()) then return nil end
    local limits = resolve_limits({}, nil)
    if not limits then return nil end
    local result, title = start({ page_id = page_id, goal = AUTOMATIC_GOAL }, nil, limits, nil, "automatic", revision)
    if not result.run_id then
        local err = result.errors and result.errors[1]
        if err and err.code == "polish_unavailable" and not err.already_reported then
            return { state = "not_started", message = err.message }
        end
        return nil
    end
    -- The same build came again, and its polish has ended.
    if not title and not records.is_active(records.by_run(result.run_id)) then return nil end
    add_artifact(result, title)
    return {
        state = "started", run_id = result.run_id,
        -- A bound page opener can still refuse each round (no browser module, all browsers off), so the user
        -- hears in both cases how to give polish a page.
        message = (browsers.has_server() and "Polish improves the layout of this page now, in a server browser when one is ready, "
            .. "or else in the open page of the user. Tell the user to open the page and to keep it open until polish ends, "
            .. "unless PolishStatus names a server browser. "
            or "Polish improves the layout of this page now, in the browser of the user. Tell the user to open the page and to keep it open. ")
            .. "PolishStatus with the page_id shows the progress.",
    }
end

return { handler = handler, listener = listener, published = published }
