-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Talks to the subscription service (src/live/service.lua), the one engine process
-- that holds subscriptions and sequence numbers. Owner: WP8 (RC1).
--
--   client.call(op, fields, timeout) -> reply table, or nil plus a reason
--
-- It looks the service up by name, sends one request and waits for the reply on a
-- topic of its own. It works from a function (an HTTP handler) and from a process.
-- The caller needs the rights to look up a process, send to it and listen.
local time = require("time")
local uuid = require("uuid")
local registry_scope = require("registry_scope")

local M = {}

M.SERVICE_NAME = "kickside.dashboards.live"
M.REQUEST_TOPIC = "call"
M.DEFAULT_TIMEOUT = "5s"

function M.call(op, fields, timeout)
    local pid, lerr = registry_scope.lookup_consistent(M.SERVICE_NAME)
    if not pid then
        return nil, "the subscription service is not running: " .. tostring(lerr)
    end
    local request = {}
    for k, v in pairs(fields or {}) do
        request[k] = v
    end
    request.op = op
    request.reply_topic = "dash.live.reply." .. uuid.v4()

    local replies = process.listen(request.reply_topic)
    if not replies then
        return nil, "cannot listen for the reply"
    end
    local _, serr = process.send(pid, M.REQUEST_TOPIC, request)
    if serr then
        process.unlisten(replies)
        return nil, "cannot send to the subscription service: " .. tostring(serr)
    end
    local deadline = time.after(timeout or M.DEFAULT_TIMEOUT)
    local picked = channel.select({ replies:case_receive(), deadline:case_receive() })
    process.unlisten(replies)
    if picked.channel ~= replies then
        return nil, "the subscription service did not answer in time"
    end
    local reply = picked.value
    -- A topic listener hands over the payload itself or a message; accept both.
    if type(reply) == "userdata" then
        local data, derr = reply:payload():data()
        if derr then
            return nil, tostring(derr)
        end
        reply = data
    end
    if type(reply) ~= "table" then
        return nil, "the subscription service sent an unreadable answer"
    end
    return reply
end

return M
