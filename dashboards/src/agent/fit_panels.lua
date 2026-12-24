-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local check_layout = require("check_layout")
local board = require("board")

local M = {}
-- The answer for a page with content rows (layout.row_height): the board gives each tile the height that it needs.
M.BY_CONTENT = "Rows take the height of their content on this page, so there is no panel height to fit."
function M.by_content(spec) return board.rows_follow_content(spec.layout) end
local INTRINSIC = { text = true, kpi = true, stats = true, table = true }

local function fitted_heights(spec, layout, captures, names, minimum, frame_y)
    local by_tree = {}
    local measured, widths = {}, {}
    for _, capture in ipairs(captures) do
        local name = names[capture.width]
        widths[name] = math.max(widths[name] or 0, capture.width)
        local heights = by_tree[name] or {}
        by_tree[name] = heights
        measured[name] = measured[name] or {}
        local slots = check_layout.resolve(layout.layouts[name], capture.width)
        local captured_tables = {}
        for _, item in ipairs(capture.panel_measurements) do
            local tile = spec.tiles[item.tile]
            if tile and tile.type == "table" and type(item.content_px) == "number" then
                captured_tables[item.tile] = true
            end
            if tile and slots[item.tile] and INTRINSIC[tile.type] and type(item.content_px) == "number" then
                local size = tile.type ~= "text" and minimum(item.tile, slots[item.tile].width, capture.width)
                local min = size and (tonumber(size.hmin) or 0) + frame_y or 0
                local content = item.content_px
                if tile.type == "text" then
                    content = math.max(content, item.fit_content_px or content)
                elseif tile.type == "table" then
                    content = math.min(content, item.fit_content_px or content)
                end
                local height = math.max(min, content + (item.padding_px or 24))
                heights[item.tile] = math.max(heights[item.tile] or 0, height, 1)
                measured[name][item.tile] = true
            end
        end
        for id, slot in pairs(slots) do
            local kind = spec.tiles[id].type:match("^[^.]+")
            local size = minimum(id, slot.width, capture.width)
            if (kind == "chart" or (kind == "table" and not captured_tables[id])) and size then
                heights[id] = math.max(heights[id] or 0, slot.height, size.hmin + frame_y)
            end
        end
    end
    return by_tree, measured, widths
end

-- A slot's size is along its parent's axis. Horizontal children keep their width.
local function fit(node, direction, heights, slots, path, changes)
    if node.panel then
        local height = heights[node.panel]
        if height and direction == "vertical" then
            local size = math.ceil(height) .. "px"
            if node.size ~= size then
                changes[#changes + 1] = path .. " (" .. node.panel .. ") " .. tostring(node.size) .. " to " .. size
                node.size = size
            end
        end
        return height or (slots[node.panel] and slots[node.panel].height) or 0, height ~= nil
    end

    local height, fitted = 0, false
    for i, child in ipairs(node.children) do
        local child_height, changed = fit(child, node.direction, heights, slots, path .. "." .. i, changes)
        if node.direction == "horizontal" then
            height = math.max(height, child_height)
        else
            height = height + child_height
        end
        fitted = fitted or changed
    end
    if fitted and direction == "vertical" then
        local size = math.ceil(height) .. "px"
        if node.size ~= size then
            changes[#changes + 1] = path .. " " .. tostring(node.size or "auto") .. " to " .. size
            node.size = size
        end
    end
    return height, fitted
end

function M.apply(spec, captures, copy, sorted_keys)
    if M.by_content(spec) then return { layout = copy(spec.layout), changes = {}, unmeasured = {}, measured = {} } end
    local layout, problem, names, minimum, frame_y = check_layout.fit_inputs(spec, captures)
    if not layout then return nil, problem end
    layout = copy(layout)
    local heights, measured, widths = fitted_heights(spec, layout, captures, names, minimum, tonumber(frame_y) or 0)
    local changes, unmeasured = {}, {}
    for _, name in ipairs(sorted_keys(layout.layouts)) do
        local tree = layout.layouts[name]
        if heights[name] and next(heights[name]) then
            local slots = check_layout.resolve(tree, widths[name])
            local parent = tree.direction == "horizontal" and "vertical" or nil
            local _, fitted = fit(tree, parent, heights[name], slots, name, changes)
            if parent and fitted then
                layout.layouts[name] = { direction = "vertical", children = { tree } }
            end
        else
            unmeasured[#unmeasured + 1] = name
        end
    end
    return { layout = layout, changes = changes, unmeasured = unmeasured, measured = measured }
end

return M
