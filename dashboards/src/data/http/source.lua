-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local hash = require("hash")
local registry = require("registry")
local time = require("time")
local store = require("store")
local security = require("security")
local guard = require("guard")
local records = require("records")

local NS = "kickside.dashboards.data:"

local function fail(code, message)
    return nil, errors.new({
        kind = code == "invalid_args" and errors.INVALID or errors.INTERNAL,
        message = message,
        details = { code = code },
    })
end

-- One code and one text for every address that is not allowed (the guard, the private-address policy,
-- a name that does not exist). The text gives no reason, so a user cannot probe internal names.
local function address_refused()
    return nil, errors.new({
        kind = errors.INVALID,
        message = "The address is not allowed.",
        details = { code = "address_not_allowed" },
    })
end

-- ── fetch limits ─────────────────────────────────────────────────────
-- State is in the adapter's memory store with a lifetime on every key, so a lost count cannot stay.

local function authority_of(url)
    local authority = url:match("^%a+://([^/?#]+)")
    return authority and authority:lower():gsub(":443$", "")
end

local function state()
    local cache = store.get(NS .. "http_state")
    return cache
end

local function user_prefix()
    local actor = security.actor()
    return "busy:" .. hash.sha256(actor and actor:id() or "anonymous") .. ":"
end

local function host_paused(cache, host)
    if not cache or not host then return false end
    local value = cache:get("down:" .. host)
    return value ~= nil
end

-- Takes a place for the user, or returns nil when the user holds `limit` places. Each running fetch
-- is one key. A call writes its key first, then counts the keys of the user and gives its key back
-- when there are too many. The last of several callers at the same moment sees all keys, so the
-- limit holds with no atomic counter. Every key has a lifetime, so a lost key cannot stay.
local function enter(cache, limit)
    if not cache then return "" end
    local key = user_prefix() .. hash.sha256(tostring(time.now():unix_nano()) .. tostring(math.random(1, 1000000000)))
    cache:set(key, true, 30)
    local page = cache:list({ prefix = user_prefix(), limit = limit + 50 })
    if page and #page.items > limit then
        cache:delete(key)
        return nil
    end
    return key
end

local function leave(cache, key)
    if cache and key ~= "" then cache:delete(key) end
end

-- ── key in the address ───────────────────────────────────────────────

local function looks_secret(name)
    name = name:lower()
    return name:find("token", 1, true) or name:find("secret", 1, true) or name:find("passw", 1, true)
        or name:find("credential", 1, true) or name:find("signature", 1, true) or name:find("auth", 1, true)
        or name == "key" or name == "sig" or name:match("[_%-%.]key$") or name:match("apikey$")
        or name:match("accesskey$") or name:match("privatekey$")
end

-- A warning for each query parameter that is named like a key or a token. Names only, never values.
local function address_warnings(url)
    local query = url:match("^[^?#]*%?([^#]*)")
    if not query then return nil end
    local warnings, seen = {}, {}
    for pair in query:gmatch("[^&]+") do
        local name = pair:match("^([^=]*)")
        if name ~= "" and not seen[name] and looks_secret(name) and #warnings < 5 then
            seen[name] = true
            warnings[#warnings + 1] = {
                code = "secret_in_address",
                message = "The query parameter '" .. name:sub(1, 40) .. "' is named like a key or a token. Every viewer of the page can see the address, so it must hold no key.",
            }
        end
    end
    if #warnings > 0 then return warnings end
end

