-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local types = require("types")

local M = { FIELDS = { "title", "description" } }

-- Related-item queries read at most this many bytes of the item text.
local QUERY_BYTES = 2000

local function text(value: unknown): string?
    if type(value) ~= "string" then return nil end
    local clean = value:gsub("%z", " ")
    if not clean:find("%S") then return nil end
    return clean
end

local function utf8_prefix(value: string, limit: integer): string
    if #value <= limit then return value end
    local cut = limit
    while cut > 0 do
        local byte = value:byte(cut + 1)
        if not byte or byte < 0x80 or byte >= 0xC0 then break end
        cut = cut - 1
    end
    return value:sub(1, cut)
end

-- The indexed text of an item: its title and description. An item without
-- either has no document.
function M.document(item_id: string, updated_seq: integer, values: { [string]: unknown }?): types.Document
    local title = values and text(values.title)
    local description = values and text(values.description)
    local parts: { string } = {}
    if title then parts[#parts + 1] = title end
    if description then parts[#parts + 1] = description end
    return { item_id = item_id, updated_seq = updated_seq, title = title,
        content = #parts > 0 and table.concat(parts, "\n\n") or nil }
end

function M.query(values: { [string]: unknown }?): string?
    local content = M.document("", 0, values).content
    return content and utf8_prefix(content, QUERY_BYTES)
end

function M.title(values: { [string]: unknown }?): string
    return values and text(values.title) or ""
end

return M
