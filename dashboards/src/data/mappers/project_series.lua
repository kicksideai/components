-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local lib = require("lib")

local fail = lib.fail
local LIMIT = 10000
local DAYS = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 }

local function month_days(y, m)
    if m == 2 and y % 4 == 0 and (y % 100 ~= 0 or y % 400 == 0) then
        return 29
    end
    return DAYS[m]
end

local function period_start(value, period, column, index)
    local date = type(value) == "string" and value or ""
    if #date == 7 then date = date .. "-01" end
    local y, m, d = date:match("^(%d%d%d%d)%-(%d%d)%-(%d%d)$")
    y, m, d = tonumber(y), tonumber(m), tonumber(d)
    -- Reserve the last four-digit year for projections.
    if not y or not m or not d or y < 1 or y >= 9999 or not DAYS[m] or d < 1 or d > month_days(y, m) then
        local text = lib.is_empty(value) and "(empty)" or tostring(value)
        fail("row " .. index .. ": invalid date '" .. text .. "' in column '" .. column .. "'")
    end
    return lib.bucket_start(period, y, m, d)
end

local function next_period(date, period)
    local y, m, d = tonumber(date:sub(1, 4)), tonumber(date:sub(6, 7)), tonumber(date:sub(9, 10))
    if not y or not m or not d then return fail("invalid period start") end
    if period == "month" then
        m = m + 1
    else
        d = d + (period == "week" and 7 or 1)
        local days = month_days(y, m)
        if d > days then
            d, m = d - days, m + 1
        end
    end
    if m > 12 then y, m = y + 1, 1 end
    return string.format("%04d-%02d-%02d", y, m, d)
end

local function integer(value, name, default, low, high)
    if value == nil then return default end
    if type(value) ~= "number" or value % 1 ~= 0 or value < low or value > high then
        fail(name .. " must be an integer from " .. low .. " to " .. high)
    end
    return value
end

-- The sum of whole cents is exact. The sum of 10.01 and -10 as fractions is not.
local function in_cents(value)
    local cents = value * 100
    return math.abs(cents) < 1e14 and tonumber(string.format("%.15g", cents)) or cents
end

-- scale is 100 for a value in cents.
local function rounded(value, column, scale)
    lib.number(value, column)
    local cents = math.abs(value) * 100 / scale
    -- Above this point a double cannot represent a fraction of a cent.
    if cents >= 2 ^ 52 then return value / scale end
    -- Drop binary noise at half a cent without dropping whole cents from large totals.
    if cents < 1e14 then cents = tonumber(string.format("%.15g", cents)) or cents end
    local amount = math.floor(cents + 0.5) / 100
    -- A small negative total rounds to 0, and not to -0.
    if amount == 0 then return 0 end
    return value < 0 and -amount or amount
end

local function aggregate(rows, p, period, cells)
    if #rows > LIMIT then fail("too many input rows") end
    lib.require_columns(rows, { p.time, p.value, p.complete })
    local first, last, last_complete
    for i, row in ipairs(rows) do
        local key = period_start(row[p.time], period, p.time, i)
        local cell = cells[key] or { total = 0, cents = 0, complete = true }
        local value = lib.number(row[p.value], p.value) or 0
        cell.total, cell.cents = cell.total + value, cell.cents + in_cents(value)
        if p.complete then
            local mark = row[p.complete]
            if mark == "" or (lib.number(mark, p.complete) or 0) <= 0 then
                cell.complete = false
            end
        end
        cells[key] = cell
        if not first or key < first then first = key end
        if not last or key > last then last = key end
    end
    for key, cell in pairs(cells) do
        if cell.complete and (not last_complete or key > last_complete) then last_complete = key end
    end
    return first, last, last_complete
end

-- Totals from 45 trillion up have no exact cents, so they stay as they are.
local function amount(cell)
    if math.abs(cell.cents) < 2 ^ 52 then return cell.cents, 100 end
    return cell.total, 1
end

local function forecast(history, window, method)
    local n = math.min(#history, window)
    if n < 2 then return nil end
    local first = #history - n + 1
    local sum, at, scale, totals = 0, 0, 100, {}
    for i = first, #history do
        if select(2, amount(history[i].cell)) == 1 then scale = 1 end
    end
    for i = first, #history do
        totals[i] = scale == 100 and history[i].cell.cents or history[i].cell.total
        sum, at = sum + totals[i], at + history[i].at
    end
    -- The line uses the position in the calendar, because a period that is not complete can be between two others.
    local center, xy, xx = at / n, 0, 0
    for i = first, #history do
        local x = history[i].at - center
        xy, xx = xy + x * totals[i], xx + x * x
    end
    local slope = method == "trend" and xy / xx or 0
    return function(step)
        return sum / n + slope * (history[#history].at + step - center), scale
    end
end

local function project_series(input)
    local p = input.params
    local period, method = p.period or "month", p.method or "average"
    if period ~= "month" and period ~= "week" and period ~= "day" then
        fail("not_supported: period " .. tostring(period))
    end
    if method ~= "average" and method ~= "trend" then
        fail("not_supported: method " .. tostring(method))
    end
    local ahead = integer(p.ahead, "ahead", 3, 1, 12)
    local window = integer(p.window, "window", 6, 2, 24)
    local cells = {}
    local date, last, known = aggregate(input.rows, p, period, cells)
    local rows, history, last_complete = {}, {}, 0
    local open = false
    for i = 1, LIMIT do
        if not date then break end
        -- A gap counts as zero. It is in the running time, and not complete, only when a period before it is not
        -- complete and no complete period comes after it.
        local cell = cells[date] or { total = 0, cents = 0, complete = not open or (known ~= nil and date < known) }
        open = open or not cell.complete
        local value, scale = amount(cell)
        rows[i] = { date, cell.complete and "actual" or "so far", rounded(value, p.value, scale) }
        if cell.complete then
            history[#history + 1] = { at = i, cell = cell }
            last_complete = i
        end
        if date == last then break end
        if i == LIMIT then fail("column '" .. p.time .. "' spans more than " .. LIMIT .. " periods") end
        date = next_period(date, period)
    end

    local predict = forecast(history, window, method)
    if predict then
        date = rows[last_complete][1]
        local at = last_complete
        for step = 1, ahead do
            date = next_period(date, period)
            -- Keep the partial total before the projection for the same date.
            if rows[at + 1] and rows[at + 1][1] == date then at = at + 1 end
            at = at + 1
            local value, scale = predict(step)
            table.insert(rows, at, { date, "projected", rounded(value, p.value, scale) })
        end
    end
    return lib.frame({
        { name = "period", type = "date", role = "dimension", nullable = false },
        { name = "kind", type = "string", role = "dimension", nullable = false },
        { name = "total", type = "number", role = "measure", additive = true, nullable = false },
    }, rows)
end

return { project_series = lib.guard(project_series) }
