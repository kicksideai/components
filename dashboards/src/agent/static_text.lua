-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Finds figures of the data in the fixed texts of a page: the title, the header texts and the labels and captions of the
-- tiles. The board draws these texts as written, so a figure in them is false after the next data change.
--
--   static_text.find(spec, samples) -> list of { tile?, place, text, figure }
--
-- A percent and a currency amount always count. Another number counts when `samples` (data key -> frame) holds that
-- value now. Periods ("24 months"), years, counts below 100 ("Top 10"), 100% and stated limits ("Target 95%") are part of
-- the definition of the page and stay allowed.
local M = {}

local LIMIT_WORDS = {
    target = true, goal = true, limit = true, budget = true, quota = true, threshold = true, sla = true, slo = true,
    above = true, below = true, over = true, under = true, least = true, most = true, max = true, min = true,
    maximum = true, minimum = true, cap = true, ceiling = true, floor = true,
}
local PERIOD_WORDS = {
    second = true, minute = true, hour = true, day = true, week = true, month = true, quarter = true, year = true,
    row = true, item = true,
}
local CURRENCY_BEFORE = { "%$", "€", "£", "¥", "₽", "zł", "USD", "EUR", "GBP", "PLN", "CHF" }

-- The fixed texts of a spec, in a stable order.
local LABELS = { "label", "eyebrow", "caption", "baseline_label", "value_label", "total_label" }

