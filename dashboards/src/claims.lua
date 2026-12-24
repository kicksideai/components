-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Tile claims (tile contract sections 2 and 5): reads the claims that components make on
-- their view.component entries (meta.implements), checks and normalizes them, merges the
-- size claim with its preset, and offers the slot rules that the publish and read checks share.
-- Owner: WP3 (RC1).
--
--   claims.scan()                 reads the registry: { claims, diagnostics, by_tile }
--   claims.load(entries)          the same for a list of entries (tests pass their own)
--   claims.find(scan, tile, major) the claim of a tile: its highest major, or the given one
--   claims.check_input_data(...)  the data of one input against the slots that read it
--
-- A claim is { id, tag, tile, tile_version, major, listed, size_line, css, descriptor }. `css` is the checked
-- copy of meta.css ({ parts, properties }), or nil.
-- `descriptor` is the claim as the catalogue serves it, after the merge with the size preset.
-- A diagnostic is { entry, field, reason, tile } (`tile` is set when the claim names one).
local json = require("json")
local registry = require("registry")
local shape = require("shape")
local util = require("check_util")

local M = {}

M.INTERFACE = "kickside.dashboards:tile"
M.FRAME = "kickside.dashboard_frame"

-- The sizes of tile contract section 5.2.
M.PRESETS = {
    small = { width = { min = 160, preferred = 240, max = 480 }, height = { min = 96, preferred = 140, max = 240 }, full_width = false },
    any = { width = { min = 240, preferred = 480 }, height = { min = 180, preferred = 320, max = 640 }, full_width = false },
    wide = { width = { min = 480, preferred = 900 }, height = { min = 240, preferred = 400, max = 800 }, full_width = false },
    full = { width = { min = 480, preferred = 960 }, height = { min = 240, preferred = 480, max = 960 }, full_width = true },
}

-- The size classes above `compact` (which always starts at 0), in rising order.
M.SIZE_CLASSES = { "medium", "expanded" }

-- Tiles whose component may change data on its own, so an agent publishes them only with
-- confirmed: true (tile contract section 4.5).
M.CHANGES_DATA = { artifact = true }

local FRAME_SHAPES = { scalar = true, series = true, category = true, table = true, options = true }
local SHAPES = { scalar = true, series = true, category = true, table = true, options = true, record = true, schema = true, none = true }
local FIELD_TYPES = { time = true, date = true, number = true, decimal = true, string = true, boolean = true }
local STATES = { "refreshing", "computing", "error" }
local STATE_VALUES = { keep = true, replace = true }
local STREAM_MODES = { replace = true, append = true }

local is_table, is_array = util.is_table, util.is_array

local function is_number(v)
    return type(v) == "number" and v == v and v ~= math.huge and v ~= -math.huge
end

