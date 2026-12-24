-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")

local M = {}
local MAX_ROWS = 1000
local MAX_COLUMNS = 17

function M.denied()
    return errors.new({ kind = errors.PERMISSION_DENIED, message = "Block access denied", details = { code = "denied" } })
end

function M.failed(code)
    return errors.new({ kind = errors.INTERNAL, message = "Block read failed", details = { code = code } })
end

-- The core reads "timed out" in the text as a timeout tile. No provider text goes into the error.
function M.timed_out()
    return errors.new({ kind = errors.INTERNAL, message = "Block read timed out", details = { code = "timeout" } })
end

-- The same text rule as the core read (kickside.dashboards read.lua is_timeout).
function M.is_timeout_text(value)
    local text = string.lower(tostring(value))
    return text:find("deadline", 1, true) ~= nil or text:find("timeout", 1, true) ~= nil
        or text:find("timed out", 1, true) ~= nil or text:find("context canceled", 1, true) ~= nil
end

local function is_list(value, item_type)
    if type(value) ~= "table" then return false end
    local size, count = #value, 0
    for key, item in pairs(value) do
        if type(key) ~= "number" or key < 1 or key > size or key % 1 ~= 0 or type(item) ~= item_type then
            return false
        end
        count = count + 1
    end
    return count == size
end

function M.is_string_list(value)
    return is_list(value, "string")
end

local function cap(value)
    local number = tonumber(value)
    if value == nil or (number and number > MAX_ROWS) then return MAX_ROWS end
    return value
end

local function copy_table(value)
    local copy = {}
    for key, item in pairs(value) do copy[key] = item end
    return copy
end

local function prepare_saved(config)
    local copy = copy_table(config)
    copy.max_rows = cap(copy.max_rows)
    return copy
end

local function is_null(value: any)
    return value == nil or (type(value) == "table" and value["$null"] == true
        and next(value) == "$null" and next(value, "$null") == nil)
end

local function inferred_type(value)
    local kind = type(value)
    if kind == "number" or kind == "boolean" then return kind end
    return "string"
end

local function cell_value(value: any, kind)
    if is_null(value) then return { ["$null"] = true } end
    if kind == "string" then
        if type(value) == "table" then return json.encode(value) end
        return tostring(value)
    end
    if kind == "number" then
        if type(value) ~= "number" or value ~= value or math.abs(value) == math.huge
            or (value % 1 == 0 and math.abs(value) > 9007199254740991) then return nil end
    elseif kind == "boolean" then
        if type(value) ~= "boolean" then return nil end
    elseif type(value) ~= "string" then
        return nil
    end
    return value
end

local function convert(output)
    if type(output) ~= "table" or not is_list(output.rows, "table")
        or not is_list(output.columns, "string") or #output.columns > MAX_COLUMNS then
        return nil, M.failed("invalid_output")
    end
    local count = math.min(#output.rows, MAX_ROWS)
    if count > 0 and #output.columns == 0 then return nil, M.failed("invalid_output") end

    local rows = {}
    local names = {}
    for index, column in ipairs(output.columns) do
        local name = column
        if type(name) ~= "string" or name == "" or names[name] then return nil, M.failed("invalid_output") end
        names[name] = true
        local kind, nullable
        for row = 1, count do
            local value = output.rows[row][name]
            if is_null(value) then
                nullable = true
            else
                local actual = inferred_type(value)
                if kind == nil then kind = actual
                elseif kind ~= actual then kind = "string" end
            end
        end
        kind = kind or "string"
        for row = 1, count do
            local value = cell_value(output.rows[row][name], kind)
            if value == nil then return nil, M.failed("invalid_output") end
            rows[row] = rows[row] or { cells = {} }
            rows[row].cells[index] = { name = name, type = kind, nullable = nullable == true, value = value }
        end
    end
    return rows
end

local function convert_saved(output)
    return convert(output)
end

M.rows = {
    ["kickside.db_explorer.blocks:block.run_saved_query"] = {
        prepare = prepare_saved,
        convert = convert_saved,
        config = { query_id = "<saved query id>", max_rows = 200 },
        input = table.create(0, 1),
        note = "A template: replace <saved query id> with the id of a saved query. Get it from the user or from Database Explorer. The tile updates only on a refresh.",
    },
}

function M.supported(id)
    local row = M.rows[id]
    return row ~= nil and type(row.prepare) == "function" and type(row.convert) == "function"
end

return M
