-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The caller's side of the page service (RC1-12, decision E).
--
-- The engine checks that a user may publish and stores the validated page as an intent row. The page
-- service, a process that runs under the module's own identity (restore_service in _index.yaml),
-- then reads that row and writes the registry, so a user who may publish pages needs no
-- registry.apply right. The caller needs the right to send to the service (process.send). That right
-- is not a right to publish: a message can only name a page and a token, and the service acts on the
-- database rows alone.
--
--   broker.call(op, payload, timeout, name) -> reply table, or nil, { code, message }
--
-- ops: "apply" { page_id, token }  apply the stored publication of that page and token
--      "stage" { page_id, token, build_id, build_token }  stage the page of that publication for a build
--      "commit_build" { build_id, build_token }  make every staged page of the build live (one transaction)
--      "abort_build" { build_id, build_token }   remove the staged pages of a build that did not commit
--      "reconcile" {}              one full pass: the registry matches the stored pages
--      "status" {}                 counters of the service
-- A reply is { ok = true, ... } or { ok = false, code, message }; broker.call returns the second
-- form as nil, { code, message }. name is the registered name of the service (default NAME).
local time = require("time")
local registry_scope = require("registry_scope")

local M = {}

M.NAME = "kickside.dashboards.reconciler"
M.TIMEOUT = "10s"

local counter = 0

local function fail(code, message, current_revision)
    return nil, { code = code, message = message, current_revision = current_revision }
end

function M.call(op, payload, timeout, name)
    local pid, lerr = registry_scope.lookup_consistent(name or M.NAME)
    if not pid then
        return fail("unavailable", "the dashboards page service is not running: " .. tostring(lerr))
    end

    counter = counter + 1
    local topic = "dashboards.reply." .. tostring(process.pid()) .. "." .. tostring(counter)
    local replies = process.listen(topic)

    local request = {}
    for k, v in pairs(payload or {}) do
        request[k] = v
    end
    request.op = op
    request.reply_pid = process.pid()
    request.reply_topic = topic
    local _, serr = process.send(pid, "request", request)
    if serr then
        process.unlisten(replies)
        return fail("denied", "the request to the dashboards page service was refused: " .. tostring(serr))
    end

    local deadline = time.after(timeout or M.TIMEOUT)
    local picked = channel.select({ replies:case_receive(), deadline:case_receive() })
    process.unlisten(replies)
    if picked.channel ~= replies then
        return fail("timeout", "the dashboards page service did not answer in time")
    end
    local reply = picked.value
    if type(reply) ~= "table" then
        return fail("internal", "the dashboards page service sent no answer")
    end
    if reply.ok ~= true then
        return fail(reply.code or "internal", reply.message or "the dashboards page service failed", reply.current_revision)
    end
    return reply
end

return M
