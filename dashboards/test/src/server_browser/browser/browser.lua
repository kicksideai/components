-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local security = require("security")
local store = require("store")
local hash = require("hash")
local json = require("json")
local M = {}
local function observations() return store.get("app.tests.server_browser:observations") end

function M.describe()
    local s = observations()
    local state, second = s:get("ready") or "running", s:get("second")
    local default = s:get("default")
    s:set("actor", security.actor():id())
    s:set("allowed", security.can("browser.use", "wippy.browser:browser") and not security.can("browser.script", "wippy.browser:browser"))
    s:release()
    return { default_browser = default or "lightpanda", browsers = {
        { name = "chromium", draws = true, state = second and second ~= "" and second or "off" },
        { name = "lightpanda", draws = false, state = "ready" }, { name = "firefox", draws = true, state = state },
    } }
end

function M.open(args)
    local s = observations()
    local entry = args.storage[1]
    local info = json.decode(entry.value)
    local id = args.url:match("%?lease=(.+)$")
    local short = s:get("short")
    local delay, code, reason, fails_in, key = s:get("delay"), s:get("code"), s:get("reason"), s:get("fails_in"), s:get("key")
    code = s:get("code_" .. args.browser) or code
    s:set("opened." .. id, { actor = security.actor():id(), valid = s:get("valid." .. hash.sha256(info.token)),
        ms = info.expiresAt, origin = entry.origin, name = entry.name, width = args.width, height = args.height,
        theme = args.theme, browser = args.browser, seconds = args.max_seconds,
        address = args.url == "https://dashboard.test/dashboards/dash/sales?lease=" .. id })
    s:release()
    if delay and delay ~= "" then time.after(delay):receive() end
    if code and code ~= "" and (not fails_in or fails_in == args.browser) then
        return nil, errors.new({ kind = errors.INVALID, message = "private marker ?lease=hidden", details = { code = code, reason = reason, key = key } })
    end
    local until_s = math.floor(info.expiresAt / 1000)
    if short then until_s = math.floor(time.now():unix_nano() / 1e9) + 2 end
    return { page_id = id, browser = args.browser, expires_at = time.unix(until_s, 0):utc():format_rfc3339() }
end

function M.help(args)
    local s = observations()
    s:set("help", args.browser)
    s:release()
    return nil, errors.new({ kind = errors.UNAVAILABLE, message = "private marker", details = { code = "not_ready", reason = "installing" } })
end

function M.state(args)
    local s = observations()
    local state, code = s:get("state") or "open", s:get("state_error")
    s:release()
    if code then return nil, errors.new({ kind = errors.UNAVAILABLE, message = "private marker", details = { code = code } }) end
    return { state = state, reason = "private marker" }
end

function M.close(args)
    local s = observations()
    local fails = s:get("close_fails") or 0
    if fails > 0 then
        s:set("close_fails", fails - 1)
        s:release()
        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "private marker", details = { code = "browser_failed" } })
    end
    s:set("closed." .. args.page_id, security.actor():id())
    s:release()
    return { closed = true }
end

return M
