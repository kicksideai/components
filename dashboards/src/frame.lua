-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The table frame on the wire (data point contract section 5): the marker of an
-- empty cell and the writer of frame JSON. Owner: WP2 (RC1).
-- The runtime's JSON encoder cannot write null inside a list or an object, so an
-- empty cell is the marker table { ["$null"] = true } in Lua, and encode() writes
-- it as a real JSON null, wherever it sits in the value.
local json = require("json")
local uuid = require("uuid")

local M = {}

M.null = { ["$null"] = true }

local KEY = "$null"
local MAX_DEPTH = 64

-- The exact marker: a table with one key, "$null", whose value is true.
function M.is_null(v)
    if type(v) ~= "table" or v[KEY] ~= true then
        return false
    end
    for k in pairs(v) do
        if k ~= KEY then
            return false
        end
    end
    return true
end

-- True for a table that holds the key "$null" but is not the exact marker: a
-- malformed marker (another key beside it, or a value other than true).
function M.is_malformed_null(v)
    return type(v) == "table" and v[KEY] ~= nil and not M.is_null(v)
end

-- True when a table anywhere inside the value is a malformed marker. Used on
-- records and on the data of schema outputs.
function M.has_malformed_null(value, depth)
    depth = depth or 1
    if type(value) ~= "table" or depth > MAX_DEPTH then
        return false
    end
    if M.is_null(value) then
        return false
    end
    if value[KEY] ~= nil then
        return true
    end
    for _, v in pairs(value) do
        if M.has_malformed_null(v, depth + 1) then
            return true
        end
    end
    return false
end

local function holds_marker(value, depth)
    if type(value) ~= "table" or depth > MAX_DEPTH then
        return false
    end
    if M.is_null(value) then
        return true
    end
    for _, v in pairs(value) do
        if holds_marker(v, depth + 1) then
            return true
        end
    end
    return false
end

-- True when the value holds a marker anywhere, to the depth that encode() writes (MAX_DEPTH).
function M.contains_null(value)
    return holds_marker(value, 1)
end

-- Copy of the value with each marker replaced by the sentinel string. An empty
-- table is kept as it is, so an empty object made with table.create stays an object.
local function replace(value, sentinel, depth)
    if type(value) ~= "table" or depth > MAX_DEPTH then
        return value
    end
    if M.is_null(value) then
        return sentinel
    end
    if next(value) == nil then
        return value
    end
    local out = {}
    for k, v in pairs(value) do
        out[k] = replace(v, sentinel, depth + 1)
    end
    return out
end

-- Returns JSON text, or nil plus an error. Each marker becomes JSON null.
function M.encode(value)
    if not holds_marker(value, 1) then
        return json.encode(value)
    end
    local sentinel = "dash_null_" .. string.gsub(uuid.v4(), "-", "_")
    local text, err = json.encode(replace(value, sentinel, 1))
    if err or type(text) ~= "string" then
        return nil, err or "cannot encode"
    end
    return (string.gsub(text, '"' .. sentinel .. '"', "null"))
end

return M
