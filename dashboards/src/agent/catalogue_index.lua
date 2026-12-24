-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The index of the catalogue for the DashboardCatalogue tool: the name, the title and one line of each entry,
-- in at most INDEX_LIMIT characters, with no entry left out.
local catalogue = require("catalogue")
local json = require("json")

local M = {}

M.INDEX_LIMIT = 8000

-- The listed parts of the document, with the field that names an entry.
local LISTS = {
    { part = "tiles", name = "tile" },
    { part = "surfaces", name = "name" },
    { part = "points", name = "id" },
    { part = "mappers", name = "id" },
    { part = "actions", name = "id" },
    { part = "docs", name = "id" },
}

local function cut(text, limit)
    if #text <= limit then
        return text
    end
    -- Cut at a character boundary, not inside a UTF-8 sequence.
    local stop = limit
    while stop > 0 and text:byte(stop + 1) and text:byte(stop + 1) >= 0x80 and text:byte(stop + 1) < 0xC0 do
        stop = stop - 1
    end
    return text:sub(1, stop)
end

-- The first sentence of a description on one line, at most `limit` bytes.
local function one_line(text, limit)
    if limit <= 0 or type(text) ~= "string" then
        return nil
    end
    local line = text:gsub("%s+", " "):gsub("^ ", ""):gsub(" $", "")
    local sentence = line:match("^(.-[%.!?])%s") or line
    sentence = cut(sentence, limit)
    return sentence ~= "" and sentence or nil
end

local function entries(doc, line_limit, title_limit)
    local out = {}
    for _, list in ipairs(LISTS) do
        local items = {}
        for _, item in ipairs(doc[list.part] or {}) do
            items[#items + 1] = {
                name = item[list.name],
                title = type(item.title) == "string" and cut(item.title, title_limit) or nil,
                line = one_line(item.description, line_limit),
            }
        end
        out[list.part] = items
    end
    return out
end

-- The index of a catalogue document. It lists every entry of every list. When the text would be longer than
-- INDEX_LIMIT, the lines and then the titles are made shorter until it fits; no entry is left out.
function M.index(doc)
    local parts = {}
    for _, name in ipairs(catalogue.PARTS) do
        parts[#parts + 1] = name
    end
    local out
    for _, sizes in ipairs({ { 90, 60 }, { 60, 60 }, { 40, 40 }, { 20, 40 }, { 0, 40 }, { 0, 24 }, { 0, 0 } }) do
        out = entries(doc, sizes[1], sizes[2])
        out.schema = doc.schema
        out.generated_at = doc.generated_at
        out.index = true
        out.parts = parts
        out.hint = "This is an index. Call DashboardCatalogue with `kind` (one or more of `parts`) for the details of the "
            .. "parts you use, and with `query` to keep the entries that match a word."
        local text = json.encode(out)
        if type(text) == "string" and #text <= M.INDEX_LIMIT then
            break
        end
    end
    return out
end

return M
