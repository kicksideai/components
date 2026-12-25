-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Private registry lookup for source capabilities. Return only the requested
-- capabilities, so future lookups can add fields without exposing registry entries.
local registry = require("registry")
local time = require("time")
local notice_keys = require("notice_keys")
local args_lib = require("args")

local SETTINGS_ID = "kickside.dashboards:live_settings"
local WORKFLOW_READER = "kickside.workflows.data:readable"

-- The declarations are cached for 5 s in this process. The setting is read on each call, so
-- a changed setting applies to the next read.
local declarations, expires

-- Change notices are on only when the settings entry can be read and does not turn them off.
local function read_enabled()
    local entry = registry.get(SETTINGS_ID)
    return type(entry) == "table" and type(entry.meta) == "table" and entry.meta.change_notices ~= false
end

-- The places of parameters and the query schema of the source entries that `ids` names: id -> { param_places,
-- query_schema }. An entry that is missing or is not a source entry is not in the answer. An entry whose
-- param_places has one wrong text has no places. Nothing else of the entry leaves this function.
local function places_of(ids)
    local found = {}
    if type(ids) ~= "table" then
        return found
    end
    for i = 1, 16 do
        local id = ids[i]
        if notice_keys.namespace(id) then
            local entry = registry.get(id)
            local meta = entry and entry.meta
            if type(meta) == "table" and meta.type == "kickside.dashboards.source" and meta.implements == "kickside.dashboards:source" then
                found[id] = {
                    param_places = args_lib.valid_places(meta.param_places),
                    query_schema = type(meta.query_schema) == "table" and meta.query_schema or nil,
                }
            end
        end
    end
    return found
end

local function lookup(input)
    local source_entries = type(input) == "table" and input.source_entries
    local shared = {}
    if type(source_entries) == "table" then
        for i = 1, 16 do
            local id = source_entries[i]
            if notice_keys.namespace(id) then
                local entry = registry.get(id)
                local meta = entry and entry.meta
                if type(meta) == "table" and meta.type == "kickside.dashboards.source"
                    and meta.implements == "kickside.dashboards:source" and meta.shared == true then
                    shared[id] = true
                end
            end
        end
    end

    local now = time.now():unix_nano()
    if type(input) == "table" and type(input.notice_readers) == "table" and (not expires or now >= expires) then
        local entries, err = registry.find({
            ["meta.type"] = "kickside.dashboards.notices",
            ["meta.implements"] = "kickside.dashboards:source",
        })
        if not entries then
            return nil, err
        end
        local found = {}
        for _, entry in ipairs(entries) do
            local reader = entry.meta.reader
            local namespace = notice_keys.namespace(reader)
            if namespace and namespace == notice_keys.namespace(entry.id) then
                found[reader] = true
            end
        end
        -- live_service subscribes directly to kickside.workflows.runs completion events
        -- when workflows is installed, so workflow readable targets support instant push
        -- notices without coupling platform/workflows back to dashboards.
        if registry.get(WORKFLOW_READER) ~= nil then
            found[WORKFLOW_READER] = true
        end
        declarations = found
        expires = now + 5e9
    end

    local notices = {}
    local readers = type(input) == "table" and input.notice_readers
    if type(readers) == "table" then
        for i = 1, 16 do
            local reader = readers[i]
            if notice_keys.namespace(reader) and declarations[reader] then
                notices[reader] = true
            end
        end
    end
    return { enabled = read_enabled() == true, notices = notices, shared = shared, places = places_of(type(input) == "table" and input.places) }
end

return { lookup = lookup }
