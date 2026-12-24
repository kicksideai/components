-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board = require("board")
local check_layout = require("check_layout")

local M = {}
local ROUND_WIDTH = 284
-- The first width of the tree for the main desktop board.
local MAIN_WIDTH = 1144
local FIELDS = { pattern = true, story = true, analysis = true, support = true, strip = true, side = true, notes = true }

local function list(value, min, max)
    if type(value) ~= "table" or #value < min or #value > max then return false end
    for key in pairs(value) do
        if type(key) ~= "number" or key % 1 ~= 0 or key < 1 or key > #value then return false end
    end
    return true
end

local function group(direction, children, size)
    return { direction = direction, children = children, size = size }
end

local function px(value)
    return math.ceil(value) .. "px"
end

local function is_chart(tile)
    return tile.type == "chart" or tile.type:match("^chart[.]") ~= nil
end

function M.suggest(tiles, order, page_type)
    local notes, strip, readings, charts, round, other = {}, {}, {}, {}, {}, {}
    local main, lead, first_table, hero, opening
    for _, id in ipairs(order) do
        local tile = tiles[id]
        local options = tile.options or {}
        if tile.type == "text" then
            notes[#notes + 1] = id
        elseif tile.type == "stats" then
            -- A strip that stands before the first chart or table opens the page.
            if not opening and #charts + #round + #other == 0 then opening = id else strip[#strip + 1] = id end
        elseif tile.type == "kpi" then
            readings[#readings + 1] = id
            if tile.fields and tile.fields.previous and (main == nil or (not hero and options.size == "hero")) then
                main, hero = id, options.size == "hero"
            end
        elseif is_chart(tile) then
            local kind = options.kind
            if kind == "ring" or kind == "doughnut" then
                round[#round + 1] = id
            else
                charts[#charts + 1] = id
                if not lead and (options.grain or kind == "line" or kind == "area" or kind == "stacked_area") then
                    lead = id
                end
            end
        else
            if tile.type == "table" and not first_table then first_table = id end
            other[#other + 1] = id
        end
    end

    local rail = page_type == "story_report" and main ~= nil and #notes > 0 and not first_table
    if page_type == "operations" or page_type == "kpi_wall" then
        main = main or readings[1]
    elseif page_type == "lookup" and first_table then
        main, lead = nil, first_table
    end
    if opening and rail then
        table.insert(strip, 1, opening)
        opening = nil
    end
    local analysis, support = {}, {}
    if lead then analysis[1] = { lead } end
    local next_round = 1
    for _, id in ipairs(charts) do
        if id ~= lead then
            local partner = round[next_round]
            analysis[#analysis + 1] = { id, partner }
            if partner then next_round = next_round + 1 end
        end
    end
    for i = next_round, #round do analysis[#analysis + 1] = { round[i] } end
    for _, id in ipairs(other) do
        if id ~= lead then analysis[#analysis + 1] = { id } end
    end
    local extra = {}
    for _, id in ipairs(readings) do
        if id ~= main then extra[#extra + 1] = id end
    end
    if #analysis == 0 then
        local source = #extra > 0 and extra or #notes > 0 and notes or strip
        if #source == 0 then source, opening = { opening }, nil end
        analysis[1] = { table.remove(source, 1) }
    end
    local max_support = rail and 3 or 4
    for _, id in ipairs(extra) do
        if #support < max_support then
            support[#support + 1] = id
        else
            local row = analysis[#analysis]
            if #row == 3 or row[1] == lead or is_chart(tiles[row[1]]) then
                row = {}
                analysis[#analysis + 1] = row
            end
            row[#row + 1] = id
        end
    end
    -- Without a strip, the composer requires two support tiles.
    while #strip == 0 and not opening and #support < 2 do
        local row = analysis[#analysis]
        local id = table.remove(notes)
        if not id then
            id = table.remove(row)
            if #row == 0 then table.remove(analysis) end
        end
        support[#support + 1] = id
    end
    return {
        pattern = rail and "story_rail" or "bands",
        story = (main or opening) and { main or opening, main and opening } or nil,
        analysis = analysis,
        notes = #notes > 0 and notes or nil,
        strip = #strip == 1 and strip[1] or #strip > 0 and strip or nil,
        support = support,
    }
end

function M.build(spec, args, controls)
    local function refuse(message, field, tile)
        return nil, { code = "invalid_composition", message = message, field = "composition." .. field, tile = tile }
    end
    if type(args) ~= "table" or (args.pattern ~= "bands" and args.pattern ~= "story_rail") then
        return refuse("Choose story_rail or bands.", "pattern")
    end
    for key in pairs(args) do
        if not FIELDS[key] then return refuse("Unknown composition field: " .. tostring(key), tostring(key)) end
    end
    local rail = args.pattern == "story_rail"
    if args.side ~= nil and (rail or not list(args.side, 1, 4)) then
        return refuse("Give one to four side tiles for bands.", "side")
    end
    local side = args.side or {}
    local story, notes = args.story, args.notes
    if story == nil and not rail then story = {} end
    if notes == nil then notes = {} end
    if not list(story, (rail or args.story ~= nil) and 1 or 0, 30) then return refuse("Give a list of story tiles.", "story") end
    if not list(notes, 0, 30) then return refuse("Give a list of note tiles.", "notes") end
    if not list(args.analysis, 1, 30) then return refuse("Give a list of analysis rows.", "analysis") end
    if rail and type(args.support) == "table" and #args.support > 3 then
        return refuse("A story_rail takes two or three support tiles. Put a ring, doughnut or extra chart beside a chart in an analysis row.", "support")
    end
    local opens = false
    for _, id in ipairs(story) do
        local tile = type(id) == "string" and spec.tiles[id]
        opens = opens or (not rail and tile ~= nil and tile ~= false and tile.type == "stats")
    end
    -- A strip beside a table or a chart of an analysis row counts too.
    for _, row in ipairs(rail and {} or args.analysis) do
        local strips, others = false, false
        for _, id in ipairs(type(row) == "table" and row or {}) do
            local tile = type(id) == "string" and spec.tiles[id]
            if tile and tile.type == "stats" then strips = true
            elseif tile and (tile.type == "table" or is_chart(tile)) then others = true end
        end
        opens = opens or (strips and others)
    end
    local support_min, support_max = (args.side or args.strip ~= nil or opens) and 0 or 2, rail and 3 or 4
    if not list(args.support, support_min, support_max) then
        return refuse(("Give %d to %d support tiles."):format(support_min, support_max), "support")
    end

    local strip = type(args.strip) == "string" and { args.strip } or args.strip
    if strip ~= nil and not list(strip, 1, 30) then
        return refuse("Give one or more stats tile ids.", "strip")
    end
    local seen, duplicates, missing = {}, {}, {}
    local sections = { story = story, support = args.support, notes = notes, side = side, strip = strip or {} }
    local function place(id, field)
        if type(id) ~= "string" or not spec.tiles[id] or controls[id] then
            return { code = "invalid_composition", field = "composition." .. field,
                tile = type(id) == "string" and id or nil, message = field .. " needs a content tile id: " .. tostring(id) }
        end
        if seen[id] then duplicates[id] = true end
        seen[id] = true
    end
    for _, field in ipairs({ "story", "analysis", "support", "strip", "notes", "side" }) do
        local rows = field == "analysis" and args.analysis or { sections[field] }
        for i, row in ipairs(rows) do
            if field == "analysis" and not list(row, 1, 3) then
                return refuse("Analysis row " .. i .. " needs one to three tiles.", "analysis." .. i)
            end
            for j, item in ipairs(row) do
                local path = field == "analysis" and ("analysis.%d.%d"):format(i, j) or field
                if type(item) == "table" and field == "analysis" and not rail then
                    if not list(item, 2, 2) then return refuse("Give a KPI id and a chart id.", path) end
                    for k, id in ipairs(item) do
                        local problem = place(id, path .. "." .. k)
                        if problem then return nil, problem end
                        local kind = spec.tiles[id].type
                        if (k == 1 and kind ~= "kpi") or (k == 2 and kind ~= "chart" and kind ~= "chart.echarts") then
                            return refuse("Give a KPI id first and a chart id second.", path .. "." .. k, id)
                        end
                    end
                else
                    local problem = place(item, path)
                    if problem then return nil, problem end
                end
            end
        end
    end
    for _, id in ipairs(sections.strip) do
        local kind = spec.tiles[id].type
        if kind ~= "stats" and kind ~= "kpi" then return refuse("The strip takes stats tiles, and a KPI beside one.", "strip", id) end
    end
    local repeated = {}
    for id in pairs(duplicates) do repeated[#repeated + 1] = id end
    for id in pairs(spec.tiles) do
        if not controls[id] and not seen[id] then missing[#missing + 1] = id end
    end
    table.sort(repeated)
    table.sort(missing)
    if #repeated + #missing > 0 then
        return refuse("Missing ids: " .. table.concat(missing, ", ") .. ". Duplicated ids: " .. table.concat(repeated, ", ") .. ".", "pattern")
    end

    strip = {}
    local opening = {}
    local moved, by_point, suggestions = {}, {}, {}
    local function add_strip(id, target)
        target = target or strip
        target[#target + 1] = id
        local tile = spec.tiles[id]
        local data = tile.data and spec.data and spec.data[tile.data.main]
        local point = data and data.ref
        if point and by_point[point] then
            suggestions[#suggestions + 1] = ("Merge %s into %s with set_tile items for one stats strip."):format(id, by_point[point])
        elseif point then
            by_point[point] = id
        end
    end
    for _, id in ipairs(sections.strip) do add_strip(id) end
    local function without_stats(ids)
        local rest = {}
        for _, id in ipairs(ids) do
            if type(id) == "string" and spec.tiles[id].type == "stats" then
                add_strip(id)
                moved[#moved + 1] = id
            else
                rest[#rest + 1] = id
            end
        end
        return rest
    end
    -- A strip that the story of a bands page names keeps its place: it is a row after the other story tiles.
    if not rail then
        local rest = {}
        for _, id in ipairs(story) do
            if spec.tiles[id].type == "stats" then add_strip(id, opening) else rest[#rest + 1] = id end
        end
        story = rest
    end
    story = without_stats(story)
    local function is_short(id)
        local options = spec.tiles[id].options or {}
        if spec.tiles[id].type == "kpi" then return #(options.details or {}) == 0 and options.size ~= "hero" and options.size ~= "support" end
        local count = #(options.items or {})
        return count <= 3 and (type(options.columns) ~= "number" or options.columns >= count)
    end
    -- A small table fills half a row only. In bands, a strip of at most three items can stand beside it, also in two lines.
    local function table_and_strip(row)
        if rail or #row ~= 2 or type(row[1]) ~= "string" or type(row[2]) ~= "string" then return false end
        local first, second = spec.tiles[row[1]], spec.tiles[row[2]]
        local strip_tile = first.type == "table" and second.type == "stats" and second or first.type == "stats" and second.type == "table" and first
        return strip_tile and #((strip_tile.options or {}).items or {}) <= 3 or false
    end
    -- A strip that is a list has the rows of a table, so it keeps its place beside a table or a chart.
    local function lists_only(row)
        local strips, others = 0, 0
        for _, id in ipairs(row) do
            local tile = type(id) == "string" and spec.tiles[id]
            if tile and tile.type == "stats" then
                if (tile.options or {}).layout ~= "list" then return false end
                strips = strips + 1
            elseif tile and (tile.type == "table" or is_chart(tile)) then others = others + 1 end
        end
        return not rail and strips > 0 and others > 0
    end
    local analysis_rows = {}
    for _, row in ipairs(args.analysis) do
        local rest = (lists_only(row) or table_and_strip(row)) and row or without_stats(row)
        if #rest > 0 then analysis_rows[#analysis_rows + 1] = rest end
    end
    local support = without_stats(args.support)
    notes, side = without_stats(notes), without_stats(side)
    -- Two short tiles of a strip share one row on a desktop board: two strips of at most three items, or a strip and a number.
    local function pairs_with(first, second)
        return second ~= nil and is_short(first) and is_short(second)
            and (spec.tiles[first].type == "stats" or spec.tiles[second].type == "stats")
    end
    local function strip_rows(ids)
        local rows, i = {}, 1
        while i <= #ids do
            local first, second, third = ids[i], ids[i + 1], ids[i + 2]
            local pairs_up = pairs_with(first, second)
            -- A number cannot stand alone, so the strip before it stays free for it.
            if pairs_up and third and spec.tiles[third].type == "kpi" and spec.tiles[first].type == "stats"
                and pairs_with(second, third) and not pairs_with(third, ids[i + 3]) then pairs_up = false end
            rows[#rows + 1] = pairs_up and { first, second } or { first }
            i = i + (pairs_up and 2 or 1)
        end
        return rows
    end
    for _, row in ipairs(strip_rows(strip)) do
        if #row == 1 and spec.tiles[row[1]].type == "kpi" then
            return refuse("A KPI in the strip has no details, and it needs a stats tile of at most three items beside it.", "strip", row[1])
        end
    end

    local frame = board.frame({ frame_version = board.FRAME_VERSION })
    local minimum = check_layout.tile_minimums({
        tiles = spec.tiles, data = spec.data, frame_version = board.FRAME_VERSION,
    })
    local function min_width(id)
        local size = minimum(id)
        return math.ceil((size and size.wmin or 0) + frame.x)
    end
    local function min_height(id, width, slot_width)
        local tile = spec.tiles[id]
        -- A tree stretches above its minimum width. Keep the desktop hero cap
        -- when sizing it, even when width is the breadth of an inner column.
        local size = minimum(id, slot_width or width, 1440)
        local min = size and size.hmin or 0
        -- KPI readings can grow when the slot stretches past a font breakpoint.
        if slot_width and slot_width < width and tile.type == "kpi" then
            local wide = minimum(id, width, 1440)
            min = math.max(min, wide and wide.hmin or 0)
        end
        return math.ceil(min + frame.y)
    end
    -- Wrap rows at each breakpoint when their claims cannot fit side by side.
    local function append_rows(out, ids, width, max_columns)
        local row, total, tallest, widest, paired = {}, 0, 0, 0, false
        local function flush()
            if #row == 1 then
                row[1].size, row[1].minSize = px(tallest), nil
                out[#out + 1] = row[1]
            elseif #row > 1 then
                out[#out + 1] = group("horizontal", row, px(tallest))
            end
            row, total, tallest, widest, paired = {}, 0, 0, 0, false
        end
        for _, id in ipairs(ids) do
            local node, min, row_height
            if type(id) == "table" then
                local kpi, chart = id[1], id[2]
                local kpi_height = min_height(kpi, width, min_width(kpi))
                local chart_height = min_height(chart, width)
                min, row_height = math.max(min_width(kpi), min_width(chart)), kpi_height + chart_height
                node = group("vertical", {
                    { panel = kpi, size = px(kpi_height) },
                    { panel = chart, size = "1fr", minSize = px(chart_height) },
                }, "1fr")
            else
                min = min_width(id)
                row_height = min_height(id, width, max_columns == 1 and width or min)
                node = { panel = id, size = "1fr" }
            end
            -- Groups have no minSize. Use equal columns only where each stack fits.
            if #row == max_columns or total + min > width
                or ((paired or node.children) and math.max(widest, min) * (#row + 1) > width) then
                flush()
            end
            if node.panel then node.minSize = px(min) end
            paired = paired or node.children ~= nil
            row[#row + 1] = node
            total, tallest, widest = total + min, math.max(tallest, row_height), math.max(widest, min)
        end
        flush()
    end
    local function extent(nodes)
        local total = 0
        for _, node in ipairs(nodes) do total = total + (tonumber(node.size:match("^%d+")) or 0) end
        return total
    end
    for _, id in ipairs(side) do
        if min_width(id) > 292 then
            return refuse("The side column is 292 px wide. Move " .. id .. " to another section.", "side", id)
        end
    end
    if rail then
        for _, ids in ipairs({ story, notes }) do
            for _, id in ipairs(ids) do
                if min_width(id) > 292 then
                    return refuse("The story rail is 292 px wide. Move " .. id .. " to another section.", "story", id)
                end
            end
        end
    end
    local function chart(id)
        return is_chart(spec.tiles[id])
    end
    local function round(id)
        local kind = spec.tiles[id].options and spec.tiles[id].options.kind
        return chart(id) and (kind == "ring" or kind == "doughnut")
    end
    local reported = {}
    local function mark(id)
        if reported[id] then return end
        reported[id] = true
        moved[#moved + 1] = id
    end
    local lead, desktop_analysis
    if rail then
        local remaining = {}
        for _, id in ipairs(support) do
            if chart(id) then
                analysis_rows[#analysis_rows + 1] = { id }
            else
                remaining[#remaining + 1] = id
            end
        end
        support = remaining
        local lead_row, original_rows = nil, {}
        local first_chart, first_chart_row, charts, other_chart_rows = nil, nil, 0, false
        for i, row in ipairs(analysis_rows) do
            for _, id in ipairs(row) do
                original_rows[id] = i
                if chart(id) then
                    charts = charts + 1
                    other_chart_rows = other_chart_rows or (first_chart_row ~= nil and first_chart_row ~= i)
                    if not first_chart or (round(first_chart) and not round(id)) then
                        first_chart, first_chart_row = id, i
                    end
                    if not lead and not round(id) and spec.tiles[id].emphasis == "hero" then lead, lead_row = id, i end
                end
            end
        end
        if not lead and (charts == 2 or (charts > 2 and not other_chart_rows)) then
            lead, lead_row = first_chart, first_chart_row
        end
        desktop_analysis = {}
        if lead then
            local row = analysis_rows[lead_row]
            local peer = #row == 2 and (row[1] == lead and row[2] or row[1])
            if peer and not round(lead) and round(peer) then
                desktop_analysis[1] = row
            else
                desktop_analysis[1] = { lead }
                local peers = {}
                for _, id in ipairs(row) do
                    if id ~= lead then peers[#peers + 1] = id end
                end
                if #peers > 0 then desktop_analysis[2] = peers end
            end
        end
        for i, row in ipairs(analysis_rows) do
            if i ~= lead_row then desktop_analysis[#desktop_analysis + 1] = row end
        end
        for i, row in ipairs(desktop_analysis) do
            for _, id in ipairs(row) do
                if original_rows[id] ~= i then mark(id) end
            end
        end
        for _, id in ipairs(args.support) do
            if chart(id) then mark(id) end
        end
    end

    local function pair_round_charts(source, width, first_width)
        local rows, pending, partners = {}, {}, {}
        for index, row in ipairs(source) do
            local rest, circular = {}, {}
            for _, id in ipairs(row) do
                local target = type(id) == "string" and round(id) and circular or rest
                target[#target + 1] = id
            end
            -- Two tiles that fit side by side stay together, so that neither stands alone in a row.
            if #circular == 0 or (#row == 2 and #rest == 1 and type(rest[1]) == "string"
                and (chart(rest[1]) or min_width(rest[1]) + min_width(circular[1]) <= (index == 1 and first_width or width))) then
                rows[#rows + 1] = row
            else
                if #rest > 0 then rows[#rows + 1] = rest end
                for _, id in ipairs(circular) do
                    pending[#pending + 1] = id
                    if #row > 1 then mark(id) end
                end
            end
        end
        for _, id in ipairs(pending) do
            local best_row, best_peer, best_priority
            if min_width(id) <= ROUND_WIDTH then
                for i, row in ipairs(rows) do
                    local available = i == 1 and first_width or width
                    -- The chart beside a list stays there.
                    local candidate, occupied = nil, lists_only(row)
                    for _, peer in ipairs(row) do
                        if type(peer) == "string" and chart(peer) then
                            if round(peer) or partners[peer] then
                                occupied = true
                            elseif min_width(peer) + ROUND_WIDTH <= available then
                                candidate = peer
                            end
                        end
                    end
                    local priority = (#row == 1 and 2 or 1) - (candidate == lead and 2 or 0)
                    if candidate and not occupied and (not best_priority or priority > best_priority) then
                        best_row, best_peer, best_priority = i, candidate, priority
                    end
                end
            end
            if best_peer then
                local row = rows[best_row]
                if #row > 1 then
                    local rest = {}
                    for _, sibling in ipairs(row) do
                        if sibling ~= best_peer then rest[#rest + 1] = sibling end
                    end
                    rows[best_row] = rest
                    table.insert(rows, best_row + 1, { best_peer })
                end
                partners[best_peer] = id
                mark(id)
            else
                rows[#rows + 1] = { id }
            end
        end
        -- A round chart stands after the wider chart of its row, at every width.
        for i, row in ipairs(rows) do
            local first, second = row[1], row[2]
            if #row == 2 and type(first) == "string" and type(second) == "string"
                and chart(first) and chart(second) and round(first) and not round(second) then
                rows[i] = { second, first }
            end
        end
        return rows, partners
    end

    local function append_analysis(out, row, partners, width)
        local wide, circular = row[1], partners[row[1]]
        -- A number and its chart alone in a desktop row stand side by side: a number across the whole board is mostly empty.
        if #row == 1 and type(wide) == "table" and min_width(wide[1]) * 3 <= width and min_width(wide[2]) * 1.5 <= width then
            local kpi, plot = wide[1], wide[2]
            out[#out + 1] = group("horizontal", {
                { panel = kpi, size = "1fr", minSize = px(min_width(kpi)) }, { panel = plot, size = "2fr", minSize = px(min_width(plot)) },
            }, px(math.max(min_height(kpi, width, width / 3), min_height(plot, width, width * 2 / 3))))
            return
        end
        if #row == 2 and type(row[1]) == "string" and type(row[2]) == "string"
            and chart(row[1]) and chart(row[2]) and round(row[1]) ~= round(row[2]) then
            local main, round_id = row[1], row[2]
            if min_width(round_id) <= ROUND_WIDTH and min_width(main) + ROUND_WIDTH <= width then
                wide, circular = main, round_id
            end
        end
        if circular then
            out[#out + 1] = group("horizontal", {
                { panel = wide, size = "1fr", minSize = px(min_width(wide)) },
                { panel = circular, size = px(ROUND_WIDTH) },
            }, px(math.max(min_height(wide, width, width - ROUND_WIDTH), min_height(circular, width, ROUND_WIDTH))))
        else
            append_rows(out, row, width, 3)
        end
    end

    local desktop_side_width = #side > 0 and MAIN_WIDTH - 292 or nil
    local main_rows, main_partners = pair_round_charts(rail and desktop_analysis or analysis_rows,
        rail and #story + #notes > 0 and MAIN_WIDTH - 292 or MAIN_WIDTH, desktop_side_width)
    -- The rows of the smaller trees, in the order of the main desktop tree: a round chart follows the chart that it stands beside.
    local ordered_rows = {}
    for i, row in ipairs(main_rows) do
        local ordered = {}
        for _, id in ipairs(row) do
            ordered[#ordered + 1] = id
            if main_partners[id] then ordered[#ordered + 1] = main_partners[id] end
        end
        ordered_rows[i] = ordered
    end

    local function tree(width, next_width)
        local out, analysis = {}, {}
        local padded_width = 1200 + frame.x
        -- The height of a strip that takes 1/share of the board. Stats gain padding at a content width of 1200 px, which can
        -- fall inside this tree's range.
        local function strip_height(id, share)
            local height = min_height(id, width, width / share)
            if width < padded_width * share and (next_width and padded_width * share < next_width or not next_width and share > 1) then
                height = math.max(height, min_height(id, padded_width * share, padded_width))
            end
            return height
        end
        local function append_strip(ids)
            for _, row in ipairs(strip_rows(ids)) do
                if #row == 2 and width >= 1000 and math.max(min_width(row[1]), min_width(row[2])) * 2 <= width then
                    out[#out + 1] = group("horizontal", {
                        { panel = row[1], size = "1fr", minSize = px(min_width(row[1])) },
                        { panel = row[2], size = "1fr", minSize = px(min_width(row[2])) },
                    }, px(math.max(strip_height(row[1], 2), strip_height(row[2], 2))))
                else
                    for _, id in ipairs(row) do out[#out + 1] = { panel = id, size = px(strip_height(id, 1)) } end
                end
            end
        end
        local desktop_rail = rail and width >= 1000 and #story + #notes > 0
        local story_width = 292
        local desktop_side = #side > 0 and width >= 1000
        -- Readings in the side column come before the first analysis row, and a chart or a table after it: the main chart is
        -- the first one at every width.
        local side_after = false
        for _, id in ipairs(side) do side_after = side_after or chart(id) or spec.tiles[id].type == "table" end

        local analysis_width = desktop_rail and width - story_width or width
        if desktop_rail then
            local rows, partners = main_rows, main_partners
            if width < MAIN_WIDTH then rows, partners = pair_round_charts(desktop_analysis, analysis_width) end
            for _, row in ipairs(rows) do
                append_analysis(analysis, row, partners, analysis_width)
            end
            local side = {}
            append_rows(side, story, story_width, 1)
            append_rows(side, notes, story_width, 1)
            if #analysis > 0 then
                out[1] = group("horizontal", {
                    group("vertical", side, px(story_width)), group("vertical", analysis, "1fr"),
                }, px(math.max(extent(side), extent(analysis))))
            else
                out[1] = group("vertical", side, px(extent(side)))
            end
        else
            if rail and width >= 700 and #story > 0 and #story + #notes > 1 then
                local rest = {}
                for i = 2, #story do rest[#rest + 1] = story[i] end
                for _, id in ipairs(notes) do rest[#rest + 1] = id end
                local side = {}
                append_rows(side, rest, width / 2, 1)
                out[1] = group("horizontal", {
                    { panel = story[1], size = "1fr" }, group("vertical", side, "1fr"),
                }, px(math.max(min_height(story[1], width, width / 2), extent(side))))
            else
                append_rows(out, story, width, width >= 700 and 2 or 1)
            end
            append_strip(opening)
            if width < 700 and not side_after then append_rows(out, side, width, 1) end
            local rows, partners = ordered_rows, {}
            if width >= MAIN_WIDTH then
                rows, partners = main_rows, main_partners
            elseif width >= 1000 then
                rows, partners = pair_round_charts(analysis_rows, width, desktop_side and width - story_width or nil)
            end
            if desktop_side then
                local column, first_row = {}, {}
                append_rows(column, side, story_width, 1)
                if rows[1] then
                    append_analysis(first_row, rows[1], partners, width - story_width)
                end
                if #first_row == 0 then
                    append_rows(out, side, width, 1)
                else
                    local side_column, main = group("vertical", column, px(story_width)), group("vertical", first_row, "1fr")
                    out[#out + 1] = group("horizontal", side_after and { main, side_column } or { side_column, main },
                        px(math.max(extent(column), extent(first_row))))
                end
            elseif width >= 700 and not side_after then
                append_rows(out, side, width, 4)
            end
            if side_after and not desktop_side and #rows == 0 then append_rows(out, side, width, 1) end
            for i, row in ipairs(rows) do
                if not desktop_side or i > 1 then
                    if width >= 1000 then
                        append_analysis(out, row, partners, width)
                    else
                        append_rows(out, row, width, 1)
                    end
                end
                if i == 1 and side_after and not desktop_side then append_rows(out, side, width, width >= 700 and 4 or 1) end
            end
        end
        append_rows(out, support, width, width >= 1000 and 4 or width >= 700 and 2 or 1)
        append_strip(strip)
        if width < 700 then
            append_rows(out, notes, width, 1)
        elseif not desktop_rail and (not rail or #story == 0 or #story + #notes <= 1) then
            append_rows(out, notes, width, 2)
        end
        return group("vertical", out)
    end
    return {
        breakpoints = { tablet = 700, desktop = 1000, wide = MAIN_WIDTH, large = 1440 },
        layouts = { default = tree(364, 700), tablet = tree(700, 1000), desktop = tree(1000, MAIN_WIDTH),
            wide = tree(MAIN_WIDTH, 1440), large = tree(1440) },
    }, nil, #moved > 0 and moved or nil, #suggestions > 0 and table.concat(suggestions, " ") or nil
end

return M
