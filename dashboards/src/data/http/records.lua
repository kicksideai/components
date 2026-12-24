-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")

-- The decoder validates JSON. Scan its text to retain object key order and
-- distinguish empty objects, empty arrays and null.
local function scan(body)
    local _, err = json.decode(body)
    if err then return nil end

    local function token(pos)
        return assert((body:find("[^ \t\r\n]", pos)))
    end

    local function string_end(pos)
        local at, _, char = body:find('(["\\])', pos + 1)
        while at and char == "\\" do
            at, _, char = body:find('(["\\])', at + 2)
        end
        return assert(at) + 1
    end

    local value
    value = function(pos)
        pos = token(pos)
        local char = body:sub(pos, pos)
        if char ~= "{" and char ~= "[" then
            local finish = char == '"' and string_end(pos)
                or body:find("[,}%] \t\r\n]", pos) or #body + 1
            return { first = pos, last = finish - 1 }, finish
        end

        local object = char == "{"
        local close = object and "}" or "]"
        local node = { first = pos, object = object, items = {}, keys = {} }
        pos = token(pos + 1)
        while body:sub(pos, pos) ~= close do
            local key = #node.items + 1
            if object then
                local finish = string_end(pos)
                key = json.decode(body:sub(pos, finish - 1))
                if not node.items[key] then node.keys[#node.keys + 1] = key end
                pos = token(finish) + 1
            end
            node.items[key], pos = value(pos)
            pos = token(pos)
            if body:sub(pos, pos) == "," then pos = token(pos + 1) end
        end
        node.last = pos
        return node, pos + 1
    end

    return value(1)
end

-- The values of a list that holds only text, numbers and true or false, joined with ", ". nil for any other list.
local function simple_list(body, field)
    if field.object or #field.items == 0 then return nil end
    local parts = {}
    for i, item in ipairs(field.items) do
        if item.items then return nil end
        local text = body:sub(item.first, item.last)
        if text == "null" then return nil end
        local value = json.decode(text)
        parts[i] = type(value) == "string" and value or json.encode(value)
    end
    return table.concat(parts, ", ")
end

-- A cell from a value node: nil for a missing value or null, text for a list of simple values (joined with ", "),
-- the JSON text for any other object or list.
local function cell_of(body, field)
    if not field then return nil end
    local text = body:sub(field.first, field.last)
    if field.items then return simple_list(body, field) or text end
    if text ~= "null" then return json.decode(text) end
end

-- Fills the column `name` of `rows` from get(i), for i = 1..count. A mixed column is text: every plain
-- value in it becomes its JSON text, so the cells match the type.
local function column(rows, count, name, get)
    local kind, nullable
    for i = 1, count do
        local cell = get(i)
        if cell == nil then
            nullable = true
            cell = { ["$null"] = true }
        elseif kind and kind ~= type(cell) then
            kind = "string"
        else
            kind = type(cell)
        end
        rows[i][name] = cell
    end
    if kind == "string" then
        for i = 1, count do
            local cell = rows[i][name]
            if type(cell) == "number" or type(cell) == "boolean" then rows[i][name] = json.encode(cell) end
        end
    end
    return { name = name, type = kind or "string", nullable = nullable }
end

-- Names, and what each holds, of the keys at the root: for a message that helps to find the records path.
local function root_keys(root)
    if not root.object then return "The root is a list." end
    local parts = {}
    for i, name in ipairs(root.keys) do
        if i > 10 then
            parts[#parts + 1] = "..."
            break
        end
        local node = root.items[name]
        local kind = node.items and (node.object and " (object)" or " (list)") or ""
        parts[#parts + 1] = name:gsub("[%c]", " "):sub(1, 40) .. kind
    end
    return "The root has the keys: " .. table.concat(parts, ", ") .. "."
end

-- Columns come from every returned record (at most `limit`). The caller of describe passes the sample size as the limit.
-- A record is an object. An object at the path is one record. With `entries`, an object at the path gives one record
-- for each key, { key, value }, in the order of the keys in the text.
local function project(body, path, limit, entries)
    local ok, root = pcall(scan, body)
    if not ok or not root then return nil, "Response is not usable JSON", "not_json", "The answer is not JSON." end

    local nothing = function(why)
        return nil, why, "no_records", "Nothing readable at the records path. " .. root_keys(root)
            .. " Use a path that leads to a list of objects or to an object."
    end
    local node = root
    for _, key in ipairs(path) do
        -- Written as a plain test: a list at the path has no keys to follow.
        local child = nil
        if node.object then child = node.items[key] end
        if not child then return nothing("Records path does not lead to an array") end
        node = child
    end

    if entries then
        if not node.object then return nothing("Entries need an object") end
        local count = math.min(#node.keys, limit)
        local rows = {}
        for i = 1, count do rows[i] = {} end
        local columns = {
            column(rows, count, "key", function(i) return node.keys[i] end),
            column(rows, count, "value", function(i) return cell_of(body, node.items[node.keys[i]]) end),
        }
        return { rows = rows, columns = columns, partial = #node.keys > limit }
    end

    local records = node.items
    if node.object then
        records = { node }
    elseif not records then
        return nothing("Records must be an array of objects")
    end
    for _, record in ipairs(records) do
        if not record.object then return nothing("Records must be objects") end
    end

    local names, known = {}, {}
    local count = math.min(#records, limit)
    for i = 1, count do
        for _, name in ipairs(records[i].keys) do
            if not known[name] then
                known[name] = true
                names[#names + 1] = name
            end
        end
    end

    local rows, columns = {}, {}
    for i = 1, count do rows[i] = {} end
    for _, name in ipairs(names) do
        columns[#columns + 1] = column(rows, count, name, function(i)
            return cell_of(body, assert(records[i].items)[name])
        end)
    end
    return { rows = rows, columns = columns, partial = #records > limit }
end

return { project = project }
