-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}
local months = { "January", "February", "March", "April", "May", "June", "July", "August",
    "September", "October", "November", "December" }

local function number(n)
    local text = string.format("%.2f", n):gsub("%.00$", "")
    local whole, fraction = text:match("^([%-0-9]+)(.*)$")
    if not whole then return text end
    while true do
        local grouped, count = whole:gsub("^(%-?%d+)(%d%d%d)", "%1,%2")
        if count == 0 then return whole .. fraction end
        whole = grouped
    end
end

-- A decimal column has its numbers as text. Above 15 digits the sum would not be exact, so the value is left out.
local function amount(value, field)
    if type(value) == "number" then return value end
    if field.type == "decimal" and type(value) == "string" and value:find("^%-?%d+%.?%d*$")
        and #value:gsub("%D", "") <= 15 then return tonumber(value) end
    return nil
end

local function label(value, monthly, group)
    if type(value) == "number" then
        -- A group such as the year 2025 is a name and has no thousands separator.
        if group and value % 1 == 0 then return string.format("%d", value) end
        return number(value)
    end
    if type(value) ~= "string" or value == "" or #value > 200 then return nil end
    local year, month = value:match("^(%d%d%d%d)%-(%d%d)$")
    if monthly then year, month = value:match("^(%d%d%d%d)%-(%d%d)%-01$") end
    if year and months[tonumber(month)] then return months[tonumber(month)] .. " " .. year end
    return value
end

local function complete(body)
    if body.completeness ~= "complete" or body.cut or body.truncated then return false end
    for _, warning in ipairs(body.warnings or {}) do
        if warning.code == "preview_cut" or warning.code == "row_cap" or warning.code == "group_cap" then
            return false
        end
    end
    return true
end

local kinds = { actual = true, ["so far"] = true, projected = true }

-- A column named kind marks a projection only when each of its values is one of the three marks.
local function marks(data, index)
    for _, row in ipairs(data.rows) do if not kinds[row[index]] then return false end end
    return #data.rows > 0
end