local function sorted_keys(t)
    local keys = {}
    for k in pairs(t) do
        keys[#keys + 1] = k
    end
    table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
    return keys
end

local function contains(list, value)
    for _, v in ipairs(list) do
        if v == value then
            return true
        end
    end
    return false
end

-- A deep copy of a JSON-like table, so a caller never edits registry data. An empty object stays an object
-- and an empty list stays a list: both are empty Lua tables, and only the codec knows which one it is.
local function copy(value, depth)
    if type(value) ~= "table" or (depth or 0) > 24 then
        return value
    end
    if next(value) == nil then
        return json.encode(value) == "{}" and table.create(0, 1) or {}
    end
    local out = {}
    for k, v in pairs(value) do
        out[k] = copy(v, (depth or 0) + 1)
    end
    return out
end
M.copy = copy

-- ── sizes ──────────────────────────────────────────────────────────────

-- Merges one axis of the size claim with the preset's. `false` removes a limit (`max` only):
-- the registry drops a YAML null, so a claim cannot say `max: null`.
local function merge_axis(preset, given, path, bad)
    local out = { min = preset.min, preferred = preset.preferred, max = preset.max }
    if given == nil then
        return out
    end
    if not is_table(given) then
        bad(path, "must be an object with min, preferred and max")
        return out
    end
    for _, key in ipairs(sorted_keys(given)) do
        local v = given[key]
        if key ~= "min" and key ~= "preferred" and key ~= "max" then
            bad(path .. "." .. tostring(key), "unknown key (use min, preferred or max)")
        elseif v == false and key == "max" then
            out.max = nil
        elseif is_number(v) and v > 0 then
            out[key] = v
        else
            bad(path .. "." .. key, "must be a number above 0" .. (key == "max" and " or false (no limit)" or ""))
        end
    end
    if out.min and out.preferred and out.min > out.preferred then
        bad(path .. ".min", "min " .. out.min .. " is above preferred " .. out.preferred)
    end
    if out.preferred and out.max and out.preferred > out.max then
        bad(path .. ".preferred", "preferred " .. out.preferred .. " is above max " .. out.max)
    end
    return out
end

-- The merged size claim, or nil after calling bad(field, reason) for each problem.
function M.merge_size(size, bad)
    if not is_table(size) then
        bad("size", "is required")
        return nil
    end
    local preset = M.PRESETS[size.fit]
    if not preset then
        bad("size.fit", "unknown fit '" .. tostring(size.fit) .. "' (use small, any, wide or full)")
        return nil
    end
    for _, key in ipairs(sorted_keys(size)) do
        if key ~= "fit" and key ~= "width" and key ~= "height" and key ~= "full_width" and key ~= "size_classes" then
            bad("size." .. tostring(key), "unknown key")
        end
    end
    local out = {
        fit = size.fit,
        width = merge_axis(preset.width, size.width, "size.width", bad),
        height = merge_axis(preset.height, size.height, "size.height", bad),
        full_width = preset.full_width,
        size_classes = {},
    }
    if size.full_width ~= nil then
        if type(size.full_width) ~= "boolean" then
            bad("size.full_width", "must be true or false")
        else
            out.full_width = size.full_width
        end
    end
    if size.size_classes ~= nil then
        if not is_table(size.size_classes) then
            bad("size.size_classes", "must be an object")
        else
            for _, name in ipairs(sorted_keys(size.size_classes)) do
                local v = size.size_classes[name]
                if not contains(M.SIZE_CLASSES, name) then
                    bad("size.size_classes." .. tostring(name), "unknown size class (use medium or expanded)")
                elseif not is_number(v) or v <= 0 then
                    bad("size.size_classes." .. name, "must be a number above 0")
                else
                    out.size_classes[name] = v
                end
            end
            local medium, expanded = out.size_classes.medium, out.size_classes.expanded
            if medium and expanded and expanded <= medium then
                bad("size.size_classes.expanded", "must be above medium (" .. medium .. ")")
            end
        end
    end
    return out
end

-- Count UTF-8 characters without depending on the locale or the byte length.
local function length(text)
    local _, characters = text:gsub("[^\128-\191]", "")
    return characters
end

-- Approximate proportional glyph advances in ems for inline fit and word wrapping.
local function text_advance(text)
    local advance = 0
    for glyph in text:gmatch("[%z\1-\127\194-\244][\128-\191]*") do
        if glyph:match("^[ ijlI.,:;!'|]$") then
            advance = advance + 0.27
        elseif glyph:match("^[frt-]$") then
            advance = advance + 0.36
        elseif glyph:match("^[mMwW]$") then
            advance = advance + 0.88
        elseif glyph:match("^[A-Z]$") then
            advance = advance + 0.7
        else
            advance = advance + (#glyph > 1 and 1 or 0.57)
        end
    end
    return advance
end

local function lines(text, width, glyph_width)
    return math.max(1, math.ceil(length(text) / math.max(1, math.floor(width / glyph_width))))
end

local function label(options, key)
    local value = options[key]
    return type(value) == "string" and value or ""
end

-- The caption that a KPI must have room for: the longest text of a live claim with its values, or the caption.
local function caption_of(options)
    local longest = label(options, "caption")
    for _, key in ipairs({ "up", "down", "flat" }) do
        local text = is_table(options.claim) and label(options.claim, key) or ""
        local amount = label(options, "prefix") .. "0,000.0 " .. label(options, "unit")
        text = text:gsub("{delta}", "00.0%%"):gsub("{value}", (amount:gsub("%%", "%%%%"))):gsub("{previous}", (amount:gsub("%%", "%%%%")))
        if length(text) > length(longest) then longest = text end
    end
    return longest
end

local function hero_size(options)
    return is_number(options.hero_size) and math.max(32, math.min(112, options.hero_size)) or 112
end

local function hero_limit(board_width)
    if board_width and board_width <= 639 then return 90 end
    if board_width and board_width <= 1023 then return 92 end
    return 112
end

-- The board supplies the hero limit. The tile also scales the value with its own width.
function M.drawn_hero_size(configured, width, board_width)
    return math.min(configured, hero_limit(board_width), width * 0.36)
end

-- Wrap at word boundaries, breaking a single word when it exceeds the line.
local function wrapped_lines(content, capacity)
    capacity = math.max(1, capacity)
    local count, used = 1, 0
    for word in content:gmatch("%S+") do
        local word_width = text_advance(word)
        if used > 0 then
            if used + 0.27 + word_width <= capacity then
                word_width = used + 0.27 + word_width
            else
                count = count + 1
            end
        end
        local extra = math.max(0, math.ceil(word_width / capacity) - 1)
        count, used = count + extra, word_width - extra * capacity
    end
    return count
end

-- The columns of the KPI details (detail-grid.ts). The values are not known here, so only the least widths count.
local function detail_columns(count, width, hero)
    for columns = count, 2, -1 do
        local rest = count % columns
        local least = columns > 2 and 110 or hero and 132 or 80
        if (rest == 0 or columns > 2 and rest == columns - 1) and width >= columns * least + (columns - 1) * 12 then
            return columns
        end
    end
    return 1
end

-- dash-kpi.vue and styles.css.
-- Use the same container widths for the type roles and the detail columns.
local function kpi_height(options, fields, width, drawn_size, themed_hero, phone)
    local hero, support = options.size == "hero", options.size == "support"
    local title, eyebrow, caption = label(options, "label"), label(options, "eyebrow"), caption_of(options)
    local previous = type(fields) == "table" and fields.previous ~= nil
    local details = type(options.details) == "table" and options.details or {}
    local gap = hero and 9 or 4
    -- The data binding is not known here, so a trend counts when the page names it or maps its fields. It has a line of
    -- 12 px text above and below it, 4 px from the line, which is 72 px high at least in a lead card and 48 px in others.
    local trend = label(options, "trend_label") ~= "" or type(fields) == "table" and (fields.trend_x ~= nil or fields.trend_y ~= nil)
    -- The narrow container rule uses 8 px vertical padding and a 24 px plain reading.
    local narrow = width <= 239 and not hero and not support
    local padding = narrow and 16 or 24
    local inset = math.max(1, width - (narrow and 20 or 24))
    -- A wide card has two zones: the number on five twelfths of the width, its details on seven.
    local zones, side = width >= 676 and (#details > 0 or trend), inset
    if zones then inset, side = (inset - 32) * 5 / 12, (inset - 32) * 7 / 12 end
    local number = hero and drawn_size * 1.05
        or support and drawn_size * 1.15 or ((narrow or options.size == "compact") and 24 or 32) * 1.2
    local height = padding + number
    if eyebrow ~= "" then
        height = height + gap + lines(eyebrow, inset, 12 * 0.6) * 16.8
    end
    if title ~= "" then
        -- The report action reserves 28 px in the consumer theme's unpadded hero.
        local title_width = themed_hero and not zones and width - 28 or inset
        -- The label stands 4 px below the small line.
        height = height + (eyebrow ~= "" and 4 or gap) + lines(title, title_width, 14 * 0.6) * 19.6
    end
    -- Beside the number of a hero, the details start no higher than the number.
    local start = hero and height - number or padding
    local detail_font = hero and zones and 28 or math.max(20, math.min(#details > 2 and 24 or 30, side * 0.09375 + 2.25))
    local detail_label = (hero and zones and 13 or 12) * 1.4
    -- A theme sets 30 px below the number. Beside it, the tile chooses the size and 28 px is the most.
    local detail_value_font = themed_hero and not zones and 30 or detail_font
    -- The change, the baseline and the caption of a hero: 16 px at 350 px, 18 px from 560 px on.
    local hero_text = math.max(16, math.min(18, 12.64 + width * 0.0096))
    if previous then
        local baseline = label(options, "baseline_label")
        if baseline == "" then baseline = "Previous" end
        local font = hero and hero_text or 13
        local reading = baseline .. ": 0,000" .. label(options, "prefix") .. label(options, "unit")
        local baseline_width = text_advance(reading) * font
        local delta_height, delta_width = font * 1.4 + 4, font * 4 + 12
        local comparison_height = math.max(delta_height, font * 1.4)
        if baseline_width + delta_width + 8 > inset then
            comparison_height = delta_height + 8 + lines(reading, inset, font * 0.5) * font * 1.4
        end
        height = height + gap + comparison_height
    end
    if caption ~= "" then
        local font = hero and (themed_hero and 24 or hero_text) or 14
        local caption_width = themed_hero and not zones and width or inset
        local caption_lines = hero and wrapped_lines(caption, caption_width / font)
            or lines(caption, caption_width, font * 0.45)
        height = height + gap + caption_lines * font * (hero and 1.4 or 1.5)
    end
    local course = trend and lines(label(options, "trend_label"), side, 12 * 0.6) * 16.8 + 24.8 + (hero and 80 or support and 56 or 52) or 0
    if trend and not zones then height = height + gap + course end
    if #details > 0 then
        local columns = detail_columns(#details, side, hero)
        local column_width = (side - (columns - 1) * 12) / columns
        local row_height, lead = 0, height
        -- With a trend below them, the details of a wide card start at its top.
        height = zones and (trend and padding + 2 or start) or height + gap + 4
        for i, detail in ipairs(details) do
            local name = type(detail) == "table" and label(detail, "label") or ""
            local value_lines = 1
            if phone and type(detail) == "table" then
                local reading = label(detail, "prefix") .. "0,000,000 " .. label(detail, "unit")
                value_lines = wrapped_lines(reading, column_width / detail_value_font)
            end
            local value_height = value_lines * (hero and detail_value_font * 1.2 or 25.2)
            local change_height = type(detail) == "table" and detail.previous ~= nil and 24 or 0
            -- In one column the label, the value and the change share a line. Their common baseline takes 2 px.
            local reading = columns == 1 and math.max(lines(name, column_width * 0.5, 12 * 0.6) * detail_label, value_height, change_height) + 2
                or lines(name, column_width, detail_label / 1.4 * 0.6) * detail_label + 6 + value_height + (change_height > 0 and change_height + 6 or 0)
            row_height = math.max(row_height, reading)
            if i % columns == 0 or i == #details then
                height = height + row_height + (i < #details and 12 or 0)
                row_height = 0
            end
        end
        if zones then height = math.max(lead, height + (trend and 12 + course or 0)) end
    elseif zones then
        height = math.max(height, padding + course)
    end
    return math.ceil(height)
end

-- The text that a reader sees: link targets, comments and tags are gone. With `breaks`, a <br> is a line break of its own.
local function visible_text(text, breaks)
    if breaks then text = text:gsub("<[bB][rR]%s*/?>", "\n") end
    return (text:gsub("!?%[([^%]]*)%]%b()", "%1")
        :gsub("<!--.-%-%->", "")
        :gsub("</?%a[%w:-]*%s[^>]*>", "")
        :gsub("</?%a[%w:-]*/?>", "")
        :sub(1, 4096))
end

-- A line that starts a Markdown block. The tile (frontend lib/text.ts, BLOCK_START and TABLE_RULE) uses the same list. Where
-- the two differ, this one is looser, so that a text is a statement here whenever it is one there.
local function starts_block(line)
    local body = line:gsub("^ ? ? ?", "")
    -- A mark, then a space or the end of the line.
    local function marked(mark, most)
        local run, rest = body:match("^(" .. mark .. "+)(.*)$")
        return run ~= nil and #run <= most and (rest == "" or rest:find("^%s") ~= nil)
    end
    if marked("#", 6) or marked("[-*+]", 1) then return true end
    local digits, after = body:match("^(%d+)[.)](.*)$")
    if digits and #digits <= 9 and (after == "" or after:find("^%s")) then return true end
    if body:find("^>") or body:find("^```") or body:find("^~~~") or body:find("^|") or body:find("^<[%a/!?]") then return true end
    if body:find("^=+[ \t]*$") or body:find("^%-+[ \t]*$") then return true end
    local marks = body:gsub("[ \t]", "")
    if #marks >= 3 and marks:find("^[-*_]+$") then return true end
    -- The separator line of a table.
    return body:find("^[%s|:%-]+$") ~= nil and body:find("|", 1, true) ~= nil and body:find("-", 1, true) ~= nil
end

-- One short paragraph without Markdown blocks: the tile draws it larger, as the statement of the page (text.ts isStatement).
local function is_statement(text)
    local body = text:gsub("^[ \t\r\n]*\n", ""):gsub("%s+$", "")
    if body == "" or length(body) > 220 or body:find("\n[ \t]*\r?\n") then return false end
    if body:find("^    ") or body:find("^\t") then return false end
    for line in (body .. "\n"):gmatch("([^\n]*)\n") do
        if starts_block(line) then return false end
    end
    return true
end

-- The statement is 1.5 times the body size of 13 px. The scale follows the width of the tile (styles.css).
local function statement_font(width)
    local scale = width < 240 and 1.3 or width >= 720 and 1.85 or width >= 480 and 1.7 or 1.5
    return 13 * scale
end

-- A label has one line of 21 px at 14 px (more when it wraps) and 12 px of padding above it.
local function label_height(title, width)
    if title:find("%S") == nil then return 0 end
    return 12 + 21 * wrapped_lines(title, math.max(1, width - 24) / 14)
end

-- The height of a labelled statement of `lines` lines: the label, 0.5 rem, the lines at 1.4 and 12 px at the bottom.
-- The glyph estimate of wrapped_lines is not shortened here: it is at most a line too long (checked against Chromium).
local function statement_height(title, lines, font, width)
    return label_height(title, width) + 8 + lines * font * 1.4 + 12
end

-- Estimate visible Markdown with proportional text and collapsed block margins. A labelled text also has room for its label,
-- and a labelled statement is drawn larger. Without a known text a label keeps room for a statement of two lines.
local function text_height(text, width, title)
    title = title or ""
    if type(text) ~= "string" then
        return title ~= "" and math.ceil(statement_height(title, 2, statement_font(width), width)) or 0
    end
    -- The tile judges the text with its tags, so the claim does the same.
    local source = text:sub(1, 4096):gsub("^[ \t\r\n]*\n", ""):gsub("%s+$", "")
    local statement = title ~= "" and is_statement(source)
    text = visible_text(text)
    if not text:find("%S") then return title ~= "" and math.ceil(label_height(title, width) + 12) or 0 end
    if statement then
        -- A line that the author breaks stays a line: the renderer breaks at a newline and at <br>, and the plain text
        -- keeps newlines. Every source line wraps on its own.
        local font = statement_font(width)
        local capacity = math.min(width - 24, font * 32) / font
        local lines = 0
        for line in (visible_text(source, true) .. "\n"):gmatch("([^\n]*)\n") do
            local words = line:gsub("%s+", " "):gsub("^ ", ""):gsub(" $", "")
            lines = lines + (words == "" and 1 or wrapped_lines(words, capacity))
        end
        return math.ceil(statement_height(title, lines, font, width))
    end
    local headings = { 28, 21, 16.38, 14, 11.62, 10.5 }
    local margins = { 0.67, 0.83, 1, 1.33, 1.67, 2.33 }
    local height, paragraph, previous_margin = 0, "", 0
    local function block(content, font, margin)
        content = content:gsub("(%*+)(.-)%1", "%2")
            :gsub("(_+)(.-)%1", "%2")
        if not content:find("%S") then return end
        -- The theme uses larger text and removes the tile inset. Also allow
        -- for the default renderer's smaller text inside its 12 px side padding.
        local capacity = math.min(width / font, (width - 24) / (font * 13 / 14))
        -- The shared glyph estimate runs wide on Markdown prose at body size.
        local count = wrapped_lines(content, font == 14 and capacity * 1.06 or capacity)
        height = height + math.max(previous_margin, margin) + count * font * 1.5
        previous_margin = margin
    end
    local function flush()
        if paragraph ~= "" then
            block(paragraph, 14, 14)
            paragraph = ""
        end
    end
    for line in (text .. "\n"):gmatch("([^\n]*)\n") do
        local marks, title = line:match("^%s*(#+)%s+(.+)")
        local font = marks and headings[#marks]
        if font then
            flush()
            block(title, font, font * (margins[#marks] or 1))
        elseif not line:find("%S") then
            flush()
        elseif paragraph == "" then
            paragraph = line
        else
            paragraph = paragraph .. " " .. line
        end
    end
    flush()
    -- The label brings its row and the inset above it; the first block margin of the text stays.
    return math.ceil(height + previous_margin + (title ~= "" and label_height(title, width) or 0))
end

-- Match the stats grid's explicit container breakpoints and automatic column sizing.
local function stats_height(options, width)
    local inset = math.max(1, width - 24)
    if options.layout == "list" then
        -- The rows of a table: the label takes half of the row or more, and 12 px stand below the last one.
        local title = label(options, "label")
        local height = 12 + (title ~= "" and 20 + 21 * wrapped_lines(title, inset / 15) or 0)
        for _, item in ipairs(options.items) do
            item = is_table(item) and item or {}
            height = height + 17 + 21 * math.max(1, wrapped_lines(label(item, "label"), inset / 2 / 14))
            -- In a narrow card the change goes to a line of its own.
            if width < 240 and label(item, "previous") ~= "" then height = height + 25 end
        end
        return height
    end
    local columns = options.columns
    if is_number(columns) and columns >= 1 then
        columns = math.floor(columns)
        if width < 480 then columns = math.min(columns, 2)
        elseif width < 956 then columns = math.min(columns, 4) end
    else
        columns = math.min(#options.items, math.max(1, math.floor((inset + 16) / 144)))
    end
    local cell = math.max(1, (inset - (columns - 1) * 16) / columns)
    local height, row = width >= 1200 and 26 or 24, 0
    for i, item in ipairs(options.items) do
        item = is_table(item) and item or {}
        local name = label(item, "label")
        local unit = label(item, "unit")
        -- A spelled-out unit can accompany a large grouped reading in a narrow cell.
        local digits = width < 480 and length(unit) >= 4 and "0,000,000,000 " or "0,000"
        local value = label(item, "prefix") .. digits .. unit
        -- The shared glyph estimate runs wide for the stats label face.
        local label_lines = name ~= "" and wrapped_lines(name, cell / 12 * 1.05) or 0
        local value_lines = wrapped_lines(value, cell / 21)
        row = math.max(row, label_lines * 16.8 + 6 + value_lines * 31.5)
        if i % columns == 0 or i == #options.items then
            height = height + row + (i < #options.items and 16 or 0)
            row = 0
        end
    end
    return math.ceil(height)
end

local function round_chart(tile, kind)
    return (tile == "chart" and kind == "doughnut")
        or (tile == "chart.echarts" and (kind == "doughnut" or kind == "ring"))
end

-- The rule of the text tile for the statement of the page (frontend lib/text.ts, isStatement).
M.is_statement = is_statement

function M.base_size(descriptor, options)
    options = is_table(options) and options or {}
    local variants = descriptor.size_variants or {}
    local selected = variants[options.size]
    if descriptor.tile == "kpi" and not selected and (options.caption or options.claim or options.details or options.baseline_label) then
        selected = variants.default
    end
    local size = copy(selected or descriptor.size)
    if round_chart(descriptor.tile, options.kind) then
        -- Narrow plots cap at 160 or 200 px. Keep height for the legend and readings.
        size.width.preferred = 320
    end
    return size
end

-- Unknown readings keep the published preset. The optional width is inside the frame.
function M.size_for(descriptor, options, fields, text, width, board_width)
    options = is_table(options) and options or {}
    local size = M.base_size(descriptor, options)
    local height = 0
    if width and width < 280 and round_chart(descriptor.tile, options.kind) then
        -- The narrower plot saves 40 px while preserving room for readings.
        size.height.min = size.height.min - 40
        size.height.preferred = size.height.preferred - 40
    end
    if round_chart(descriptor.tile, options.kind)
        and (options.kind == "ring" or options.size == "values" or label(options, "caption") ~= "") then
        local reading_width = math.max(1, (width or 240) - 24)
        local reading = options.kind == "ring"
            and ("0,000 " .. label(options, "value_label") .. " / 0,000 " .. label(options, "total_label"))
            or label(options, "caption")
        local reading_height = 8 + wrapped_lines(reading, reading_width / 14) * 21
        -- The full claim already has room for one line. Keep that line when
        -- the narrow plot reduces the claim, and allow for any wrapped lines.
        local included = width and width < 280 and 0 or 29
        local extra = math.max(0, reading_height - included)
        size.height.min = size.height.min + extra
        size.height.preferred = size.height.preferred + extra
    end
    if descriptor.tile == "kpi" then
        local drawn_size
        if options.size == "hero" then
            local configured = hero_size(options)
            drawn_size = width and M.drawn_hero_size(configured, width, board_width) or configured
        elseif options.size == "support" then
            -- The consumer theme uses the full 48 px even in a narrow slot.
            drawn_size = width and not board_width and math.max(32, math.min(48, width * 0.15)) or 48
        end
        local measured_width = width or size.width.min
        height = kpi_height(options, fields, measured_width, drawn_size)
        if board_width and options.size ~= "hero" and is_table(fields) and fields.previous
            and (options.details or options.caption or options.claim) then
            -- Themed comparison badges and detail line boxes round up independently.
            height = height + 4
        end
        if width and board_width and options.size == "hero" then
            -- The consumer theme uses a 44cqi value and a 24 px caption.
            -- It removes horizontal padding on the hero, including around the title.
            local cap = math.min(hero_size(options), hero_limit(board_width), width * 0.44)
            height = math.max(height, kpi_height(options, fields, width, cap, true, board_width <= 639))
        end
    elseif descriptor.tile == "text" then
        height = text_height(text, width or (type(text) == "string" and size.width.min or size.width.preferred), label(options, "label"):match("^%s*(.-)%s*$"))
    elseif descriptor.tile == "stats" and width and is_table(options.items) and #options.items > 0 then
        height = stats_height(options, width)
    end
    if width and (descriptor.tile == "kpi" or descriptor.tile == "stats" and height > 0) then
        size.height.min = height
    else
        size.height.min = math.max(size.height.min, height)
    end
    size.height.preferred = math.max(size.height.preferred, size.height.min)
    if size.height.max then size.height.max = math.max(size.height.max, size.height.preferred) end
    return size
end

-- Match the table capture fit limit and allow for cell wrapping on narrow slots.
function M.table_height(options, fields, sample, width)
    if not is_table(sample) or not is_table(sample.rows) or not is_table(sample.fields) then return nil end
    options = options or {}
    width = width or 320
    local selected, columns = fields and fields.columns, {}
    local function chosen(name)
        return not selected or selected == name or (type(selected) == "table" and contains(selected, name))
    end
    -- A narrow tile shows options.narrow_columns and a button for the others (lib/table.ts narrowColumns).
    local toggle = false
    if width < 480 and is_table(options.narrow_columns) then
        local kept, all = 0, 0
        for _, field in ipairs(sample.fields) do
            if chosen(field.name) then
                all = all + 1
                if contains(options.narrow_columns, field.name) then kept = kept + 1 end
            end
        end
        toggle = kept > 0 and kept < all and all * 128 > width
    end
    for i, field in ipairs(sample.fields) do
        if chosen(field.name) and (not toggle or contains(options.narrow_columns, field.name)) then
            local format = (options.column_formats or {})[field.name]
            columns[#columns + 1] = {
                index = i, title = field.name:gsub("_", " "), status = format and format.format == "status",
                format = format and format.format or (field.type == "time" and "datetime" or field.type),
                compact = format and format.style == "compact",
                money = format and format.currency ~= nil,
                narrow = 0, wide = 0, least = 0,
            }
            local column = columns[#columns]
            -- Numbers, dates, chips and yes-or-no values stand on one line (lib/table.ts columnRoom).
            column.line = column.status or column.format == "date" or column.format == "datetime"
                or field.type == "number" or field.type == "decimal" or field.type == "boolean"
        end
    end
    local count = math.min(50, #sample.rows)
    local narrow = width < 480
    local padding = width < 240 and 16 or 24
    local cell_width = math.max(128, width / math.max(1, #columns)) - padding
    local sideways = false
    local available = width - #columns * padding
    local min_total, span_total = 0, 0
    -- The widths of the columns in a narrow tile, in ems: each gets its least width, and the text columns share the rest.
    local function share_narrow()
        local room = available / 14
        local least, span = 0, 0
        for _, column in ipairs(columns) do
            least = least + column.least
            if not column.line then span = span + math.max(0, column.wide - column.least) end
        end
        local missing = (least - room) * 14
        if missing > 0 and missing <= 48 then
            -- The tile moves the columns together: 6 px in place of 12 between them, and a shorter line for the text.
            room = room + (#columns - 1) * 12 / 14
            least = 0
            for _, column in ipairs(columns) do
                column.least = math.min(column.least, column.line and math.max(column.word, column.value) or 5.7)
                least = least + column.least
            end
            span = 0
            for _, column in ipairs(columns) do
                if not column.line then span = span + math.max(0, column.wide - column.least) end
            end
        end
        sideways = (least - room) * 14 > 8
        local share = span > 0 and math.min(1, math.max(0, (room - least) / span)) or 0
        for _, column in ipairs(columns) do
            column.capacity = column.least + (column.line and 0 or math.max(0, column.wide - column.least) * share)
        end
    end
    local function cell(row, column)
        local value = row and row[column.index]
        local datetime = column.format == "datetime"
        if type(value) == "string" and (datetime or column.format == "date")
            and (column.compact or (narrow and cell_width < (datetime and 152 or 80))) then
            local year = value:match("^(%d%d%d%d)%-%d%d%-%d%d")
            if year then
                local time = value:match("[T ](%d%d:%d%d)")
                -- Allow a localized month and the year even when the renderer omits it.
                if datetime and time then return "Sept 00 " .. year .. " " .. time end
                if not datetime then return "Sept 00 " .. year end
            end
        end
        if type(value) == "number" then
            local digits, rest = tostring(value):match("^(-?%d+)(.*)$")
            if digits then
                return digits:reverse():gsub("(%d%d%d)(%d)", "%1,%2"):reverse() .. rest
            end
        end
        return type(value) == "string" and value or type(value) == "boolean" and tostring(value) or ""
    end
    for _, column in ipairs(columns) do
        local function measure(text)
            column.wide = math.max(column.wide, text_advance(text))
            for word in text:gmatch("%S+") do
                column.narrow = math.max(column.narrow, text_advance(word))
            end
        end
        measure(column.title)
        local title_words = column.narrow
        for i = 1, count do
            local text = cell(sample.rows[i], column)
            column.value = math.max(column.value or 0, text_advance(text))
            measure(text)
        end
        column.word, column.value = title_words, column.value or 0
        if column.line then
            -- A chip has a dot, a gap and padding beside its text, and it ends in an ellipsis after 16 characters.
            if column.status then column.value = math.min(column.value, 16 * 0.57) + 26 / 14 end
            if column.money then column.value = column.value + 0.57 end
            local letters = length(column.title)
            column.least = math.max(column.value, title_words,
                letters <= 10 and text_advance(column.title) or math.max(10, math.ceil(letters / 2) + 2) * 0.57)
        else
            column.least = math.max(title_words, math.min(16 * 0.57, column.narrow), math.min(14 * 0.57, column.value))
        end
        min_total = min_total + column.narrow
        span_total = span_total + column.wide - column.narrow
    end
    if narrow then share_narrow() end
    local blend = span_total > 0 and math.min(1, math.max(0, (available / 14 - min_total) / span_total)) or 0
    local header, row_heights = 38, {}
    for _, column in ipairs(columns) do
        local capacity = column.capacity or column.narrow + (column.wide - column.narrow) * blend
        local function lines(text)
            return wrapped_lines(text, math.max(1, capacity + 0.01))
        end
        header = math.max(header, 17 + 21 * lines(column.title))
        for i = 1, count do
            local text = cell(sample.rows[i], column)
            -- A compact date stays on one line (white-space: nowrap) at any width.
            local one_line = narrow and column.line
                or (column.format == "date" or column.format == "datetime") and text:match("^Sept 00 ") ~= nil
            local height = (column.status and 21 or 17) + 21 * (one_line and 1 or lines(text))
            row_heights[i] = math.max(row_heights[i] or 38, height)
        end
    end
    local caption = label(options, "label")
    local height = header + (caption ~= "" and 20 + 21 * wrapped_lines(caption, math.max(1, ((width or 320) - 24) / 15)) or 0)
    if toggle then height = height + (caption ~= "" and 28 or 44) end
    for i = 1, math.max(1, count) do height = height + (row_heights[i] or 38) end
    -- The horizontal cue and native scrollbar share the tile's height. 12 px stand below the last row.
    return height + 12 + (sideways and 38 or 0)
end

-- Resolve the value exactly as the built-in tile maps its main input. Preview
-- samples, when supplied by the caller, are keyed by the page's data reference.
function M.sample_data(tile, data, previews)
    local ref = is_table(tile.data) and tile.data.main
    local point = is_table(data) and data[ref]
    if not is_table(point) then return nil end
    local sample = is_table(previews) and previews[ref] or nil
    if sample == nil and point.ref == "kickside.dashboards.agent:note" then
        sample = point.args
    elseif sample == nil and type(point.ref) == "string" and point.mapper == nil then
        local entry = registry.get(point.ref)
        local meta = entry and entry.meta
        local example = is_table(meta) and meta.type == "kickside.dashboards.point" and meta.example
        sample = is_table(example) and example.data
    end
    return sample
end

function M.sample(tile, data, slot, previews)
    local sample = M.sample_data(tile, data, previews)
    if not is_table(sample) then return nil end
    local fields = is_table(tile.fields) and tile.fields or {}
    local field = fields[slot] or slot
    if is_table(field) then field = field[1] end
    if type(field) ~= "string" then return nil end
    if sample.schema ~= M.FRAME then return sample[field] end
    local row = is_table(sample.rows) and sample.rows[1]
    if not is_table(row) then return nil end
    for i, column in ipairs(is_table(sample.fields) and sample.fields or {}) do
        if is_table(column) and column.name == field then return row[i] end
    end
end

-- Count grouped digits and separators without converting decimal strings to floats.
function M.hero_figure(options, value)
    if not is_table(options) or options.size ~= "hero" then return nil end
    if not is_number(value) and type(value) ~= "string" then return nil end
    local number = tostring(value)
    local sign, whole, fraction = number:match("^(-?)(%d+)(%.?%d*)$")
    if not whole then
        local mantissa, exponent = number:match("^(.-)[eE]([+-]?%d+)$")
        if not is_number(value) or not mantissa then return nil end
        sign, whole, fraction = mantissa:match("^(-?)(%d+)(%.?%d*)$")
        if not whole then return nil end
        local shift = #whole + (tonumber(exponent) or 0)
        local digits = whole .. fraction:sub(2)
        local decimals = math.max(0, #digits - shift)
        whole, fraction = string.rep("1", math.max(1, shift)), decimals > 0 and "." .. string.rep("0", decimals) or ""
    end
    whole = whole:gsub("^0+(%d)", "%1")
    -- The number style of the tile (frontend: number-style.ts).
    local style_em = type(options.currency) == "string" and 0.645 or 0
    local decimals = is_number(options.decimals) and options.decimals or nil
    if options.format == "compact" and #whole >= 5 then
        -- Three digits, a point and a letter: 2.88M. Fixed decimals stand after the point: 2.9M.
        local kept = (#whole - 1) % 3 + 1
        local places = decimals or 3 - kept
        whole, fraction = string.rep("1", kept), places > 0 and "." .. string.rep("0", places) or ""
        style_em = style_em + 0.8
    elseif options.format == "compact" and #whole == 4 and not decimals then
        fraction = ""
    elseif options.format == "percent" then
        whole, fraction, style_em = (tostring(math.floor(math.abs(tonumber(number) or 0) * 100 + 0.5))), decimals == 0 and "" or "." .. string.rep("0", decimals or 1), style_em + 0.9
    elseif decimals then
        fraction = decimals > 0 and "." .. string.rep("0", decimals) or ""
    elseif #fraction > 1 then
        fraction = fraction:sub(1, 3)
    end
    -- Google Fonts Quicksand and Figtree variable TTFs at weight 600.
    -- The widest digit advances are 608/1000 and 645/1000 em, including tabular alternates.
    local digits = #whole + math.max(0, #fraction - 1)
    local separators = math.floor((#whole - 1) / 3) + (#fraction > 0 and 1 or 0)
    local affixes = length(label(options, "unit")) + length(label(options, "prefix"))
    -- A positive sign is a separate span. Like wrapped_figure, check the numeric span,
    -- allowing space for reduced-size affixes. A minus belongs to the numeric span.
    local em = digits * 0.645 + separators * 0.248 + (sign == "-" and 0.394 or 0)
        + affixes * 0.803 * 0.48 + style_em
    return em * 1.08, hero_size(options)
end

-- The one line of the catalogue that tells an agent about a tile's size (tile contract section 5.8).
function M.size_line(descriptor)
    local size = descriptor.size
    local first = tostring(descriptor.description or ""):match("^(.-[%.%!%?])%s") or tostring(descriptor.description or "")
    first = first:gsub("%s+$", "")
    local line = descriptor.tile .. " (" .. size.fit .. "): " .. first
    if first ~= "" and not first:match("[%.%!%?]$") then
        line = line .. "."
    end
    line = line .. " Prefers " .. size.width.preferred .. " \xC3\x97 " .. size.height.preferred .. " px."
    if size.full_width then
        line = line .. " Always alone on its row."
    else
        line = line .. " Shares a row from " .. size.width.min .. " px."
    end
    return line
end

-- ── shapes and slots ───────────────────────────────────────────────────

-- The accepted shapes of an input, always as a list.
function M.shape_list(input)
    if type(input.shape) == "table" then
        return input.shape
    end
    return { input.shape }
end

-- True when a page must give the input a data point. An input of the shape none takes no data.
function M.needs_data(input)
    return input.required ~= false and M.shape_list(input)[1] ~= "none"
end

function M.is_frame_shape(name)
    return FRAME_SHAPES[name] == true
end

-- The slots of a claim that read one input, as a list of { name, rule } in name order.
function M.slots_of(descriptor, input_name)
    local out = {}
    for _, name in ipairs(sorted_keys(descriptor.fields or {})) do
        local rule = descriptor.fields[name]
        if rule.input == input_name then
            out[#out + 1] = { name = name, rule = rule }
        end
    end
    return out
end

local function type_ok(rule, field)
    if rule.types == nil or #rule.types == 0 then
        return true
    end
    -- An empty cell has no type. The tile shows it as missing, so it fits a slot of any type.
    if field.empty then
        return true
    end
    if field.loose then
        -- A record value has a Lua type only: a string may be any text-like frame type.
        if field.type == "string" then
            return contains(rule.types, "string") or contains(rule.types, "date")
                or contains(rule.types, "time") or contains(rule.types, "decimal")
        end
        return contains(rule.types, field.type)
    end
    return contains(rule.types, field.type)
end

-- Checks the slots that read one input against a field lookup: lookup(name) gives
-- { type, role, loose } or nil. `mapping` is the page's `fields` of the tile.
-- Returns true, or nil plus { slot, field, reason }.
function M.check_slots(descriptor, input_name, mapping, lookup, options)
    mapping = is_table(mapping) and mapping or {}
    for _, item in ipairs(M.slots_of(descriptor, input_name)) do
        local slot, rule = item.name, item.rule
        local required = rule.required
        local active = true
        if descriptor.tile == "chart.echarts" then
            local ring = is_table(options) and options.kind == "ring"
            if slot == "value" or slot == "total" then
                active, required = ring, ring
            elseif slot == "x" and ring then
                active, required = options.tones ~= nil and mapping.x ~= nil, false
            elseif slot == "x" or slot == "y" then
                active, required = not ring, not ring
            elseif slot == "series" then
                active = not ring
            end
        end
        local given = mapping[slot]
        local names
        if not active then
            names = {}
        elseif given ~= nil then
            names = type(given) == "table" and given or { given }
            if #names == 0 then
                return nil, { slot = slot, field = slot, reason = "slot '" .. slot .. "' maps to no field" }
            end
            if not rule.multiple and #names > 1 then
                return nil, { slot = slot, field = names[1], reason = "slot '" .. slot .. "' takes one field, not a list" }
            end
        -- KPI comparison is opt-in; an unrelated data field named previous stays unused.
        elseif not (descriptor.tile == "kpi" and slot == "previous") and lookup(slot) then
            names = { slot }
        elseif required then
            return nil, { slot = slot, field = slot, reason = "slot '" .. slot .. "' is not mapped and the data has no field of that name" }
        end
        for _, name in ipairs(names or {}) do
            local f = lookup(name)
            if not f then
                return nil, { slot = slot, field = name, reason = "the data has no field '" .. tostring(name) .. "' for slot '" .. slot .. "'" }
            end
            if not type_ok(rule, f) then
                return nil, { slot = slot, field = name, reason = "field '" .. tostring(name) .. "' has type " .. tostring(f.type)
                    .. ", slot '" .. slot .. "' takes " .. table.concat(rule.types, ", ") }
            end
            if rule.role and f.role and f.role ~= rule.role then
                return nil, { slot = slot, field = name, reason = "field '" .. tostring(name) .. "' is a " .. tostring(f.role)
                    .. ", slot '" .. slot .. "' takes a " .. rule.role }
            end
        end
    end
    return true
end

-- A field lookup over the `fields` list of a frame or of a declared output.
function M.frame_lookup(fields)
    local by_name = {}
    for _, f in ipairs(is_table(fields) and fields or {}) do
        if is_table(f) and type(f.name) == "string" then
            by_name[f.name] = { type = f.type, role = f.role }
        end
    end
    return function(name)
        return by_name[name]
    end
end

-- The marker of an empty cell: a table with exactly one key, "$null", set to true (data point contract
-- section 5.1). Written out here because a claim check needs no more than this. The scan does not
-- depend on the order in which `pairs` returns the keys (src/frame.lua does the same).
local function is_empty_cell(v)
    if type(v) ~= "table" or v["$null"] ~= true then
        return false
    end
    for k in pairs(v) do
        if k ~= "$null" then
            return false
        end
    end
    return true
end

-- A field lookup over a record's values. A value of false is a value; only a missing key is absent.
-- An empty cell (the marker) is a field with no type: it fits any slot.
function M.record_lookup(record)
    return function(name)
        if type(name) ~= "string" then
            return nil
        end
        local v = record[name]
        if v == nil then
            return nil
        end
        if is_empty_cell(v) then
            return { empty = true, loose = true }
        end
        return { type = type(v), loose = true }
    end
end

-- The failing path (a JSON pointer such as "/a/b") of the error that json.validate_string returns.
-- Wippy 0.3.68a gives an error object with details().errors[1].instance_path; the text of the error
-- is "validation failed: /a/b: type: ...". Wippy 0.3.57a gave the text "/a/b/type: ..." with no
-- structured details. The structured field is read first; the text is the fallback for a plain string
-- and for a runtime that has no details.
function M.error_path(err)
    if err == nil then
        return nil
    end
    local kind = type(err)
    if kind == "userdata" or kind == "table" then
        local ok, details = pcall(function()
            return err:details()
        end)
        local first = ok and is_table(details) and is_table(details.errors) and details.errors[1] or nil
        if is_table(first) and type(first.instance_path) == "string" then
            -- The root of the data is "" or "/": that is no field, so the caller names the input.
            -- Any other pointer is returned unchanged, also one with a space in a property name.
            local path = first.instance_path
            if path == "" or path == "/" then
                return nil
            end
            return path
        end
    end
    local text = tostring(err):gsub("^validation failed:%s*", "")
    return text:match("^(/[^:%s]*)")
end

-- Checks the data of one input (a frame, a record or schema data) against the slots that read
-- it and, for schema data, against the input's schema. Returns true, or nil plus
-- { slot?, field?, input, reason }.
-- no_rows: true for the empty answer that the engine makes itself (data point contract section 4.1.2). It has
-- the declared fields and no row, so a rule about the values of a row does not apply to it.
function M.check_input_data(descriptor, input_name, data, mapping, options, no_rows)
    local input = descriptor.inputs[input_name]
    if not input then
        return true
    end
    local shapes = M.shape_list(input)
    if contains(shapes, "none") then
        return true
    end
    if contains(shapes, "schema") then
        local ok, why, verr = shape.validates(input.schema, data)
        if not ok then
            local text = verr ~= nil and tostring(verr) or ""
            local path = M.error_path(verr)
            return nil, { input = input_name, field = path or input_name, reason = "the data does not match the input schema"
                .. (why == "schema" and text ~= "" and (": " .. text) or "") }
        end
        return true
    end
    local lookup
    if is_table(data) and data.schema == M.FRAME then
        lookup = M.frame_lookup(data.fields)
    elseif is_table(data) then
        lookup = M.record_lookup(data)
    else
        return nil, { input = input_name, field = input_name, reason = "the data is not a frame or a record" }
    end
    local ok, err = M.check_slots(descriptor, input_name, mapping, lookup, options)
    if not ok then
        err.input = input_name
        return nil, err
    end
    if descriptor.tile == "chart.echarts" and is_table(options) and options.kind == "ring" and not no_rows then
        mapping = is_table(mapping) and mapping or {}
        local indices = {}
        for i, field in ipairs(data.fields or {}) do indices[field.name] = i end
        local row = is_table(data.rows) and #data.rows == 1 and data.rows[1] or {}
        local function measure(slot)
            local name = mapping[slot] or slot
            if is_table(name) and #name == 1 then name = name[1] end
            local cell = row[indices[name] or 0]
            if type(cell) ~= "number" and type(cell) ~= "string" then return nil end
            if type(cell) == "string" and not cell:match("^[+-]?%d+$") and not cell:match("^[+-]?%d+%.%d+$") then return nil end
            local value = tonumber(cell)
            if not value or value ~= value or value == math.huge or value == -math.huge then return nil end
            return value
        end
        local value, total = measure("value"), measure("total")
        if value == nil or total == nil or total <= 0 or value < 0 or value > total then
            return nil, { input = input_name, field = "value", reason = "A ring requires one row with total > 0 and value between 0 and total." }
        end
    end
    return true
end

-- True when data is acceptable for the input's shape (the example check of a claim).
local function example_ok(input, data)
    for _, name in ipairs(M.shape_list(input)) do
        if FRAME_SHAPES[name] or name == "record" then
            local state = shape.check({ shape = name }, data)
            if state then
                return true
            end
        elseif name == "schema" then
            if shape.validates(input.schema, data) then
                return true
            end
        end
    end
    return false
end

-- ── one claim ──────────────────────────────────────────────────────────

local function version_parts(text)
    if type(text) ~= "string" then
        return nil
    end
    local major, minor, patch = text:match("^(%d+)%.(%d+)%.(%d+)$")
    if not major then
        return nil
    end
    return tonumber(major), tonumber(minor), tonumber(patch)
end
M.version_parts = version_parts

local function check_schema_table(value)
    return is_table(value) and next(value) ~= nil
end

-- The optional CSS API of a component (meta.css): { parts = { name = purpose }, properties = { --name = purpose } }.
-- A purpose is a short text, or an empty string when the name says it all. Returns the checked copy, or nil
-- when the entry has no block or the block is not valid. Each problem goes to warn(field, reason): a block that
-- is not valid never rejects the tile, it only leaves its css out (the registry gives an empty list and an empty
-- map as the same empty table, so an empty `parts` or `properties` is not valid: leave the key out).
local CSS_LIMITS = {
    parts = { max = 120, label = "part name (lower case letters, digits and hyphens, starting with a letter, at most 40 characters)" },
    properties = { max = 160, label = "custom property name (starts with --; letters, digits, _ and -)" },
}
-- A block names at most this many parts and this many properties, and a part name has at most this many characters.
local CSS_MAX_ENTRIES = 32
local CSS_MAX_PART_NAME = 40

-- The number of characters in UTF-8 text, or nil when the bytes are not valid UTF-8. It does not
-- use the utf8 library, which older Wippy runtimes (for example 0.3.57a) do not provide.
local function utf8_chars(s)
    local count, i, n = 0, 1, #s
    while i <= n do
        local b = s:byte(i)
        local extra
        if b < 0x80 then extra = 0
        elseif b >= 0xC2 and b <= 0xDF then extra = 1
        elseif b >= 0xE0 and b <= 0xEF then extra = 2
        elseif b >= 0xF0 and b <= 0xF4 then extra = 3
        else return nil end
        if i + extra > n then return nil end
        for j = i + 1, i + extra do
            local c = s:byte(j)
            if c < 0x80 or c > 0xBF then return nil end
        end
        local second = s:byte(i + 1)
        -- No overlong three- or four-byte forms, no UTF-16 surrogates, nothing above U+10FFFF.
        if (b == 0xE0 and second < 0xA0) or (b == 0xED and second > 0x9F)
            or (b == 0xF0 and second < 0x90) or (b == 0xF4 and second > 0x8F) then
            return nil
        end
        count = count + 1
        i = i + extra + 1
    end
    return count
end

local function css_name_ok(kind, name)
    if type(name) ~= "string" then
        return false
    end
    if kind == "parts" then
        return #name <= CSS_MAX_PART_NAME and name:match("^[a-z][a-z0-9%-]*$") ~= nil
    end
    return name:match("^%-%-[A-Za-z0-9_%-]+$") ~= nil
end

local function read_css(css, warn)
    if css == nil then
        return nil
    end
    if not is_table(css) then
        warn("css.block", "must be an object with parts and properties")
        return nil
    end
    local ok = true
    local function problem(field, reason)
        ok = false
        warn(field, reason)
    end
    for _, key in ipairs(sorted_keys(css)) do
        if key ~= "parts" and key ~= "properties" then
            local name = tostring(key)
            problem("css." .. (name ~= "" and name or "unknown"), "unknown key (css holds parts and properties)")
        end
    end
    local out = {}
    for _, kind in ipairs({ "parts", "properties" }) do
        local given = css[kind]
        if given ~= nil then
            local where = "css." .. kind
            local limits = CSS_LIMITS[kind]
            if not is_table(given) or #given > 0 then
                problem(where, "must be a map of names to purposes")
            elseif next(given) == nil then
                problem(where, "is empty: declare at least one entry, or leave the key out")
            elseif #sorted_keys(given) > CSS_MAX_ENTRIES then
                problem(where, "has more than " .. CSS_MAX_ENTRIES .. " entries")
            else
                local items = {}
                for _, name in ipairs(sorted_keys(given)) do
                    local purpose = given[name]
                    if not css_name_ok(kind, name) then
                        problem(where, "'" .. tostring(name) .. "' is not a valid " .. limits.label)
                    elseif type(purpose) ~= "string" then
                        problem(where .. "." .. name, "the purpose must be a string, or an empty string")
                    else
                        local chars = utf8_chars(purpose)
                        if chars == nil then
                            problem(where .. "." .. name, "the purpose is not valid UTF-8 text")
                        elseif chars > limits.max then
                            problem(where .. "." .. name, "the purpose is longer than " .. limits.max .. " characters")
                        else
                            items[name] = purpose
                        end
                    end
                end
                out[kind] = items
            end
        end
    end
    if not ok then
        return nil
    end
    return out
end

-- Reads one claim (the item of meta.implements) of one component entry. Returns the claim, or
-- nil after calling bad(field, reason, tile) for each problem found. warn(field, reason, tile) reports a
-- problem that leaves the claim in place (the css block).
local function read_claim(entry, item, bad, warn)
    local meta = entry.meta
    local d = item.descriptor
    if not is_table(d) then
        bad("descriptor", "is required")
        return nil
    end
    local tile = d.tile
    local function bad_here(field, reason)
        bad(field, reason, type(tile) == "string" and tile or nil)
    end
    local ok = true
    local function problem(field, reason)
        ok = false
        bad_here(field, reason)
    end

    -- version of the interface
    local imajor = version_parts(item.version)
    if imajor == nil then
        problem("version", "must be a version such as 1.0.0")
    elseif imajor ~= 1 then
        problem("version", "interface version " .. tostring(item.version) .. " is not supported (this engine reads major 1)")
    end

    if type(tile) ~= "string" or not tile:match("^[a-z][a-z0-9_%.]*$") or tile:match("%.%.") or tile:match("%.$") then
        problem("tile", "is required: a name such as chart or example.status_list")
    end
    local major = version_parts(d.tile_version)
    if d.tile_version == nil then
        problem("tile_version", "is required")
    elseif major == nil then
        problem("tile_version", "must be a version such as 1.0.0")
    end
    if type(meta.tag_name) ~= "string" or meta.tag_name == "" then
        problem("tag_name", "the component entry has no tag_name")
    end
    if type(d.title) ~= "string" or d.title == "" then
        problem("title", "is required")
    end
    if type(d.description) ~= "string" or d.description == "" then
        problem("description", "is required")
    elseif #d.description > 300 then
        problem("description", "is longer than 300 characters")
    end

    -- inputs
    local inputs = {}
    if not is_table(d.inputs) or next(d.inputs) == nil then
        problem("inputs", "is required: at least one input (shape none for a tile with no data)")
    else
        for _, name in ipairs(sorted_keys(d.inputs)) do
            local input = d.inputs[name]
            local where = "inputs." .. tostring(name)
            if not util.is_name(name) then
                problem(where, "input names are lower case letters, digits and _")
            elseif not is_table(input) then
                problem(where, "must be an object")
            else
                local shapes = input.shape
                local list = type(shapes) == "table" and shapes or { shapes }
                local shapes_ok = #list > 0 and (type(shapes) ~= "table" or is_array(shapes))
                for _, s in ipairs(list) do
                    if not SHAPES[s] then
                        shapes_ok = false
                        problem(where .. ".shape", "unknown shape '" .. tostring(s) .. "'")
                    end
                end
                if not shapes_ok then
                    if SHAPES[shapes] or type(shapes) == "table" then
                        problem(where .. ".shape", "must be one shape name or a list of them")
                    elseif shapes == nil then
                        problem(where .. ".shape", "is required")
                    end
                else
                    if contains(list, "none") and #list > 1 then
                        problem(where .. ".shape", "none cannot be combined with another shape")
                    end
                    if contains(list, "schema") and not check_schema_table(input.schema) then
                        problem(where .. ".schema", "is required for shape schema")
                    end
                    if input.required ~= nil and type(input.required) ~= "boolean" then
                        problem(where .. ".required", "must be true or false")
                    end
                    inputs[name] = copy(input)
                    inputs[name].required = input.required ~= false
                end
            end
        end
    end

    -- slots
    local fields = {}
    if d.fields ~= nil then
        if not is_table(d.fields) or (next(d.fields) ~= nil and is_array(d.fields)) then
            problem("fields", "must be a map from slot name to its rule")
        else
            local only
            local count = 0
            for name in pairs(inputs) do
                count = count + 1
                only = name
            end
            for _, name in ipairs(sorted_keys(d.fields)) do
                local rule = d.fields[name]
                local where = "fields." .. tostring(name)
                if not util.is_name(name) then
                    problem(where, "slot names are lower case letters, digits and _")
                elseif not is_table(rule) then
                    problem(where, "must be an object")
                else
                    local input = rule.input
                    if input == nil and count == 1 then
                        input = only
                    end
                    if type(input) ~= "string" or inputs[input] == nil then
                        problem(where .. ".input", "must name an input of the claim")
                    elseif contains(M.shape_list(inputs[input]), "none") then
                        problem(where .. ".input", "input '" .. input .. "' has shape none and no data")
                    end
                    if rule.role ~= nil and rule.role ~= "dimension" and rule.role ~= "measure" then
                        problem(where .. ".role", "must be dimension or measure")
                    end
                    if rule.types ~= nil then
                        local types_ok = is_table(rule.types) and is_array(rule.types) and #rule.types > 0
                        for _, t in ipairs(types_ok and rule.types or {}) do
                            types_ok = types_ok and FIELD_TYPES[t] == true
                        end
                        if not types_ok then
                            problem(where .. ".types", "must be a list of frame field types (time, date, number, decimal, string, boolean)")
                        end
                    end
                    if rule.multiple ~= nil and type(rule.multiple) ~= "boolean" then
                        problem(where .. ".multiple", "must be true or false")
                    end
                    if rule.required ~= nil and type(rule.required) ~= "boolean" then
                        problem(where .. ".required", "must be true or false")
                    end
                    fields[name] = {
                        input = input,
                        role = rule.role,
                        types = rule.types and copy(rule.types) or nil,
                        multiple = rule.multiple == true,
                        required = rule.required ~= false,
                    }
                end
            end
        end
    end

    -- options
    if not is_table(d.options_schema) or d.options_schema.type ~= "object" then
        problem("options_schema", "is required: a JSON Schema with type object")
    end

    -- params
    local params = {}
    if d.params ~= nil then
        if not is_table(d.params) or (next(d.params) ~= nil and not is_array(d.params)) then
            problem("params", "must be a list of page parameter names")
        else
            for i, name in ipairs(d.params) do
                if type(name) ~= "string" then
                    problem("params." .. i, "must be a name")
                else
                    params[#params + 1] = name
                end
            end
        end
    end

    -- events
    local events = {}
    if not is_table(d.events) then
        problem("events", "is required: a map from event name to the schema of its detail ({} for none)")
    else
        for _, name in ipairs(sorted_keys(d.events)) do
            if name == "action-done" then
                problem("events.action-done", "the name action-done is reserved for the tile helper")
            elseif type(name) ~= "string" or not name:match("^[a-z][a-z0-9_%-]*$") then
                problem("events." .. tostring(name), "event names are lower case letters, digits, - and _")
            elseif not is_table(d.events[name]) then
                problem("events." .. name, "must be a JSON Schema")
            else
                events[name] = copy(d.events[name])
            end
        end
    end

    -- actions the tile can call
    local actions = {}
    if d.actions ~= nil then
        if not is_table(d.actions) then
            problem("actions", "must be a map from action name to its arguments")
        else
            for _, name in ipairs(sorted_keys(d.actions)) do
                local a = d.actions[name]
                local where = "actions." .. tostring(name)
                if not util.is_name(name) then
                    problem(where, "action names are lower case letters, digits and _")
                elseif not is_table(a) or not is_table(a.args) then
                    problem(where .. ".args", "is required: a JSON Schema of what the tile sends")
                else
                    actions[name] = copy(a)
                end
            end
        end
    end

    -- default data and actions
    local default_data = {}
    if d.default_data ~= nil then
        if not is_table(d.default_data) then
            problem("default_data", "must be a map from input name to a point")
        else
            for _, name in ipairs(sorted_keys(d.default_data)) do
                local v = d.default_data[name]
                local where = "default_data." .. tostring(name)
                if inputs[name] == nil then
                    problem(where, "names no input of the claim")
                elseif type(v) == "string" and v ~= "" then
                    default_data[name] = { point = v, args = {} }
                elseif is_table(v) and type(v.point) == "string" and v.point ~= "" and (v.args == nil or is_table(v.args)) then
                    default_data[name] = { point = v.point, args = copy(v.args or {}) }
                else
                    problem(where, "must be a point id or { point, args }")
                end
            end
        end
    end
    local default_actions = {}
    if d.default_actions ~= nil then
        if not is_table(d.default_actions) then
            problem("default_actions", "must be a map from action name to an action declaration id")
        else
            for _, name in ipairs(sorted_keys(d.default_actions)) do
                local v = d.default_actions[name]
                local where = "default_actions." .. tostring(name)
                if actions[name] == nil then
                    problem(where, "names no action of the claim")
                elseif type(v) ~= "string" or v == "" then
                    problem(where, "must be an action declaration id")
                else
                    default_actions[name] = v
                end
            end
        end
    end

    -- size
    local size = M.merge_size(d.size, problem)

    -- stream
    local stream
    if d.stream ~= nil then
        local s = d.stream
        if not is_table(s) then
            problem("stream", "must be an object")
        else
            local modes_ok = is_table(s.modes) and is_array(s.modes) and #s.modes > 0
            for _, m in ipairs(modes_ok and s.modes or {}) do
                modes_ok = modes_ok and STREAM_MODES[m] == true
            end
            if not modes_ok then
                problem("stream.modes", "must be a list of stream modes (replace or append)")
            end
            local input = s.input
            if input == nil and next(inputs) ~= nil and inputs.main then
                input = "main"
            end
            if type(input) ~= "string" or inputs[input] == nil then
                problem("stream.input", "must name an input of the claim")
            end
            if s.max_rate_hz ~= nil and (not is_number(s.max_rate_hz) or s.max_rate_hz <= 0) then
                problem("stream.max_rate_hz", "must be a number above 0")
            end
            if modes_ok and type(input) == "string" and inputs[input] then
                stream = { input = input, modes = copy(s.modes), max_rate_hz = s.max_rate_hz }
            end
        end
    end

    -- how states show
    local state_display
    if d.state_display ~= nil then
        if not is_table(d.state_display) then
            problem("state_display", "must be an object")
        else
            state_display = {}
            for _, key in ipairs(sorted_keys(d.state_display)) do
                if not contains(STATES, key) then
                    problem("state_display." .. tostring(key), "unknown state (use refreshing, computing or error)")
                elseif not STATE_VALUES[d.state_display[key]] then
                    problem("state_display." .. key, "must be keep or replace")
                else
                    state_display[key] = d.state_display[key]
                end
            end
        end
    end
    if d.draws_states ~= nil and type(d.draws_states) ~= "boolean" then
        problem("draws_states", "must be true or false")
    end
    if d.refreshing ~= nil and d.refreshing ~= "frame" and d.refreshing ~= "self" then
        problem("refreshing", "must be frame or self")
    end

    local size_variants = {}
    if d.size_variants ~= nil then
        if not is_table(d.size_variants) then
            problem("size_variants", "must be a map of option size values to size claims")
        else
            for name, variant in pairs(d.size_variants) do
                if not util.is_name(name) then
                    problem("size_variants", "variant names must be lower case names")
                else
                    size_variants[name] = M.merge_size(variant, function(field, reason)
                        problem("size_variants." .. name .. "." .. field, reason)
                    end)
                end
            end
        end
    end

    local css = read_css(meta.css, function(field, reason)
        warn(field, reason, type(tile) == "string" and tile or nil)
    end)

    local descriptor = {
        tile = tile,
        tile_version = d.tile_version,
        title = d.title,
        description = d.description,
        inputs = inputs,
        fields = fields,
        options_schema = copy(d.options_schema),
        params = params,
        events = events,
        actions = actions,
        default_data = default_data,
        default_actions = default_actions,
        size = size,
        size_variants = next(size_variants) and size_variants or nil,
        stream = stream,
        state_display = state_display,
        draws_states = d.draws_states == true,
        refreshing = d.refreshing or "frame",
        examples = {},
    }

    -- an example for every input with data, and each one must satisfy its own input and slots
    local examples = is_table(d.examples) and d.examples or {}
    for _, name in ipairs(sorted_keys(inputs)) do
        local input = inputs[name]
        if not contains(M.shape_list(input), "none") then
            local ex = examples[name]
            local where = "examples." .. name
            if ex == nil then
                problem(where, "is required: sample data for input '" .. name .. "'")
            elseif not example_ok(input, ex) then
                problem(where, "is not valid for the shape of input '" .. name .. "'")
            else
                -- The slots are not checked here: an example may use its own field names, which a page maps.
                descriptor.examples[name] = copy(ex)
            end
        end
    end

    if not ok then
        return nil
    end
    return {
        id = entry.id,
        tag = meta.tag_name,
        tile = tile,
        tile_version = d.tile_version,
        major = major,
        listed = meta.catalog ~= false and d.catalog ~= false,
        size_line = M.size_line(descriptor),
        css = css,
        descriptor = descriptor,
    }
end

-- ── all claims ─────────────────────────────────────────────────────────

-- Reads the claims of a list of registry entries. Returns
-- { claims = { claim... }, diagnostics = { { entry, field, reason, tile }... }, by_tile = { [tile] = { [major] = claim } } }.
function M.load(entries)
    local diagnostics, found = {}, {}
    for _, entry in ipairs(entries or {}) do
        local meta = type(entry) == "table" and entry.meta
        if is_table(meta) and meta.type == "view.component" and is_table(meta.implements) then
            for _, item in ipairs(meta.implements) do
                if is_table(item) and item.interface == M.INTERFACE then
                    local count = #diagnostics
                    local soft = {}
                    local claim = read_claim(entry, item, function(field, reason, tile)
                        diagnostics[#diagnostics + 1] = { entry = entry.id, field = field, reason = reason, tile = tile }
                    end, function(field, reason, tile)
                        soft[#soft + 1] = { entry = entry.id, field = field, reason = reason, tile = tile }
                    end)
                    if claim and #diagnostics == count then
                        found[#found + 1] = claim
                    end
                    -- A problem that leaves the claim in place is only a diagnostic.
                    for _, d in ipairs(soft) do
                        diagnostics[#diagnostics + 1] = d
                    end
                end
            end
        end
    end

    -- Two claims with the same tile and major are both left out.
    local groups = {}
    for _, claim in ipairs(found) do
        local key = claim.tile .. "@" .. claim.major
        groups[key] = groups[key] or {}
        table.insert(groups[key], claim)
    end
    local claims, by_tile = {}, {}
    for _, claim in ipairs(found) do
        local group = groups[claim.tile .. "@" .. claim.major]
        if #group > 1 then
            local others = {}
            for _, other in ipairs(group) do
                if other ~= claim then
                    others[#others + 1] = other.id
                end
            end
            table.sort(others)
            diagnostics[#diagnostics + 1] = {
                entry = claim.id,
                field = "tile_version",
                reason = "tile '" .. claim.tile .. "' major " .. claim.major .. " is also claimed by " .. table.concat(others, ", "),
                tile = claim.tile,
            }
        else
            claims[#claims + 1] = claim
            by_tile[claim.tile] = by_tile[claim.tile] or {}
            by_tile[claim.tile][claim.major] = claim
        end
    end
    table.sort(claims, function(a, b)
        if a.tile ~= b.tile then
            return a.tile < b.tile
        end
        return a.major > b.major
    end)
    table.sort(diagnostics, function(a, b)
        if a.entry ~= b.entry then
            return tostring(a.entry) < tostring(b.entry)
        end
        return tostring(a.field) < tostring(b.field)
    end)
    return { claims = claims, diagnostics = diagnostics, by_tile = by_tile }
end

-- Reads the claims of the installed components.
function M.scan()
    local entries, err = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = "view.component" })
    if err or type(entries) ~= "table" then
        return { claims = {}, diagnostics = {}, by_tile = {} }
    end
    return M.load(entries)
end

local function sorted_parts(claim)
    local list = {}
    for name in pairs(claim.css and claim.css.parts or {}) do list[#list + 1] = name end
    table.sort(list)
    return list
end

-- The declared parts by tile tag, over every installed major, for a selector that names no tile: { [tag] = { part
-- name... } }, sorted, with the tag in lower case. A tile without a css block, or with no parts in it, has no entry,
-- so page CSS on it is not checked.
local function tag_parts(scan)
    local sets = {}
    for _, claim in ipairs(scan.claims) do
        for name in pairs(claim.css and claim.css.parts or {}) do
            local tag = tostring(claim.tag):lower()
            sets[tag] = sets[tag] or {}
            sets[tag][name] = true
        end
    end
    local out = {}
    for tag, set in pairs(sets) do
        local list = {}
        for name in pairs(set) do list[#list + 1] = name end
        table.sort(list)
        out[tag] = list
    end
    return out
end

-- `entries` is for tests; it defaults to the installed components.
function M.parts_by_tag(entries)
    return tag_parts(entries and M.load(entries) or M.scan())
end

-- What the page CSS check needs for one page: { tags = parts_by_tag, tiles = { [tile id] = { tag, parts } } }.
-- `tiles` holds the claim of each tile of the spec: the major that `versions` ({ [tile id] = { major } }) gives, or
-- the highest major, which is what a publish stores. A tile of a type with no installed claim has no entry.
function M.declared_parts(spec, entries, versions)
    local scan = entries and M.load(entries) or M.scan()
    local tiles = {}
    for id, tile in pairs(type(spec) == "table" and type(spec.tiles) == "table" and spec.tiles or {}) do
        local stored = type(versions) == "table" and versions[id] or nil
        local claim = type(tile) == "table" and M.find(scan, tile.type, type(stored) == "table" and stored.major or nil) or nil
        if claim then
            tiles[id] = { tag = tostring(claim.tag):lower(), parts = sorted_parts(claim) }
        end
    end
    return { tags = tag_parts(scan), tiles = tiles }
end

-- The claim of a tile: the one with that major, or the highest major when none is given.
function M.find(scan, tile, major)
    local majors = type(tile) == "string" and scan.by_tile[tile] or nil
    if not majors then
        return nil
    end
    if major ~= nil then
        return majors[major]
    end
    local best
    for m, claim in pairs(majors) do
        if best == nil or m > best.major then
            best = claim
        end
    end
    return best
end

-- The diagnostics that name a tile type (an invalid claim of that type).
function M.diagnostics_for(scan, tile)
    local out = {}
    for _, d in ipairs(scan.diagnostics) do
        if d.tile == tile then
            out[#out + 1] = d
        end
    end
    return out
end

return M