local function path_of(path, max_depth)
    if path == nil then return {} end
    if path == "" or path:sub(1, 1) == "." or path:sub(-1) == "." or path:find("%.%.") then return nil end
    local keys = {}
    for key in path:gmatch("[^.]+") do keys[#keys + 1] = key end
    if #keys <= max_depth then return keys end
end

local function data_as_of(header)
    if type(header) ~= "string" then return nil end
    for _, layout in ipairs({ "Mon, 02 Jan 2006 15:04:05 GMT", "Monday, 02-Jan-06 15:04:05 GMT",
        "Mon Jan _2 15:04:05 2006" }) do
        local parsed = time.parse(layout, header)
        if parsed then return parsed:format("2006-01-02T15:04:05Z") end
    end
end

local function load(args, options, describe)
    local settings_entry = registry.get(NS .. "http_settings")
    local declaration = registry.get(NS .. "http")
    if not settings_entry or not declaration then return fail("source_error", "HTTP settings are unavailable") end
    local settings, source = settings_entry.meta, declaration.meta
    local target = type(args) == "table" and args.target
    if type(target) ~= "table" or type(target.url) ~= "string" or args.query ~= nil
        or (target.records ~= nil and type(target.records) ~= "string")
        or (target.entries ~= nil and type(target.entries) ~= "boolean") then
        return fail("invalid_args", "Expected an HTTP source target and no query")
    end
    for key in pairs(target) do
        if key ~= "url" and key ~= "records" and key ~= "entries" then return fail("invalid_args", "Unexpected target field") end
    end
    local limit = args.limit
    if limit == nil then limit = source.max_rows end
    if type(limit) ~= "number" or limit < 1 or limit > source.max_rows or limit % 1 ~= 0 then
        return fail("invalid_args", "Row limit is out of range")
    end
    if describe then limit = settings.sample_rows end
    local path = path_of(target.records, settings.max_path_depth)
    if not path then return fail("source_error", "Records path is malformed") end

    options = options or {}
    local host_guard = options.host_guard
    if host_guard == nil then host_guard = settings.host_guard end
    local url = target.url
    if host_guard then
        url = guard.validate(url, settings.max_url_bytes)
        if not url then return address_refused() end
    end
    local host = authority_of(url)
    local cache = state()
    if host_paused(cache, host) then
        if cache then cache:release() end
        return fail("host_paused", "The host did not answer in time a moment ago. It is paused for up to " .. (settings.host_pause_seconds or 30) .. " seconds. Try again later.")
    end
    -- A page loads all its tiles at once, so a fetch over the limit waits for a free place and is refused only after the wait.
    local wait = options.wait_seconds or settings.fetch_wait_seconds or 5
    local waited = time.now()
    local place = enter(cache, settings.fetches_per_user or 2)
    while not place and time.now():sub(waited):seconds() < wait do
        time.sleep(tostring(80 + math.random(0, 40)) .. "ms")
        place = enter(cache, settings.fetches_per_user or 2)
    end
    if not place then
        if cache then cache:release() end
        return fail("fetches_busy", "Too many of your fetches run now. Try again in a moment.")
    end
    local reply, err = funcs.new():call(options.fetch_func or NS .. "fetch", { url = url })
    if cache then
        leave(cache, place)
        if type(reply) == "table" and reply.timeout and host then
            cache:set("down:" .. host, true, settings.host_pause_seconds or 30)
        end
        cache:release()
    end
    if errors.is(err, errors.PERMISSION_DENIED) then
        return nil, errors.new({
            kind = errors.PERMISSION_DENIED,
            message = "HTTP fetch is not allowed",
            details = { code = "denied" },
        })
    end
    if err or not reply then return fail("source_error", "HTTP fetch could not run") end
    if reply.failure then
        if reply.refused then return address_refused() end
        -- One fixed sentence for each cause, so the builder can see what to change. No text from the answer.
        if reply.cause == "timeout" then return fail("host_timeout", "The host did not answer in time. Try again.") end
        if reply.cause == "bad_status" then return fail("bad_status", "The answer has status " .. tostring(reply.status) .. ".") end
        if reply.cause == "too_large" then
            return fail("too_large", "The answer is too large. The limit is " .. math.floor(settings.max_body_bytes / 1048576) .. " MB.")
        end
        return fail("source_error", reply.failure)
    end

    local result, reason, code, sentence = records.project(reply.body, path, limit, target.entries == true)
    if not result then return fail(code or "source_error", sentence or reason) end
    local version = reply.etag
    if type(version) ~= "string" or version == "" or #version > 512 then version = hash.sha256(reply.body) end
    local meta = { version = version, data_as_of = data_as_of(reply.modified), changes = source.changes }
    if result.partial then
        meta.completeness = "partial"
        meta.warnings = { { code = "row_cap", message = "Only the first " .. limit .. " rows are shown" } }
    end
    local envelope = { ["$meta"] = meta, rows = result.rows }
    if describe then
        return { columns = result.columns, changes = source.changes, sample = envelope, warnings = address_warnings(target.url) }
    end
    return envelope
end

return {
    read = function(args, options) return load(args, options, false) end,
    describe = function(args, options) return load(args, options, true) end,
}
