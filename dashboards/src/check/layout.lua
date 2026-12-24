-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The slot warning of a hand-written layout (RC2-09, interfaces.md section g).
--
--   check_layout.warnings(spec, opts)       -> a list of { code = "slot_too_small", tile, layout, board_width, axis, slot_px, min_px }
--   check_layout.board_widths(layout)       -> a list of { name, width }: default 364, a breakpoint at its own width but not below 364
--   check_layout.resolve(tree, board_width) -> { [tile_id] = { width = px, height = px } } for fr, % and px sizes
--   check_layout.at_widths(spec, widths, opts) -> a list with one entry for each requested width:
--       { board_width, layout, slots = { { tile, width_px, height_px } }, too_small = { { tile, axis, slot_px, min_px } } }
--       or nil plus { code, message } when the spec has no layout to measure
--
-- The resolver follows the board (frontend/web-components/dashboard-layout/src/lib/layout.ts) and the rules of
-- @wippy-fe/layout: an Nfr slot is `flex: N 1 0`, Npx and N% set the size, and minSize and maxSize constrain
-- the parent's main axis. A panel always has a size (the engine refuses one without); a group with no size counts as 1fr.
-- A row with no readable height counts as 240 px, or its content height when that is larger. Reports round sizes down to whole pixels. Claims use fractional sizes.
--
-- `warnings` does not check a page that has stored rows: the engine derived its layouts from the same claims, so
-- every slot fits by construction. The check is for a layout that someone wrote by hand. `at_widths` covers both:
-- for a page with rows it measures the layouts that the engine derived, and reports the slot sizes.
--
-- A page with content rows (layout.row_height, board.rows_follow_content) gets its heights from the board in the
-- browser. Its slots have no height_px, no height is too small, and size_build changes nothing.
local board = require("board")
local claims = require("claims")
local layout_lib = require("layout")

local M = {}

-- The height of a row that the board cannot read (layout.ts FLEXIBLE_ROW_PX).
M.FLEXIBLE_ROW_PX = 240

-- The board widths that a check covers when the caller names none.
M.DEFAULT_WIDTHS = { 1440, 1366, 1280, 1160, 768, 390 }
-- The main desktop case: the board of an app with a side menu, in a window of 1440 px.
M.MAIN_WIDTH = 1160
-- The widths that a measurement takes: the limits of the board's inspect mode, and the width for the phone tree.
M.MEASURE_MIN, M.MEASURE_MAX, M.PHONE_WIDTH = 364, 3840, 390

-- The breakpoint widths of @wippy-fe/layout (vendor/layout/index.js, `mt`). Every name that the page does not
-- declare keeps its width here, so a tree named md or sm is in use above these widths even when the page sets none.
local LIBRARY_BREAKPOINTS = { { "sm", 640 }, { "md", 768 }, { "lg", 1024 }, { "xl", 1280 } }

local function is_tree(node)
    return type(node) == "table" and type(node.children) == "table"
end

-- "Npx", "N%" or "Nfr" as kind and number. A missing or unreadable size is 1fr.
local function parse_size(size)
    if type(size) == "string" then
        local num = size:match("^([%d%.]+)px$")
        if num then
            return "px", tonumber(num) or 1
        end
        num = size:match("^([%d%.]+)%%$")
        if num then
            return "pct", tonumber(num) or 1
        end
        num = size:match("^([%d%.]+)fr$")
        if num then
            return "fr", tonumber(num) or 1
        end
    end
    return "fr", 1
end

local function pixel_size(size)
    if type(size) == "string" then
        local num = size:match("^([%d%.]+)px$")
        if num then
            return tonumber(num)
        end
    end
    return nil
end

-- ── the height that the board can read ───────────────────────────────

local tree_extent

local function child_extent(node, parent_direction)
    if parent_direction == "vertical" then
        local fixed = pixel_size(node.size)
        if fixed ~= nil then
            return fixed
        end
        local content = is_tree(node) and tree_extent(node) or 0
        return math.max(content, M.FLEXIBLE_ROW_PX)
    end
    return is_tree(node) and tree_extent(node) or 0
end

tree_extent = function(tree)
    local total = 0
    for _, child in ipairs(tree.children) do
        local extent = child_extent(child, tree.direction)
        if tree.direction == "vertical" then
            total = total + extent
        else
            total = math.max(total, extent)
        end
    end
    return total
end

-- ── the lengths along one axis ───────────────────────────────────────