local function texts_of(spec)
    local out = {}
    local function add(tile, place, text)
        if type(text) == "string" and text ~= "" then out[#out + 1] = { tile = tile, place = place, text = text } end
    end
    add(nil, "title", spec.title)
    local header = type(spec.header) == "table" and spec.header or {}
    for _, key in ipairs({ "eyebrow", "subtitle", "badge", "badge_note" }) do add(nil, key, header[key]) end
    local ids = {}
    for id in pairs(spec.tiles or {}) do ids[#ids + 1] = id end
    table.sort(ids)
    for _, id in ipairs(ids) do
        local options = type(spec.tiles[id].options) == "table" and spec.tiles[id].options or {}
        for _, key in ipairs(LABELS) do add(id, key, options[key]) end
        for _, key in ipairs({ "details", "items" }) do
            for _, item in ipairs(type(options[key]) == "table" and options[key] or {}) do
                if type(item) == "table" then add(id, key .. ".label", item.label) end
            end
        end
        for _, key in ipairs({ "up", "down", "flat" }) do
            add(id, "claim." .. key, type(options.claim) == "table" and options.claim[key] or nil)
        end
    end
    return out
end

-- The numbers of the samples, as a list without duplicates.
local function values_of(samples)
    local values, seen = {}, {}
    for _, frame in pairs(type(samples) == "table" and samples or {}) do
        for _, row in ipairs(type(frame) == "table" and type(frame.rows) == "table" and frame.rows or {}) do
            for _, cell in pairs(type(row) == "table" and row or {}) do
                local number = tonumber(cell)
                if number and not seen[number] then
                    seen[number] = true
                    values[#values + 1] = math.abs(number)
                end
            end
        end
    end
    return values
end

local function states_limit(before)
    local last = before:lower():match("(%a+)[^%a%d]*$")
    local earlier = before:lower():match("(%a+)%s+%a+[^%a%d]*$")
    return (last and LIMIT_WORDS[last] or earlier and LIMIT_WORDS[earlier]) == true
end

-- 1900 to 2100 without a separator is a year ("Costs in EUR 2026").
local function is_year(token)
    local number = token:match("^%d%d%d%d$") and tonumber(token)
    return number ~= nil and number >= 1900 and number <= 2100
end

local function is_currency(before, after, year)
    for _, mark in ipairs(CURRENCY_BEFORE) do
        if not (year and mark:match("^%u")) and (before:match(mark .. "%s?$") or after:match("^%s?" .. mark)) then return true end
    end
    return false
end

-- True when a value of the data, rounded as the text writes it, is this number.
local function is_value(token, after, values)
    local plain = token:gsub(",", "")
    local number = tonumber(plain)
    if not number then return false end
    local whole, fraction = plain:match("^(%d+)%.?(%d*)$")
    if not whole or #whole + #fraction < 3 then return false end
    if is_year(token) then return false end
    local word = after:match("^[%s%-]?(%a+)")
    if word and PERIOD_WORDS[(word:lower():gsub("s$", ""))] then return false end
    local scale = 10 ^ #fraction
    for _, value in ipairs(values) do
        if math.floor(value * scale + 0.5) == math.floor(number * scale + 0.5) then return true end
    end
    return false
end

-- The text after a percent figure, or nil. "95 percentile" is no percent figure.
local function after_percent(after)
    local word, rest = after:match("^%s+(%a+)(.*)")
    return after:match("^%s?%%(.*)") or (word == "percent" and rest or nil)
end

local function figure_in(text, values)
    -- A placeholder is filled by the board or by the tile.
    text = text:gsub("{[^{}]*}", " ")
    local from = 1
    while true do
        local first, last = text:find("%d[%d.,]*", from)
        if not first then return nil end
        local token = text:sub(first, last):gsub("[.,]+$", "")
        last = first + #token - 1
        local before, after = text:sub(1, first - 1), text:sub(last + 1)
        local rest = after_percent(after)
        if not states_limit(before) then
            if rest then
                -- 100% names the whole, and a confidence level is a fixed part of a definition.
                if tonumber((token:gsub(",", ""))) ~= 100 and not rest:match("^%s+confidence") then return token .. "%" end
            elseif is_currency(before, after, is_year(token)) or is_value(token, after, values) then
                return token
            end
        end
        from = last + 1
    end
end

function M.find(spec, samples)
    local values, found = values_of(samples), {}
    for _, item in ipairs(texts_of(spec)) do
        local figure = item.text:find("%d") and figure_in(item.text, values)
        if figure then
            item.figure = figure
            found[#found + 1] = item
        end
    end
    return found
end

-- Words about the inside of the system in a title, a label or a heading: they name the source or the method, and not the
-- subject. Where the numbers come from belongs in the notes, in plain words.
--   internal_words(spec) -> list of { tile?, place, text, word }
-- design_check.user_words holds the words that the user wrote: { tile?, text }. Such a word is no finding in its tile, or
-- without a tile in the title and the header.
local NOTE_POINT = "kickside.dashboards.agent:note"
local INTERNAL = {
    "storages?", "databases?", "fallbacks?", "datasets?", "saved quer%a+", "sql", "apis?", "endpoints?", "json",
    "workflow runs?", "aggregations?",
}

-- The words of a text in lower case, with one space around each. Marks and spaces outside ASCII, such as a long dash or a
-- no-break space, are no letters.
local function spaced(text)
    text = text:gsub("\194[\160-\191]", " "):gsub("\226[\128-\175][\128-\191]", " ")
    return " " .. text:lower():gsub("[^%w\128-\255]+", " ") .. " "
end

local function internal_word(text, allowed)
    local words = spaced(text)
    local first, found
    for _, pattern in ipairs(INTERNAL) do
        local from, to = words:find(" " .. pattern .. " ")
        if from and to and (not first or from < first) then
            local known = false
            for _, own in ipairs(allowed) do known = known or own:find(" " .. pattern .. " ") ~= nil end
            if not known then first, found = from, words:sub(from + 1, to - 1) end
        end
    end
    if not found then return nil end
    -- The word as the text writes it, when it stands there in one piece.
    local from, to = text:lower():find(found, 1, true)
    return from and text:sub(from, to) or found
end

function M.internal_words(spec)
    local check = type(spec.design_check) == "table" and spec.design_check or {}
    local texts = texts_of(spec)
    for id, tile in pairs(spec.tiles or {}) do
        local key = tile.type == "text" and type(tile.data) == "table" and tile.data.main or nil
        local point = key and type(spec.data) == "table" and spec.data[key] or nil
        local note = point and point.ref == NOTE_POINT and type(point.args) == "table" and point.args.text or nil
        for line in (type(note) == "string" and note or ""):gmatch("[^\n]+") do
            local heading = line:match("^%s*#+%s+(.+)$")
            if heading then texts[#texts + 1] = { tile = id, place = "heading", text = heading } end
        end
    end
    local out = {}
    for _, item in ipairs(texts) do
        local allowed = {}
        for _, own in ipairs(type(check.user_words) == "table" and check.user_words or {}) do
            if type(own) == "table" and own.tile == item.tile and type(own.text) == "string" then allowed[#allowed + 1] = spaced(own.text) end
        end
        item.word = internal_word(item.text, allowed)
        if item.word then out[#out + 1] = item end
    end
    return out
end

-- Names of the data that the viewer sees as they are: series and category values with an underscore, and months as bare
-- numbers ("01" to "12"). A field name is no finding: the tiles show `this_month` as "This month".
--   raw_names(spec, samples) -> list of { tile, place, text }
local RAW_NAME = "^%l[%l%d]*_[%l%d_]+$"

function M.raw_names(spec, samples)
    local out, ids = {}, {}
    for id in pairs(spec.tiles or {}) do ids[#ids + 1] = id end
    table.sort(ids)
    for _, id in ipairs(ids) do
        local tile = spec.tiles[id]
        local options = type(tile.options) == "table" and tile.options or {}
        for _, key in ipairs({ "label", "eyebrow", "caption", "baseline_label" }) do
            for word in (type(options[key]) == "string" and options[key] or ""):gmatch("[%w_]+") do
                if word:match(RAW_NAME) then
                    out[#out + 1] = { tile = id, place = key, text = word }
                    break
                end
            end
        end
        local round = options.kind == "pie" or options.kind == "doughnut" or options.kind == "polar_area"
        local frame = (tile.type == "chart" or tile.type == "chart.echarts") and options.kind ~= "ring" and type(tile.data) == "table"
            and type(samples) == "table" and samples[tile.data.main] or nil
        local fields = type(tile.fields) == "table" and tile.fields or {}
        for _, slot in ipairs({ "series", "x" }) do
            local name, index = fields[slot] or (slot == "x" and "x" or nil), nil
            if type(name) == "table" then name = name[1] end
            for i, field in ipairs(type(frame) == "table" and type(frame.fields) == "table" and frame.fields or {}) do
                if type(field) == "table" and field.name == name then index = i end
            end
            local raw, months, count = nil, true, 0
            for _, row in ipairs(index and type(frame.rows) == "table" and frame.rows or {}) do
                local text = type(row) == "table" and row[index]
                if type(text) == "string" or type(text) == "number" then
                    text, count = tostring(text), count + 1
                    if not raw and text:match(RAW_NAME) then raw = text end
                    months = months and (text:match("^0[1-9]$") ~= nil or text:match("^1[0-2]$") ~= nil)
                end
            end
            -- "10", "11", "12" alone can be counts. A month list has a leading zero somewhere or stands in a field of months.
            if raw then
                out[#out + 1] = { tile = id, place = slot == "x" and not round and "axis" or "legend", text = raw }
            elseif slot == "x" and count >= 2 and months and tostring(name):lower():find("month", 1, true) then
                out[#out + 1] = { tile = id, place = "axis", text = "01", month = true }
            end
        end
    end
    return out
end

-- Faults of the content that the spec and the current data show. Each is a soft finding: the agent can have a reason.
--   content_faults(spec, samples) -> list of { tile, code, place, message, fix }

-- Names that have an order of their own: time, priority and size. Names with a digit in each ("2026-01", "0-10") have one too.
local ORDERED = {}
for _, list in ipairs({
    "jan feb mar apr may jun jul aug sep sept oct nov dec january february march april june july august september october november december",
    "mon tue wed thu fri sat sun monday tuesday wednesday thursday friday saturday sunday",
    "lowest low medium normal high highest urgent critical blocker minor major none",
    "xs s m l xl xxl tiny small large huge",
}) do
    for word in list:gmatch("%a+") do ORDERED[word] = true end
end

local function has_own_order(names)
    local digits, words = 0, 0
    for _, name in ipairs(names) do
        if name:find("%d") then digits = digits + 1 end
        if ORDERED[name:lower():match("^%a+") or ""] then words = words + 1 end
    end
    return digits == #names or words * 2 >= #names
end

local function column(frame, index)
    local out = {}
    for i, row in ipairs(frame.rows) do
        local cell = type(row) == "table" and row[index]
        if cell == nil or cell == false then return out, false end
        out[i] = cell
    end
    return out, true
end

local function numbers(values)
    local out = {}
    for i, value in ipairs(values) do
        out[i] = tonumber(value)
        if not out[i] then return nil end
    end
    return out
end

-- True when the list only falls or only rises.
local function in_order(list)
    local falls, rises = true, true
    for i = 2, #list do
        falls = falls and list[i] <= list[i - 1]
        rises = rises and list[i] >= list[i - 1]
    end
    return falls or rises
end

-- The different names of a column, or nil when a cell is no text or a name repeats.
local function names_of(frame, index)
    local values, complete = column(frame, index)
    local seen = {}
    for _, value in ipairs(values) do
        if type(value) ~= "string" or tonumber(value) or seen[value] then return nil end
        seen[value] = true
    end
    return complete and values or nil
end

local BARS = { bar = true, stacked_bar = true, pie = true, doughnut = true, polar_area = true }

local function unsorted(tile, frame)
    if #frame.rows < 3 or type(frame.fields) ~= "table" then return false end
    local fields = type(tile.fields) == "table" and tile.fields or {}
    local options = type(tile.options) == "table" and tile.options or {}
    local place = {}
    for i, field in ipairs(frame.fields) do
        if type(field) == "table" and field.name then place[field.name] = i end
    end
    if tile.type == "table" then
        local names = names_of(frame, 1)
        if not names or has_own_order(names) then return false end
        local measures = 0
        for i = 2, #frame.fields do
            local values, complete = column(frame, i)
            local list = complete and numbers(values) or nil
            if list then
                -- A table can be sorted by another measure than the first one.
                if in_order(list) then return false end
                measures = measures + 1
            elseif type(values[1]) == "string" and values[1]:match("^%d%d%d%d%-%d%d") then
                return false
            end
        end
        return measures > 0
    end
    if not BARS[options.kind or "bar"] or fields.series ~= nil or options.order ~= nil then return false end
    local y = type(fields.y) == "table" and fields.y[1] or fields.y or "y"
    local x_index, y_index = place[fields.x or "x"], place[y]
    local names = x_index and names_of(frame, x_index)
    if not names or not y_index or has_own_order(names) then return false end
    local values, complete = column(frame, y_index)
    local list = complete and numbers(values) or nil
    return list ~= nil and not in_order(list)
end

-- A name for a message: one line of at most 60 bytes that never ends inside a character.
local function short(name)
    local text = name:gsub("%c", " ")
    if #text <= 60 then return text end
    return (text:sub(1, 60):gsub("[\192-\255][\128-\191]*$", ""))
end

-- The names of a column as the charts write them (frontend lib/frame.ts, dimensionNames): a missing value and an empty text
-- are "No region", and the empty text is "No region (blank)" when the column has both.
local function shown_names(frame, index, field)
    local names, missing = {}, false
    for i, row in ipairs(frame.rows) do
        local cell = row[index]
        local known = type(cell) == "string" or type(cell) == "number" or type(cell) == "boolean"
        names[i] = known and tostring(cell) or false
        missing = missing or not known
    end
    local words = tostring(field or ""):gsub("_+", " "):gsub("^%s+", ""):gsub("%s+$", "")
    if words:find("^%u%l") then words = words:sub(1, 1):lower() .. words:sub(2) end
    local empty = #words < 2 and "Not set" or "No " .. words
    for i, name in ipairs(names) do
        if name == "" then names[i] = missing and empty .. " (blank)" or empty elseif not name then names[i] = empty end
    end
    return names
end

-- The first name of a chart that comes in two rows of the same series, and the number of rows that the chart does not draw:
-- it draws the last row of a name (frontend lib/chart.ts, buildChartData). An ECharts chart without a series draws every row
-- (lib/echarts.ts). Returns nil when every row is drawn.
local function repeated_name(tile, frame)
    local options = type(tile.options) == "table" and tile.options or {}
    local fields = type(tile.fields) == "table" and tile.fields or {}
    local function field_of(value) return type(value) == "table" and value[1] or value end
    local split = field_of(fields.series)
    if type(frame.fields) ~= "table" or options.kind == "ring" or not (tile.type == "chart" or (tile.type == "chart.echarts" and split)) then return nil end
    local place = {}
    for i, field in ipairs(frame.fields) do
        if type(field) == "table" and field.name then place[field.name] = i end
    end
    local x, series = place[field_of(fields.x) or "x"], split and place[split]
    if not x or (split and not series) then return nil end
    local names, groups = shown_names(frame, x, field_of(fields.x)), series and shown_names(frame, series, split)
    local seen, first, hidden = {}, nil, 0
    for i, name in ipairs(names) do
        local key = #name .. ":" .. name .. (groups and groups[i] or "")
        if seen[key] then first, hidden = first or name, hidden + 1 end
        seen[key] = true
    end
    return first, hidden
end

-- True when a value holds a marker at any depth (a whole argument, or inside the argument `query`).
local function holds_param(value, depth)
    if type(value) ~= "table" or depth > 64 then return false end
    if value["$param"] then return true end
    for _, child in pairs(value) do
        if holds_param(child, depth + 1) then return true end
    end
    return false
end

local function has_param(point)
    return holds_param(point.args, 1)
end

-- A text of one to three words, without a digit, a link or a sentence.
local function is_label(text)
    if type(text) ~= "string" or text:find("[%d.!?:{%[]") then return false end
    local _, words = text:gsub("%S+", "")
    return words >= 1 and words <= 3
end

-- The words of a title that name no measure: periods, comparisons and small words.
local NO_MEASURE = {}
for _, list in ipairs({
    "today yesterday day days daily week weeks weekly month months monthly quarter quarters quarterly year years yearly annual date dates time times period periods hour hours hourly",
    "january february march april may june july august september october november december jan feb mar apr jun jul aug sep sept oct nov dec",
    "this last previous prior current same next recent so far now running open ended whole full first earlier before after until since past ago to date mtd ytd qtd",
    "a an and as at by for from in of on or per the with vs versus against compared comparison each all top best ten five",
}) do
    for word in list:gmatch("%a+") do NO_MEASURE[word] = true end
end
-- A field name that only says that there is a number.
local ONLY_A_NUMBER = {}
for word in ("value values number numbers count counts total totals amount amounts sum avg average measure measures share result results y v n"):gmatch("%a+") do
    ONLY_A_NUMBER[word] = true
end

-- "Categories" and "category" are one word.
local function stem(word)
    return (word:gsub("ies$", "y"):gsub("s$", ""))
end

-- True when a word of the text can name a measure. A word that this list does not know counts as a name. A length of time is
-- a measure when it comes first, as in "Hours by month".
local function names_measure(text, skip, generic)
    if type(text) ~= "string" then return false end
    -- The middle dot and the dashes are no words.
    local plain = text:lower():gsub("\194\183", " "):gsub("\226\128[\144-\191]", " "):gsub("[%d%p%s]+", " ")
    local first = plain:match("%S+") or ""
    if first == "hours" or first == "minutes" or first == "days" then return true end
    for word in plain:gmatch("%S+") do
        if not NO_MEASURE[word] and not (skip and skip[stem(word)]) and not (generic and ONLY_A_NUMBER[word]) then return true end
    end
    return false
end

-- The place of the title that does not name the measure of a chart or a number, or nil. The legend names the measures of a
-- chart with two or more, and no other part of a chart shows the name of a measure.
local function unnamed_measure(tile)
    local options = type(tile.options) == "table" and tile.options or {}
    local function given(key) return type(options[key]) == "string" and options[key]:find("%S") ~= nil end
    if tile.type == "kpi" then
        local place = given("label") and "label" or given("eyebrow") and "eyebrow" or nil
        return place and not names_measure(options.label) and not names_measure(options.eyebrow) and place or nil
    end
    if tile.type ~= "chart" and tile.type ~= "chart.echarts" then return nil end
    local place = given("label") and "label" or given("title") and "title" or nil
    if not place or given("value_label") or given("total_label") then return nil end
    local fields, skip = type(tile.fields) == "table" and tile.fields or {}, {}
    for _, slot in ipairs({ "x", "series" }) do
        local name = type(fields[slot]) == "table" and fields[slot][1] or fields[slot]
        for word in (type(name) == "string" and name or ""):lower():gmatch("%a+") do skip[stem(word)] = true end
    end
    if names_measure(options[place], skip) then return nil end
    local unit = type(options.unit) == "string" and options.unit or ""
    if unit:find("%a%a%a") and not unit:match("^%s*%u%u%u%s*$") then return nil end
    if type(fields.y) == "table" and #fields.y > 1 then
        for _, name in ipairs(fields.y) do
            if names_measure(name, nil, true) then return nil end
        end
    end
    return place
end

-- The words of a claim that only give a direction.
local DIRECTION = {}
for word in ("ahead behind above below over under up down higher lower more less better worse level same equal flat steady unchanged no change changed growth growing grew grown rise rising rose risen fall falling fell fallen increase increased decrease decreased than is was it we are"):gmatch("%a+") do
    DIRECTION[word] = true
end

local function plain_words(text)
    local out = {}
    for word in text:lower():gsub("{%a+}", " "):gsub("[%p%s]+", " "):gmatch("%S+") do out[#out + 1] = word end
    return out
end

-- True when the claim of a number card only gives the direction of the change beside a baseline that has its own label. A
-- text that names the whole basis of the baseline is exact and stays.
local function repeats_change(options)
    local claim, baseline = options.claim, options.baseline_label
    if type(claim) ~= "table" or type(baseline) ~= "string" or not baseline:find("%S") then return false end
    for _, key in ipairs({ "up", "down", "flat" }) do
        local text = claim[key]
        if type(text) ~= "string" then
            if key == "flat" then break end
            return false
        end
        local said, named = {}, true
        for _, word in ipairs(plain_words(text)) do
            said[word] = true
            if not DIRECTION[word] and not NO_MEASURE[word] and not word:find("^%d+$") then return false end
        end
        for _, word in ipairs(plain_words(baseline)) do named = named and said[word] == true end
        if named then return false end
    end
    return true
end

-- A table of few short columns and few rows that has a wide row for itself: most of its card is empty.
--   sparse_tables(spec, samples, slots, board_width) -> list of { tile, code, place, message, fix }
-- `slots` is the list of check_layout.at_widths for `board_width`. Two tables stay out: the only tile of a page, because
-- nothing can stand beside it, and a table with a filter, because another value of the filter can give more rows.
local SPARSE_COLUMNS, SPARSE_ROWS, SPARSE_WIDTH = 3, 6, 1000

function M.sparse_tables(spec, samples, slots, board_width)
    local out, tiles = {}, 0
    for _, tile in pairs(spec.tiles or {}) do
        if tile.type:sub(1, 8) ~= "control." then tiles = tiles + 1 end
    end
    if tiles < 2 or board_width < SPARSE_WIDTH then return out end
    for _, slot in ipairs(slots or {}) do
        local tile = spec.tiles[slot.tile]
        local key = tile and tile.type == "table" and type(tile.data) == "table" and tile.data.main or nil
        local point = key and type(spec.data) == "table" and spec.data[key] or nil
        local frame = key and type(samples) == "table" and samples[key] or nil
        if point and not has_param(point) and type(frame) == "table" and type(frame.rows) == "table" and type(frame.fields) == "table"
            and slot.width_px >= board_width * 0.9 then
            local chosen = type(tile.fields) == "table" and tile.fields.columns
            local columns = type(chosen) == "table" and #chosen or type(chosen) == "string" and 1 or #frame.fields
            if columns <= SPARSE_COLUMNS and #frame.rows >= 1 and #frame.rows <= SPARSE_ROWS then
                out[#out + 1] = { tile = slot.tile, code = "sparse_table", place = "layout",
                    message = ("The table %s has %d short columns and %d rows, and a full row for itself."):format(slot.tile, columns, #frame.rows),
                    fix = 'Put it beside another small tile. In bands, an analysis row takes a table and a stats tile of at most three items, for example ["holidays", "rates"].' }
            end
        end
    end
    return out
end

function M.content_faults(spec, samples)
    local out, ids, labels = {}, {}, {}
    for id in pairs(spec.tiles or {}) do ids[#ids + 1] = id end
    table.sort(ids)
    for _, id in ipairs(ids) do
        local tile = spec.tiles[id]
        local key = type(tile.data) == "table" and tile.data.main or nil
        local point = key and type(spec.data) == "table" and spec.data[key] or nil
        local frame = key and type(samples) == "table" and samples[key] or nil
        local rows = type(frame) == "table" and type(frame.rows) == "table" and frame.rows or nil
        local unnamed = unnamed_measure(tile)
        if unnamed then
            out[#out + 1] = { tile = id, code = "measure_unnamed", place = unnamed,
                message = ('The title "%s" of %s does not name what is measured.'):format(tile.options[unnamed], id),
                fix = 'Name the measure in the label, for example "Revenue by region, this month and last month".' }
        end
        if tile.type == "kpi" and repeats_change(type(tile.options) == "table" and tile.options or {}) then
            out[#out + 1] = { tile = id, code = "claim_repeats", place = "claim",
                message = ('The claim "%s" of %s only repeats the change and the baseline beside it.'):format(tile.options.claim.up, id),
                fix = 'Remove the claim, or give a fact that the change and the baseline do not give, for example a target. A claim that compares names the basis of the baseline.' }
        end
        if tile.type == "text" then
            if point and point.ref == NOTE_POINT and is_label((point.args or {}).text) then labels[#labels + 1] = { id = id, text = point.args.text } end
        elseif tile.type == "table" and rows and #rows == 1 and point and not has_param(point) then
            out[#out + 1] = { tile = id, code = "one_record_table", place = "type",
                message = ("The table %s has one row. A table is for several records."):format(id),
                fix = "Show the record as a stats strip, or as a number card with details." }
        elseif rows and (tile.type == "table" or tile.type == "chart" or tile.type == "chart.echarts") and unsorted(tile, frame) then
            out[#out + 1] = { tile = id, code = "unsorted_categories", place = "data",
                message = ("The rows of %s follow no order: neither the names nor the first measure sort them."):format(id),
                fix = "Sort the rows of the data point by the first measure, largest first. Leave them as they are when the names have an order of their own." }
        end
        local name, hidden = nil, 0
        if rows then name, hidden = repeated_name(tile, frame) end
        if name then
            out[#out + 1] = { tile = id, code = "repeated_names", place = "data",
                message = ('The chart %s has more than one row with the name "%s". It draws only the last row of a name, so %d of %d rows are missing.')
                    :format(id, short(name), hidden, #rows),
                fix = "Group and sum the rows in the query or with a mapper, so that each name has one row, or set the series field." }
        end
    end
    -- One page has one surface. A surface that the theme adds is a choice of its own.
    local by_surface = { card = {}, plain = {} }
    for _, id in ipairs(ids) do
        local list = spec.tiles[id].type:sub(1, 8) ~= "control." and by_surface[spec.tiles[id].surface or "card"]
        if list then list[#list + 1] = id end
    end
    if #by_surface.card > 0 and #by_surface.plain > 0 then
        local few = #by_surface.card < #by_surface.plain and "card" or "plain"
        local many = few == "card" and "plain" or "card"
        out[#out + 1] = { tile = by_surface[few][1], code = "mixed_surfaces", place = "surface",
            message = ("The surface of %s is %s. The other tiles have the surface %s."):format(table.concat(by_surface[few], ", "), few, many),
            fix = "Give every tile of the page the same surface." }
    end
    -- Two or more short texts name the groups of a page. One alone repeats what the title is for.
    if #labels == 1 then
        out[#out + 1] = { tile = labels[1].id, code = "label_text", place = "text",
            message = ('The text tile %s only says "%s". The page has a title.'):format(labels[1].id, labels[1].text),
            fix = "Remove the text tile, or write a sentence that helps the reader." }
    end
    return out
end

return M
