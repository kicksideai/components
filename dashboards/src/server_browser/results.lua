-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local installing = "The browser is installing, so try again in a few minutes."
local messages = {
    off = "Ask an administrator to turn on Chromium, Firefox or WebKit in System, Settings, Browsers.",
    not_installed = "Ask an administrator to install the browser module.",
    not_ready = "Ask an administrator to check the browsers in System, Settings, Browsers, because none is ready to draw pages.",
    not_configured = "Ask an administrator to add the address of this app to Allowed pages in System, Settings, Browsers.",
    busy = "Try again when a browser is free.",
    daily_limit = "Try again after midnight UTC when the daily browser limit resets.",
    only_on_request = "Start polish yourself because the page has changed since its first version.",
    failed = "Try polish again or open the dashboard in your browser.",
}

local function refuse(code, message)
    return { unavailable = code, message = message or messages[code] }
end

local function browser_error(err)
    local details = err and err:details() or {}
    local code, reason = details.code, details.reason
    if code == "not_configured" and type(details.key) == "string" and details.key:find("^[%w_]+$") and #details.key <= 60 then
        return refuse("not_configured", "Ask an administrator to correct the setting " .. details.key .. " in System, Settings, Browsers.")
    end
    if code == "host_not_allowed" or code == "not_configured" then return refuse("not_configured") end
    if code == "turned_off" then return refuse("off") end
    if code == "installing" or (code == "not_ready" and reason == "installing") then
        return refuse("not_ready", installing)
    end
    if code == "not_ready" then return refuse("not_ready") end
    if code == "busy" or (code == "time_limit" and (reason == "queue" or reason == "wait_time" or reason == "queue_wait")) then
        return refuse("busy")
    end
    -- After these answers no browser began to open a page, so the run costs no place of the day.
    return refuse("failed"), code == "invalid_input" or code == "denied" or code == "not_supported" or code == "not_found"
end

-- The address of the app in the form that the browser uses, or nil when it is not a correct address.
local function origin(value)
    local address = type(value) == "string" and value:lower():match("^(.-)/*$") or ""
    local rest = address:match("^https?://%[[%x:%.]+%](.*)$") or address:match("^https?://[%w%._%-]+(.*)$")
    if not rest then return end
    if rest ~= "" then
        local port = tonumber(rest:match("^:(%d+)$") or "0") or 0
        if port < 1 or port > 65535 then return end
    end
    return (address:gsub("^(https://.+):443$", "%1"):gsub("^(http://.+):80$", "%1"))
end

local no_address = "Ask an administrator to set PUBLIC_API_URL to the address of this app."
local bad_limit = "Ask an administrator to set Server browser runs for each day to a whole number from 1 to 100."

return { refuse = refuse, origin = origin, browser_error = browser_error, installing = installing, no_address = no_address, bad_limit = bad_limit }
