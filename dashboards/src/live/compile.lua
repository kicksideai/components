-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The `live` object of a tile input and of a result envelope (real-time contract
-- section 8). Owner: WP8 (RC1).
--
--   { refresh_ms = 30000,
--     signal    = { topic = "dash:orders:north:changed" },
--     version   = { poll_ms = 3000 },                    -- only for a point with a version function
--     subscribe = { url = "/api/v1/dashboards/pages/ops/points/queue/subscriptions" } }
--
-- Called by read (the envelope, with the arguments of the read) and by compile
-- (the tile's data-sources, with the page's own arguments).
local registry = require("registry")
local topic = require("live_topic")

local M = {}

M.API_BASE = "/api/v1/dashboards/pages"
M.SETTINGS_ID = "kickside.dashboards:live_settings"

local function is_table(v)
    return type(v) == "table"
end

local function floor_refresh(ms)
    if type(ms) ~= "number" or ms ~= ms or ms <= 0 then
        return nil
    end
    ms = math.floor(ms)
    if ms < topic.MIN_REFRESH_MS then
        return topic.MIN_REFRESH_MS
    end
    return ms
end

-- The URL of the subscription endpoint of one point of one page.
-- With stream_off, the URL carries stream=0: the engine then sends no stream message to the
-- subscription, only signals. The tile helper keeps the query when it builds the URL of a renewal.
-- params_text: the text of the params of the read, written into the query as params=<percent-encoded text>.
function M.subscribe_url(page_id, point_name, stream_off, params_text)
    local url = M.API_BASE .. "/" .. tostring(page_id) .. "/points/" .. tostring(point_name) .. "/subscriptions"
    if stream_off then
        url = url .. "?stream=0"
    end
    -- The params of the request go into the address, so that a tile subscribes with the values that it read with.
    if type(params_text) == "string" and params_text ~= "" then
        local encoded = params_text:gsub("[^%w%-%._~]", function(c)
            return string.format("%%%02X", c:byte())
        end)
        url = url .. (stream_off and "&" or "?") .. "params=" .. encoded
    end
    return url
end

M.DEFAULT_MAX_SUBSCRIPTIONS = 2000
M.MIN_MAX_SUBSCRIPTIONS = 1
M.MAX_MAX_SUBSCRIPTIONS = 100000

-- True only when the live settings entry can be read and does not turn change notices off.
function M.change_notices_enabled()
    local ok, entry = pcall(registry.get, M.SETTINGS_ID)
    return ok and is_table(entry) and is_table(entry.meta) and entry.meta.change_notices ~= false or false
end

-- Global cap on concurrent subscriptions held by the live service across all users.
function M.max_subscriptions()
    local ok, entry = pcall(registry.get, M.SETTINGS_ID)
    local value = ok and is_table(entry) and is_table(entry.meta) and entry.meta.max_subscriptions or nil
    if type(value) ~= "number" or value ~= value or value == math.huge or value == -math.huge then
        return M.DEFAULT_MAX_SUBSCRIPTIONS
    end
    local n = math.floor(value)
    if n < M.MIN_MAX_SUBSCRIPTIONS then
        return M.MIN_MAX_SUBSCRIPTIONS
    end
    if n > M.MAX_MAX_SUBSCRIPTIONS then
        return M.MAX_MAX_SUBSCRIPTIONS
    end
    return n
end

-- The interval at which a tile asks for the version of its point, in milliseconds. It comes from the entry
-- kickside.dashboards:live_settings (requirement live_version_poll_ms); a missing or bad value gives the default.
function M.poll_ms()
    local ok, entry = pcall(registry.get, M.SETTINGS_ID)
    local value = ok and is_table(entry) and is_table(entry.meta) and entry.meta.version_poll_ms or nil
    if type(value) ~= "number" or value ~= value or value == math.huge or value == -math.huge then
        return topic.DEFAULT_POLL_MS
    end
    return math.max(topic.MIN_POLL_MS, math.floor(value))
end

-- Returns the live object with only the parts the point declares, or nil when it
-- declares none. A malformed declaration gives no live part.
--
-- args: the argument values of this read, or the page's own arguments for the
-- compiled props. A placeholder whose argument is missing, is not a plain string
-- (for example an unresolved { "$param": ... }) or has a value that is not allowed gives
-- no signal topic; the tile then falls back to timed refresh.
-- opts.stream = false: the page turned the stream off for this tile. The tile then gets
-- no subscription for the stream; a point whose only live part is a stream gets none.
-- opts.params: the text of the params of the read; it goes into the subscription address (see subscribe_url).
--
-- Transitional: a declaration of 0.0.1 sets meta.refresh_ms and meta.live_topic. They are
-- read as a refresh interval and a signal to everyone until every declaration moves to meta.live.
function M.for_input(page_id, point_name, point_decl, args, opts)
    local meta = is_table(point_decl) and point_decl.meta
    if not is_table(meta) then
        return nil
    end
    local declared = meta.live
    local live = {}
    local subscribe = false

    if is_table(declared) and topic.check_declaration(meta) then
        local refresh = floor_refresh(declared.refresh_ms)
        if refresh then
            live.refresh_ms = refresh
        end
        local signal = declared.signal
        if is_table(signal) then
            if (signal.audience or "viewers") == "all" then
                local filled = topic.fill(signal.topic, args, signal.public_args)
                if filled then
                    live.signal = { topic = filled }
                end
            else
                subscribe = true
            end
        end
        -- A point with a version function: the tile asks for its version and reads again when it changes.
        if topic.version_of(meta) then
            live.version = { poll_ms = M.poll_ms() }
        end
        local stream = declared.stream
        if is_table(stream) and not (is_table(opts) and opts.stream == false) then
            subscribe = true
        end
    elseif declared == nil then
        local refresh = floor_refresh(meta.refresh_ms)
        if refresh then
            live.refresh_ms = refresh
        end
        if type(meta.live_topic) == "string" and meta.live_topic ~= "" then
            live.signal = { topic = meta.live_topic }
        end
    end

    if subscribe then
        local stream_off = is_table(opts) and opts.stream == false
        live.subscribe = { url = M.subscribe_url(page_id, point_name, stream_off, is_table(opts) and opts.params or nil) }
    end
    if next(live) == nil then
        return nil
    end
    return live
end

-- Applies the mode of a read without changing the compiled declaration.
function M.for_read(declared, input)
    local changes = input.changes or {}
    local mode = changes.by
    local baseline = input.baseline
    declared = declared or {}
    if baseline == false and (mode == nil or mode == "version") then
        mode = declared.refresh_ms and "refresh" or "none"
    end

    local subscribe = declared.subscribe
    if input.notice_url and (mode == "version" or mode == "signal" or (mode == nil and declared.version)) then
        local url = input.notice_url()
        if url then
            mode = "signal"
            subscribe = subscribe or { url = url }
        end
    end
    local live = { subscribe = subscribe }
    if mode ~= "none" then
        live.signal = declared.signal
    end
    if mode == "refresh" then
        live.refresh_ms = math.max(topic.MIN_REFRESH_MS, declared.refresh_ms or 0, changes.min_refresh_ms or 0)
    elseif mode == nil then
        live.refresh_ms = declared.refresh_ms
    end
    if mode == "version" or mode == "signal" or (mode == nil and declared.version) then
        local poll_ms = declared.version and declared.version.poll_ms or input.poll_ms or topic.DEFAULT_POLL_MS
        if baseline == false then
            baseline = nil
        end
        live.version = { poll_ms = poll_ms, value = input.version or baseline }
    end
    if mode == nil and next(live) == nil then
        return nil
    end
    return live
end

return M
