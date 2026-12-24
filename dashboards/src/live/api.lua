-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The logic behind the subscription endpoints of the real-time contract (live contract
-- section 5.1). Owner: WP8 (RC1). The HTTP handlers (src/live/endpoints.lua) decode a request
-- and call these functions; tests call them as a viewer.
--
--   api.subscribe(page_id, point, args, args_error) -> status, body
--   api.renew(page_id, point, id, args, opts)       -> status, body
--   api.finish(page_id, point, id, args, opts)      -> status, body
--
-- opts.params is the text of the `params` of the request (the query of the subscription address). Each step
-- gets this one value: the registration, the read of subscribe and renew, the end of a subscription, and each
-- plain read after a refused registration. The service and the read parse it with the parameters of the page.
--
-- opts.alive = true: the tile asks for one alive message on its topic when the subscribe or the renewal succeeds.
-- opts.token is the bearer token of the request. The service takes the viewer from the token, not from
-- the user id that these functions send (live contract section 5.1.1).
--
-- Subscribe and renew run a real read as the viewer through read.read, with every check
-- of a normal read, and answer with its result envelope plus
-- { subscription, topic, renew_ms, seq }. The subscription state lives in the subscription
-- service (src/live/service.lua). A request for a subscription id that is unknown, or belongs
-- to another viewer, page, point or argument set, gets 404 not_found.
local security = require("security")
local logger = require("logger")
local registry = require("registry")
local module_call = require("module_call")
local time = require("time")
local read = require("read")
local access = require("access")
local spec_lib = require("spec")
local client = require("live_client")

local M = {}

local OK, NOT_FOUND, TOO_MANY, UNAVAILABLE = 200, 404, 429, 503

-- The read of a subscribe or renewal is read.read, as the viewer. A harness may declare one
-- registry entry of type kickside.dashboards.test_hook with meta.hook live_read and meta.func, the
-- id of a function that takes { page_id, point, args, opts } and answers { status, body, info }
-- in its place (the module itself declares none, as with the clock override).
local function read_as_viewer(page_id, point, args, opts)
    local entries = registry.find({ ["meta.type"] = "kickside.dashboards.test_hook", ["meta.hook"] = "live_read" })
    local hook = entries and entries[1]
    if hook and type(hook.meta.func) == "string" then
        local out, err = module_call.call(hook.meta.func, { page_id = page_id, point = point, args = args, opts = opts })
        if not err and type(out) == "table" then
            return out.status, out.body, out.info
        end
        logger:warn("dashboards: the live read hook failed", { error = tostring(err) })
    end
    return read.read(page_id, point, args, opts)
end

local function not_found()
    return NOT_FOUND, { error = { code = "not_found", message = "Unknown subscription, page or data point" } }
end

local function unavailable()
    return UNAVAILABLE, { error = { code = "live_unavailable", message = "Live updates are not available" } }
end

local function viewer_id()
    local actor = security.actor()
    local id = actor and actor:id()
    if type(id) ~= "string" or id == "" then
        return nil
    end
    return id
end

local function valid_names(page_id, point)
    return spec_lib.is_page_id(page_id) and type(point) == "string" and point ~= "" and #point <= 41
end

-- A request of the second half of a subscribe or a renewal. `unavailable` is a temporary fault of the proof check
-- (src/live/proof.lua), and nothing was changed. The request is sent once more, so that one slow check does not cost
-- the subscription, and a read that was refused still ends it.
local function call_again(op, fields)
    local out, err = client.call(op, fields)
    if out and out.error == "unavailable" then
        out, err = client.call(op, fields)
    end
    return out, err
end

-- The viewer lost the right to this page: every subscription of the viewer on it ends (service.lua, revoke).
local function revoke(user, page_id, token)
    local out, err = call_again("revoke", { user = user, page = page_id, token = token })
    if not out or out.error == "unavailable" then
        logger:warn("dashboards: subscriptions of a refused viewer could not be ended", { page = page_id, error = tostring(err or (out and out.error)) })
    end
end

-- A read counts as a success for a subscription when it carries data or a slow result.
local function read_ok(status, body)
    return status == OK and type(body) == "table"
        and (body.state == "ready" or body.state == "empty" or body.state == "computing")
end

-- The answer of a plain read, for a request that cannot get a subscription. stream = false: the page turned the stream
-- off for this tile, and the live settings of the answer keep that.
local function plain_answer(page_id, point, args, stream, args_error, user, token, params)
    local status, body, info = read_as_viewer(page_id, point, args, { args_error = args_error, stream = stream, params = params })
    if user and info and info.page_refused then
        revoke(user, page_id, token)
    end
    return status, body
end

