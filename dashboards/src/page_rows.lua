-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The rows that a page keeps (interfaces.md section c).
--
-- A page published with `rows` and no `layout` keeps its rows next to the layout that the engine derived
-- from them. A page published with a hand-written `layout` keeps no rows (spec.validate drops them), and a
-- page published before RC2 never had any. Such a page is not editable by rows.
--
--   page_rows.of(spec)        the stored rows (a list of rows of tile ids or { tile, emphasis }), or nil when the page has none
--   page_rows.editable(spec)  true, or false plus the code "layout_not_editable"
local M = {}

local function is_slot(slot)
    if type(slot) == "string" then
        return slot ~= ""
    end
    return type(slot) == "table" and type(slot.tile) == "string" and slot.tile ~= ""
end

-- The rows of a stored spec, or nil. A value that is not a list of non-empty lists of slots is no rows.
function M.of(spec)
    if type(spec) ~= "table" or type(spec.rows) ~= "table" or #spec.rows == 0 then
        return nil
    end
    for _, row in ipairs(spec.rows) do
        if type(row) ~= "table" or #row == 0 then
            return nil
        end
        for _, slot in ipairs(row) do
            if not is_slot(slot) then
                return nil
            end
        end
    end
    return spec.rows
end

-- The setting that the layout of a page keeps when it is built again from the rows or replaced: { row_height }, or nil
-- for a page that sets none (spec.validate reads it beside rows).
function M.layout_setting(spec)
    local mode = type(spec.layout) == "table" and spec.layout.row_height or nil
    return mode and { row_height = mode } or nil
end

function M.editable(spec)
    if M.of(spec) == nil then
        return false, "layout_not_editable"
    end
    return true
end

return M
