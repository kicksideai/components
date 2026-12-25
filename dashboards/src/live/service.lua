-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The subscription service of the real-time contract (src/docs/contracts/live.md,
-- sections 5 and 6). Owner: WP8 (RC1).
--
-- One engine process holds every subscription, the sequence number and the rate
-- window of every stream, and the held messages of subscriptions that are not yet
-- active. It registers under the name kickside.dashboards.live. The endpoints
-- (src/live/endpoints.lua) and the `live` library (src/live/live.lua) call it through
-- src/live/client.lua: one request message, one reply message.
--
-- A subscription is bound to the viewer (user id), the page, the page's revision
-- (the publish counter in dash_pages), the point and the effective argument values.
-- The service sends to the hub `user.<id>` of the subscription's own viewer only.
--
-- A request for a viewer carries the bearer token of the viewer's request. The service validates it and
-- uses the actor of the token, never a user id that the sender names (src/live/proof.lua).
--
-- It knows the time only through `clock`, and checks deadlines and the page revisions
-- on a timer of its own (every second) and when a `sweep` request arrives, which
-- tests use after they move the clock.
local json = require("json")
local logger = require("logger")
local time = require("time")
local uuid = require("uuid")
local clock = require("clock")
local database = require("database")
local check_points = require("check_points")
local check_tiles = require("check_tiles")
local shape = require("shape")
local message_lib = require("live_message")
local args_lib = require("args")
local params_lib = require("params")
local topic_lib = require("live_topic")
local client = require("live_client")
local proof_lib = require("live_proof")
local event_bus = require("events")
local notice_keys = require("notice_keys")
local notice_rate = require("live_notice_rate")
local live_compile = require("live_compile")
local registry_scope = require("registry_scope")

local SERVICE_NAME = client.SERVICE_NAME
local TICK = "1s"
local NOTICE_HISTORY_MS = 60000
local RENEW_MS = topic_lib.RENEW_MS
-- A subscription ends when it was not renewed within twice renew_ms.
local LIFETIME_SECONDS = math.floor(2 * RENEW_MS / 1000)
local MAX_PER_USER = 200
local MAX_RECENT_NOTICES = 1000
local MAX_HELD = 64
local STREAM_IDLE_SECONDS = 120
local WORKFLOW_EVENT_SYSTEM = "kickside.workflows.runs"
local WORKFLOW_FINISHED_KIND = "kickside.workflows.runs.events:finished"
local WORKFLOW_READER = "kickside.workflows.data:readable"

-- State. A subscription:
--   id, topic, user, page, revision, point (page-local name), point_id, spec, args_key,
--   stream_key, state ("pending" or "active"), held (list of messages), last_sent (seq),
--   deadline (unix seconds), index (key of by_point)
local subs = {}
local total_subs = 0
local by_point = {}
local by_topic = {}
local per_user = {}
local streams = {}
local pages = {}
local db_queries = 0

local function is_table(v)
    return type(v) == "table"
end

local function fail(code, message)
    return { error = code, message = message }
end

-- ── helpers ──────────────────────────────────────────────────────────

local function random_hex()
    return (uuid.v4():gsub("-", ""))
end

-- The current publish counter of a published page, or nil.
-- The publish counter of a published page; nil when it is not published, or nil and "database"
-- when the database cannot answer.
local function current_revision(page_id)
    local db, derr = database.get()
    if derr then
        return nil, "database"
    end
    db_queries = db_queries + 1
    local rows, qerr = db:query("SELECT revision FROM dash_pages WHERE page_id = ? AND published = 1", { page_id })
    db:release()
    if qerr or not rows then
        return nil, "database"
    end
    if not rows[1] then
        return nil
    end
    return rows[1].revision
end

local function load_page(page_id)
    local db, derr = database.get()
    if derr then
        return nil, "database"
    end
    local rows, qerr = db:query("SELECT spec, revision FROM dash_pages WHERE page_id = ? AND published = 1", { page_id })
    db:release()
    if qerr or not rows or not rows[1] then
        return nil, "not_found"
    end
    local row = rows[1]
    local cached = pages[page_id]
    if cached and cached.revision == row.revision then
        return cached
    end
    local spec, jerr = json.decode(row.spec)
    if jerr or not is_table(spec) or not is_table(spec.data) then
        return nil, "not_found"
    end
    cached = { revision = row.revision, spec = spec }
    pages[page_id] = cached
    return cached
end

