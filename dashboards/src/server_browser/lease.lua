-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local contract = require("contract")
local security = require("security")
local env = require("env")
local json = require("json")
local funcs = require("funcs")
local logger = require("logger")
local quota = require("quota")
local results = require("results")
local registry_scope = require("registry_scope")
local refuse = results.refuse
local NS = "kickside.dashboards.server_browser"
local names = { chromium = "Chromium", firefox = "Firefox", webkit = "WebKit" }

local function now() return time.now():unix_nano() / 1e6 end
local function expiry(value)
    local t = type(value) == "string" and time.parse(time.RFC3339, value)
    return t and t:unix_nano() / 1e6
end

-- The token comes back also when its end is wrong, so that the cleanup ends it.
local function sign_in(owner)
    local def = contract.get("kickside.users:user_provisioning")
    if not def then return end
    -- Only the Users call needs the policies that its login handler supplies.
    local scope = security.scope()
    for _, name in ipairs({ "login_db_access", "login_env_read", "login_actor_create", "session_group_policy_read",
        "resolve_scope_groups", "login_role_resolve", "login_scope_compose", "login_token_mint", "login_settings_read" }) do
        local policy = security.policy("kickside.users.security:" .. name)
        if not scope then return end
        if policy then
            scope = scope:with(policy)
        else
            logger:warn("Dashboard browser: a policy of the Users module is missing", { policy = name })
        end
    end
    if not scope then return end
    local users = def:with_scope(scope):open()
    if not users then return end
    local answer = users:mint_session({ identifier = owner, max_seconds = 600 })
    if not answer or type(answer.token) ~= "string" or answer.token == "" then return end
    local until_ms = expiry(answer.expires_at)
    if answer.ok and until_ms and until_ms <= now() + 601000 and until_ms > now() then return answer.token, until_ms end
    return answer.token
end

