-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The DashboardCatalogue tool (discovery contract section 3). With `kind`, it returns the catalogue document
-- with the same filters as GET /api/v1/dashboards/catalogue. Without `kind`, it returns an index: the name,
-- the title and one line of each entry, so that the answer stays short (at most INDEX_LIMIT characters) and
-- the agent asks for the parts it needs. Any agent may call it: listing grants nothing, and reads and
-- actions check access when they run.
local catalogue = require("catalogue")
local index = require("catalogue_index")

-- `surface` is the singular form of the part `surfaces`, as the guidance of the trait spells it.
local function plural(kind)
    local out = {}
    for part in kind:gmatch("[^,%s]+") do
        out[#out + 1] = part == "surface" and "surfaces" or part
    end
    return table.concat(out, ",")
end

local function handler(params)
    params = type(params) == "table" and params or {}
    local kind = params.kind
    if kind == "" then
        kind = nil
    elseif type(kind) == "string" then
        kind = plural(kind)
    end
    local doc, err = catalogue.document({ kind = kind, q = params.query })
    if not doc then
        return { ok = false, error = { code = "invalid_kind", message = tostring(err) } }
    end
    if kind == nil then
        return index.index(doc)
    end
    if doc.surfaces then
        -- The custom properties that the tiles read, from the css blocks of their components.
        doc.tile_style_hooks = catalogue.style_hooks()
        doc.css_name_selectors = "`data-page-name` and `data-tile-name` hold the effective name. "
            .. "Use the `name` set by the page or tile. If it has no `name`, use its id with every `_` replaced by `-`. "
            .. 'For example, a tile with id `sessions_by_month` and no name matches `[data-tile-name="sessions-by-month"]`.'
    end
    return doc
end

return { handler = handler }
