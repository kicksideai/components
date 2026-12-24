-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local shape = require("shape")

local LOOKUP = "kickside.dashboards.data:source_lookup"
local ARG_KEYS = { source = true, target = true, limit = true, query = true }

local function invalid(message)
    return nil, errors.new({
        kind = errors.INVALID,
        message = message,
        details = { code = "invalid_args" },
    })
end

-- A wrong query names its wrong part, because the author of the page can correct it. The core shows the
-- text of invalid_query to the author only, and a viewer gets a fixed text.
local function invalid_query(reason)
    local text = "The query does not match the rules of this source"
    if reason ~= nil then text = text .. ": " .. tostring(reason):gsub("^validation failed: ", "") end
    return nil, errors.new({ kind = errors.INVALID, message = text, details = { code = "invalid_query" } })
end

local function resolve(input)
    local args = type(input) == "table" and input.args
    if type(args) ~= "table" or type(args.source) ~= "string" or args.source == "" or args.target == nil then
        return invalid("Expected a source and target")
    end
    for key in pairs(args) do
        if not ARG_KEYS[key] then return invalid("Unexpected point argument") end
    end

    local entry, err = funcs.new():call(LOOKUP, { id = args.source })
    if err then return nil, err end
    if not entry then return invalid("Unknown source") end
    local source = entry.meta
    if not shape.validates(source.target_schema, args.target) then
        return invalid("Invalid source target")
    end
    if args.query ~= nil then
        if not source.query_schema then return invalid_query("it takes no query") end
        if not shape.validates({ type = "object" }, args.query) then return invalid_query("a query is an object") end
        local ok, _, reason = shape.validates(source.query_schema, args.query)
        if not ok then return invalid_query(reason) end
    end

    local limit = args.limit
    if limit == nil then limit = source.max_rows end
    if type(source.max_rows) ~= "number" or type(limit) ~= "number"
        or limit < 1 or limit > source.max_rows or limit % 1 ~= 0 then
        return invalid("Row limit is out of range")
    end
    return source, nil, limit
end

local function read(input)
    local source, err, limit = resolve(input)
    if err then return nil, err end
    local args = input.args
    local result, read_err = funcs.new():call(source.read, {
        target = args.target, limit = limit, query = args.query,
    })
    if read_err or type(result) ~= "table" or source.changes == nil then return result, read_err end

    local meta = result["$meta"]
    if meta == nil then
        return { ["$meta"] = { changes = source.changes }, rows = result }
    end
    -- A malformed meta (not a map) goes to the core unchanged; the core refuses it as source_error.
    if type(meta) ~= "table" or meta[1] ~= nil then return result end
    local changes = meta.changes
    if changes == nil then
        meta.changes = source.changes
    elseif type(changes) == "table" and changes[1] == nil and changes.by == nil then
        -- Notice keys alone set no mode (live contract section 8): the entry's mode and interval apply.
        for key, value in pairs(source.changes) do
            if changes[key] == nil then changes[key] = value end
        end
    end
    return result
end

local function version(input)
    local source, err = resolve(input)
    if err then return nil, err end
    if not source.version then return false end
    local args = input.args
    local value, version_err = funcs.new():call(source.version, { target = args.target, query = args.query })
    if version_err then return nil, version_err end
    -- Source contract section 5.1: a string of at most 512 characters, a finite number, or false.
    local valid = value == false
        or (type(value) == "string" and (utf8.len(value) or 513) <= 512)
        or (type(value) == "number" and value == value and value ~= math.huge and value ~= -math.huge)
    if not valid then
        return nil, errors.new({
            kind = errors.INTERNAL,
            message = "The source gave an invalid version",
            details = { code = "source_error" },
        })
    end
    return value
end

return { read = read, version = version }
