-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The dashboards page service (RC1-12, decision E).
--
-- A process that runs for the life of the app under the module's own identity
-- (restore_service in _index.yaml: actor kickside.dashboards.restore, group kickside.dashboards:restorer).
-- It is the one place that writes view.page entries into the registry, and the database is its only
-- input:
--   * at start it waits until the module's migrations have run, then reconciles;
--   * it reconciles again on a timer (hooks: reconcile_interval; default 30 s);
--   * "apply" { page_id, token }: it reads the stored publication (the intent row that the engine
--     wrote as the user who may publish), checks the revision and the route and applies the page; an
--     unknown, used, expired or foreign token changes nothing;
--   * "stage", "commit_build", "abort_build" (RC2-03): a build's pages are stored with published = 0, made
--     live in one transaction, or removed; each carries the build token that the engine made, and the
--     service checks it itself;
--   * after each committed publication it makes a full pass before it answers;
--   * "reconcile": one pass, after a delete.
-- It handles one message at a time, so the route checks of two publications never overlap: the first
-- entry to reach the registry holds its route and the second is refused. A message carries no spec and
-- no entry, only names; who sent it proves nothing, so nothing in it is trusted.
--
-- main(opts) takes no argument when the module starts it. A test passes { database, name } to run a
-- service of its own on another database under another name.
local time = require("time")
local security = require("security")
local logger = require("logger")
local broker = require("broker")
local read_memory = require("read_memory")
local hooks = require("hooks")
local reconcile = require("reconcile")
local registry_scope = require("registry_scope")

local DEFAULT_INTERVAL = 30
local WAKE = "1s"

local state = {
    runs = 0,         -- full passes, whatever started them
    started = 0,      -- passes made at start
    timer = 0,        -- passes made by the timer
    requested = 0,    -- passes made on request (after a delete)
    applied = 0,      -- publications applied
    staged = 0,       -- pages staged for a build
    committed = 0,    -- builds committed
    after_publish = 0, -- passes made after a publication was committed
    refused = 0,      -- requests refused
    commit_failures = 0, -- publications whose database commit failed
    failures = 0,     -- passes that did not complete
    last = nil,       -- counts of the last completed pass
    last_error = nil,
    ready = false,
}

local function interval()
    return hooks.number("reconcile_interval") or DEFAULT_INTERVAL
end

local function run_pass(kind)
    state.runs = state.runs + 1
    if kind == "started" then
        state.started = state.started + 1
    elseif kind == "timer" then
        state.timer = state.timer + 1
    elseif kind == "requested" then
        state.requested = state.requested + 1
    end
    -- (after_publish is counted by the caller; every pass counts in runs.)
    -- The first pass after a start removes what builds of an earlier server run left: they are dead.
    local counts, err = reconcile.run({ startup = kind == "started" })
    if counts then
        state.last = counts
        state.last_error = nil
    else
        state.failures = state.failures + 1
        state.last_error = tostring(err)
    end
    return counts, err
end

-- The migrations of the module have run when the tables and columns that the service reads exist.
local function schema_ready()
    local db, derr = reconcile.open()
    if not db then
        return false, tostring(derr)
    end
    local ok, missing = reconcile.schema_ready(db)
    db:release()
    return ok, missing
end

local function reply(message, body)
    local pid, topic = message.reply_pid, message.reply_topic
    if type(pid) == "string" and type(topic) == "string" then
        process.send(pid, topic, body)
    end
end

local function refuse(message, code, text, current_revision)
    state.refused = state.refused + 1
    return reply(message, { ok = false, code = code, message = text, current_revision = current_revision })
end

-- A full pass after a change of the stored pages, before the answer, so the registry matches the stored pages
-- when the caller hears back. A failed pass does not undo the change; the timer tries again.
local function pass_after_publish(page_id)
    state.after_publish = state.after_publish + 1
    local _, perr = run_pass("after_publish")
    if perr then
        logger:warn("dashboards: reconcile after a publication failed", { page = page_id, error = tostring(perr) })
    end
end

