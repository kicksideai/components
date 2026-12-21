-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local types = require("types")
local time = require("time")

local M = {}

local BOOLEAN = {unread = true, flagged = true, has_attachments = true}
local MOMENT = {since = true, before = true}

function M.invalid(message: string): error
    return errors.new({kind = errors.INVALID, message = message, retryable = false, details = {code = "invalid_request"}})
end

function M.id(value: unknown, field: string): (string?, error?)
    if type(value) ~= "string" or value == "" or #value > 2048 then return nil, M.invalid(field .. " is required") end
    return value, nil
end

function M.optional_id(value: unknown, field: string): (string?, error?)
    if value == nil then return nil, nil end
    return M.id(value, field)
end

-- A whole number between 1 and max, or the default when the value is absent.
function M.count(value: unknown, default: integer, max: integer, field: string): (integer?, error?)
    if value == nil then return default, nil end
    local number = type(value) == "number" and math.tointeger(value) or nil
    if not number or number < 1 or number > max then
        return nil, M.invalid(field .. " must be a whole number from 1 to " .. tostring(max))
    end
    return number, nil
end

function M.ids(value: unknown, max: integer): ({string}?, error?)
    if type(value) ~= "table" or #value == 0 or #value > max then
        return nil, M.invalid("message_ids must list 1 to " .. tostring(max) .. " messages")
    end
    local ids: {string} = {}
    for index, raw in ipairs(value) do
        local id, err = M.id(raw, "message_ids[" .. tostring(index) .. "]")
        if not id then return nil, err end
        ids[index] = id
    end
    return ids, nil
end

local function moment(value: string): string?
    local text = value:match("^%d%d%d%d%-%d%d%-%d%d$") and value .. "T00:00:00Z" or value
    local parsed = time.parse(time.RFC3339, text)
    return parsed and parsed:utc():format(time.RFC3339) or nil
end

-- The query fields of values, checked. A date stands for midnight UTC.
function M.query(values: {[string]: unknown}): (types.Query?, error?)
    local query: {[string]: string | boolean} = {}
    for _, field in ipairs(types.QUERY_FIELDS) do
        local value = values[field]
        if value ~= nil then
            if BOOLEAN[field] then
                if type(value) ~= "boolean" then return nil, M.invalid(field .. " must be true or false") end
                query[field] = value
            else
                if type(value) ~= "string" or value == "" or #value > 1000 or value:find("[%c]") then
                    return nil, M.invalid(field .. " must be a line of 1 to 1000 characters")
                end
                local text: string? = value
                if MOMENT[field] then text = moment(value) end
                if not text then return nil, M.invalid(field .. " must be a date such as 2026-01-31 or an RFC3339 time") end
                query[field] = text
            end
        end
    end
    return query :: types.Query, nil
end

return M