-- One entry for each group, and for each kind of a period. A chart with a second dimension has several rows for one
-- group. merged says that amounts were added.
local function groups(data, index, dimension, kind)
    local list, seen, exact, merged = {}, {}, true, false
    for _, row in ipairs(data.rows) do
        local n = amount(row[index], data.fields[index])
        -- Without one of the amounts, a sum is wrong.
        if row[index] ~= nil and not n then exact = false end
        if n then
            local mark = kind and row[kind] or "actual"
            local key = dimension and type(row[dimension]) .. tostring(row[dimension]) .. "\0" .. mark or #list + 1
            if seen[key] then
                seen[key].value, merged = seen[key].value + n, true
            else
                seen[key] = { group = row[dimension], kind = mark, value = n }
                list[#list + 1] = seen[key]
            end
        end
    end
    return list, exact, merged
end

-- The first day of a period and the length that its form names. A complete date names no length.
local function start_of(value)
    if type(value) == "number" then return value, 1, 1, "year" end
    if type(value) ~= "string" then return nil end
    local y = value:match("^(%d%d%d%d)")
    if not y then return nil end
    local year, rest = tonumber(y) :: number, value:sub(5)
    if rest == "" then return year, 1, 1, "year" end
    local quarter = rest:match("^%-Q([1-4])$")
    if quarter then return year, (tonumber(quarter) :: number) * 3 - 2, 1, "quarter" end
    local m, d, time = rest:match("^%-(%d%d)%-?(%d?%d?)(.*)$")
    if not m then return nil end
    if d == "" and time == "" then return year, tonumber(m) :: number, 1, "month" end
    if #d ~= 2 or (time ~= "" and not time:find("^[T ]00:00")) then return nil end
    return year, tonumber(m) :: number, tonumber(d) :: number, nil
end

-- A number for each day, so that two dates can be subtracted.
local function day_number(year, month, day)
    local y = month <= 2 and year - 1 or year
    return 365 * y + math.floor(y / 4) - math.floor(y / 100) + math.floor(y / 400)
        + math.floor((153 * ((month + 9) % 12) + 2) / 5) + day
end

-- How many periods of this length lie between the period that starts at a date and the period of today.
local function periods_ago(length, today, year, month, day)
    local y, m, d = start_of(today)
    if not y then return nil end
    if length == "year" then return y - year end
    if length == "quarter" then return math.floor((y * 12 + m - year * 12 - month + (month - 1) % 3) / 3) end
    if length == "month" then return y * 12 + m - year * 12 - month end
    local days = day_number(y, m, d) - day_number(year, month, day)
    if length == "week" then return math.floor(days / 7) end
    return days
end

-- The length of the periods of a source that does not name it. Only four or more periods with the same distance tell it.
local function guess(data, dimension)
    local days, months, seen, first_days = {}, {}, {}, true
    for _, row in ipairs(data.rows) do
        local y, m, d = start_of(row[dimension])
        if not y then return nil end
        local n = day_number(y, m, d)
        if not seen[n] then
            seen[n] = true
            days[#days + 1], months[#months + 1] = n, y * 12 + m
        end
        first_days = first_days and d == 1
    end
    if #days < 4 then return nil end
    table.sort(days)
    table.sort(months)
    local distance
    for i = 2, #days do
        local step = first_days and months[i] - months[i - 1] or days[i] - days[i - 1]
        if distance and distance ~= step then return nil end
        distance = step
    end
    if first_days then return ({ [1] = "month", [3] = "quarter", [12] = "year" })[distance] end
    return ({ [1] = "day", [7] = "week" })[distance]
end

-- Gives each period of a tile its state today: actual (complete), so far (running), future, or newest when the length
-- of the periods is not known.
local function states(data, dimension, today, length)
    local result = {}
    if not today then return result end
    local newest, newest_day
    length = length or guess(data, dimension)
    for _, row in ipairs(data.rows) do
        local value = row[dimension]
        local year, month, day, own = start_of(value)
        if year and value ~= nil and not result[value] then
            local ago = periods_ago(own or length, today, year, month, day)
            result[value] = ago and (ago < 0 and "future" or ago == 0 and "so far") or "actual"
            local n = day_number(year, month, day)
            if not (own or length) and result[value] ~= "future" and (not newest_day or n > newest_day) then
                newest, newest_day = value, n
            end
        end
    end
    if newest ~= nil then result[newest] = "newest" end
    return result
end

local function measure(data, index, dimension, kind, monthly, full, series, state, add)
    local last, previous, largest, group, last_label, previous_label, projected, so_far
    local newest, planned
    local count, sum, open = 0, 0, 0
    local field = data.fields[index]
    local additive = kind ~= nil or field.additive == true
    local function fact(name, value)
        if value ~= nil then add(field.name .. " " .. name, value) end
    end
    local list, exact, merged = groups(data, index, dimension, kind)
    if not exact then full = false end
    fact("unit", field.unit)
    -- Percentages cannot be added, and an answer that is cut has only a part of an amount.
    if merged and not (additive and full) then return end
    -- A tile can show the newest period first.
    if series then table.sort(list, function(a, b) return a.group < b.group end) end
    if series and not kind then
        for _, row in ipairs(list) do row.kind = row.group ~= nil and state[row.group] or "actual" end
    end
    for _, row in ipairs(list) do
        local n = row.value :: number
        local key = label(row.group, monthly, true)
        if row.kind == "actual" then
            previous, last = last, n
            previous_label, last_label = last_label, key
            count = count + 1
            sum = sum + n
            if not largest or n > largest then largest, group = n, key end
        elseif row.kind == "future" then
            planned = true
        elseif row.kind == "so far" or row.kind == "newest" then
            if row.kind == "newest" then newest = { key, n } else so_far = { key, n } end
            if not kind then
                open = n
                if not largest or n > largest then largest, group = n, key end
            end
        elseif not projected then
            projected = { key, n }
        end
    end
    -- The last row of a list of categories has no meaning. In a list of periods it is the newest one.
    if not series and #data.rows > 1 then last, last_label = nil, nil end
    -- The most useful values come first, because six tiles share 40 places.
    local total = sum + open
    -- With planned amounts of the future, a sum would not be the sum of the tile.
    if planned then additive = false end
    if full and count > 0 and additive then fact(kind and so_far and "sum of complete periods" or "sum", total) end
    fact("last", last)
    fact("last group", last_label)
    if series and last and previous and previous ~= 0 then
        fact("change", number((last - previous) / math.abs(previous) * 100) .. "%")
    end
    if full and count > 0 and group then
        fact("largest group", group)
        if not series then fact("largest value", largest) end
        if additive and total ~= 0 then fact("share", number(largest / total * 100) .. "%") end
    end
    if so_far then fact("so far", so_far[2]) fact("so far period", so_far[1]) end
    if newest then fact("newest", newest[2]) fact("newest period", newest[1]) end
    if projected then fact("next projected", projected[2]) fact("next period", projected[1]) end
    if full and count > 0 then
        fact("average", sum / count)
        if group and series then fact("largest value", largest) end
        if series then fact("number of complete periods", count) end
    end
    if series then
        fact("previous", previous)
        fact("previous group", previous_label)
    end
end

-- limit is the number of rows that the tile asks for. A tile that shows its limit can hide other rows.
-- money is the currency that the tile shows with its values. today is a date such as 2026-12-17. length is the length
-- of the periods (day, week, month, quarter or year) when the query of the tile names it.
function M.collect(body, tile, limit, money, today, length)
    local data, out = body.data, {}
    local function add(name, value)
        if #out >= 40 then return end
        local text = label(value)
        if text then out[#out + 1] = { tile = tile, name = name, value = text } end
    end
    if money then add("currency", money) end
    if not data.fields or not data.rows then
        local names = {}
        for name, value in pairs(data) do
            if type(value) == "number" or name == "currency" or name == "unit" then
                names[#names + 1] = name
            end
        end
        table.sort(names)
        for _, name in ipairs(names) do add(name, data[name]) end
        if type(data.value) == "number" and type(data.previous) == "number" and data.previous ~= 0 then
            add("change", number((data.value - data.previous) / math.abs(data.previous) * 100) .. "%")
        end
        return out
    end
    local dimension, kind, currency, first_text
    for i, field in ipairs(data.fields) do
        if field.name == "kind" and marks(data, i) then kind = i
        elseif field.name == "currency" then currency = i
        elseif field.role == "dimension" or field.type == "date" or field.type == "time" then dimension = dimension or i
        elseif field.type == "string" then first_text = first_text or i end
    end
    dimension = dimension or first_text
    local full = complete(body) and not (limit and #data.rows >= limit)
    if currency and data.rows[1] then
        local code, mixed = data.rows[1][currency], false
        for _, row in ipairs(data.rows) do mixed = mixed or row[currency] ~= code end
        -- Amounts of two currencies have no common sum.
        if mixed then full = false else add("currency", code) end
    end
    local monthly, series, years = kind ~= nil, dimension ~= nil and #data.rows > 0, dimension ~= nil and #data.rows > 0
    for _, row in ipairs(data.rows) do
        local value = row[dimension]
        if type(value) ~= "string" or not value:match("^%d%d%d%d%-%d%d%-01$") then monthly = false end
        if type(value) ~= "string" or not (value:find("^%d%d%d%d%-%d%d") or value:find("^%d%d%d%d%-Q[1-4]$")) then
            series = false
        end
        local year = type(value) == "number" and value
            or length == "year" and type(value) == "string" and value:find("^%d%d%d%d$") and tonumber(value) or 0
        if year % 1 ~= 0 or year < 1900 or year > 2100 then years = false end
    end
    series = series or years
    local state = series and not kind and states(data, dimension, today, length) or {}
    for i, field in ipairs(data.fields) do
        if (field.type == "number" or field.type == "decimal") and field.role ~= "dimension" and #out < 40 then
            measure(data, i, dimension, kind, monthly, full, series, state, add)
        end
    end
    return out
end

-- Give each selected tile space before taking more values from the first one.
function M.merge(lists)
    local out = {}
    for i = 1, 40 do
        for _, list in ipairs(lists) do
            if list[i] then out[#out + 1] = list[i] end
            if #out == 40 then return out end
        end
    end
    return out
end

return M
