-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The proof of the sender of a request to the subscription service (live contract section 5.1.1).
--
-- A process message carries no identity of its sender, so the service cannot trust a `user` field.
-- The HTTP handler passes the bearer token of the request. A token is a secret that the real
-- viewer holds. The service validates it against the token store of the host router and takes the
-- actor and the scope from the store. Nothing the sender claims is used.
--
--   proof.needs(op) -> boolean
--       True when the operation needs the proof of the viewer.
--   proof.new(find, decide) -> gate
--       find(id) returns the stored subscription of an id, or nil.
--       decide(m, refusal, from) ends a request: it answers the refusal, or runs the operation when refusal is nil.
--       m.user is then the proven actor id. The gate calls decide only inside the three functions below, so
--       only the loop of the service runs operations, one at a time.
--   gate.accept(m, from)      takes a request. m.token is removed.
--   gate.checked              the channel of the checks that ended; the loop gives each value to gate.settle
--   gate.settle(value)
--   gate.tick()               answers the requests that waited too long; the loop calls it on its timer
--
-- The checks run in the function kickside.dashboards:live_proof_check (src/live/proof_check.lua), in coroutines
-- beside the loop and with a deadline, because the service is one process: a slow or stalled token store or access
-- binding delays only the requests that it checks, and no change notice or signal. At most MAX_OPEN checks run at
-- the same time. The requests behind them wait, and a request for a subscription waits for the earlier requests for
-- the same subscription. Requests with equal questions share one open check. No answer is kept after it was given.
--
-- The subscription can change while a check runs. So the gate reads it again after the check, and the
-- operation checks its state, revision and deadline again.
--
-- A check without an answer (it ran out of time or failed) proves nothing, so the operation does not run. It is also
-- no refusal: the request gets `unavailable`, a temporary error, and the caller tries again.
--
-- Operations that need the proof of the viewer: register, activate, abort, begin_renew, finish_renew,
-- end_subscription, revoke. Operations that also need the viewer's right to view the page now:
-- register, activate, begin_renew, finish_renew (a successful renewal). Operations on an existing
-- subscription need that it belongs to the proven viewer.
local funcs = require("funcs")
local time = require("time")
local logger = require("logger")

local M = {}

M.CHECK_FUNC = "kickside.dashboards:live_proof_check"
M.DEADLINE = "2s"
M.MAX_OPEN = 8
M.MAX_WAITING = 1000
-- No check starts for a request that waited this long. With the deadline of the check, every answer comes
-- within the 5 s that a caller waits (src/live/client.lua), so no operation runs after its caller gave up.
M.MAX_WAIT_MS = 2000
-- An operation does not start for a request that is older than this: its caller is gone or leaves soon.
M.MAX_AGE_MS = 4500

-- true: the operation also needs the right to view the page.
local OPS = {
    register = true,
    activate = true,
    begin_renew = true,
    finish_renew = true,
    abort = false,
    end_subscription = false,
    revoke = false,
}

-- The operations that must name a subscription of the proven viewer. An abort of a subscription that is not
-- the viewer's changes nothing and answers ok, as before.
local NEEDS_SUB = { activate = true, begin_renew = true, finish_renew = true, end_subscription = true }

local timeout_logged = false

local function now_ms()
    return time.now():unix_nano() / 1e6
end

-- Runs the check function with a deadline. Returns its answer, or nil when it failed or ran out of time.
local function run(input)
    local future, err = funcs.new():async(M.CHECK_FUNC, input)
    if not future then
        logger:warn("dashboards: live cannot start the proof check", { error = tostring(err) })
        return nil
    end
    local deadline = time.after(M.DEADLINE)
    local picked = channel.select({ future:response():case_receive(), deadline:case_receive() })
    if picked.channel == deadline then
        future:cancel()
        if not timeout_logged then
            timeout_logged = true
            logger:warn("dashboards: the live proof check ran out of time, so its requests are answered unavailable", { deadline = M.DEADLINE })
        end
        return nil
    end
    timeout_logged = false
    local payload, rerr = future:result()
    if rerr or not payload then
        logger:warn("dashboards: the live proof check failed", { error = tostring(rerr) })
        return nil
    end
    local data, derr = payload:data()
    if derr or type(data) ~= "table" then
        return nil
    end
    return data
end

