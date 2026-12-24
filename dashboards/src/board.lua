-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Fixed numbers of the board and its tile frames (tile contract sections 5.4 to 5.6).
-- The tile helper and the board frontend carry the same numbers. Owner: coordinator.
local M = {}

-- Each side has a 12 px margin and 10 px padding; the footer reserves another 24 px.
M.FRAME_PADDING = 10
M.FRAME_X = 44
M.FRAME_Y = 68
M.FRAME_VERSION = 2

-- Unversioned stored pages predate the board padding and wider gutters.
function M.frame(spec)
    if spec.frame_version == M.FRAME_VERSION then
        return { x = M.FRAME_X, y = M.FRAME_Y, padding = M.FRAME_PADDING }
    end
    return { x = 14, y = 38, padding = 0 }
end

-- How the rows of a layout get their height (layout.row_height, tile contract section 5.6). `content` is the default:
-- the board measures the tiles in the browser, so a stored height is a first estimate, and for a chart the preferred
-- height. `fixed` keeps the stored heights.
M.ROW_HEIGHTS = { content = true, fixed = true }

function M.rows_follow_content(layout)
    return type(layout) ~= "table" or layout.row_height ~= "fixed"
end

-- The narrowest board width a tile must work at, in pixels.
M.MIN_WIDTH = 320

-- The narrowest canvas of the board: a tile alone on its row plus what its frame adds (364). The slot
-- warning of a hand-written layout (RC2-09) checks the default layout at this width.
M.MIN_BOARD_WIDTH = M.MIN_WIDTH + M.FRAME_X

-- The board width, in pixels, at which the layouts md, lg and xl start.
M.WIDTHS = { md = 640, lg = 1024, xl = 1440 }

return M
