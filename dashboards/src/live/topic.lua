-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Pure helpers of the real-time contract (src/docs/contracts/live.md): signal topics
-- with placeholders, the check of a point's `live` declaration, and a stable text
-- form of an argument table that identifies a stream. Owner: WP8 (RC1).
--
-- Nothing here reads the registry, the database or a process, so the engine, the
-- `live` library and the tests share one set of rules.
local json = require("json")

local M = {}

M.TOPIC_PREFIX = "dash:"
M.MIN_REFRESH_MS = 5000
M.RENEW_MS = 30000
M.MAX_VALUE = 64
M.MAX_TEMPLATE = 160
M.MAX_VERSION_ID = 200
M.MAX_VERSION_CHARS = 512
M.DEFAULT_POLL_MS = 3000
M.MIN_POLL_MS = 1000

local function is_table(v)
    return type(v) == "table"
end

-- A value that may appear in a topic that every user receives: 1 to 64 characters
-- from A-Z, a-z, 0-9, _, - and . (live contract section 4).
function M.value_ok(v)
    return type(v) == "string" and #v >= 1 and #v <= M.MAX_VALUE and v:match("^[A-Za-z0-9_.%-]+$") ~= nil
end

-- The names of the {placeholders} of a template, in order, or nil plus a reason when
-- the template is malformed.
function M.placeholders(template)
    if type(template) ~= "string" or template == "" or #template > M.MAX_TEMPLATE then
        return nil, "the topic must be a string of 1 to " .. M.MAX_TEMPLATE .. " characters"
    end
    if template:sub(1, #M.TOPIC_PREFIX) ~= M.TOPIC_PREFIX then
        return nil, "the topic must start with '" .. M.TOPIC_PREFIX .. "'"
    end
    local names = {}
    local rest = template
    -- Text outside the placeholders: letters, digits, _ - . and the separator ':'.
    -- A placeholder counts as one letter, so "a:{x}:b" has no empty segment.
    local literal = rest:gsub("{[a-z][a-z0-9_]*}", function(whole)
        table.insert(names, whole:sub(2, -2))
        return "x"
    end)
    if not literal:match("^[A-Za-z0-9_.:%-]*$") then
        return nil, "the topic holds a character that is not allowed, or a malformed placeholder"
    end
    if literal:find("::", 1, true) then
        return nil, "the topic holds an empty segment"
    end
    return names
end

-- Fills the placeholders of a template from args. Every placeholder must name an
-- argument in public_args, and its value must pass value_ok. Returns the topic, or
-- nil plus the name of the argument that stopped it.
function M.fill(template, args, public_args)
    local names, perr = M.placeholders(template)
    if not names then
        return nil, perr
    end
    local allowed = {}
    for _, name in ipairs(public_args or {}) do
        allowed[name] = true
    end
    args = is_table(args) and args or {}
    for _, name in ipairs(names) do
        if not allowed[name] then
            return nil, name
        end
        if not M.value_ok(args[name]) then
            return nil, name
        end
    end
    return (template:gsub("{([a-z][a-z0-9_]*)}", function(name)
        return args[name]
    end))
end

-- Checks the `live` table of a point declaration (live contract section 3).
-- point_meta is the declaration's meta. Returns true, or nil plus a reason.
function M.check_declaration(point_meta)
    local live = is_table(point_meta) and point_meta.live or nil
    if live == nil then
        return true
    end
    if not is_table(live) then
        return nil, "live must be an object"
    end
    if live.refresh_ms ~= nil and (type(live.refresh_ms) ~= "number" or live.refresh_ms <= 0 or live.refresh_ms ~= live.refresh_ms) then
        return nil, "live.refresh_ms must be a positive number"
    end
    local signal = live.signal
    if signal ~= nil then
        if not is_table(signal) then
            return nil, "live.signal must be an object"
        end
        local audience = signal.audience or "viewers"
        if audience ~= "all" and audience ~= "viewers" then
            return nil, "live.signal.audience must be all or viewers"
        end
        if audience == "all" then
            local names, perr = M.placeholders(signal.topic)
            if not names then
                return nil, "live.signal.topic: " .. perr
            end
            local listed = {}
            if signal.public_args ~= nil then
                if not is_table(signal.public_args) then
                    return nil, "live.signal.public_args must be a list"
                end
                for _, name in ipairs(signal.public_args) do
                    if type(name) ~= "string" then
                        return nil, "live.signal.public_args must list argument names"
                    end
                    listed[name] = true
                end
            end
            -- Every placeholder must be listed, so no private value reaches a topic by accident.
            for _, name in ipairs(names) do
                if not listed[name] then
                    return nil, "placeholder '" .. name .. "' is not in live.signal.public_args"
                end
            end
        elseif signal.topic ~= nil or signal.public_args ~= nil then
            return nil, "a signal to viewers has no topic or public_args"
        end
    end
    local version = live.version
    if version ~= nil then
        if type(version) ~= "string" or #version > M.MAX_VERSION_ID or not version:match("^[%w_.%-]+:[%w_.%-]+$") then
            return nil, "live.version must be the registry id of a function (namespace:name)"
        end
    end
    local stream = live.stream
    if stream ~= nil then
        if not is_table(stream) then
            return nil, "live.stream must be an object"
        end
        local audience = stream.audience or "viewer"
        if audience ~= "page" and audience ~= "viewer" then
            return nil, "live.stream.audience must be page or viewer"
        end
        if (stream.mode or "replace") ~= "replace" then
            return nil, "live.stream.mode must be replace (RC1)"
        end
        local hz = stream.max_rate_hz
        if hz ~= nil and (type(hz) ~= "number" or hz <= 0 or hz > 1000) then
            return nil, "live.stream.max_rate_hz must be a number from 0 to 1000"
        end
        if type(point_meta.func) ~= "string" or point_meta.func == "" then
            return nil, "a stream needs a point with func"
        end
    end
    return true
end

-- The registry id of the version function of a point (live contract section 12), or nil when the point
-- declares none or its live declaration is not valid.
function M.version_of(point_meta)
    if not M.check_declaration(point_meta) then
        return nil
    end
    local live = is_table(point_meta) and point_meta.live or nil
    if is_table(live) and type(live.version) == "string" then
        return live.version
    end
    return nil
end

-- A stable text form of a JSON-like value: object keys sorted, numbers in one format.
-- Two argument tables with the same content give the same text.
local function canonical(value, depth)
    local t = type(value)
    if t == "string" then
        return (json.encode(value)) or ""
    elseif t == "number" then
        return string.format("%.17g", value)
    elseif t == "boolean" then
        return value and "true" or "false"
    elseif t == "table" then
        if depth > 8 then
            return "?"
        end
        local keys, array = {}, true
        local count = 0
        for k in pairs(value) do
            count = count + 1
            keys[#keys + 1] = k
            if type(k) ~= "number" then
                array = false
            end
        end
        if count == 0 then
            return "{}"
        end
        local parts = {}
        if array then
            for i = 1, count do
                parts[i] = canonical(value[i], depth + 1)
            end
            return "[" .. table.concat(parts, ",") .. "]"
        end
        table.sort(keys, function(a, b)
            return tostring(a) < tostring(b)
        end)
        for _, k in ipairs(keys) do
            parts[#parts + 1] = (json.encode(tostring(k)) or "") .. ":" .. canonical(value[k], depth + 1)
        end
        return "{" .. table.concat(parts, ",") .. "}"
    end
    return "null"
end

-- An argument table that is empty must still be an object for the schema checks.
function M.object(t)
    if type(t) ~= "table" or next(t) == nil then
        return table.create(0, 1)
    end
    return t
end

function M.canonical(value)
    return canonical(value, 1)
end

return M