-- The lengths of the children along the main axis of a tree of length `length`. The main axis is the
-- width of a horizontal tree and the height of a vertical one. CSS minimums win over maximums.
local function distribute(children, length, fractional)
    local out, fixed, pool = {}, 0, {}
    for index, child in ipairs(children) do
        local kind, num = parse_size(child.size)
        local minimum = pixel_size(child.minSize) or 0
        local cap = pixel_size(child.maxSize)
        if cap ~= nil then
            cap = math.max(minimum, cap)
        end
        if kind == "fr" then
            table.insert(pool, { index = index, weight = num, minimum = minimum, cap = cap })
        else
            local v = num
            if kind == "pct" then
                v = length * num / 100
                if not fractional then v = math.floor(v) end
            end
            if cap ~= nil and v > cap then
                v = cap
            end
            v = math.max(minimum, v)
            out[index] = v
            fixed = fixed + v
        end
    end
    local remaining = math.max(0, length - fixed)
    while #pool > 0 do
        local total = 0
        for _, item in ipairs(pool) do
            total = total + item.weight
        end
        local violation = 0
        for _, item in ipairs(pool) do
            local share = total > 0 and remaining * item.weight / total or 0
            local value = math.max(item.minimum, share)
            if item.cap ~= nil then
                value = math.min(value, item.cap)
            end
            item.value, item.violation = value, value - share
            violation = violation + item.violation
        end
        if math.abs(violation) < 1e-9 then
            for _, item in ipairs(pool) do
                out[item.index] = item.value
            end
            break
        end
        local rest = {}
        for _, item in ipairs(pool) do
            if (violation > 0 and item.violation > 0) or (violation < 0 and item.violation < 0) then
                out[item.index] = item.value
                remaining = math.max(0, remaining - item.value)
            else
                table.insert(rest, item)
            end
        end
        pool = rest
    end
    return out
end

local function place(node, width, height, found, fractional)
    if not is_tree(node) then
        if type(node) == "table" and type(node.panel) == "string" then
            found[node.panel] = { width = fractional and width or math.floor(width), height = fractional and height or math.floor(height) }
        end
        return
    end
    local horizontal = node.direction == "horizontal"
    local lengths = distribute(node.children, horizontal and width or height, fractional)
    for index, child in ipairs(node.children) do
        if horizontal then
            place(child, lengths[index], height, found, fractional)
        else
            place(child, width, lengths[index], found, fractional)
        end
    end
end

-- The pixel size of every panel of a layout tree at a board width. The root tree is as wide as the board
-- and as high as the board can read it (the sum of its rows, or one flexible row).
function M.resolve(tree, board_width, fractional)
    local found = {}
    if not is_tree(tree) then
        return found
    end
    local height = tree_extent(tree)
    if height <= 0 then
        height = M.FLEXIBLE_ROW_PX
    end
    place(tree, board_width, height, found, fractional)
    return found
end

-- ── the widths that are checked ──────────────────────────────────────

-- The layouts of a page and the board width of each: default at the narrowest board, a breakpoint at its own
-- width but not below the narrowest board. Ordered by width, then by name.
function M.board_widths(layout, frame)
    local minimum = board.MIN_WIDTH + (frame and frame.x or board.FRAME_X)
    local list = { { name = "default", width = minimum } }
    local breakpoints = type(layout) == "table" and layout.breakpoints
    if type(breakpoints) == "table" then
        for name, width in pairs(breakpoints) do
            if type(width) == "number" then
                table.insert(list, { name = name, width = math.max(minimum, math.floor(width)) })
            end
        end
    end
    table.sort(list, function(a, b)
        if a.width ~= b.width then
            return a.width < b.width
        end
        return a.name < b.name
    end)
    return list
end

-- ── the warnings ─────────────────────────────────────────────────────

local function sorted_keys(map)
    local keys = {}
    for key in pairs(map) do
        table.insert(keys, key)
    end
    table.sort(keys)
    return keys
end

-- Resolve descriptors and example text once for a set of slot checks.
local function tile_sizer(spec, opts)
    local given = type(opts) == "table" and type(opts.tiles) == "table" and opts.tiles or {}
    local frame = board.frame(spec)
    local scan, descriptors, notes, tables = nil, {}, {}, {}
    local previews = opts and opts.previews
    for id, tile in pairs(spec.tiles or {}) do
        if given[id] == nil and type(tile) == "table" and type(tile.type) == "string" then
            scan = scan or claims.scan()
            local claim = claims.find(scan, tile.type)
            descriptors[id] = claim and claim.descriptor
            if tile.type == "text" then notes[id] = claims.sample(tile, spec.data, "text", previews) end
            if tile.type == "table" and previews then
                local key = tile.data and tile.data.main
                tables[id] = key and previews[key]
            end
        end
    end
    return function(id, slot_width, board_width)
        local entry, descriptor = given[id], descriptors[id]
        if descriptor then
            local tile = spec.tiles[id]
            entry = claims.size_for(descriptor, tile.options, tile.fields, notes[id], slot_width and slot_width - frame.x, board_width)
            if tables[id] then
                entry.height.min = claims.table_height(tile.options, tile.fields, tables[id], slot_width and slot_width - frame.x)
                    or entry.height.min
            end
        end
        if type(entry) == "table" and type(entry.size) == "table" then entry = entry.size end
        if type(entry) == "table" and type(entry.width) == "table" and type(entry.height) == "table" then
            return entry
        end
    end
