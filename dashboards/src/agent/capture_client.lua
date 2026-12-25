-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local uuid = require("uuid")
local security = require("security")
local registry_scope = require("registry_scope")

local M = {}

-- The waits of a capture. A tab first says that it has the request. The request then waits in the queue of the tab, and
-- the time of the drawing counts from its start.
M.ACCEPT_MS, M.QUEUE_MS, M.DRAW_MS = 10000, 120000, 30000
local STAGES = { accepted = { next = "queue_ms", late = "capture_dropped" }, started = { next = "draw_ms", late = "capture_failed" } }

-- on_stage, when given, hears each stage (accepted, started) as it comes.
function M.call(request, wait_ms, on_stage)
    local pid = registry_scope.lookup_consistent("kickside.dashboards.capture")
    if not pid then return nil, "capture_failed" end
    request.reply_topic = "dash.capture.reply." .. uuid.v4()
    local replies = process.listen(request.reply_topic)
    if not replies then return nil, "capture_failed" end
    local sent, err = process.send(pid, "call", request)
    if not sent or err then
        process.unlisten(replies)
        return nil, "capture_failed"
    end
    local deadline, late = time.after(wait_ms .. "ms"), "no_open_browser"
    while true do
        local picked = channel.select({ replies:case_receive(), deadline:case_receive() })
        if picked.channel ~= replies then
            process.unlisten(replies)
            return nil, late
        end
        local reply = picked.value
        if type(reply) == "userdata" then reply = reply:payload():data() end
        local stage = type(reply) == "table" and STAGES[reply.stage]
        if not stage then
            process.unlisten(replies)
            if type(reply) ~= "table" then return nil, "capture_failed" end
            return reply
        end
        deadline, late = time.after(request[stage.next] .. "ms"), stage.late
        if on_stage then pcall(on_stage, reply.stage) end
    end
end

-- Asks the open browser for one capture. request: the fields of the relay's open message.
function M.capture(request, on_stage)
    request.op, request.request_id = "open", uuid.v4()
    request.wait_ms = request.wait_ms or M.ACCEPT_MS
    request.queue_ms, request.draw_ms = request.queue_ms or M.QUEUE_MS, request.draw_ms or M.DRAW_MS
    return M.call(request, request.wait_ms, on_stage)
end

-- Read with the current actor, even when lookup fields came from tool input.
function M.read(page_id, revision, width, theme)
    local actor = security.actor()
    if not actor then return nil, "denied" end
    local reply, err = M.call({
        op = "read", user_id = actor:id(), page_id = page_id,
        revision = revision, width = width, theme = theme,
    }, 5000)
    if not reply then return nil, err end
    return reply.image, reply.error
end

function M.measurements(page_id, revision, width)
    local actor = security.actor()
    if not actor then return nil, "denied" end
    local reply, err = M.call({
        op = "measurements", user_id = actor:id(), page_id = page_id, revision = revision, width = width,
    }, 5000)
    if not reply then return nil, err end
    return reply.captures, reply.error
end

-- Tells the open pages of the calling user that their run on this page changed. A lost message costs only time.
function M.polish_changed(page_id)
    local actor = security.actor()
    if not actor then return end
    M.call({ op = "polish_changed", page_id = page_id, user_id = actor:id() }, 1000)
end

-- The time in seconds when the relay started: the start of the app, or a later restart of the relay. Nil without an answer.
function M.started_at()
    local reply = M.call({ op = "started" }, 1000)
    return reply and type(reply.started_at) == "number" and math.floor(reply.started_at) or nil
end

-- The calling user stopped the run on this page. Its open pictures end at once.
function M.polish_stopped(page_id)
    local actor = security.actor()
    if not actor then return end
    M.call({ op = "polish_stopped", page_id = page_id, user_id = actor:id() }, 1000)
end

-- The calling user changed the choice about automatic polish. After a no, the pictures of automatic runs in the own pages
-- end at once.
function M.automatic(on)
    local actor = security.actor()
    if not actor then return end
    M.call({ op = "automatic", on = on, user_id = actor:id() }, 1000)
end

-- op lease_open: the relay accepts requests to the page of this lease until expires_at. op lease_close: not any longer.
-- Returns true when the relay did it.
function M.lease(op, page_id, lease_id, expires_at)
    local actor = security.actor()
    if not actor then return false end
    local reply = M.call({ op = op, page_id = page_id, user_id = actor:id(), lease_id = lease_id, expires_at = expires_at }, 1000)
    return reply ~= nil and reply.error == nil
end

return M
