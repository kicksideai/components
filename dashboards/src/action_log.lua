-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The action log of the dashboards engine (contracts section 10). One row per action
-- call, stored before the action runs. It is the idempotency record and the audit
-- record. The pair (viewer_id, key) is unique, and begin() acts on the insert result,
-- so two calls with one key can never both run.
local json = require("json")
local hash = require("hash")
local database = require("database")

local M = {}

M.STATE_RUNNING = "running"
M.STATE_DONE = "done"
M.STATE_FAILED = "failed"

-- Deepest table nesting that action arguments may have. The top-level args table is
-- level 1. The endpoint refuses deeper arguments before it hashes or stores them, so
-- the hash and the redacted copy always see the whole value.
M.MAX_DEPTH = 8

local function within(value, depth)
    if type(value) ~= "table" then
        return true
    end
    if depth > M.MAX_DEPTH then
        return false
    end
    for _, v in pairs(value) do
        if not within(v, depth + 1) then
            return false
        end
    end
    return true
end

-- True when no table in the value is nested deeper than MAX_DEPTH.
function M.within_depth(value)
    return within(value, 1)
end

-- A Lua table that decodes from a JSON array: keys 1..n and nothing else.
local function is_array(t)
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
    return n > 0
end

-- The number of places of a list that can have null items, or nil for an object.
local function list_length(t)
    local last = 0
    for k in pairs(t) do
        if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
            return nil
        end
        last = math.max(last, k)
    end
    return last
end