-- Subscribe (live contract section 5.1, step 1): register as pending, read as the viewer,
-- then activate, which sends the messages held meanwhile.
-- opts.topic: the topic the tile chose and already listens to (dash:sub:<random>); without it the
-- engine makes one. opts.stream = false: no stream message goes to this subscription.
function M.subscribe(page_id, point, args, args_error, opts)
    opts = type(opts) == "table" and opts or {}
    if not valid_names(page_id, point) then
        return not_found()
    end
    local user = viewer_id()
    local token = opts.token
    -- A viewer who may not see the page, or an unreadable request, gets the answer of a plain read.
    if user and not access.can("view", page_id) then
        revoke(user, page_id, token)
        return plain_answer(page_id, point, args, opts.stream, args_error, nil, nil, opts.params)
    end
    if not user or args == nil then
        return plain_answer(page_id, point, args, opts.stream, args_error, user, token, opts.params)
    end

    local reg, cerr = client.call("register", {
        user = user, token = token, page = page_id, point = point, args = args, params = opts.params,
        topic = opts.topic, stream = opts.stream,
    })
    if not reg then
        logger:warn("dashboards: subscription service unavailable", { error = tostring(cerr) })
        return plain_answer(page_id, point, args, opts.stream, nil, user, token, opts.params)
    end
    if reg.error == "not_found" then
        return not_found()
    elseif reg.error == "invalid_topic" then
        return 400, { error = { code = "invalid_args", message = "The subscription topic is not valid", field = "topic" } }
    elseif reg.error == "topic_taken" then
        return 409, { error = { code = "topic_taken", message = "The subscription topic is in use" } }
    elseif reg.error == "too_many" then
        return TOO_MANY, { error = { code = "rate_limited", message = "Too many subscriptions" } }
    elseif reg.error == "denied" then
        revoke(user, page_id, token)
        return plain_answer(page_id, point, args, opts.stream, nil, nil, nil, opts.params)
    elseif reg.error then
        return plain_answer(page_id, point, args, opts.stream, nil, user, token, opts.params)
    end

    local started_at = time.now():unix_nano() / 1e6
    local status, body, info = read_as_viewer(page_id, point, args, { stream = opts.stream, params = opts.params })
    local same_publication = type(info) == "table" and info.revision == reg.revision
    if not read_ok(status, body) or not same_publication then
        call_again("abort", { id = reg.id, user = user, token = token })
        if info and info.page_refused then
            revoke(user, page_id, token)
        end
        return status, body
    end

    local act = call_again("activate", {
        id = reg.id, user = user, token = token, revision = reg.revision,
        keys = info.keys, read_started_at = started_at, alive = opts.alive,
    })
    if act and act.error == "denied" then
        revoke(user, page_id, token)
        return plain_answer(page_id, point, args, opts.stream, nil, nil, nil, opts.params)
    end
    if act and act.error == "unavailable" then
        -- The tile gets the data and subscribes again soon. The pending subscription must not wait for its deadline.
        client.call("abort", { id = reg.id, user = user, token = token })
        return status, body
    end
    if not act or act.error or act.ended then
        return status, body
    end
    body.subscription = reg.id
    body.topic = reg.topic
    body.renew_ms = reg.renew_ms
    body.seq = reg.seq
    return OK, body
end

-- Renew: a real read as the viewer. A read that is denied or failed ends the subscription.
function M.renew(page_id, point, id, args, opts)
    opts = type(opts) == "table" and opts or {}
    local token = opts.token
    if not valid_names(page_id, point) or type(id) ~= "string" or id == "" then
        return not_found()
    end
    local user = viewer_id()
    if not user or args == nil then
        return not_found()
    end

    -- Bound to this viewer, page, point and arguments; S is noted before the read starts.
    local begun, cerr = client.call("begin_renew", {
        id = id, user = user, token = token, page = page_id, point = point, args = args, params = opts.params,
    })
    if not begun then
        logger:warn("dashboards: subscription service unavailable", { error = tostring(cerr) })
        return unavailable()
    end
    if begun.error == "denied" then
        -- The service found that the viewer may not view the page now: the plain read gives the refusal and
        -- ends the viewer's subscriptions on the page. A read that passes still gets no subscription.
        revoke(user, page_id, token)
        local status, body = plain_answer(page_id, point, args, nil, nil, nil, nil, opts.params)
        if status == OK then
            return not_found()
        end
        return status, body
    elseif begun.error == "unavailable" then
        -- No proof in time: nothing is read or sent, and the subscription lives. The tile renews again soon.
        return unavailable()
    elseif begun.error then
        return not_found()
    end

    local started_at = time.now():unix_nano() / 1e6
    local status, body, info = read_as_viewer(page_id, point, args, { stream = begun.stream, params = opts.params })
    local ok = read_ok(status, body) and type(info) == "table" and info.revision == begun.revision
    local fin = call_again("finish_renew", {
        id = id, user = user, token = token, ok = ok, revision = begun.revision,
        keys = info and info.keys, read_started_at = started_at, alive = opts.alive,
        has_subscribe = ok and body.live ~= nil and body.live.subscribe ~= nil,
    })
    if info and info.page_refused then
        revoke(user, page_id, token)
    end
    if fin and fin.error == "denied" then
        revoke(user, page_id, token)
    end
    if not fin or fin.error then
        if ok and fin and fin.error == "unavailable" then
            return unavailable()
        end
        if ok then
            return not_found()
        end
        return status, body
    end
    if fin.ended then
        return status, body
    end
    body.subscription = id
    body.topic = begun.topic
    body.renew_ms = begun.renew_ms
    body.seq = begun.seq
    return OK, body
end

-- End a subscription. It needs no page check: it ends only a subscription of this viewer, found by its id, page,
-- point and arguments, and it reads and reveals nothing about the page. A viewer who lost access keeps the right
-- to end their own subscription, and an unknown or foreign id gets the same 404 as any other.
function M.finish(page_id, point, id, args, opts)
    local token = type(opts) == "table" and opts.token or nil
    local user = viewer_id()
    if not valid_names(page_id, point) or type(id) ~= "string" or id == "" or not user or args == nil then
        return not_found()
    end
    local ended, cerr = call_again("end_subscription", {
        id = id, user = user, token = token, page = page_id, point = point, args = args,
        params = type(opts) == "table" and opts.params or nil,
    })
    if not ended then
        logger:warn("dashboards: subscription service unavailable", { error = tostring(cerr) })
        return unavailable()
    end
    if ended.error == "unavailable" then
        return unavailable()
    end
    if ended.error then
        return not_found()
    end
    return OK, { ended = true }
end

return M