end

function M.tile_minimums(spec, opts)
    local size_for = tile_sizer(spec, opts)
    return function(id, slot_width, board_width)
        local size = size_for(id, slot_width, board_width)
        if size then return { wmin = tonumber(size.width.min) or 0, hmin = tonumber(size.height.min) or 0 } end
    end
end

-- Keep comparison context out of the public warnings.
local function record_warning(list, warning, opts, tree, slot)
    list[#list + 1] = warning
    if opts and opts.warning_context then
        opts.warning_context[warning] = { tree = tree, width = slot.width, height = slot.height }
    end
end

-- A full-board table uses its compact drawing and scrolls inside the tile.
local function width_min(tile, size, slot, board_width, frame)
    if tile and tile.type == "table" and slot.width == board_width then
        return math.min(size.wmin, board.MIN_WIDTH) + frame.x
    end
    return size.wmin + frame.x
end

-- The axes of a slot that this page decides. With content rows the board gives each tile the height that it needs.
local function slot_axes(spec, layout, id, size, slot, board_width, frame)
    local width = { axis = "width", slot_px = math.floor(slot.width), min_px = width_min(spec.tiles[id], size, slot, board_width, frame) }
    if board.rows_follow_content(layout) then return { width } end
    return { width, { axis = "height", slot_px = math.floor(slot.height), min_px = size.hmin + frame.y } }
end

-- One warning for each tile, layout and axis whose slot is smaller than the claim's minimum plus the frame.
-- A slot equal to the minimum fits.
function M.warnings(spec, opts)
    local found = {}
    if type(spec) ~= "table" or spec.rows ~= nil or type(spec.layout) ~= "table" then
        return found
    end
    local layouts = spec.layout.layouts
    if type(layouts) ~= "table" then
        return found
    end
    local frame = board.frame(spec)
    local minimum = M.tile_minimums(spec, opts)
    for _, item in ipairs(M.board_widths(spec.layout, frame)) do
        local tree = layouts[item.name]
        if tree ~= nil then
            local slots = M.resolve(tree, item.width, true)
            for _, id in ipairs(sorted_keys(slots)) do
                local slot = slots[id]
                local size = minimum(id, slot.width, item.width)
                if size ~= nil then
                    local axes = slot_axes(spec, spec.layout, id, size, slot, item.width, frame)
                    for _, a in ipairs(axes) do
                        if a.slot_px < a.min_px then
                            record_warning(found, {
                                code = "slot_too_small", tile = id, layout = item.name, board_width = item.width,
                                axis = a.axis, slot_px = a.slot_px, min_px = a.min_px,
                            }, opts, tree, slot)
                        end
                    end
                end
            end
        end
    end
    return found
end

-- ── the summary at board widths ──────────────────────────────────────

-- The width at which each tree starts, as the board reads it: the page's own breakpoints, or when it has none the
-- board widths of the page (compile.lua `widths`) for the names that it has trees for; laid over the library's
-- widths (layoutWithWidths in lib/size.ts, `$t` in vendor/layout/index.js). Ordered by name for ties.
local function thresholds(layout)
    local own = {}
    local declared = type(layout.breakpoints) == "table" and layout.breakpoints or {}
    if next(declared) ~= nil then
        own = declared
    else
        for name, width in pairs(board.WIDTHS) do
            if type(width) == "number" and width > 0 and layout.layouts[name] ~= nil then
                own[name] = width
            end
        end
    end
    local list, seen = {}, {}
    for _, item in ipairs(LIBRARY_BREAKPOINTS) do
        local width = type(own[item[1]]) == "number" and own[item[1]] or item[2]
        seen[item[1]] = true
        table.insert(list, { name = item[1], width = width })
    end
    for _, name in ipairs(sorted_keys(own)) do
        if not seen[name] and type(own[name]) == "number" then
            table.insert(list, { name = name, width = own[name] })
        end
    end
    return list
end

-- The name of the tree that the board uses at a canvas width: the tree with the largest threshold that is at or
-- below the width, else default. The board compares the width of its canvas (the layout manager's root,
-- measured by a ResizeObserver), and only trees that exist take part.
-- Ties between two breakpoints of the same width are not ordered as on the board: the board keeps the key order of
-- the JSON object, which a Lua table does not keep, so the library names come first and then the others by name.
local function tree_name(layout, canvas_width)
    local best
    for _, item in ipairs(thresholds(layout)) do
        if layout.layouts[item.name] ~= nil and canvas_width >= item.width then
            if best == nil or item.width > best.width then
                best = item
            end
        end
    end
    return best and best.name or "default"
end

-- The layout that the board receives for a spec: the stored (or hand-written) one, else the one that the engine
-- derives from the rows. Returns the layout, or nil plus an error.
local function layout_of(spec, opts, frame)
    if type(spec.layout) == "table" and type(spec.layout.layouts) == "table" then
        return spec.layout
    end
    if type(spec.rows) ~= "table" then
        return nil, { code = "invalid_spec", message = "the page has neither rows nor a layout" }
    end
    local controls = {}
    for _, id in ipairs(type(spec.header) == "table" and type(spec.header.controls) == "table" and spec.header.controls or {}) do
        controls[id] = true
    end
    local size_for, tiles = tile_sizer(spec, opts), {}
    for id in pairs(spec.tiles or {}) do
        if not controls[id] then
            local entry = size_for(id)
            if entry == nil then
                return nil, { code = "invalid_spec", message = "tile '" .. tostring(id) .. "' has no size claim", tile = id }
            end
            tiles[id] = { size = entry }
        end
    end
    local built, errors = layout_lib.build(spec.rows, tiles, { frame_x = frame.x, frame_y = frame.y })
    if not built then
        local first = errors[1]
        return nil, { code = "invalid_spec", message = "rows: " .. tostring(first.message), tile = first.tile }
    end
    built.row_height = type(spec.layout) == "table" and spec.layout.row_height or nil
    return built
end

-- Change height tracks only. A horizontal band's height belongs to the band,
-- while a vertical stack needs the sum of its children's height tracks.
local function resize(node, slots, targets)
    if node.panel then
        local slot = slots[node.panel]
        if not slot then return 0, false end
        local target = targets[node.panel]
        return target or slot.height, target ~= nil and target ~= slot.height
    end
    local height, dirty, children = 0, false, {}
    for i, child in ipairs(node.children) do
        local needed, changed = resize(child, slots, targets)
        children[i] = { height = needed, changed = changed }
        height = node.direction == "horizontal" and math.max(height, needed) or height + needed
        dirty = dirty or changed
    end
    if dirty and node.direction == "vertical" then
        -- Freeze the allocated height of flexible siblings before changing the
        -- container, so growing one track cannot take space from another.
        for i, child in ipairs(node.children) do
            local track = children[i]
            if track.height > 0 and (track.changed or not pixel_size(child.size)) then
                child.size = math.ceil(track.height) .. "px"
                if child.panel then child.minSize, child.maxSize = nil, nil end
            end
        end
    end
    return height, dirty
end

local function fixed_panels(node, fixed)
    if node.panel then fixed[node.panel] = node.fixed
    else
        for _, child in ipairs(node.children) do fixed_panels(child, fixed) end
    end
end

-- A band can contain parallel reading-and-chart stacks. Keep the reading
-- tracks aligned at the tallest reading claim, as in composed analysis rows.
local function paired_readings(node, tiles, bands)
    if not node.children then return end
    if node.direction == "horizontal" and #node.children > 1 then
        local ids = {}
        for _, child in ipairs(node.children) do
            local stack = child.direction == "vertical" and child.children
            local reading = stack and #stack == 2 and stack[1].panel
            local chart = reading and stack[2].panel
            if not chart or tiles[reading].type ~= "kpi" or not tiles[chart].type:match("^chart[.]") and tiles[chart].type ~= "chart" then
                break
            end
            ids[#ids + 1] = reading
        end
        if #ids == #node.children then bands[#bands + 1] = ids end
    end
    for _, child in ipairs(node.children) do paired_readings(child, tiles, bands) end
end

local KPI_SPARE_PX = 8

function M.size_build(spec, previews)
    local layout = spec.layout
    if board.rows_follow_content(layout) then return nil, nil end
    local frame = board.frame(spec)
    local minimum = M.tile_minimums(spec, { previews = previews })
    local raised, lower = {}, {}
    local widths_by_tree: {[string]: {number}} = {}
    local function add(name, width)
        widths_by_tree[name] = widths_by_tree[name] or {}
        table.insert(widths_by_tree[name], width)
    end
    for _, entry in ipairs(M.board_widths(layout, frame)) do add(entry.name, entry.width) end
    for _, entry in ipairs(thresholds(layout)) do
        if layout.layouts[entry.name] and not widths_by_tree[entry.name] then add(entry.name, entry.width) end
    end
    for _, width in ipairs(M.DEFAULT_WIDTHS) do
        local canvas = math.max(width, board.MIN_WIDTH + frame.x)
        add(tree_name(layout, canvas), canvas)
    end
    for _, name in ipairs(sorted_keys(layout.layouts)) do
        local tree = layout.layouts[name]
        local needed, slots, targets, fixed = {}, {}, {}, {}
        fixed_panels(tree, fixed)
        local width_max = 0
        for _, width in ipairs(widths_by_tree[name] or {}) do
            local measured = M.resolve(tree, width, true)
            for id, slot in pairs(measured) do
                local size = minimum(id, slot.width, width)
                if size then needed[id] = math.max(needed[id] or 0, math.ceil(size.hmin + frame.y)) end
                if width > width_max then slots[id] = slot end
            end
            width_max = math.max(width, width_max)
        end
        local bands, paired = {}, {}
        paired_readings(tree, spec.tiles, bands)
        for _, ids in ipairs(bands) do
            local tallest = 0
            for _, id in ipairs(ids) do
                tallest = math.max(tallest, needed[id] or 0, fixed[id] and slots[id].height or 0)
            end
            for _, id in ipairs(ids) do paired[id] = tallest end
        end
        for id, claim in pairs(needed) do
            local prior = slots[id].height
            local height = fixed[id] and claim or paired[id] or claim
            local kind = spec.tiles[id].type
            -- In a page of rows, a row with another tile keeps the height of that tile (resize takes the tallest).
            local by_content = kind == "table" or (spec.rows ~= nil and kind == "kpi")
            -- The estimate of a number card can be 5 px short of what the browser draws.
            if by_content and kind == "kpi" and not fixed[id] and height < prior then height = math.min(prior, height + KPI_SPARE_PX) end
            local excess = prior - height
            local compact = spec.composition or paired[id] or by_content or (excess > 160 and excess > 0.4 * prior)
            if (not spec.rows or by_content) and (height > prior or (not fixed[id] and compact)) then
                targets[id] = height
            end
        end
        local height, changed = resize(tree, slots, targets)
        if changed and tree.direction == "horizontal" then
            tree.size = math.ceil(height) .. "px"
            layout.layouts[name] = { direction = "vertical", children = { tree } }
        end
        if changed then
            local after = M.resolve(layout.layouts[name], width_max)
            for _, id in ipairs(sorted_keys(after)) do
                local old_slot, new_slot = slots[id], after[id]
                local before = old_slot and math.floor(tonumber(old_slot.height) or 0)
                local now = new_slot and new_slot.height
                if before and now and before ~= now then
                    local list = now > before and raised or lower
                    list[#list + 1] = { tile = id, layout = name, from_px = before, to_px = now }
                end
            end
        end
    end
    return #raised > 0 and raised or nil, #lower > 0 and lower or nil
end

function M.fit_inputs(spec, captures)
    local frame = board.frame(spec)
    local layout, err = layout_of(spec, nil, frame)
    if not layout then return nil, err end
    local names = {}
    local narrowest = board.MIN_WIDTH + frame.x
    for _, capture in ipairs(captures) do
        names[capture.width] = tree_name(layout, math.max(capture.width, narrowest))
    end
    return layout, nil, names, M.tile_minimums(spec), frame.y
end

-- The board widths to measure so that each tree of the page has a capture: the narrowest width at which a tree without a
-- capture is in use, and the width of the user's open board when no capture has it. Text wraps most at the narrowest
-- width, so a height that fits there fits at the other widths of the tree.
function M.unmeasured_widths(spec, captures, open_width)
    local layout = M.fit_inputs(spec, captures)
    if not layout then return {} end
    local covered, seen, out = {}, {}, {}
    local narrowest = board.MIN_WIDTH + board.frame(spec).x
    local function cover(width)
        seen[width] = true
        covered[tree_name(layout, math.max(width, narrowest))] = true
    end
    for _, capture in ipairs(captures) do cover(capture.width) end
    if open_width and open_width >= M.MEASURE_MIN and open_width <= M.MEASURE_MAX and not seen[open_width] then
        seen[open_width] = true
        out[#out + 1] = open_width
    end
    local starts = {}
    for _, item in ipairs(thresholds(layout)) do starts[item.name] = item.width end
    for _, name in ipairs(sorted_keys(layout.layouts)) do
        local width = math.max(M.MEASURE_MIN, starts[name] or 0)
        -- A phone, or the narrowest board when a breakpoint begins below the phone.
        if name == "default" then width = tree_name(layout, M.PHONE_WIDTH) == name and M.PHONE_WIDTH or math.max(M.MEASURE_MIN, math.ceil(narrowest)) end
        if not covered[name] and not seen[width] and width <= M.MEASURE_MAX and tree_name(layout, width) == name then
            seen[width] = true
            out[#out + 1] = width
        end
    end
    return out
end

-- ── the widths of a hand-written tree ────────────────────────────────

-- True when each panel is as wide as need(id, width) and no row is wider than its place.
local function fits_width(node, width, need)
    if not is_tree(node) then return type(node) ~= "table" or math.floor(width + 1e-6) >= need(node.panel, width) end
    if node.direction ~= "horizontal" then
        for _, child in ipairs(node.children) do
            if not fits_width(child, width, need) then return false end
        end
        return true
    end
    local lengths, total = distribute(node.children, width, true), 0
    for index, child in ipairs(node.children) do
        if not fits_width(child, lengths[index], need) then return false end
        total = total + (lengths[index] or 0)
    end
    return total <= width + 0.5
end

-- A copy of a tree in which each panel of a row keeps its claimed width, and its neighbours give the room. A group has
-- no minimum width of its own. Columns in percent become the same shares of the free width, so that they can give room.
local function with_claimed_widths(node, need)
    local out = {}
    for key, value in pairs(node) do out[key] = value end
    if not is_tree(node) then return out end
    local percent = node.direction == "horizontal"
    for _, child in ipairs(node.children) do percent = percent and parse_size(child.size) == "pct" end
    out.children = {}
    for index, child in ipairs(node.children) do
        local entry = with_claimed_widths(child, need)
        if percent then entry.size = entry.size:gsub("%%$", "fr") end
        if node.direction == "horizontal" and entry.panel then
            local claim: number = math.max(need(entry.panel) or 0, pixel_size(entry.minSize) or 0)
            entry.minSize = claim .. "px"
            if (pixel_size(entry.maxSize) or claim) < claim then entry.maxSize = nil end
        end
        out.children[index] = entry
    end
    return out
end

local function one_column(node)
    if not is_tree(node) then return true end
    if node.direction == "horizontal" and #node.children > 1 then return false end
    for _, child in ipairs(node.children) do
        if not one_column(child) then return false end
    end
    return true
end

-- Repairs the widths of a hand-written layout in place. A panel that is too narrow at the start of its tree gets room
-- from its neighbours. Without room, the tree starts at the first width where it fits, at most MAIN_WIDTH, and the
-- smaller tree serves the widths below. When MAIN_WIDTH shows one column and the next tree has several that fit there,
-- that tree starts at MAIN_WIDTH. Returns one sentence for each change, or nil.
function M.fit_widths(spec)
    local layout = spec.layout
    if spec.rows ~= nil or spec.composition ~= nil or type(layout) ~= "table" or type(layout.layouts) ~= "table" then return nil end
    local frame = board.frame(spec)
    local minimum = M.tile_minimums(spec)
    local board_width = 0
    local function need(id, width)
        local size = minimum(id, width, board_width)
        if not size then return 0 end
        return math.ceil(width and width_min(spec.tiles[id], size, { width = width }, board_width, frame) or size.wmin + frame.x)
    end
    local function fits(tree, width)
        board_width = width
        return fits_width(tree, width, need)
    end
    local used = {}
    for _, item in ipairs(thresholds(layout)) do
        if layout.layouts[item.name] and item.name ~= "default" then used[#used + 1] = { name = item.name, width = item.width } end
    end
    table.sort(used, function(a, b) return a.width < b.width end)
    local notes = {}
    local function start_at(item, width)
        if type(layout.breakpoints) ~= "table" or next(layout.breakpoints) == nil then
            layout.breakpoints = {}
            for _, other in ipairs(used) do layout.breakpoints[other.name] = other.width end
        end
        item.width, layout.breakpoints[item.name] = width, width
    end
    local function repair(item, start, last)
        local tree = layout.layouts[item.name]
        if fits(tree, start) then return end
        local wider = with_claimed_widths(tree, need)
        local low, high = start, last
        if high < low or not fits(wider, high) then return end
        while low < high do
            local middle = math.floor((low + high) / 2)
            if fits(wider, middle) then high = middle else low = middle + 1 end
        end
        layout.layouts[item.name] = wider
        if low == start then
            notes[#notes + 1] = ("The engine widened the narrow places of the layout %s from %d px."):format(item.name, start)
        else
            start_at(item, low)
            notes[#notes + 1] = ("The layout %s now starts at a board width of %d px, not %d px, because its tiles do not fit side by side below."):format(item.name, low, start)
        end
    end
    local narrowest = math.ceil(board.MIN_WIDTH + frame.x)
    if layout.layouts.default then repair({ name = "default" }, narrowest, narrowest) end
    for index, item in ipairs(used) do
        local start, upper = math.max(narrowest, math.ceil(item.width)), used[index + 1]
        repair(item, start, math.max(start, math.min(M.MAIN_WIDTH, upper and upper.width - 1 or M.MAIN_WIDTH)))
    end
    local current = tree_name(layout, M.MAIN_WIDTH)
    for _, item in ipairs(used) do
        if item.width > M.MAIN_WIDTH then
            local tree = layout.layouts[item.name]
            local wider = fits(tree, M.MAIN_WIDTH) and tree or with_claimed_widths(tree, need)
            if one_column(layout.layouts[current]) and not one_column(tree) and fits(wider, M.MAIN_WIDTH) then
                local before = item.width
                if (layout.breakpoints or {})[current] == M.MAIN_WIDTH then
                    -- Two trees never start at the same width, so the tree of this width takes the columns.
                    layout.layouts[current] = with_claimed_widths(tree, need)
                    notes[#notes + 1] = ("The layout %s now has the columns of %s, because they fit at its start of %d px."):format(current, item.name, M.MAIN_WIDTH)
                    break
                end
                layout.layouts[item.name] = wider
                start_at(item, M.MAIN_WIDTH)
                notes[#notes + 1] = ("The layout %s now starts at a board width of %d px, not %d px: an app with a side menu has a board of about %d px in a 1440 px window.")
                    :format(item.name, M.MAIN_WIDTH, before, M.MAIN_WIDTH)
            end
            break
        end
    end
    return #notes > 0 and notes or nil
end

-- A warning when a page with several charts or readings shows every tile in one column at MAIN_WIDTH.
function M.stacked_desktop(spec, opts)
    local layout = layout_of(spec, opts, board.frame(spec))
    if not layout then return nil end
    local name = tree_name(layout, M.MAIN_WIDTH)
    local tree = layout.layouts[name]
    if not is_tree(tree) or not one_column(tree) then return nil end
    local placed, narrow = 0, 0
    for id in pairs(M.resolve(tree, M.MAIN_WIDTH)) do
        local tile = spec.tiles[id]
        placed = placed + 1
        if tile and tile.type ~= "table" and tile.type ~= "text" and tile.type ~= "stats" then narrow = narrow + 1 end
    end
    if placed < 4 or narrow < 3 then return nil end
    return {
        code = "stacked_desktop", layout = name, board_width = M.MAIN_WIDTH,
        message = ("Every tile stands in one column at a board width of %d px, the usual desktop board of an app with a side menu. Put related tiles side by side: two or three columns from 1100 px."):format(M.MAIN_WIDTH),
    }
end

-- For each requested board width: the tree in use, the size of every tile's slot, and the slots that are smaller
-- than the tile's claim plus the frame (a slot equal to the minimum fits). `widths` is a list of board widths in
-- pixels (default M.DEFAULT_WIDTHS); the answer has one entry for each, in the order given. A width below the
-- narrowest canvas (a 320 px tile plus its frame, 364 px) is measured at that canvas, because the board cannot be
-- narrower. Slots are ordered by tile id. A tile with no size claim has a slot and no too_small entry.
function M.at_widths(spec, widths, opts)
    if type(spec) ~= "table" then
        return nil, { code = "invalid_spec", message = "the spec must be a table" }
    end
    widths = widths or M.DEFAULT_WIDTHS
    if type(widths) ~= "table" then
        return nil, { code = "invalid_widths", message = "widths must be a list of numbers" }
    end
    for index, width in ipairs(widths) do
        if type(width) ~= "number" or width ~= width or width == math.huge or width == -math.huge then
            return nil, { code = "invalid_widths", message = "width " .. index .. " must be a number" }
        end
    end
    local frame = board.frame(spec)
    local layout, err = layout_of(spec, opts, frame)
    if not layout then
        return nil, err
    end
    -- The board sets the minimum of its canvas to 320 plus the frame width of the page (`--dash-board-min`,
    -- dashboard-board.vue:72, minBoardWidth in lib/size.ts:18), so it is 364 px for frame version 2 and 334 px for older pages.
    local narrowest = board.MIN_WIDTH + frame.x
    local minimum = M.tile_minimums(spec, opts)
    local out = {}
    for _, requested in ipairs(widths) do
        local board_width = math.floor(requested)
        local name = tree_name(layout, math.max(board_width, narrowest))
        local entry = { board_width = board_width, layout = name, slots = {}, too_small = {} }
        local canvas_width = math.max(board_width, narrowest)
        local found = M.resolve(layout.layouts[name], canvas_width, true)
        for _, id in ipairs(sorted_keys(found)) do
            local slot = found[id]
            local size = minimum(id, slot.width, canvas_width)
            table.insert(entry.slots, { tile = id, width_px = math.floor(slot.width),
                height_px = not board.rows_follow_content(layout) and math.floor(slot.height) or nil })
            if size ~= nil then
                local axes = slot_axes(spec, layout, id, size, slot, canvas_width, frame)
                for _, a in ipairs(axes) do
                    if a.slot_px < a.min_px then
                        record_warning(entry.too_small, { tile = id, axis = a.axis, slot_px = a.slot_px, min_px = a.min_px },
                            opts, layout.layouts[name], slot)
                    end
                end
            end
        end
        table.insert(out, entry)
    end
    return out
end

-- The strips of readings that a taller table or chart in the same row stretches, so that most of their card is empty:
-- { tile, by, gap_px }. A strip that is a list fits there and is left out.
local STRETCH_PX = 60
function M.stretched_strips(spec, board_width, opts)
    local frame, out = board.frame(spec), {}
    local layout = layout_of(spec, opts, frame)
    local tree = layout and layout.layouts[tree_name(layout, board_width)]
    if not tree then return out end
    local slots, minimum = M.resolve(tree, board_width, true), M.tile_minimums(spec, opts)
    -- The least height of a node, and its table or chart, if any.
    local function need(node)
        if node.panel then
            local tile, slot = spec.tiles[node.panel], slots[node.panel]
            local size = slot and minimum(node.panel, slot.width, board_width)
            local tall = tile and (tile.type == "table" or tile.type:sub(1, 5) == "chart") and node.panel or nil
            return size and size.hmin or 0, tall
        end
        local height, found = 0, nil
        for _, child in ipairs(node.children or {}) do
            local own, tall = need(child)
            height = node.direction == "horizontal" and math.max(height, own) or height + own
            found = found or tall
        end
        return height, found
    end
    local function visit(node)
        for index, child in ipairs(node.children or {}) do
            local tile = child.panel and spec.tiles[child.panel]
            if node.direction == "horizontal" and tile and tile.type == "stats" and (tile.options or {}).layout ~= "list" then
                local own = need(child)
                for other, peer in ipairs(node.children) do
                    local height, tall = need(peer)
                    if other ~= index and tall and height - own > STRETCH_PX then
                        out[#out + 1] = { tile = child.panel, by = tall, gap_px = math.floor(height - own) }
                        break
                    end
                end
            end
            visit(child)
        end
    end
    visit(tree)
    return out
end

-- Check the smallest canvas that uses each desktop layout. Include the
-- active tree at 1000 px when the page uses the default tree on desktop.
function M.wide_figures(spec, previews)
    local frame = board.frame(spec)
    local layout = layout_of(spec, nil, frame)
    local warnings = {}
    if not layout then return warnings end
    local figures = {}
    for id, tile in pairs(spec.tiles or {}) do
        local options = tile.options
        if tile.type == "kpi" and type(options) == "table" and options.size == "hero" then
            local em, size = claims.hero_figure(options, claims.sample(tile, spec.data, "value", previews))
            if em then figures[id] = { em = em, size = size, compact = options.format == "compact" } end
        end
    end
    if next(figures) == nil then return warnings end
    local widths, seen = { 1000 }, {}
    for _, entry in ipairs(thresholds(layout)) do
        if entry.width > 1000 and layout.layouts[entry.name] and not seen[entry.width] then
            widths[#widths + 1] = entry.width
            seen[entry.width] = true
        end
    end
    table.sort(widths)
    for _, width in ipairs(widths) do
        local name = tree_name(layout, width)
        local slots = M.resolve(layout.layouts[name], width)
        for _, id in ipairs(sorted_keys(figures)) do
            local figure, slot = figures[id], slots[id]
            local content = slot and math.max(0, slot.width - frame.x)
            local fits = content and math.floor(content / figure.em)
            local drawn = content and claims.drawn_hero_size(figure.size, content, width)
            if drawn and drawn * figure.em > content then
                warnings[#warnings + 1] = {
                    code = "wide_figure", tile = id, layout = name, board_width = width,
                    content_width = content, hero_size = figure.size, max_hero_size = fits,
                    message = (figure.compact and "" or 'Set format="compact" first: it shows 2876912 as 2.88M. Else ')
                        .. (fits >= 32 and ("set hero_size to " .. fits .. " px or less.") or "widen the slot."),
                }
            end
        end
    end
    return warnings
end

return M