-- Canonical text of a JSON value: object keys sorted, no spaces. The same
-- values always give the same text, whatever the key order of the request was.
-- Values deeper than MAX_DEPTH are an error, never a shortened text: two calls that
-- differ only below a cut would get one hash.
-- kinds: true writes an empty list as [] and an empty object as {}, and a null item of a list as null. Without it
-- the text is the one of version 0.0.11: both empty values are {}, and a list with a null item loses its values.
local function canonical(value, depth, kinds)
    local t = type(value)
    if t == "table" then
        if depth > M.MAX_DEPTH then
            error("dashboards: action arguments are nested deeper than " .. M.MAX_DEPTH)
        end
        if kinds and next(value) == nil then
            return json.encode(value) or "{}"
        end
        local parts = {}
        local length = kinds and list_length(value) or nil
        if length then
            for i = 1, length do
                parts[i] = canonical(value[i], depth + 1, kinds)
            end
            return "[" .. table.concat(parts, ",") .. "]"
        end
        if is_array(value) then
            for i = 1, #value do
                parts[i] = canonical(value[i], depth + 1, kinds)
            end
            return "[" .. table.concat(parts, ",") .. "]"
        end
        local keys = {}
        for k in pairs(value) do
            keys[#keys + 1] = tostring(k)
        end
        table.sort(keys)
        for i, k in ipairs(keys) do
            parts[i] = string.format("%q", k) .. ":" .. canonical(value[k], depth + 1, kinds)
        end
        return "{" .. table.concat(parts, ",") .. "}"
    elseif t == "string" then
        return string.format("%q", value)
    elseif t == "number" then
        return string.format("%.17g", value)
    elseif t == "boolean" then
        return tostring(value)
    end
    return "null"
end

M.canonical = canonical

-- Hash of the call: page, action and the merged arguments. A retry with the same
-- key must repeat all three, or it is a conflict.
-- tile: only for a call with `tile` (contract section 6.1): { id, params, data }. `params` is a list of
-- { name, value } for each declared parameter after defaults, in name order (a value that is empty has none),
-- and `data` is the `data` of the context. A call without `tile` has the text of version 0.0.11, which does not
-- tell an empty list from an empty object. The text of a call with `tile` does.
function M.args_hash(page_id, action, args, tile)
    local text = page_id .. "\n" .. action .. "\n" .. canonical(args, 1, tile ~= nil)
    if tile ~= nil then
        local parts = { text, "tile", canonical(tile.id, 1) }
        for _, entry in ipairs(tile.params) do
            parts[#parts + 1] = canonical(entry[1], 1) .. "=" .. canonical(entry[2], 1)
        end
        local inputs = {}
        for input in pairs(tile.data) do
            inputs[#inputs + 1] = input
        end
        table.sort(inputs)
        for _, input in ipairs(inputs) do
            local entry = tile.data[input]
            -- Each part has its own depth count, so the arguments may be as deep as for a call.
            parts[#parts + 1] = canonical(input, 1) .. "=" .. canonical(entry.ref, 1) .. ","
                .. canonical(entry.no_rows, 1) .. "," .. canonical(entry.args, 1, true)
        end
        text = table.concat(parts, "\n")
    end
    local hex = hash.sha256(text)
    return hex
end

local function strip(value, drop, depth)
    if type(value) ~= "table" then
        return value
    end
    if depth > M.MAX_DEPTH then
        return nil
    end
    local out = {}
    for k, v in pairs(value) do
        if not (type(k) == "string" and drop[k]) then
            out[k] = strip(v, drop, depth + 1)
        end
    end
    return out
end

-- Copy of the arguments without the fields the declaration marks as sensitive. A field
-- with a sensitive name is removed at every level, inside nested objects and inside
-- objects in arrays.
function M.redact(args, sensitive_fields)
    local drop = {}
    for _, name in ipairs(sensitive_fields or {}) do
        drop[name] = true
    end
    return strip(args, drop, 1) or {}
end

-- Encodes a table that may be empty (an empty Lua table would encode as []).
function M.encode_object(t)
    if next(t) == nil then
        return "{}"
    end
    local text, err = json.encode(t)
    if err or type(text) ~= "string" then
        return nil, err or "cannot encode"
    end
    return text
end

-- The limits of RC1 decision G. All times are unix seconds of the engine clock.
M.KEY_TTL = 24 * 3600          -- a key stands for a call this long; after it the same key runs again
M.RETENTION = 90 * 24 * 3600   -- a log row is kept this long
M.RATE_WINDOW = 60             -- calls per user and action in this many seconds ...
M.RATE_LIMIT = 30              -- ... at most this many
M.RUN_TIMEOUT = 15 * 60        -- a call still running after this long has timed out

-- Stores the record in state 'running'. rec: the columns of the row plus action_ref (the declaration id,
-- which the call limit counts by, so aliases on any page share it), action_func (the function the
-- declaration named, which a replay must still name), operation (the token of the call)
-- and now (the engine clock). Returns "inserted" when this call stored
-- it (and may run the action), "exists" when a row with the pair (viewer_id, key) already
-- stands, "limited" when the user already ran RATE_LIMIT calls of this action in the last
-- minute, or nil plus an error.
-- Before it inserts, it removes rows older than RETENTION and sets aside the row of a key
-- that is older than KEY_TTL (the row stays as a log row under another key until it is
-- old enough to be removed).
function M.begin(db, rec)
    local redacted, rerr = M.encode_object(rec.args_redacted)
    if not redacted then
        return nil, rerr
    end
    local now = rec.now
    local _, perr = db:execute('DELETE FROM dash_action_log WHERE created_at <= ?', { now - M.RETENTION })
    if perr then
        return nil, perr
    end
    -- The suffix of the set-aside key is written here, not by the database: SQLite and PostgreSQL have no
    -- common random function. The row's own created_at is part of the new key as well.
    local suffix = hash.sha256(tostring(rec.operation) .. "#" .. rec.key .. "#" .. tostring(now)):sub(1, 8)
    local _, aerr = db:execute([[
        UPDATE dash_action_log
        SET "key" = "key" || '#expired#' || CAST(created_at AS TEXT) || '#' || ?
        WHERE viewer_id = ? AND "key" = ? AND created_at <= ?
    ]], { suffix, rec.viewer_id, rec.key, now - M.KEY_TTL })
    if aerr then
        return nil, aerr
    end
    -- The count and the insert run in one transaction that holds the lock of this user and declaration, so
    -- two calls with different keys at the same moment cannot both pass the limit (the unique key alone
    -- protects one key, not the limit; PostgreSQL does not serialize them as SQLite does).
    local tx, terr = db:begin()
    if terr or not tx then
        return nil, terr or "cannot start a transaction"
    end
    local _, lerr = database.lock(tx, "dash_action_log", rec.viewer_id .. "|" .. rec.action_ref)
    if lerr then
        tx:rollback()
        return nil, lerr
    end
    local result, err = tx:execute([[
        INSERT INTO dash_action_log ("key", viewer_id, page_id, revision, action, action_ref, action_func, args_hash, args_redacted,
                                     state, operation, created_at, updated_at)
        SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, 'running', ?, ?, ?
        WHERE (SELECT COUNT(*) FROM dash_action_log WHERE viewer_id = ? AND action_ref = ? AND created_at > ? AND created_at <= ?) < ?
        ON CONFLICT (viewer_id, "key") DO NOTHING
    ]], { rec.key, rec.viewer_id, rec.page_id, rec.revision, rec.action, rec.action_ref, rec.action_func, rec.args_hash, redacted,
        rec.operation, now, now,
        rec.viewer_id, rec.action_ref, now - M.RATE_WINDOW, now, M.RATE_LIMIT })
    if err then
        tx:rollback()
        return nil, err
    end
    local outcome = "inserted"
    if result.rows_affected ~= 1 then
        local rows, qerr = tx:query('SELECT 1 AS present FROM dash_action_log WHERE viewer_id = ? AND "key" = ?',
            { rec.viewer_id, rec.key })
        if qerr then
            tx:rollback()
            return nil, qerr
        end
        outcome = (rows and rows[1]) and "exists" or "limited"
    end
    local _, cerr = tx:commit()
    if cerr then
        tx:rollback()
        return nil, cerr
    end
    return outcome
end

-- The stored row of (viewer_id, key), or nil when there is none.
function M.find(db, viewer_id, key)
    local rows, err = db:query([[
        SELECT "key", viewer_id, page_id, revision, action, action_ref, action_func, args_hash, state, result, operation, binding_token,
               retry_after_ms, created_at
        FROM dash_action_log WHERE viewer_id = ? AND "key" = ?
    ]], { viewer_id, key })
    if err then
        return nil, err
    end
    return rows and rows[1] or nil
end

-- Stores the end state and the result of a row that is still 'running'. Returns true when
-- this call ended it, false when another call had already ended it.
function M.finish(db, viewer_id, key, state, result, now)
    local text, eerr = M.encode_object(result)
    if not text then
        return nil, eerr
    end
    local res, err = db:execute([[
        UPDATE dash_action_log
        SET state = ?, result = ?, updated_at = ?
        WHERE viewer_id = ? AND "key" = ? AND state = 'running'
    ]], { state, text, now, viewer_id, key })
    if err then
        return nil, err
    end
    return res.rows_affected == 1
end

-- A slow action: stores the token of the function that runs the work, and the wait it asked for.
function M.set_binding(db, viewer_id, key, binding_token, retry_after_ms)
    local _, err = db:execute([[
        UPDATE dash_action_log SET binding_token = ?, retry_after_ms = ?
        WHERE viewer_id = ? AND "key" = ? AND state = 'running'
    ]], { binding_token, retry_after_ms, viewer_id, key })
    if err then
        return nil, err
    end
    return true
end

return M
