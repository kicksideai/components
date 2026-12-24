-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs a function of the agent tools as the user the agent works for (discovery contract section 3).
--
-- A chat session can run with the application's default user scope even for an administrator, so
-- the session's own scope may refuse what the user may do. The tools therefore try the session's
-- scope first, and then the scope of each security group of the user (from the actor's sign-in
-- metadata). They never grant more than one of the user's groups grants.
--
--   identity.run(func_id, input, deadline_ms) -> reply, or nil + { code, message }
--
-- The function runs in a process of its own with the user's actor and the chosen scope. It answers
-- { denied = true } when the user may not use the tool at all (the right dashboards.publish is
-- missing); the next scope is then tried. Any other answer is the reply. Codes: denied (every
-- scope refused), internal (the call failed), timeout (the function took longer than deadline_ms).
local security = require("security")
local funcs = require("funcs")
local logger = require("logger")
local time = require("time")

local M = {}

M.DEFAULT_DEADLINE_MS = 30000

-- Calls a function and stops waiting for it after ms milliseconds. Returns the value, or nil plus an error.
local function call_with_deadline(executor, function_id, input, ms)
    local future, aerr = executor:async(function_id, input)
    if aerr ~= nil then
        return nil, aerr
    end
    local timer, terr = time.timer(ms .. "ms")
    if terr then
        future:cancel()
        return nil, terr
    end
    local timer_ch = timer:channel()
    local done_ch = future:channel()
    local picked = channel.select({ done_ch:case_receive(), timer_ch:case_receive() })
    if picked.channel ~= done_ch then
        future:cancel()
        return nil, "deadline exceeded: the call took longer than " .. ms .. " ms"
    end
    timer:stop()
    local payload, rerr = future:result()
    if rerr ~= nil then
        return nil, rerr
    end
    if payload == nil then
        return nil
    end
    local value, derr = payload:data()
    if derr ~= nil then
        return nil, derr
    end
    return value
end

-- The scopes to try, in order: { label, scope }.
local function attempts_of(actor)
    local attempts = {}
    if security.scope() then
        attempts[#attempts + 1] = { label = "session", scope = security.scope() }
    end
    local ok, meta = pcall(function() return actor:meta() end)
    local groups = ok and type(meta) == "table" and meta.security_groups or nil
    for _, group in ipairs(type(groups) == "table" and groups or {}) do
        local scope = security.named_scope(tostring(group))
        if scope then
            attempts[#attempts + 1] = { label = tostring(group), scope = scope }
        end
    end
    return attempts
end

-- The executor that calls as the user with the scope of one attempt, or nil when it cannot. The
-- session's own scope is the one the call already runs under: no change of identity is needed (and
-- the session may not hold the right to change it). A group's scope is set explicitly.
local function executor_for(actor, attempt)
    local executor = funcs.new()
    if attempt.label == "session" then
        return executor
    end
    local with_actor, aerr = executor:with_actor(actor)
    if aerr or not with_actor then
        return nil
    end
    local with_scope, serr = with_actor:with_scope(attempt.scope)
    if serr or not with_scope then
        return nil
    end
    return with_scope
end

function M.run(func_id, input, deadline_ms)
    local actor = security.actor()
    if not actor then
        return nil, { code = "denied", message = "no user identity in this chat" }
    end
    local refused
    for _, attempt in ipairs(attempts_of(actor)) do
        local executor = executor_for(actor, attempt)
        if not executor then
            logger:warn("dashboards: agent tool cannot use the scope", { scope = attempt.label })
        end
        local reply, err
        if executor then
            reply, err = call_with_deadline(executor, func_id, input, deadline_ms or M.DEFAULT_DEADLINE_MS)
        end
        if err then
            local text = tostring(err)
            if text:find("deadline exceeded", 1, true) then
                return nil, { code = "timeout", message = "the call took too long" }
            end
            logger:warn("dashboards: agent tool call failed", { func = func_id, error = text })
            -- The detail may name a function: it stays in the log, and the answer is a fixed text.
            return nil, { code = "internal", message = "the dashboards tool failed; try again, or tell the user" }
        end
        if type(reply) == "table" and reply.denied ~= true then
            logger:info("dashboards: agent tool ran as user", { user = actor:id(), scope = attempt.label, func = func_id })
            return reply
        end
        if type(reply) == "table" and reply.result then refused = reply end
    end
    if refused then return refused end
    return nil, { code = "denied", message = "you may not publish dashboard pages" }
end

return M