-- Every browser that is on and can draw, with the default browser first.
local function select_browsers(owner)
    local def = contract.get("wippy.browser:browser")
    if not def then return nil, refuse("not_installed") end
    local actor = security.new_actor("dashboards-polish:" .. owner)
    local scope = security.new_scope():with(security.policy(NS .. ":browser_use"))
    local browser = def:with_actor(actor):with_scope(scope):open()
    if not browser then return nil, refuse("failed") end
    local info, err = browser:describe({})
    if not info then return nil, results.browser_error(err) end
    local chosen, installing, failed, on = {}, false, nil, false
    for _, b in ipairs(info.browsers or {}) do
        if b.draws and names[b.name] and b.state ~= "off" then
            on = true
            if b.state == "ready" or b.state == "running" then
                table.insert(chosen, b.name == info.default_browser and 1 or #chosen + 1, b.name)
            elseif b.state == "installing" then installing = true
            elseif b.state == "failed" then failed = b.name end
        end
    end
    if not on then return nil, refuse("off") end
    if #chosen == 0 and failed and not installing then
        -- A browser without an image is "failed". The first call to it starts the installation.
        local _, help_err = browser:help({ browser = failed, query = "goto" })
        return nil, help_err and results.browser_error(help_err) or refuse("not_ready", results.installing)
    end
    if #chosen == 0 then return nil, refuse("not_ready", installing and results.installing) end
    return browser, chosen
end

local function run(args)
    local browser, page, token, page_end, sign_end, reserved, stopped
    -- After this time nothing is open any more, because the page and the sign-in end by themselves after ten minutes.
    local last = args.started + 660000
    local function warn(result)
        logger:warn("Dashboard browser", { lease = args.lease_id, result = result, seconds = (now() - args.started) / 1000 })
    end
    local function revoke()
        local result = funcs.new():call("kickside.users.persist:session_revoker", { token = token, reason = "dashboard polish" })
        return result and result.success
    end
    local function close_page()
        local answer = browser:close({ page_id = page })
        return answer and answer.closed
    end
    -- One try to end everything that is left.
    local function cleanup()
        if token then
            local ok, ended = pcall(revoke)
            if ok and ended then token = nil else warn("revoke_failed") end
        end
        if page then
            local ok, ended = pcall(close_page)
            if ok and ended then page = nil else warn("close_failed") end
        end
    end
    -- The page or the sign-in is still there, and it has not reached its own end.
    local function left()
        return token ~= nil and now() < (sign_end or last) or page ~= nil and now() < (page_end or last)
    end
    local function expired() return stopped or now() >= args.deadline end
    local function start()
        local settings = contract.get("kickside.settings:settings"):open()
        local reply = settings:get_namespace({ namespace = NS })
        local values = reply and reply.success and reply.values
        if not values then return refuse("failed") end
        local choices
        browser, choices = select_browsers(args.owner)
        if not browser then return choices end
        local base = env.get("PUBLIC_API_URL")
        local origin = results.origin(base)
        if not origin then return refuse("not_configured", results.no_address) end
        if not quota.validate({ value = values.daily_limit }).valid then return refuse("not_configured", results.bad_limit) end
        if args.trigger == "automatic" and args.first_version ~= true then return refuse("only_on_request") end
        if (args.trigger ~= "user_request" and args.trigger ~= "automatic") or type(args.path) ~= "string"
            or not args.path:match("^/[^/\\?#%c][^\\?#%c]*$") or type(args.first_run_id) ~= "string"
            or args.first_run_id == "" or expired() then
            return refuse("failed")
        end
        local code = quota.update("reserve", args, values.daily_limit)
        if code then return refuse(code) end
        reserved = true
        if expired() then return refuse("failed") end
        token, sign_end = sign_in(args.owner)
        if not token or not sign_end or expired() then return refuse("failed") end
        local storage = json.encode({ token = token, expiresAt = math.floor(sign_end) })
        local seconds = math.min(600, math.floor((sign_end - now()) / 1000))
        if not storage or seconds < 10 then return refuse("failed") end
        local result, choice, failure, began
        for _, name in ipairs(choices) do
            local err
            result, err = browser:open({ browser = name, url = origin .. args.path .. "?lease=" .. args.lease_id,
                width = 1440, height = 900, theme = "light", max_seconds = seconds, wait_seconds = 0,
                storage = { { origin = origin, name = "@wippy_token_info", value = storage } } })
            if result then choice = name break end
            local answer, refused = results.browser_error(err)
            local details = err and err:details() or {}
            logger:warn("Dashboard browser", { lease = args.lease_id, browser = name, result = answer.unavailable,
                code = details.code, reason = details.reason })
            -- The status shows the reason of the first browser, which is the default one.
            failure = failure or answer
            began = began or answer.unavailable == "failed" and not refused
            -- A wrong address or setting is wrong for each browser, and an administrator must correct it.
            if answer.unavailable == "not_configured" then failure = answer break end
            if expired() then break end
        end
        if result then page, page_end = result.page_id, expiry(result.expires_at) end
        -- A run costs its place of the day when a browser began to open a page for it.
        if result or began then
            code = quota.update("start", args)
            reserved = code ~= nil
        end
        if not result then return failure end
        if code or not page or not page_end or not sign_end or expired() or math.min(sign_end, page_end) <= now() then return refuse("failed") end
        return { browser = names[choice], expires_at = time.unix(math.floor(math.min(sign_end, page_end) / 1000), 0):utc():format_rfc3339() }
    end
    -- Only a clear answer ends the lease. After an error that can pass, and while the browser opens the page again, the state is unknown.
    local function status()
        local state, err = browser:state({ page_id = page })
        if state and (state.state == "open" or state.state == "closed") then return { state = state.state } end
        local details = err and err:details() or {}
        if state and state.state ~= "failed" or not state and details.code ~= "not_found" and details.code ~= "page_failed" then
            return { unknown = true }
        end
        local failure = results.browser_error(err)
        return { state = "failed", reason = failure.unavailable, message = failure.message }
    end
    local function hold()
        if not registry_scope.register_eventual(args.name) then return end
        local inbox, events, done = process.inbox(), process.events(), channel.new(1)
        coroutine.spawn(function()
            local ok, result = pcall(start)
            done:send(ok and result or refuse("failed"))
        end)
        local opening, cancelled, tries = true, false, 0
        -- The time of the next step. A message of another process never moves it.
        local wake = args.deadline
        local armed, timeout
        local function finish(answer)
            stopped = true
            -- A caller can open again right after the answer, so the place of the day is free before it.
            -- While the browser still opens the page, nobody knows yet if the run costs a place.
            if reserved and not opening then pcall(quota.update, "cancel", args) reserved = false end
            -- The answer goes before the cleanup, which can take longer than the caller waits.
            if args.reply then process.send(args.caller, args.reply, answer or refuse("failed")) args.reply = nil end
            cleanup()
            tries = tries + 1
            -- While the browser still opens the page, only the sign-in can end. The page gets its name at the end of the opening.
            wake = opening and not token and last or math.min(last, now() + math.min(30, 2 ^ tries) * 1000)
        end
        while true do
            if wake ~= armed then
                armed = wake
                timeout = time.after(math.max(1, math.ceil(wake - now())) .. "ms")
            end
            local picked = channel.select({ inbox:case_receive(), events:case_receive(), done:case_receive(), timeout:case_receive() })
            -- A timer gives its signal only once.
            if picked.channel == timeout then armed = nil end
            if picked.channel == done then
                opening = false
                local result = picked.value
                if not (stopped or result.unavailable or expired()) and process.send(args.caller, args.reply, result) then
                    args.reply = nil
                    wake = math.min(sign_end or last, page_end or last)
                else
                    finish(result.unavailable and result)
                end
            elseif picked.channel == inbox and picked.ok then
                local msg = picked.value
                local op, sender = msg:topic(), msg:from()
                -- Only the authenticated entry can vouch for the owner in a process message.
                local entry = sender:match("^[^@]+@([^#]+)#lua%.%d+|0x%x+}$")
                if entry == NS .. ":" .. op or (op == "close" and sender == args.caller) then
                    local input = msg:payload():data()
                    if input.owner ~= args.owner then
                        process.send(sender, input.reply, { state = "closed" })
                    elseif op == "close" then
                        finish()
                        if input.reply then process.send(sender, input.reply, { closed = not opening and not left() }) end
                    elseif op == "state" then
                        local result = { state = "closed" }
                        if not stopped then result = page and status() or { unknown = true } end
                        if result.state and result.state ~= "open" and not stopped then finish() end
                        process.send(sender, input.reply, result)
                    end
                end
            elseif not picked.ok then
                return
            elseif picked.channel == timeout or picked.value.kind == process.event.CANCEL then
                cancelled = cancelled or picked.channel ~= timeout
                finish()
            end
            -- After a stop by the host there is no time for more tries. The page and the sign-in then end at their own time.
            if stopped and (now() >= last or not opening and (cancelled or not left())) then return end
        end
    end
    local ok, result = pcall(hold)
    registry_scope.unregister_eventual(args.name)
    if left() then cleanup() end
    if args.reply then process.send(args.caller, args.reply, ok and result or refuse("failed")) end
end

return { run = run }
