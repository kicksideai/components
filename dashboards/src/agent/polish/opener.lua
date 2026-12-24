-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The page opener of the host (contract kickside.dashboards:page_opener, contracts/page-opener.md): another module opens
-- a dashboard page in a browser of its own, so that polish works without the page of a person.
--
--   opener.configured()    -> boolean
--   opener.open(fields)    -> { browser, expires_at } | nil, { reason, message, opened }
--       opened is true when the opener may have opened a page all the same (no answer in time, an answer that nobody can
--       read). The caller then closes the lease.
--   opener.state(lease_id) -> { state, reason, message } | nil
--   opener.close(lease_id) -> boolean
--
-- The binding runs as the calling actor, who owns the run, under the scope of host code (module_call). Each call runs in
-- a function of its own (page_opener_call), so a binding that hangs cannot hold a run longer than the limit.
local registry = require("registry")
local funcs = require("funcs")
local time = require("time")
local logger = require("logger")
local contract = require("contract")
local module_call = require("module_call")

local M = {}

M.CONTRACT = "kickside.dashboards:page_opener"
M.CONFIG = "kickside.dashboards:page_opener_config"
-- Seconds for one call of each method.
M.LIMITS = { open = 60, state = 5, close = 10 }

local REASONS = {
    off = true, not_installed = true, not_ready = true, not_configured = true, busy = true, daily_limit = true,
    only_on_request = true, failed = true,
}
-- With one of these reasons it can help to ask again.
M.AGAIN = { busy = true, not_ready = true, failed = true }
-- A page that the opener opened is closed by itself after this time, also when expires_at cannot be read.
local LONGEST_LEASE = 2 * 60 * 60

local function binding()
    local ok, entry = pcall(registry.get, M.CONFIG)
    local value = ok and type(entry) == "table" and type(entry.meta) == "table" and entry.meta.page_opener_binding or nil
    return type(value) == "string" and value ~= "" and value or nil
end

function M.configured()
    return binding() ~= nil
end

local function call(method, input): (any, any)
    local id = binding()
    if not id then return nil, "no binding" end
    local future, err = funcs.new():async("kickside.dashboards.agent:page_opener_call", { binding = id, method = method, input = input })
    if err or not future then return nil, err or "no future" end
    local deadline, done = time.after(M.LIMITS[method] .. "s"), future:channel()
    local picked = channel.select({ done:case_receive(), deadline:case_receive() })
    if picked.channel ~= done then
        future:cancel()
        return nil, "no answer in " .. M.LIMITS[method] .. " seconds"
    end
    local payload, failed = future:result()
    if failed or not payload then return nil, failed or "no answer" end
    local answer = payload:data()
    if type(answer) ~= "table" then return nil, "an answer that is no object" end
    return answer
end

-- One line for people, without control characters.
local function line(value, limit)
    if type(value) ~= "string" then return nil end
    local text = value:gsub("%c", " "):gsub("^%s+", ""):gsub("%s+$", "")
    if text == "" then return nil end
    if #text <= limit then return text end
    -- Never cut inside a character of more than one byte.
    local cut = limit
    while cut > 0 and text:byte(cut + 1) >= 0x80 and text:byte(cut + 1) < 0xC0 do cut = cut - 1 end
    return text:sub(1, cut)
end

-- expires_at (RFC 3339) as seconds since 1970, at most LONGEST_LEASE from now.
local function expiry(value, now)
    local parsed, err
    if type(value) == "string" then parsed, err = time.parse(time.RFC3339, value) end
    local at = parsed and not err and parsed:unix() or nil
    if not at or at > now + LONGEST_LEASE then return now + LONGEST_LEASE end
    return at
end

function M.open(fields, now): (any, any)
    local answer, err = call("open", fields)
    if not answer then
        logger:warn("dashboards: the page opener gave no page", { error = tostring(err) })
        return nil, { reason = "failed", message = "The server browser did not answer.", opened = true }
    end
    if answer.unavailable ~= nil then
        local reason = type(answer.unavailable) == "string" and REASONS[answer.unavailable] and answer.unavailable or "failed"
        return nil, { reason = reason, message = line(answer.message, 300) }
    end
    local browser = line(answer.browser, 60)
    if not browser then
        logger:warn("dashboards: the page opener gave an answer without a browser")
        return nil, { reason = "failed", message = "The server browser gave an answer that cannot be used.", opened = true }
    end
    return { browser = browser, expires_at = expiry(answer.expires_at, now) }
end

function M.state(lease_id): any
    local answer = call("state", { lease_id = lease_id })
    if not answer or type(answer.state) ~= "string" then return nil end
    return { state = answer.state, reason = REASONS[answer.reason] and answer.reason or nil, message = line(answer.message, 300) }
end

function M.close(lease_id)
    local answer, err = call("close", { lease_id = lease_id })
    if not answer then logger:warn("dashboards: the page opener did not close a page", { error = tostring(err) }) end
    return answer ~= nil and answer.closed == true
end

local METHODS = { open = true, state = true, close = true }

-- page_opener_call: one call of the binding. Only the functions above use it.
local function run(request)
    if type(request) ~= "table" or not METHODS[request.method] or request.binding ~= binding() then return nil end
    local scope, scope_err = module_call.scope()
    if scope == nil then error("the page opener cannot be called: " .. tostring(scope_err)) end
    local handle, err
    if scope == false then
        handle, err = contract.open(request.binding)
    else
        local definition
        definition, err = contract.get(M.CONTRACT)
        if definition then definition, err = definition:with_scope(scope) end
        if definition then handle, err = definition:open(request.binding) end
    end
    if err or not handle then error("the page opener cannot be opened: " .. tostring(err)) end
    local answer, call_err
    if request.method == "open" then
        answer, call_err = handle:open(request.input)
    elseif request.method == "state" then
        answer, call_err = handle:state(request.input)
    else
        answer, call_err = handle:close(request.input)
    end
    if call_err then error("the page opener failed: " .. tostring(call_err)) end
    return answer
end

M.run = run

return M
