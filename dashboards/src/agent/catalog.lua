-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The catalogue an agent builds pages from (discovery contract section 1): the trait's prompt is a
-- rendering of the catalogue document (src/catalogue.lua), so the builder and every other agent see
-- one truth. An entry with meta.catalog = false (a test fixture, for example) is left out.
-- points(), tiles(), point_by_id() and tile_by_type() keep the shapes that the plan compiler
-- (plan.lua) reads, and are derived from the same document.
-- Owner: WP3 (RC1).
local catalogue = require("catalogue")
local claims = require("claims")

local M = {}

local function sorted(list, key)
    table.sort(list, function(a, b) return tostring(a[key]) < tostring(b[key]) end)
    return list
end

-- The catalogue document as the prompt and the lookups use it.
function M.document()
    return catalogue.build()
end

-- Points a plan can name for a standard tile: { id, title, description, shape, args = { name = schema },
-- fields = { { name, type, role } } }. A point whose output is `schema` belongs to a plugin tile, which
-- names it as its default point, and an open point needs a mapper, so neither is listed here.
function M.points(doc)
    doc = doc or M.document()
    local out = {}
    for _, p in ipairs(doc.points) do
        local output = type(p.output) == "table" and p.output or nil
        local shape = output and output.shape or nil
        if p.form ~= "open" and shape and shape ~= "schema" then
            local args = {}
            local props = type(p.args_schema) == "table" and p.args_schema.properties or nil
            if type(props) == "table" then
                for name, schema in pairs(props) do
                    args[name] = schema
                end
            end
            out[#out + 1] = {
                id = p.id,
                title = p.title,
                description = p.description or "",
                shape = shape,
                args = args,
                fields = type(output.fields) == "table" and output.fields or {},
            }
        end
    end
    return sorted(out, "id")
end

