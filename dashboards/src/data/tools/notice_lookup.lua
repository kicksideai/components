-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")

local function namespace(id)
    if type(id) == "string" and #id <= 512 then
        return id:match("^([^:%c%s]+):[^:%c%s]+$")
    end
end

local function read_enabled()
    local entry = registry.get("kickside.dashboards:live_settings")
    return type(entry) == "table" and type(entry.meta) == "table" and entry.meta.change_notices ~= false
end

local function lookup(input)
    local readers = type(input) == "table" and input.readers
    local found = {}
    local result = { enabled = read_enabled(), found = found }
    if type(readers) ~= "table" then return result end

    local requested = {}
    for i = 1, 16 do
        local reader = readers[i]
        if namespace(reader) then requested[reader] = true end
    end
    if next(requested) == nil then return result end

    local entries, err = registry.find({
        ["meta.type"] = "kickside.dashboards.notices",
        ["meta.implements"] = "kickside.dashboards:source",
    })
    if err then return nil, err end
    for _, entry in ipairs(entries) do
        local reader = entry.meta.reader
        if requested[reader] and namespace(reader) == namespace(entry.id) then
            found[reader] = true
        end
    end
    if requested["kickside.workflows.data:readable"] and registry.get("kickside.workflows.data:readable") ~= nil then
        found["kickside.workflows.data:readable"] = true
    end
    return result
end

return { lookup = lookup }
