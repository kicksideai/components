-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")

local SOURCE_TYPE = "kickside.dashboards.source"
local CONTRACT = "kickside.dashboards:source"
local FIELDS = {
    "type", "implements", "title", "description", "target_schema", "query_schema",
    "changes", "shared", "max_rows", "list", "describe", "read", "version",
}

local function declaration(entry)
    local meta = entry and entry.meta
    if not meta or meta.type ~= SOURCE_TYPE or meta.implements ~= CONTRACT then return nil end
    local source = { id = entry.id, meta = {} }
    for _, field in ipairs(FIELDS) do
        source.meta[field] = meta[field]
    end
    return source
end

local function lookup(args)
    if args.id ~= nil then
        local entry = registry.get(args.id)
        return declaration(entry)
    end

    local entries, err = registry.find({ ["meta.type"] = SOURCE_TYPE })
    if err then return nil, err end
    local sources = {}
    for _, entry in ipairs(entries) do
        local source = declaration(entry)
        if source then sources[#sources + 1] = source end
    end
    table.sort(sources, function(a, b) return a.id < b.id end)
    return sources
end

return { lookup = lookup }
