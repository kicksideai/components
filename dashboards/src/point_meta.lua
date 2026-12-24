-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The `$meta` envelope of a point's result (data point contract section 3.1). A `source` function
-- may return { ["$meta"] = meta, rows = <rows> } and a `func` point { ["$meta"] = meta, data = <data> }
-- in place of the bare value. The envelope is recognised only by its `$meta` key.
--
--   unwrap(value, key) -> inner, meta | nil         value is not an envelope: inner = value, meta = nil
--                      -> nil, nil, reason          the envelope or its meta is malformed
--   wrap(data, meta)   -> { ["$meta"] = meta, data = data }, or data when meta is nil
--   apply(env, meta)   -> sets data_as_of, completeness and warnings of a read envelope
--
-- Validated meta keeps optional data_as_of, version and changes, with defaults for completeness and warnings.
-- reason is for the log only: it may quote what the source returned.
local time = require("time")
local clock = require("clock")
local topic = require("live_topic")

local notice_keys = require("notice_keys")

local M = {}

M.KEY = "$meta"
M.MAX_WARNINGS = 10
M.MAX_MESSAGE_CHARS = 300
M.MAX_CODE_BYTES = 64
M.MAX_TIME_BYTES = 64

local COMPLETENESS = { complete = true, partial = true }

local function is_list(t)
    if type(t) ~= "table" then
        return false
    end
    local n = 0
    for k in pairs(t) do
        if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
            return false
        end
        n = n + 1
    end
    for i = 1, n do
        if t[i] == nil then
            return false
        end
    end
    return true
end

local function chars(s)
    return select(2, string.gsub(s, "[^\128-\191]", ""))
end

local function check_time(v)
    if type(v) ~= "string" or v == "" or #v > M.MAX_TIME_BYTES then
        return nil, "$meta.data_as_of must be an RFC 3339 time"
    end
    local ok, t, perr = pcall(time.parse, time.RFC3339, v)
    if not ok or perr ~= nil or t == nil then
        return nil, "$meta.data_as_of is not an RFC 3339 time"
    end
    return clock.iso(t:unix())
end

local function check_warnings(list)
    if not is_list(list) then
        return nil, "$meta.warnings must be a list"
    end
    if #list > M.MAX_WARNINGS then
        return nil, "$meta.warnings holds more than " .. M.MAX_WARNINGS .. " warnings"
    end
    local out = {}
    for i, w in ipairs(list) do
        local at = "$meta.warnings[" .. i .. "]"
        if type(w) ~= "table" then
            return nil, at .. " must be { code, message }"
        end
        local code, message = w.code, w.message
        if type(code) ~= "string" or #code > M.MAX_CODE_BYTES or not string.match(code, "^[a-z][a-z0-9_]*$") then
            return nil, at .. ".code must be a snake_case code of at most " .. M.MAX_CODE_BYTES .. " characters"
        end
        if type(message) ~= "string" or message == "" or chars(message) > M.MAX_MESSAGE_CHARS then
            return nil, at .. ".message must be a text of 1 to " .. M.MAX_MESSAGE_CHARS .. " characters"
        end
        out[i] = { code = code, message = message }
    end
    return out
end

-- A version (source contract section 5.1): a string of at most 512 characters or a finite number.
-- The version function may also answer false; that is checked by its caller.
function M.is_version(v)
    if type(v) == "string" then
        return chars(v) <= topic.MAX_VERSION_CHARS
    end
    return type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge
end

local MODES = { version = true, refresh = true, signal = true, none = true }

local function is_object(value)
    if type(value) ~= "table" then
        return false
    end
    for key in pairs(value) do
        if type(key) ~= "string" then
            return false
        end
    end
    return true
end

local function check_changes(changes)
    if not is_object(changes) then
        return nil, "$meta.changes must be an object"
    end
    local by, interval = changes.by, changes.min_refresh_ms
    if by ~= nil and not MODES[by] then
        return nil, "$meta.changes.by must be version, refresh, signal or none"
    end
    if interval ~= nil and (by ~= "refresh" or type(interval) ~= "number"
        or interval <= 0 or interval % 1 ~= 0) then
        return nil, "$meta.changes.min_refresh_ms requires refresh mode and a positive integer"
    end
    local out = { by = by, min_refresh_ms = interval }
    local notices = changes.notices
    if notices ~= nil then
        out.notices = notice_keys.list(notices)
        if not out.notices then
            return nil, "$meta.changes.notices must be a list of at most 16 valid notice keys"
        end
    end
    return out
end

-- Validates known meta fields and ignores other keys.
function M.validate(meta)
    if type(meta) ~= "table" or (next(meta) ~= nil and is_list(meta)) then
        return nil, "$meta must be an object"
    end
    local out = { completeness = "complete", warnings = {} }
    if meta.data_as_of ~= nil then
        local iso, terr = check_time(meta.data_as_of)
        if not iso then
            return nil, terr
        end
        out.data_as_of = iso
    end
    if meta.completeness ~= nil then
        if not COMPLETENESS[meta.completeness] then
            return nil, "$meta.completeness must be complete or partial"
        end
        out.completeness = meta.completeness
    end
    if meta.warnings ~= nil then
        local warnings, werr = check_warnings(meta.warnings)
        if not warnings then
            return nil, werr
        end
        out.warnings = warnings
    end
    local version = meta.version
    if version ~= nil then
        if not M.is_version(version) then
            return nil, "$meta.version must be a string of at most 512 characters or a finite number"
        end
        out.version = version
    end
    if meta.changes ~= nil then
        local changes, err = check_changes(meta.changes)
        if not changes then
            return nil, err
        end
        out.changes = changes
    end
    return out
end

function M.unwrap(value, key)
    if type(value) ~= "table" or rawget(value, M.KEY) == nil then
        return value, nil
    end
    for k in pairs(value) do
        if k ~= M.KEY and k ~= key then
            return nil, nil, "the $meta envelope has the key '" .. tostring(k) .. "'; only $meta and " .. key .. " are allowed"
        end
    end
    if value[key] == nil then
        return nil, nil, "the $meta envelope is missing " .. key
    end
    local meta, err = M.validate(value[M.KEY])
    if not meta then
        return nil, nil, err
    end
    return value[key], meta
end

function M.wrap(data, meta)
    if meta == nil then
        return data
    end
    return { [M.KEY] = meta, data = data }
end

function M.apply(env, meta)
    if meta == nil then
        return env
    end
    if meta.data_as_of ~= nil then
        env.data_as_of = meta.data_as_of
    end
    env.completeness = meta.completeness
    env.warnings = meta.warnings
    return env
end

-- Applies source metadata to a data result whose computed_at is already set.
function M.apply_result(env, meta, live_read)
    M.apply(env, meta)
    if meta and meta.data_as_of then
        env.data_as_of_basis = "source"
    else
        env.data_as_of = env.computed_at
        env.data_as_of_basis = live_read == true and "live_read" or "fetched"
    end
end

return M