-- The arguments the point's function receives, computed from the stored page: args.resolve, the one
-- function that the read uses too. `request` is { args, params }: params is the text of the params
-- object (parsed here with the parameters of the stored page) or the value that params.parse gave.
-- It does not check the places of the markers: a subscription becomes active only after a read of the
-- same revision succeeded, and this read checks them.
-- Returns the arguments, or nil plus a code and a field.
local function effective_args(page, page_point, request)
    local decls = page.spec.params
    local given = request.params
    if type(given) == "string" then
        local parsed, perr = params_lib.parse(given, decls)
        if not parsed then
            return nil, "invalid_args", perr and perr.field or "params"
        end
        given = parsed
    end
    return args_lib.resolve(page_point.args, decls, { args = is_table(request.args) and request.args or {}, params = given })
end

-- The key of a subscription with no rows (data point contract section 4.1.2). It is no canonical text of arguments, so no signal
-- with arguments can match it.
local NO_ROWS_KEY = "no_rows"

local function key_of(resolved)
    if resolved.no_rows then
        return NO_ROWS_KEY
    end
    return topic_lib.canonical(resolved.args)
end

-- The live parts a point offers to a subscription: signal to viewers, stream.
local function live_parts(meta)
    local live = is_table(meta) and meta.live or nil
    if not is_table(live) or not topic_lib.check_declaration(meta) then
        return nil, nil
    end
    local signal = is_table(live.signal) and (live.signal.audience or "viewers") == "viewers" and live.signal or nil
    local stream = is_table(live.stream) and live.stream or nil
    return signal, stream
end

local function stream_state(key)
    local st = streams[key]
    if not st then
        st = { seq = 0, window = 0, count = 0, last_used = clock.now() }
        streams[key] = st
    end
    st.last_used = clock.now()
    return st
end

-- Debug lines of the notice path, for a missed signal: `wippy run -v` shows them.
local function trace(message, fields)
    logger:debug("dashboards: live notice " .. message, fields)
end

local function hub_of(user)
    local pid = registry_scope.lookup_user_hub(user)
    return pid
end

local by_notice, recent_notices, pending_notices = {}, {}, {}
local recent_notice_count = 0
local notices_enabled = false
local workflow_notices_enabled = false
local malformed_notices = 0
local received_notices = 0

local function notice_now()
    return time.now():unix_nano() / 1e6
end

local function delete_recent_notice(key)
    if recent_notices[key] ~= nil then
        recent_notices[key] = nil
        recent_notice_count = math.max(0, recent_notice_count - 1)
    end
end

local function evict_oldest_recent_notice()
    local victim_key, victim_at
    for key, recent in pairs(recent_notices) do
        if not pending_notices[key] and (victim_at == nil or recent.at < victim_at) then
            victim_key, victim_at = key, recent.at
        end
    end
    if not victim_key then
        for key, recent in pairs(recent_notices) do
            if victim_at == nil or recent.at < victim_at then
                victim_key, victim_at = key, recent.at
            end
        end
    end
    if victim_key then
        delete_recent_notice(victim_key)
    end
end

local function unlink_notice_key(sub, key)
    local holders = by_notice[key]
    holders[sub.id] = nil
    if next(holders) == nil then
        by_notice[key] = nil
        pending_notices[key] = nil
    end
end

local function remove(id)
    local sub = subs[id]
    if not sub then
        return false
    end
    for key in pairs(sub.notice_keys or {}) do
        unlink_notice_key(sub, key)
    end
    subs[id] = nil
    total_subs = math.max(0, total_subs - 1)
    by_topic[sub.topic] = nil
    local set = by_point[sub.index]
    if set then
        set[id] = nil
        if next(set) == nil then
            by_point[sub.index] = nil
        end
    end
    per_user[sub.user] = (per_user[sub.user] or 1) - 1
    if per_user[sub.user] <= 0 then
        per_user[sub.user] = nil
    end
    return true
end