-- The question of a request. sub is the stored subscription of m.id, or nil. activate and finish_renew carry no
-- page, so the view check uses the page of the subscription itself and not a page that the sender names.
local function question(m, token, sub)
    -- A failed renewal ends the subscription whatever the right to view is.
    local view = OPS[m.op] and not (m.op == "finish_renew" and m.ok ~= true)
    return {
        token = token,
        claimed = m.user,
        need_sub = NEEDS_SUB[m.op] or false,
        owner = sub and sub.user or nil,
        view = view,
        page = m.op == "register" and m.page or (sub and sub.page) or nil,
    }
end

local function equal(a, b)
    return a.token == b.token and a.claimed == b.claimed and a.need_sub == b.need_sub
        and a.owner == b.owner and a.view == b.view and a.page == b.page
end

function M.needs(op)
    return OPS[op] ~= nil
end

function M.new(find, decide)
    -- A check that ended can always send: the channel has room for every open check, also after the loop ended.
    local checked = channel.new(M.MAX_OPEN)
    -- waiting: requests in the order of their arrival, { m, from, token, id, at }.
    -- open: checks that did not settle yet, { input, requests, closed }. A closed check takes no more requests. busy: the subscription ids with a request in an open check.
    local waiting, open, busy = {}, {}, {}

    -- Ends one request. An error of one request must not stop the others of the same check.
    local function conclude(request, refused)
        if not refused and now_ms() - request.at >= M.MAX_AGE_MS then
            refused = { error = "unavailable" }
        end
        local ok, err = pcall(decide, request.m, refused, request.from)
        if not ok then
            logger:error("dashboards: live service cannot answer a request", { op = request.m.op, error = tostring(err) })
        end
    end

    local function shared(input)
        for _, check in ipairs(open) do
            if not check.closed and equal(check.input, input) then
                return check
            end
        end
        return nil
    end

    local function start(input)
        local check = { input = input, requests = {}, closed = false }
        open[#open + 1] = check
        coroutine.spawn(function()
            local ok, answer = pcall(run, input)
            if not ok then
                logger:warn("dashboards: the live proof check failed", { error = tostring(answer) })
            end
            check.answer = ok and answer or nil
            -- A request that comes after the answer needs a check of its own, also when the loop did not settle this one yet.
            check.closed = true
            checked:send(check)
        end)
        return check
    end

    -- Gives every waiting request an open check, as far as the limit and the order allow.
    local function pump()
        local now = now_ms()
        local left, late, behind = {}, {}, {}
        for _, request in ipairs(waiting) do
            local id = request.id
            if now - request.at >= M.MAX_WAIT_MS then
                late[#late + 1] = request
            elseif id and (busy[id] or behind[id]) then
                left[#left + 1] = request
            else
                local input = question(request.m, request.token, id and find(id) or nil)
                local check = shared(input) or (#open < M.MAX_OPEN and start(input)) or nil
                if check then
                    check.requests[#check.requests + 1] = request
                    if id then
                        busy[id] = true
                    end
                else
                    left[#left + 1] = request
                    if id then
                        behind[id] = true
                    end
                end
            end
        end
        waiting = left
        for _, request in ipairs(late) do
            conclude(request, { error = "unavailable" })
        end
    end

    -- The refusal of a request after its check, or nil. The subscription is read again: it can be gone by now.
    local function refusal(m, input, answer)
        if type(answer) ~= "table" then
            return { error = "unavailable" }
        end
        if answer.error then
            return { error = answer.error }
        end
        if type(answer.user) ~= "string" then
            return { error = "unauthorized" }
        end
        if NEEDS_SUB[m.op] then
            local sub = find(m.id)
            if not sub or sub.user ~= answer.user or sub.page ~= input.page then
                return { error = "not_found" }
            end
        end
        m.user = answer.user
        return nil
    end

    local function accept(m, from)
        local token = m.token
        m.token = nil
        if #waiting >= M.MAX_WAITING then
            decide(m, { error = "unavailable" }, from)
            return
        end
        if m.op == "revoke" then
            -- A viewer lost a right, and may hold several tokens. A later request must not use a check that started before that.
            for _, check in ipairs(open) do
                check.closed = true
            end
        end
        waiting[#waiting + 1] = { m = m, from = from, token = token, id = type(m.id) == "string" and m.id or nil, at = now_ms() }
        pump()
    end

    local function settle(check)
        local still = {}
        for _, other in ipairs(open) do
            if other ~= check then
                still[#still + 1] = other
            end
        end
        open = still
        for _, request in ipairs(check.requests) do
            conclude(request, refusal(request.m, check.input, check.answer))
            if request.id then
                busy[request.id] = nil
            end
        end
        pump()
    end

    local function active()
        return #waiting > 0 or #open > 0
    end

    return { checked = checked, accept = accept, settle = settle, tick = pump, active = active }
end

return M