local function handle(message)
    local op = message.op
    if op == "apply" then
        local applied, err = reconcile.apply_intent(message.page_id, message.token, { create_only = message.create_only == true })
        if not applied then
            if err.code == "commit_failed" then
                state.commit_failures = state.commit_failures + 1
            end
            return refuse(message, err.code, err.message, err.current_revision)
        end
        state.applied = state.applied + 1
        -- RC1-12: a full pass after each committed publication, before the answer.
        pass_after_publish(message.page_id)
        return reply(message, { ok = true, entry_id = applied.entry_id, revision = applied.revision })
    elseif op == "stage" then
        local staged, err = reconcile.stage_intent(message.page_id, message.token, message.build_id, message.build_token)
        if not staged then
            return refuse(message, err.code, err.message)
        end
        state.staged = state.staged + 1
        return reply(message, { ok = true, page_id = staged.page_id, route = staged.route })
    elseif op == "commit_build" then
        local committed, err = reconcile.commit_build(message.build_id, message.build_token)
        if not committed then
            if err.code == "commit_failed" then
                state.commit_failures = state.commit_failures + 1
            end
            return refuse(message, err.code, err.message)
        end
        state.committed = state.committed + 1
        -- The pages are live; the pass writes their entries under the repair rules of RC1.
        pass_after_publish(message.build_id)
        return reply(message, { ok = true, pages = committed.pages })
    elseif op == "abort_build" then
        local removed, err = reconcile.abort_build(message.build_id, message.build_token)
        if not removed then
            return refuse(message, err.code, err.message)
        end
        return reply(message, { ok = true, removed = removed })
    elseif op == "reconcile" then
        -- A caller allowed to remove a page may lack private function rights.
        if type(message.removed_page) == "string" then read_memory.drop(message.removed_page) end
        local counts, err = run_pass("requested")
        if not counts then
            return refuse(message, "internal", tostring(err))
        end
        return reply(message, { ok = true, counts = counts })
    elseif op == "status" then
        return reply(message, {
            ok = true, runs = state.runs, started = state.started, timer = state.timer,
            requested = state.requested, applied = state.applied, staged = state.staged, committed = state.committed, after_publish = state.after_publish, refused = state.refused,
            commit_failures = state.commit_failures,
            failures = state.failures, ready = state.ready, last = state.last,
            last_error = state.last_error, interval = interval(),
            actor = security.actor() and security.actor():id() or nil,
        })
    end
    return refuse(message, "invalid", "unknown request")
end

local function main(opts)
    opts = type(opts) == "table" and opts or {}
    if type(opts.database) == "string" then
        reconcile.use_database(opts.database)
    end
    local service_name = type(opts.name) == "string" and opts.name or broker.NAME
    local events = process.events()
    local claimed, stop_reason, rerr = registry_scope.claim_singleton(service_name, events)
    if not claimed then
        if stop_reason then return true end
        logger:error("dashboards: page service: name taken", { error = tostring(rerr) })
        return nil, rerr
    end

    local requests = process.listen("request")

    -- Wait for the migrations. On a fresh database the service starts before they have run, and no
    -- pass may read a table that does not exist yet. Requests that arrive meanwhile wait in a list
    -- (the status is answered at once) and are handled, in order, after the first pass.
    local waiting = {}
    local reported = false
    while not state.ready do
        local ok, missing = schema_ready()
        if ok then
            state.ready = true
        else
            if not reported then
                logger:info("dashboards: page service waits for the migrations", { missing = tostring(missing) })
                reported = true
            end
            local wait = time.after("200ms")
            local picked = channel.select({ events:case_receive(), requests:case_receive(), wait:case_receive() })
            if picked.channel == events and picked.value.kind == process.event.CANCEL then
                registry_scope.release_singleton(service_name)
                return true
            elseif picked.channel == requests and type(picked.value) == "table" then
                if picked.value.op == "status" then
                    handle(picked.value)
                else
                    table.insert(waiting, picked.value)
                end
            end
        end
    end

    local counts, err = run_pass("started")
    if counts then
        logger:info("dashboards: pages restored", {
            created = counts.created, updated = counts.updated, removed = counts.removed, pending = counts.pending,
        })
    else
        logger:warn("dashboards: first reconcile failed", { error = tostring(err) })
    end

    for _, message in ipairs(waiting) do
        local ok, herr = pcall(handle, message)
        if not ok then
            logger:error("dashboards: page service request failed", { error = tostring(herr) })
            refuse(message, "internal", "the page service failed")
        end
    end

    local last_pass = os.time()
    while true do
        local wake = time.after(WAKE)
        local picked = channel.select({ requests:case_receive(), events:case_receive(), wake:case_receive() })
        if picked.channel == events then
            if picked.value.kind == process.event.CANCEL then
                registry_scope.release_singleton(service_name)
                return true
            end
        elseif picked.channel == requests then
            if picked.ok == false then
                registry_scope.release_singleton(service_name)
                return true
            end
            local message = picked.value
            if type(message) == "table" then
                local ok, herr = pcall(handle, message)
                if not ok then
                    logger:error("dashboards: page service request failed", { error = tostring(herr) })
                    refuse(message, "internal", "the page service failed")
                end
                -- A pass made for a request also counts for the timer.
                if message.op == "reconcile" then
                    last_pass = os.time()
                end
            end
        end
        if os.time() - last_pass >= interval() then
            last_pass = os.time()
            local c, e = run_pass("timer")
            if not c then
                logger:warn("dashboards: reconcile failed", { error = tostring(e) })
            end
        end
    end
end

return { main = main }