-- Tiles: { tile_type, title, description, size_line, shapes = {...}, fields = { slot names }, events = { names },
-- self_contained, has_actions, height }.
function M.tiles(doc)
    doc = doc or M.document()
    local out = {}
    for _, t in ipairs(doc.tiles) do
        local shapes = {}
        local main = type(t.inputs) == "table" and t.inputs.main or nil
        local shape = type(main) == "table" and main.shape or nil
        if type(shape) == "table" then
            for _, s in ipairs(shape) do shapes[#shapes + 1] = s end
        elseif type(shape) == "string" then
            shapes[1] = shape
        end
        local events = {}
        for name in pairs(type(t.events) == "table" and t.events or {}) do
            events[#events + 1] = name
        end
        table.sort(events)
        local slots = {}
        for name in pairs(type(t.fields) == "table" and t.fields or {}) do
            slots[#slots + 1] = name
        end
        table.sort(slots)
        local preferred = type(t.size) == "table" and t.size.height and t.size.height.preferred or nil
        out[#out + 1] = {
            tile_type = t.tile,
            title = t.title or t.tile,
            description = t.description or "",
            size_line = t.size_line,
            shapes = shapes,
            fields = slots,
            events = events,
            self_contained = type(t.default_data) == "table" and next(t.default_data) ~= nil,
            -- A tile that can change data needs the user's confirmation: one with default actions,
            -- and the artifact tile, whose component may change data (tile contract section 4.5).
            has_actions = (type(t.default_actions) == "table" and next(t.default_actions) ~= nil)
                or claims.CHANGES_DATA[t.tile] == true,
            height = preferred and (tostring(math.floor(preferred)) .. "px") or nil,
        }
    end
    return sorted(out, "tile_type")
end

function M.point_by_id(id)
    for _, p in ipairs(M.points()) do
        if p.id == id then
            return p
        end
    end
    return nil
end

function M.tile_by_type(tile_type)
    for _, t in ipairs(M.tiles()) do
        if t.tile_type == tile_type then
            return t
        end
    end
    return nil
end

-- The schema of one key in the items of a list option of a tile, or nil when this tile does not take it.
local function item_option(tile, list, key)
    local node = tile.options_schema
    for _, part in ipairs({ "properties", list, "items", "properties", key }) do
        node = type(node) == "table" and node[part] or nil
    end
    return node
end

local function option(tile, key)
    local node = type(tile.options_schema) == "table" and tile.options_schema.properties or nil
    return type(node) == "table" and node[key] or nil
end

local function takes_status(tile)
    local format = item_option(tile, "items", "format")
    for _, value in ipairs(type(format) == "table" and type(format.enum) == "table" and format.enum or {}) do
        if value == "status" then return true end
    end
    return false
end

local function arg_text(name, schema)
    local t = type(schema) == "table" and schema.type or nil
    if type(t) == "table" then
        t = table.concat(t, "|")
    end
    return name .. " (" .. tostring(t or "any") .. ")"
end

local function args_line(schema)
    local args = {}
    local props = type(schema) == "table" and schema.properties or nil
    if type(props) == "table" then
        for name, s in pairs(props) do
            args[#args + 1] = arg_text(name, s)
        end
    end
    table.sort(args)
    return #args > 0 and table.concat(args, ", ") or "none"
end

local function field_list(fields)
    local out = {}
    for _, f in ipairs(type(fields) == "table" and fields or {}) do
        out[#out + 1] = tostring(f.name) .. ":" .. tostring(f.type or "?") .. (f.role and ("/" .. f.role) or "")
    end
    return out
end

M.MAX_SURFACES = 8
M.SURFACE_DESCRIPTION = 160

-- The first `limit` characters of a text. A character is a byte that does not continue a UTF-8
-- sequence, so a cut never splits one.
local function head(text, limit)
    local count = 0
    for i = 1, #text do
        local byte = text:byte(i)
        if byte < 128 or byte >= 192 then
            count = count + 1
            if count > limit then
                return (text:sub(1, i - 1):gsub("%s+$", ""))
            end
        end
    end
    return text
end

-- The surface types of the prompt: at most MAX_SURFACES, in the order of the document (card and plain
-- first, then by name), each with its name, base and the start of its description. The catalogue
-- tool (kind surface) gives all of them in full.
local function surface_lines(doc)
    local list = type(doc.surfaces) == "table" and doc.surfaces or {}
    if #list == 0 then
        return {}
    end
    local lines = { "", "### Surface types", "",
        "A tile's `surface` is one of these names (default card). A type is drawn as its base until a theme styles it." }
    for i, item in ipairs(list) do
        if i > M.MAX_SURFACES then
            lines[#lines + 1] = "- " .. (#list - M.MAX_SURFACES) .. " more: call DashboardCatalogue with kind surface."
            break
        end
        lines[#lines + 1] = "- `" .. tostring(item.name) .. "` (base " .. tostring(item.base) .. ") "
            .. head(tostring(item.description or ""), M.SURFACE_DESCRIPTION)
    end
    return lines
end

-- The Markdown catalogue appended to the agent's prompt, built from the catalogue document.
-- It lists every point id and tile type of the document, each tile's size line and each point's description.
function M.prompt(doc)
    doc = doc or M.document()
    local lines = { "## Dashboard catalogue", "", "### Data points", "" }
    for _, p in ipairs(doc.points) do
        local kind
        if p.form == "open" then
            kind = "open rows, needs a mapper"
        else
            kind = type(p.output) == "table" and tostring(p.output.shape) or "?"
        end
        lines[#lines + 1] = "- `" .. p.id .. "` (" .. kind .. ") " .. p.title
            .. (p.description ~= "" and (": " .. p.description) or "")
        local fields = field_list(type(p.output) == "table" and p.output.fields or nil)
        if #fields > 0 then
            lines[#lines + 1] = "  fields: " .. table.concat(fields, ", ")
        end
        lines[#lines + 1] = "  args: " .. args_line(p.args_schema)
        if p.form == "mapped" then
            lines[#lines + 1] = "  mapper: `" .. tostring(p.mapper) .. "`"
        end
    end
    lines[#lines + 1] = ""
    lines[#lines + 1] = "### Tile types"
    lines[#lines + 1] = ""
    lines[#lines + 1] = "Use chart for simple category charts, pie, polar area or radar."
    -- A host can hide chart.echarts. The guidance then does not name it.
    local echarts = false
    for _, tile in ipairs(doc.tiles) do
        if tile.tile == "chart.echarts" then echarts = true; break end
    end
    lines[#lines + 1] = 'Numbers: format, currency and decimals have the same meaning in kpi options and details, stats items, ' .. (echarts and "chart and chart.echarts" or "chart") .. ' options, and table column_formats.<field>. format="compact" shows 2876912 as 2.88M and leaves 7384 as 7,384. currency="USD" adds the sign ($2.88M). format="percent" takes a ratio: 0.458 shows 45.8%. Without them a number shows at most 2 decimals, and the full value stays in the title. Keep the data in full units: never scale a column to thousands or add unit="k". Use compact for totals of 10,000 or more.'
    lines[#lines + 1] = 'Names: the legend, the tooltip and the table head show the name of each measure. Give each measure a name that a reader understands: in the output of the mapper, {"from": "this_month", "name": "This month"}, and then map that name in the fields of the tile. A field without its own name is shown in words: this_month as "This month". The values of series and x are data and show as they are, so name them in the query: "This month", not "this_month". Give months as "2026-01" (shown as "Jan 2026") or as names, never as "01". A check reports raw_name for such a text.'
    if echarts then
        lines[#lines + 1] = "Use chart.echarts for uneven dates, stacked bars, many series or click to filter."
        lines[#lines + 1] = 'For Cartesian chart.echarts kinds, options.missing defaults to "gap"; "zero" fills absent rows and series cells, preserving explicit nulls. Set options.grain to "day" (default), "week" or "month" for date sampling. Weekly data requires grain="week" so 12 weekly readings remain 12 observations. Use missing="observed" for irregular readings; it never inserts dates. As a rule, use "zero" only for counts and sums (messages, calls, tokens, revenue), never averages, rates, levels or balances.'
        lines[#lines + 1] = 'chart.echarts options.annotations accepts up to 32 {x, label} markers on Cartesian charts, for example [{"x":"2026-10-15","label":"Illustrative timing"}]. Each becomes a vertical line with a short label (80 characters maximum), without functions. Add a nearby caveat such as "Illustrative timing, not evidence of a cause" when appropriate.'
        lines[#lines + 1] = "For chart.echarts set options.kind to line, area, bar, stacked_bar, doughnut, stacked_area or ring (default bar), and options.label for the title. Map fields.x, fields.y and optional fields.series for charts. Use stacked_area for ribbons showing each series contribution over time. Set glow=true for a glowing line or area; a single glowing area has a fading fill. Use ring for one part of a known total, with one row and measure fields.value and fields.total (total > 0, 0 <= value <= total). Its caption, value_label and total_label explain the percentage and denominator. Do not use ring for unrelated categories. BuildDashboard's click_sets shortcut applies to chart and chart.echarts and sets the named filter from x; use it on Cartesian charts, not ring. Its kind shortcut applies only to chart; it does not accept page-spec on rules. Dashboards depends on wippy-swiss/echarts for chart.echarts."
    end
    for _, t in ipairs(doc.tiles) do
        local line = "- `" .. t.tile .. "` " .. t.size_line
        local main = type(t.inputs) == "table" and t.inputs.main or nil
        if type(t.default_data) == "table" and next(t.default_data) ~= nil then
            line = line .. " Brings its own data: give no point."
        elseif type(main) == "table" and main.shape ~= "none" then
            local shapes = type(main.shape) == "table" and table.concat(main.shape, " or ") or tostring(main.shape)
            line = line .. " Point shape: " .. shapes .. "."
        end
        local slots = {}
        for name, rule in pairs(type(t.fields) == "table" and t.fields or {}) do
            slots[#slots + 1] = name .. (rule.required == false and "?" or "")
        end
        table.sort(slots)
        if #slots > 0 then
            line = line .. " Fields: " .. table.concat(slots, ", ") .. "."
        end
        local events = {}
        for name in pairs(type(t.events) == "table" and t.events or {}) do
            events[#events + 1] = name
        end
        table.sort(events)
        if #events > 0 then
            line = line .. " Events: " .. table.concat(events, ", ") .. "."
        end
        if (type(t.default_actions) == "table" and next(t.default_actions) ~= nil) or claims.CHANGES_DATA[t.tile] then
            line = line .. " Viewers can change data with it, so ask the user to confirm and pass confirmed: true."
        end
        lines[#lines + 1] = line
        if t.tile == "kpi" then
            lines[#lines + 1] = "  Options: label, eyebrow (a small line for the period. The eyebrow stands above the label and does not replace it), unit (suffix), prefix, format, currency, decimals, signed (positive +), caption, size (hero/support/default/compact), hero_size (32 to 112 px font cap), good_direction (up/down), baseline_label, claim {up,down,flat} (a finding in place of the caption: the text follows the sign of value against previous, and {delta}, {value}, {previous} are filled from the data; needs fields.previous). Give claim only for a fact that the change and the baseline do not give, for example a target. Never type a figure of the data or a finding about it into a label, title or caption; use claim. Hero needs at least 240 px content width. Map fields.value and optional fields.previous. Only an explicit fields.previous enables comparison. A previous reading adds the percent change and the baseline; the arrow of the change shows the direction, so it has no sign; a zero baseline has no percent change. A reading with format=\"percent\" or the unit \"%\" shows its change in points (\"↑ 0.5 pts\"). Put supporting readings in details or options.details: [{field,label,unit,prefix,format,currency,decimals"
                .. (item_option(t, "details", "previous") and ",previous,good_direction" or "") .. "}]. Use a scalar frame or one record."
                .. (item_option(t, "details", "previous") and " Give previous to each detail whose record has the earlier value: the detail then shows its change." or "")
                .. (option(t, "trend_label") and ' trend_label names the small line of the input trend, for example "Revenue per day, last 30 days": always give it with a trend.' or "")
        elseif t.tile == "stats" then
            lines[#lines + 1] = "  Bind main to one record and set options.items: [{field,label,unit,prefix,format,currency,decimals,previous,good_direction}]. Items name record fields directly. previous names the field with the earlier value: the strip then shows the change as a chip, so give it whenever the record has it. options.label is a small heading of the strip. true and false show as Yes and No. Build defaults columns to the item count, capped at four on tablet and two on phone. Keep model/workspace scope in labels. Null values show No value."
                .. (option(t, "layout") and ' Beside a table or a chart, set options.layout = "list": one row for each item, with the label at the left and the value at the right, so the card has no empty part. A list can have all its items, and it ignores columns.' or "")
                .. (takes_status(t) and ' A status is an item with format "status" and tones {value: good|warning|bad|neutral|info}; another text is an item too, and a long one takes the free width or a row of its own.' or "")
        elseif t.tile == "table" then
            lines[#lines + 1] = '  options.column_formats by field: {status:{format="status",tones:{Ready="good"}}}. Tones: good, warning, bad, neutral, info (default). Use {format="date",style="compact"} or {format="datetime",style="compact"} for dates or timestamps, and {format="compact",currency="USD"} or {format="percent"} for numbers. With four or more columns, set options.narrow_columns to the 2 or 3 fields that a phone shows first (the identifying column, the status, the main reading); a button opens the others.'
        elseif t.tile == "chart" or t.tile == "chart.echarts" then
            lines[#lines + 1] = '  options.compare names the series of the earlier period: it is drawn in a quiet tone of the present one. Two series named this/last or current/previous need no option. options.tones maps category values to good, warning, bad, neutral, or info. Use x values for pie, doughnut and polar area charts and for bars of one measure without a series field, and series field values for other Cartesian charts. Bars and slices that are severities stand from the worst to the least without an option. Bars of one measure without a series field also get default colours: urgent red, high orange, normal blue-grey, low grey; options.tones replaces them. options.order sets another order of the x names. On a date axis of a line, an area or bars, the last month, week or day that is not over is drawn open: a line ends before a hollow point with a text such as Dec so far in the plot, or in the legend when the plot has no room, and a bar is light with an outline and has the text in the legend. A series with a value only in that period, such as so far, keeps its look: its name is the mark. A stacked_area has only the text. open_period: false turns this off, for values that are complete at once, such as a stock. For a ring, use its x value or its value_label if it has no category. Build can copy a tone map between matching table chips and chart categories.'
                .. (option(t, "show_change") and " Bars of two periods that lie down show the change of each completed pair (↑ 12.0%) for at most 12 names, and none for a group without a name; show_change: true shows it for more names, and show_change: false shows none. Set good_direction: down for a cost or an error rate." or "")
                .. (option(t, "show_values") and " Bars of one measure show their value at the end of each bar for at most 12 names; show_values: true shows it for more names, and show_values: false leaves out the values." .. (t.tile == "chart.echarts" and " Bars on a date axis show none." or "") or "")
        elseif t.tile == "control.select" then
            lines[#lines + 1] = "  Set options.all_label, for example All models, and omit the parameter default for one null reset state. The select announces option labels so restored and chart-selected chips use the same names. Header controls render without Card or footer chrome and retain state feedback."
        end
    end
    lines[#lines + 1] = ""
    lines[#lines + 1] = "Rows: put tiles that belong together in one row, in reading order, and leave widths, heights and wrapping to the engine."
    lines[#lines + 1] = "Page header: optional eyebrow, subtitle (with {filter} placeholders), badge, badge_note and controls (control tile ids). Header controls stay out of rows and layouts. Footer accepts full, quiet or report. Build defaults to report for a shared refresh. Report shows one relative time from the oldest content read and keeps source details on each tile refresh control. Each tile may set emphasis to hero, default or quiet; KPI options.size separately selects its content size."
    lines[#lines + 1] = "To change an existing page, read it with ReadDashboardPage first. ChangeDashboardPage needs its base_revision and preserves fields you do not change. On revision_conflict use the current page or ask the user. There is no undo."
    for _, line in ipairs(surface_lines(doc)) do
        lines[#lines + 1] = line
    end
    return table.concat(lines, "\n")
end

return M
