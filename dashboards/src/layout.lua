-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The layout engine (tile contract section 5.7): builds the layout of a page from the agent's
-- rows of tile ids and the tiles' size claims, for each board width range.
-- Owner: WP3 (RC1).
--
--   layout.build(rows, tiles, opts) -> { breakpoints, layouts } or nil, errors
--
-- rows:  a list of rows; a row is a list of tile ids, or of { tile = id, emphasis = "high" }.
-- tiles: a map from tile id to a table with a merged size claim in `size` (a claim descriptor works).
-- opts:  { frame_x, frame_y, widths }; the defaults come from the board library.
-- errors: a list of { field = "rows", code = "invalid_spec", message, tile? }.
local board = require("board")

local M = {}

-- The layout names of the board width ranges above the default one, narrowest first.
M.NAMES = { "md", "lg", "xl" }

local function number_text(n)
    if n == math.floor(n) then
        return string.format("%d", n)
    end
    local text = string.format("%.3f", n):gsub("0+$", ""):gsub("%.$", "")
    return text
end

local function px(n)
    return number_text(n) .. "px"
end

local function fr(n)
    return number_text(n) .. "fr"
end

-- Reads the rows into a list of rows of { id, high }. Returns it, or nil plus errors.
local function read_rows(rows, tiles)
    local errors = {}
    local function err(message, tile)
        errors[#errors + 1] = { field = "rows", code = "invalid_spec", message = message, tile = tile }
    end
    if type(rows) ~= "table" or #rows == 0 then
        err("rows must be a list of rows, each a list of tile ids")
        return nil, errors
    end
    local out, seen = {}, {}
    for n, row in ipairs(rows) do
        if type(row) ~= "table" or #row == 0 then
            err("row " .. n .. " must be a list of tile ids")
        else
            local items, marked = {}, 0
            for _, slot in ipairs(row) do
                local id, high = slot, false
                if type(slot) == "table" then
                    id = slot.tile
                    if slot.emphasis ~= nil and slot.emphasis ~= "high" then
                        err("row " .. n .. ": emphasis of '" .. tostring(id) .. "' must be high", type(id) == "string" and id or nil)
                    end
                    high = slot.emphasis == "high"
                end
                if type(id) ~= "string" or tiles[id] == nil then
                    err("row " .. n .. " names a tile the page does not have: " .. tostring(id), type(id) == "string" and id or nil)
                elseif seen[id] then
                    err("tile '" .. id .. "' appears twice in the rows", id)
                else
                    seen[id] = true
                    if high then
                        marked = marked + 1
                    end
                    items[#items + 1] = { id = id, high = high }
                end
            end
            if marked > 1 then
                err("row " .. n .. " marks more than one tile with emphasis (at most one)")
            end
            out[#out + 1] = items
        end
    end
    local missing = {}
    for id in pairs(tiles) do
        if not seen[id] then
            missing[#missing + 1] = id
        end
    end
    table.sort(missing)
    for _, id in ipairs(missing) do
        err("tile '" .. id .. "' is not in the rows", id)
    end
    if #errors > 0 then
        return nil, errors
    end
    return out
end

-- The weight of a tile in a shared row: its preferred width, doubled for the main tile.
local function weight(size, high)
    return size.width.preferred * (high and 2 or 1)
end

-- Does the consecutive run items[i..j] fit in one row at board width W? A row of one tile always fits.
local function fits(items, i, j, W, fx)
    if i == j then
        return true
    end
    local total = 0
    for k = i, j do
        total = total + items[k].weight
    end
    local lo, hi = 0, nil
    for k = i, j do
        local size = items[k].size
        -- slot = W * weight / total; the content is slot - fx and must reach width.min.
        if W * items[k].weight < (size.width.min + fx) * total then
            return false
        end
        if size.height.min > lo then
            lo = size.height.min
        end
        local max = size.height.max
        if max ~= nil and (hi == nil or max < hi) then
            hi = max
        end
    end
    return hi == nil or lo <= hi
end

-- Splits a run of tiles into consecutive rows that each fit: the fewest rows, then the
-- shortest longest row, then more tiles in the earlier rows. Returns a list of { first, last }.
local function split(items, W, fx)
    local n = #items
    local fit = {}
    for i = 1, n do
        fit[i] = {}
        for j = i, n do
            fit[i][j] = fits(items, i, j, W, fx)
        end
    end
    -- fewest[i]: the fewest rows that cover items i..n
    local fewest = { [n + 1] = 0 }
    for i = n, 1, -1 do
        local best
        for j = i, n do
            if fit[i][j] then
                local r = 1 + (fewest[j + 1] or 0)
                if best == nil or r < best then
                    best = r
                end
            end
        end
        fewest[i] = best
    end
    local k = fewest[1]

    local best_runs, best_max
    local runs = {}
    local function better(candidate_max)
        if best_runs == nil or candidate_max < best_max then
            return true
        end
        if candidate_max > best_max then
            return false
        end
        for idx = 1, #runs do
            local a = runs[idx][2] - runs[idx][1]
            local b = best_runs[idx][2] - best_runs[idx][1]
            if a ~= b then
                return a > b
            end
        end
        return false
    end
    local function walk(i, left, longest)
        if best_max ~= nil and longest > best_max then
            return
        end
        if left == 0 then
            if i == n + 1 and better(longest) then
                best_max = longest
                best_runs = {}
                for idx, run in ipairs(runs) do
                    best_runs[idx] = { run[1], run[2] }
                end
            end
            return
        end
        for j = i, n do
            if fit[i][j] and fewest[j + 1] <= left - 1 and (left - 1 <= n - j) then
                runs[#runs + 1] = { i, j }
                walk(j + 1, left - 1, math.max(longest, j - i + 1))
                runs[#runs] = nil
            end
        end
    end
    walk(1, k, 0)
    return best_runs
end

-- The height of a row of tiles (step 5), without the frame.
local function row_height(items, first, last)
    if first == last then
        return items[first].size.height.preferred
    end
    local h, lo, hi = 0, 0, nil
    for k = first, last do
        local size = items[k].size
        if size.height.preferred > h then
            h = size.height.preferred
        end
        if size.height.min > lo then
            lo = size.height.min
        end
        local max = size.height.max
        if max ~= nil and (hi == nil or max < hi) then
            hi = max
        end
    end
    if h < lo then
        h = lo
    end
    if hi ~= nil and h > hi then
        h = hi
    end
    return h
end

-- The rows of one layout, as lists of tile items: the agent's rows with full-width tiles alone, then split.
local function layout_rows(agent_rows, W, fx)
    local out = {}
    for _, row in ipairs(agent_rows) do
        -- Step 2: a full-width tile has its own row; the tiles around it keep their order.
        local runs, current = {}, {}
        for _, item in ipairs(row) do
            if item.size.full_width then
                if #current > 0 then
                    runs[#runs + 1] = current
                    current = {}
                end
                runs[#runs + 1] = { item }
            else
                current[#current + 1] = item
            end
        end
        if #current > 0 then
            runs[#runs + 1] = current
        end
        for _, run in ipairs(runs) do
            for _, pair in ipairs(split(run, W, fx)) do
                local tiles = {}
                for k = pair[1], pair[2] do
                    tiles[#tiles + 1] = run[k]
                end
                out[#out + 1] = tiles
            end
        end
    end
    return out
end

local function panel_of(item, fx)
    local node = { panel = item.id, size = fr(item.weight) }
    local max = item.size.width.max
    if max ~= nil then
        node.maxSize = px(max + fx)
    end
    return node
end

-- The name of the layout that a board of this width uses: default below the md width, then md, lg
-- and xl from their widths up (tile contract section 5.6).
function M.layout_for(width, widths)
    widths = widths or board.WIDTHS
    local name = "default"
    for _, candidate in ipairs(M.NAMES) do
        if width >= widths[candidate] then
            name = candidate
        end
    end
    return name
end

function M.build(rows, tiles, opts)
    opts = opts or {}
    local fx = opts.frame_x or board.FRAME_X
    local fy = opts.frame_y or board.FRAME_Y
    local widths = opts.widths or board.WIDTHS
    if type(tiles) ~= "table" then
        return nil, { { field = "rows", code = "invalid_spec", message = "tiles must be a map" } }
    end
    for id, tile in pairs(tiles) do
        if type(tile) ~= "table" or type(tile.size) ~= "table" then
            return nil, { { field = "rows", code = "invalid_spec", message = "tile '" .. tostring(id) .. "' has no size claim", tile = tostring(id) } }
        end
    end
    local agent_rows, errors = read_rows(rows, tiles)
    if not agent_rows then
        return nil, errors
    end

    local list, ordered = {}, {}
    for n, row in ipairs(agent_rows) do
        list[n] = {}
        for k, slot in ipairs(row) do
            local size = tiles[slot.id].size
            local item = { id = slot.id, size = size, weight = weight(size, slot.high) }
            list[n][k] = item
            ordered[#ordered + 1] = item
        end
    end

    -- The default layout: one column in plan order. Each tile sits in a row of its own, so that its
    -- width.max (maxSize) holds in a narrow board as it does in the others.
    local column = {}
    for _, item in ipairs(ordered) do
        column[#column + 1] = {
            direction = "horizontal",
            size = px(item.size.height.preferred + fy),
            children = { panel_of(item, fx) },
        }
    end
    local layouts = { default = { direction = "vertical", children = column } }

    local breakpoints = {}
    for _, name in ipairs(M.NAMES) do
        local W = widths[name]
        breakpoints[name] = W
        local children = {}
        for _, row in ipairs(layout_rows(list, W, fx)) do
            local panels = {}
            for _, item in ipairs(row) do
                panels[#panels + 1] = panel_of(item, fx)
            end
            children[#children + 1] = {
                direction = "horizontal",
                size = px(row_height(row, 1, #row) + fy),
                children = panels,
            }
        end
        layouts[name] = { direction = "vertical", children = children }
    end
    return { breakpoints = breakpoints, layouts = layouts }
end

return M