-- Sends a message to one subscription's viewer, or holds it while the subscription is pending.
local function deliver(sub, message)
    if sub.state == "pending" then
        if #sub.held >= MAX_HELD then
            table.remove(sub.held, 1)
        end
        sub.held[#sub.held + 1] = message
        return
    end
    local hub = hub_of(sub.user)
    local topic = sub.topic
    if not hub or type(topic) ~= "string" then
        trace("not delivered: no hub", { sub = sub.id, user = sub.user, kind = message.kind })
        return
    end
    local ok = process.send(hub, topic, message)
    if message.kind == "signal" then
        trace("signal sent", { sub = sub.id, user = sub.user, hub = tostring(hub), seq = message.seq, ok = ok })
    end
    if ok and message.seq and message.seq > sub.last_sent then
        sub.last_sent = message.seq
    end
end

-- A subscription is alive until twice renew_ms after its last renewal: at that second it is over.
local function expired(sub, now)
    return now >= sub.deadline
end

local function notice_signal(sub)
    local st = stream_state(sub.stream_key)
    st.seq = st.seq + 1
    deliver(sub, message_lib.signal(st.seq))
end

-- The tile asked for a message that proves that this viewer's socket delivers. It has no seq: it is no data and no change.
-- A viewer with no hub gets none, and the tile then keeps its version poll (live contract section 5.3).
local function send_alive(sub, m)
    if m.alive == true then
        deliver(sub, message_lib.alive())
    end
end

local function read_keys(m)
    if m.keys == nil then
        return {}
    end
    local keys = notice_keys.list(m.keys)
    if keys and not notices_enabled then
        return {}
    end
    return keys
end

local function install_notice_keys(sub, keys, started_at)
    -- A key stores the last notice covered by a catch-up signal, or zero.
    local next_keys = {}
    local catch_up = false
    local now = notice_now()
    for _, pair in ipairs(keys) do
        local key = notice_keys.key(pair)
        next_keys[key] = sub.notice_keys and sub.notice_keys[key] or 0
        local recent = recent_notices[key]
        if recent and now - recent.at < NOTICE_HISTORY_MS and type(started_at) == "number"
            and recent.at > started_at then
            next_keys[key] = recent.at
            catch_up = true
        end
    end
    -- Keep a queued signal when a renewal keeps the same key.
    for key in pairs(sub.notice_keys or {}) do
        if not next_keys[key] then
            unlink_notice_key(sub, key)
        end
    end
    sub.notice_keys = next_keys
    for key in pairs(next_keys) do
        by_notice[key] = by_notice[key] or {}
        by_notice[key][sub.id] = sub
    end
    trace("keys installed", { sub = sub.id, keys = #keys, catch_up = catch_up, enabled = notices_enabled })
    if catch_up then
        notice_signal(sub)
    end
end

local function record_notice_key(key)
    received_notices = received_notices + 1
    local now = notice_now()
    local recent = recent_notices[key]
    if not recent then
        if recent_notice_count >= MAX_RECENT_NOTICES then
            evict_oldest_recent_notice()
        end
        recent = {}
        recent_notices[key] = recent
        recent_notice_count = recent_notice_count + 1
    end
    recent.at = now
    if by_notice[key] then
        local due = notice_rate.due(now, recent.sent_at, pending_notices[key])
        pending_notices[key] = due
        local count = 0
        for _ in pairs(by_notice[key]) do count = count + 1 end
        trace("received", { key = key, subscriptions = count, due_in_ms = math.floor(due - now) })
        return due
    end
    trace("received, no subscription", { key = key })
    return nil
end

local function receive_notice(event)
    local key = type(event) == "table" and notice_keys.key(rawget(event, "data"))
    if not key then
        trace("malformed", { kind = type(event) })
        malformed_notices = malformed_notices + 1
        return nil
    end
    return record_notice_key(key)
end

-- Translates a workflow completion event on kickside.workflows.runs into a
-- kickside.workflows.data:readable change notice for workflow:<workflow_id>.
-- Viewers still re-read through /points/<point> strictly under their own ACL.
local function receive_workflow_event(event)
    if type(event) ~= "table" then
        return nil
    end
    local data = rawget(event, "data")
    local workflow_id
    if type(data) == "table" then
        local status = data.status
        if type(status) == "string" and status ~= "" and status ~= "completed" and status ~= "finished" then
            return nil
        end
        workflow_id = data.workflow_id or data.component_id or data.id
    end
    if (type(workflow_id) ~= "string" or workflow_id == "") and type(rawget(event, "path")) == "string" then
        workflow_id = rawget(event, "path")
    end
    if type(workflow_id) ~= "string" or workflow_id == "" or workflow_id:find("[%s:]") then
        return nil
    end
    local key = notice_keys.key({ reader = WORKFLOW_READER, target = "workflow:" .. workflow_id })
    if not key then
        return nil
    end
    return record_notice_key(key)
end

-- The publish counter of every published page, or nil when the database cannot say.
local function published_revisions()
    local db, derr = database.get()
    if derr then
        return nil
    end
    db_queries = db_queries + 1
    local rows, qerr = db:query("SELECT page_id, revision FROM dash_pages WHERE published = 1")
    db:release()
    if qerr or not rows then
        return nil
    end
    local current = {}
    for _, row in ipairs(rows) do
        current[row.page_id] = row.revision
    end
    return current
end

-- Sends the due signals. A subscription records the last notice that a signal covered, so a
-- retry or a later flush never signals it twice for the same notice. When the database cannot
-- say whether a page is still published, the key is tried again after 2 s, while its last
-- notice is younger than NOTICE_HISTORY_MS.
local function flush_notices()
    local now, expiry_now = notice_now(), clock.now()
    local revisions = {}
    for key, due in pairs(pending_notices) do
        if now >= due then
            pending_notices[key] = nil
            local recent = recent_notices[key]
            local retry = false
            for _, sub in pairs(by_notice[key] or {}) do
                if expired(sub, expiry_now) then
                    remove(sub.id)
                else
                    local revision = revisions[sub.page]
                    if revision == nil then
                        local rev, rerr = current_revision(sub.page)
                        revision = rev or (rerr and "unknown") or false
                        revisions[sub.page] = revision
                    end
                    if revision == "unknown" then
                        retry = true
                    elseif revision == sub.revision and sub.notice_keys[key] < recent.at then
                        sub.notice_keys[key] = recent.at
                        notice_signal(sub)
                    else
                        trace("not signalled", { sub = sub.id, key = key, revision = tostring(revision),
                            sub_revision = sub.revision, covered = sub.notice_keys[key] >= recent.at })
                    end
                end
            end
            recent.sent_at = notice_now()
            if retry and by_notice[key] and now - recent.at < NOTICE_HISTORY_MS then
                pending_notices[key] = recent.sent_at + 2000
            end
        end
    end
end

-- The subscriptions of one point with one set of arguments, checked now: one that is past its
-- deadline, or whose page was published again, unpublished or deleted, is ended and left out.
-- A database that cannot answer ends nothing, but nothing is sent either.
-- user limits them to one viewer; for_stream leaves out the ones whose tile turned the stream off.
local function targets(point_id, args_key, user, for_stream)
    local candidates = {}
    local set = by_point[point_id .. "|" .. args_key]
    for _, sub in pairs(set or {}) do
        if (user == nil or sub.user == user) and not (for_stream and sub.stream_off) then
            candidates[#candidates + 1] = sub
        end
    end
    table.sort(candidates, function(a, b)
        return a.id < b.id
    end)
    if #candidates == 0 then
        return candidates
    end
    local now = clock.now()
    local current = published_revisions()
    local out = {}
    for _, sub in ipairs(candidates) do
        if expired(sub, now) then
            remove(sub.id)
        elseif current == nil then
            logger:warn("dashboards: live cannot check the pages, nothing is sent", { point = point_id })
        elseif current[sub.page] ~= sub.revision then
            remove(sub.id)
        else
            out[#out + 1] = sub
        end
    end
    return out
end

-- ── requests ─────────────────────────────────────────────────────────

local ops = {}

-- Registers a subscription as pending, before the first read starts. Nothing is sent to it
-- yet, but the messages that arrive for it are held.
function ops.register(m)
    local user, page_id, point = m.user, m.page, m.point
    if type(user) ~= "string" or user == "" or type(page_id) ~= "string" or type(point) ~= "string" then
        return fail("not_found")
    end
    local page, perr = load_page(page_id)
    if not page then
        return fail(perr == "database" and "internal" or "not_found")
    end
    local page_point = page.spec.data[point]
    if not is_table(page_point) then
        return fail("not_found")
    end
    local decl = check_points.point_decl(page_point.ref)
    if not decl then
        return fail("not_found")
    end
    local signal, stream = live_parts(decl.meta)
    if (per_user[user] or 0) >= MAX_PER_USER or total_subs >= live_compile.max_subscriptions() then
        return fail("too_many")
    end
    local effective, code, bad = effective_args(page, page_point, m)
    if not effective then
        return fail("invalid_args", tostring(bad or code))
    end
    local args_key = key_of(effective)
    local key_user = ""
    if stream and (stream.audience or "viewer") == "viewer" then
        key_user = user
    end
    -- The tile may choose the topic of its subscription, so that it listens before it asks. The topic
    -- goes only to the hub of this viewer, so a chosen topic gives nobody else access.
    local chosen = m.topic
    if chosen ~= nil then
        if type(chosen) ~= "string" or #chosen < 25 or #chosen > 73 or not chosen:match("^dash:sub:[A-Za-z0-9_%-]+$") then
            return fail("invalid_topic", "the topic must be dash:sub: and 16 to 64 letters, digits, - or _")
        end
        if by_topic[chosen] then
            return fail("topic_taken", "the topic is in use")
        end
    end
    local id = random_hex()
    local sub = {
        id = id,
        topic = chosen or ("dash:sub:" .. random_hex()),
        stream_off = m.stream == false,
        declared_live = signal ~= nil or stream ~= nil,
        user = user,
        page = page_id,
        revision = page.revision,
        point = point,
        point_id = decl.id,
        spec = page.spec,
        args_key = args_key,
        stream_key = decl.id .. "|" .. args_key .. "|" .. key_user,
        index = decl.id .. "|" .. args_key,
        state = "pending",
        held = {},
        last_sent = 0,
        deadline = clock.now() + LIFETIME_SECONDS,
    }
    subs[id] = sub
    total_subs = total_subs + 1
    by_topic[sub.topic] = id
    by_point[sub.index] = by_point[sub.index] or {}
    by_point[sub.index][id] = sub
    per_user[user] = (per_user[user] or 0) + 1
    return { id = id, topic = sub.topic, renew_ms = RENEW_MS, seq = sub.last_sent, revision = sub.revision }
end

-- The first read succeeded: the subscription becomes active and gets the held messages.
function ops.activate(m)
    local sub = subs[m.id]
    if not sub or sub.user ~= m.user or sub.state ~= "pending" then
        return fail("not_found")
    end
    -- The page may have been published again, or removed, while the first read ran, and the
    -- subscription may have waited too long.
    if expired(sub, clock.now()) or sub.revision ~= m.revision or current_revision(sub.page) ~= sub.revision then
        remove(m.id)
        return fail("not_found")
    end
    local keys = read_keys(m)
    if not keys then
        remove(m.id)
        return fail("invalid_keys")
    end
    if #keys == 0 and not sub.declared_live then
        remove(m.id)
        return { ended = true }
    end
    sub.state = "active"
    sub.deadline = clock.now() + LIFETIME_SECONDS
    local held = sub.held
    sub.held = {}
    for _, message in ipairs(held) do
        deliver(sub, message)
    end
    install_notice_keys(sub, keys, m.read_started_at)
    send_alive(sub, m)
    return { ok = true }
end

-- The first read was refused or failed: the subscription and its held messages are dropped.
function ops.abort(m)
    local sub = subs[m.id]
    if sub and sub.user == m.user and sub.state == "pending" then
        remove(m.id)
    end
    return { ok = true }
end

-- A request for an existing subscription must come from its viewer, for its page, point
-- and argument values. Anything else is the same answer as an unknown id.
local function bound_sub(m)
    local sub = subs[m.id]
    if type(m.id) ~= "string" or not sub then
        return nil
    end
    if sub.user ~= m.user or sub.page ~= m.page or sub.point ~= m.point then
        return nil
    end
    local page_point = sub.spec.data[sub.point]
    if not is_table(page_point) then
        return nil
    end
    local effective = effective_args(sub, page_point, m)
    if not effective or key_of(effective) ~= sub.args_key then
        return nil
    end
    return sub
end

-- A renewal starts: note S, the seq of the last message sent to this subscription, before the read.
function ops.begin_renew(m)
    local sub = bound_sub(m)
    if not sub or sub.state ~= "active" then
        return fail("not_found")
    end
    -- An expired subscription is over, even when the sweep has not reached it yet; so is one of
    -- a page that was published again, unpublished or deleted.
    if expired(sub, clock.now()) or current_revision(sub.page) ~= sub.revision then
        remove(sub.id)
        return fail("not_found")
    end
    return { seq = sub.last_sent, revision = sub.revision, topic = sub.topic, renew_ms = RENEW_MS, stream = not sub.stream_off }
end

-- The renewal's read ended. A success extends the subscription; a refusal or failure ends it.
function ops.finish_renew(m)
    local sub = subs[m.id]
    if not sub or sub.user ~= m.user or sub.state ~= "active" then
        return fail("not_found")
    end
    if m.ok ~= true or sub.revision ~= m.revision or expired(sub, clock.now())
        or current_revision(sub.page) ~= sub.revision then
        remove(m.id)
        return fail("not_found")
    end
    local keys = read_keys(m)
    if not keys then
        remove(m.id)
        return fail("invalid_keys")
    end
    -- A notice-only renewal can move to refresh or poll even when the source
    -- still reports keys. The read's live settings end that subscription.
    if not sub.declared_live and (#keys == 0 or m.has_subscribe == false) then
        remove(m.id)
        return { ended = true }
    end
    sub.deadline = clock.now() + LIFETIME_SECONDS
    install_notice_keys(sub, keys, m.read_started_at)
    send_alive(sub, m)
    return { ok = true }
end

-- The page access binding refused view. End all of this viewer's subscriptions on the page.
function ops.revoke(m)
    if type(m.user) ~= "string" or m.user == "" or type(m.page) ~= "string" then
        return fail("not_found")
    end
    local ended = {}
    for id, sub in pairs(subs) do
        if sub.user == m.user and sub.page == m.page then
            ended[#ended + 1] = id
        end
    end
    for _, id in ipairs(ended) do
        remove(id)
    end
    return { ended = #ended }
end

function ops.end_subscription(m)
    local sub = bound_sub(m)
    if not sub then
        return fail("not_found")
    end
    remove(sub.id)
    return { ok = true }
end

-- A signal to the viewers that have a point open (live contract section 6).
function ops.signal(m)
    local decl = check_points.point_decl(m.point_id)
    if not decl then
        return fail("undeclared", "the point is not declared")
    end
    local signal = live_parts(decl.meta)
    if not signal then
        return fail("no_signal", "the point declares no signal to viewers")
    end
    local args = is_table(m.args) and m.args or {}
    local valid, why = shape.validates(decl.meta.args_schema, topic_lib.object(args))
    if not valid then
        return fail("invalid_args", tostring(why))
    end
    local user = m.user
    if user ~= nil and (type(user) ~= "string" or user == "") then
        return fail("invalid_user", "opts.user must be a user id")
    end
    local list = targets(decl.id, topic_lib.canonical(args), user, false)
    -- One seq step for each stream that has a target, so every subscription sees a rising number.
    local stepped = {}
    local sent = 0
    for _, sub in ipairs(list) do
        local seq = stepped[sub.stream_key]
        if not seq then
            local st = stream_state(sub.stream_key)
            st.seq = st.seq + 1
            seq = st.seq
            stepped[sub.stream_key] = seq
        end
        deliver(sub, message_lib.signal(seq))
        sent = sent + 1
    end
    return { delivered = sent }
end

-- A stream push (live contract section 6, steps 1 to 6).
function ops.push(m)
    local decl = check_points.point_decl(m.point_id)
    if not decl then
        return fail("undeclared", "the point is not declared")
    end
    local meta = decl.meta
    local _, stream = live_parts(meta)
    if not stream then
        return fail("no_stream", "the point declares no stream")
    end
    local audience = stream.audience or "viewer"
    local user = m.user
    if audience == "viewer" then
        if type(user) ~= "string" or user == "" then
            return fail("user_required", "a stream with audience viewer needs opts.user")
        end
    elseif user ~= nil then
        return fail("audience_mismatch", "a stream with audience page has no opts.user")
    end
    local args = is_table(m.args) and m.args or {}
    local valid, why = shape.validates(meta.args_schema, topic_lib.object(args))
    if not valid then
        return fail("invalid_args", tostring(why))
    end
    local payload = m.payload
    local state, serr = shape.check(meta.output, payload)
    if not state then
        return { error = "format_mismatch", message = "the payload does not match the output of the point", field = serr and serr.field }
    end
    local wire = shape.wire_data(meta.output, payload)
    -- Built once before anything is numbered: a payload that cannot be encoded is refused.
    local template, eerr = message_lib.stream(0, clock.iso(clock.now()), wire)
    if not template then
        return { error = "format_mismatch", message = tostring(eerr), field = "data" }
    end

    local key = decl.id .. "|" .. topic_lib.canonical(args) .. "|" .. (audience == "viewer" and user or "")
    local st = stream_state(key)
    local now = clock.now()
    -- The clock has a resolution of one second. From 1 Hz up, a second may hold floor(hz) messages.
    -- Below 1 Hz, one message is allowed in each window of ceil(1/hz) seconds.
    local hz = tonumber(stream.max_rate_hz) or 1000.0
    local limit, window = math.floor(hz), 1
    if hz < 1 then
        limit, window = 1, math.ceil(1 / hz)
    end
    -- A clock that was set back starts a new window as well.
    if st.window == nil or now < st.window or now - st.window >= window then
        st.window = now
        st.count = 0
    end
    if st.count >= limit then
        return fail("rate_limited", "the stream exceeds max_rate_hz")
    end
    st.count = st.count + 1
    st.seq = st.seq + 1
    local seq = st.seq

    local sent_at = clock.iso(now)
    local delivered, rejected = 0, 0
    local checked = {}
    for _, sub in ipairs(targets(decl.id, topic_lib.canonical(args), audience == "viewer" and user or nil, true)) do
        local cache_key = sub.page .. ":" .. sub.revision .. ":" .. sub.point
        local verdict = checked[cache_key]
        if verdict == nil then
            local ok, terr = check_tiles.check_read(sub.spec, sub.point, payload)
            verdict = ok and true or (is_table(terr) and terr or {})
            checked[cache_key] = verdict
        end
        if verdict == true then
            local message = {}
            for k, v in pairs(template) do
                message[k] = v
            end
            message.seq = seq
            message.sent_at = sent_at
            deliver(sub, message)
            delivered = delivered + 1
        else
            deliver(sub, message_lib.stream_error(seq, verdict))
            rejected = rejected + 1
        end
    end
    return { seq = seq, delivered = delivered, rejected = rejected }
end

-- Ends the subscriptions that were not renewed in time and those of a page whose publication changed.
local function sweep()
    local now = clock.now()
    if notices_enabled then
        local cutoff = notice_now() - NOTICE_HISTORY_MS
        for key, recent in pairs(recent_notices) do
            if recent.at <= cutoff and not pending_notices[key] then
                delete_recent_notice(key)
            end
        end
        if malformed_notices > 0 then
            logger:warn("dashboards: malformed change notices dropped", { count = malformed_notices })
            malformed_notices = 0
        end
    end
    local ended = 0
    for id, sub in pairs(subs) do
        if expired(sub, now) then
            remove(id)
            ended = ended + 1
        end
    end
    if next(subs) ~= nil then
        local current = published_revisions()
        if current then
            for id, sub in pairs(subs) do
                if current[sub.page] ~= sub.revision then
                    remove(id)
                    ended = ended + 1
                end
            end
        end
    end
    -- Forget what nothing uses any more. A stream keeps its counter while a subscription uses it.
    local used_pages, used_streams = {}, {}
    for _, sub in pairs(subs) do
        used_pages[sub.page] = true
        used_streams[sub.stream_key] = true
    end
    for page_id in pairs(pages) do
        if not used_pages[page_id] then
            pages[page_id] = nil
        end
    end
    for key, st in pairs(streams) do
        if not used_streams[key] and now - st.last_used > STREAM_IDLE_SECONDS then
            streams[key] = nil
        end
    end
    return ended
end

function ops.sweep()
    return { ended = sweep() }
end

-- For tests and diagnostics: how many subscriptions there are, and of what state.
function ops.info()
    local ids, pending, active = {}, 0, 0
    for id, sub in pairs(subs) do
        ids[#ids + 1] = id
        if sub.state == "pending" then
            pending = pending + 1
        else
            active = active + 1
        end
    end
    local idle = next(subs) == nil
        and next(streams) == nil
        and next(pages) == nil
        and next(recent_notices) == nil
        and next(pending_notices) == nil
        and malformed_notices == 0
    return {
        subscriptions = #ids,
        total_subs = total_subs,
        max_subscriptions = live_compile.max_subscriptions(),
        pending = pending,
        active = active,
        ids = ids,
        notices = received_notices,
        recent_notices = recent_notice_count,
        db_queries = db_queries,
        idle = idle,
        workflow_notices = workflow_notices_enabled,
    }
end

-- ── the loop ─────────────────────────────────────────────────────────

-- Answers a request: with the refusal, or with the result of its operation.
local function answer(m, refusal, from)
    local reply = refusal
    if not reply then
        local ok, result = pcall(ops[m.op], m)
        if ok then
            reply = result
        else
            logger:error("dashboards: live service request failed", { op = m.op, error = tostring(result) })
            reply = fail("internal")
        end
    end
    process.send(from, m.reply_topic, reply)
end

local function find_sub(id)
    return subs[id]
end

-- The sender proves who it is before an operation for a viewer runs (proof.lua). The checks run beside this loop.
local gate = proof_lib.new(find_sub, answer)

local function has_sweep_work()
    return next(subs) ~= nil
        or next(streams) ~= nil
        or next(pages) ~= nil
        or next(recent_notices) ~= nil
        or next(pending_notices) ~= nil
        or malformed_notices > 0
        or gate.active()
end

local function handle(msg)
    local m = msg:payload():data()
    if not is_table(m) or type(m.op) ~= "string" or type(m.reply_topic) ~= "string" then
        return
    end
    local from = msg:from()
    if not ops[m.op] then
        answer(m, fail("unknown_op"), from)
    elseif m.op == "register" and (total_subs >= live_compile.max_subscriptions()
        or (type(m.user) == "string" and (per_user[m.user] or 0) >= MAX_PER_USER)) then
        -- The global and per-user limits answer before the proof, to spare the check. The claimed user
        -- only refuses early here, it never allows anything.
        answer(m, fail("too_many"), from)
    elseif proof_lib.needs(m.op) then
        gate.accept(m, from)
    else
        answer(m, nil, from)
    end
end

local function main()
    local subscription, notice_channel
    local workflow_subscription, workflow_channel
    if live_compile.change_notices_enabled() then
        local err
        subscription, err = event_bus.subscribe("kickside.dashboards.data", "changed")
        if subscription then
            notice_channel = subscription:channel()
        else
            logger:warn("dashboards: cannot subscribe to change notices", { error = tostring(err) })
        end
        -- Optional decoupled listener for workflow run completion events: zero hard dependency
        -- on platform/workflows, and viewers still re-read strictly under their own ACL.
        local wf_sub, wf_err = event_bus.subscribe(WORKFLOW_EVENT_SYSTEM, WORKFLOW_FINISHED_KIND)
        if wf_sub then
            workflow_subscription = wf_sub
            workflow_channel = wf_sub:channel()
        else
            logger:debug("dashboards: workflow completion notice subscription skipped", { error = tostring(wf_err) })
        end
    end
    notices_enabled = notice_channel ~= nil
    workflow_notices_enabled = workflow_channel ~= nil
    logger:info("dashboards: live service change notices", { enabled = notices_enabled, workflow_notices = workflow_notices_enabled })
    local events = process.events()
    local claimed, stop_reason, rerr = registry_scope.claim_singleton(SERVICE_NAME, events)
    if not claimed then
        if subscription then subscription:close() end
        if workflow_subscription then workflow_subscription:close() end
        if stop_reason then return true end
        logger:error("dashboards: live service cannot register its name", { error = tostring(rerr) })
        return nil, rerr
    end
    local inbox = process.inbox()
    logger:info("dashboards: live service started")
    local timer
    local notice_timer, timer_due
    while true do
        local cases = { inbox:case_receive(), events:case_receive(), gate.checked:case_receive() }
        if not timer and has_sweep_work() then
            timer = time.after(TICK)
        end
        if timer then
            cases[#cases + 1] = timer:case_receive()
        end
        if notice_channel then
            cases[#cases + 1] = notice_channel:case_receive()
        end
        if workflow_channel then
            cases[#cases + 1] = workflow_channel:case_receive()
        end
        if not notice_timer and next(pending_notices) then
            timer_due = math.huge
            for _, due in pairs(pending_notices) do
                timer_due = math.min(timer_due, due)
            end
            local wait_ms = math.max(1, math.ceil(timer_due - notice_now()))
            notice_timer = time.after(tostring(wait_ms) .. "ms")
        end
        if notice_timer then
            cases[#cases + 1] = notice_timer:case_receive()
        end
        local picked = channel.select(cases)
        if picked.channel == notice_channel then
            if picked.ok then
                local due = receive_notice(picked.value)
                if due and notice_timer and due < timer_due then
                    notice_timer = nil
                end
            else
                -- Without this channel no change gives a signal. The supervisor starts the service again with a new
                -- event subscription; the tiles then get 404 at their next renewal and subscribe again.
                if subscription then subscription:close() end
                if workflow_subscription then workflow_subscription:close() end
                logger:error("dashboards: the channel of the change notices closed; the live service ends and starts again")
                error("the channel of the change notices closed")
            end
        elseif picked.channel == workflow_channel then
            if picked.ok then
                local due = receive_workflow_event(picked.value)
                if due and notice_timer and due < timer_due then
                    notice_timer = nil
                end
            else
                if workflow_subscription then workflow_subscription:close() end
                workflow_subscription = nil
                workflow_channel = nil
                workflow_notices_enabled = false
                logger:debug("dashboards: workflow completion notice channel closed")
            end
        elseif picked.channel == notice_timer then
            notice_timer = nil
            flush_notices()
        elseif picked.channel == events then
            local event = picked.value
            if not event or event.kind == process.event.CANCEL then
                if subscription then subscription:close() end
                if workflow_subscription then workflow_subscription:close() end
                registry_scope.release_singleton(SERVICE_NAME)
                return true
            end
        elseif picked.channel == timer then
            timer = nil
            local ok, err = pcall(sweep)
            if not ok then
                logger:error("dashboards: live sweep failed", { error = tostring(err) })
            end
            local ticked, terr = pcall(gate.tick)
            if not ticked then
                logger:error("dashboards: live requests that wait failed", { error = tostring(terr) })
            end
        elseif picked.channel == gate.checked then
            local ok, err = pcall(gate.settle, picked.value)
            if not ok then
                logger:error("dashboards: live service request failed", { error = tostring(err) })
            end
        elseif picked.channel == inbox then
            if not picked.ok then
                if subscription then subscription:close() end
                if workflow_subscription then workflow_subscription:close() end
                registry_scope.release_singleton(SERVICE_NAME)
                return true
            end
            local ok, err = pcall(handle, picked.value)
            if not ok then
                logger:error("dashboards: live service message failed", { error = tostring(err) })
            end
        end
    end
end

return { main = main }
