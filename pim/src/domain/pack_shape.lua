-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Pack validation and schema preparation for standalone kickside.pim.pack
-- entries and plugin-described packs.
local declaration = require("declaration")
local failure = require("failure")
local shape = require("shape")
local types = require("types")

local M = {}

local ENTRY_ID = "^[^:?%s]+:[^:?%s]+$"
local ALLOWED_DATA_KEYS: { [string]: boolean } = {
    ui_app = true, requires = true, declaration = true, starter = true,
}
local ALLOWED_STARTER_KEYS: { [string]: boolean } = {
    items = true, default = true,
}

local function invalid(message: string, id: string): error
    return failure.invalid(message, { code = "invalid_pack", pack = id })
end

local function nonblank_string(v: unknown): string?
    if type(v) ~= "string" or not v:match("%S") then return nil end
    return v
end

local function canonicalize(v: unknown): unknown
    if type(v) ~= "table" then return v end
    local out: { [unknown]: unknown } = {}
    for k, x in pairs(v :: { [unknown]: unknown }) do out[k] = canonicalize(x) end
    return out
end

-- validate checks pack metadata and data from either a standalone registry
-- entry (meta + data) or a plugin describe().packs item (flat or with data).
function M.validate(id: string, raw_meta: unknown, raw_data: unknown): (types.PackData?, error?)
    if type(id) ~= "string" or not id:match(ENTRY_ID) then
        return nil, invalid("pack id must be an exact registry id", tostring(id))
    end
    if type(raw_meta) ~= "table" then
        return nil, invalid("pack metadata must be an object", id)
    end
    local meta = raw_meta :: types.JsonObject
    if not nonblank_string(meta.title) then
        return nil, invalid("pack metadata requires title", id)
    end
    for _, key in ipairs({ "version", "icon", "description" }) do
        if meta[key] ~= nil and not nonblank_string(meta[key]) then
            return nil, invalid("pack metadata " .. key .. " must be a non-empty string", id)
        end
    end

    local source: types.JsonObject
    if raw_data ~= nil then
        if type(raw_data) ~= "table" then
            return nil, invalid("pack data must be an object", id)
        end
        source = canonicalize(raw_data) :: types.JsonObject
    else
        source = {}
        for key in pairs(ALLOWED_DATA_KEYS) do
            if meta[key] ~= nil then source[key] = canonicalize(meta[key]) :: types.Json end
        end
    end

    for key in pairs(source) do
        if not ALLOWED_DATA_KEYS[key] then
            return nil, invalid("pack data contains unknown field " .. tostring(key), id)
        end
    end

    local ui_app: string? = nil
    if source.ui_app ~= nil then
        if type(source.ui_app) ~= "string" or not (source.ui_app :: string):match(ENTRY_ID) then
            return nil, invalid("pack ui_app must be an exact registry id", id)
        end
        ui_app = source.ui_app :: string
    end

    local requires: { string } = {}
    if source.requires ~= nil then
        local n = shape.array_length(source.requires)
        if not n then return nil, invalid("pack requires must be a list of plugin ids", id) end
        local seen: { [string]: boolean } = {}
        for _, item in ipairs(source.requires :: { unknown }) do
            if type(item) ~= "string" or not item:match(ENTRY_ID) or seen[item] then
                return nil, invalid("pack requires must name distinct exact plugin ids", id)
            end
            seen[item] = true
            requires[#requires + 1] = item
        end
    end

    local decl: types.Declaration? = nil
    if source.declaration ~= nil then
        if type(source.declaration) ~= "table" then
            return nil, invalid("pack declaration must be an object", id)
        end
        local candidate = source.declaration :: types.Declaration
        if candidate.remove ~= nil then
            return nil, invalid("pack declaration cannot contain removals", id)
        end
        local decl_err = declaration.check_shape(candidate)
        if decl_err then
            if decl_err:kind() ~= errors.INVALID then return nil, decl_err end
            return nil, invalid("pack declaration is invalid: " .. decl_err:message(), id)
        end
        decl = declaration.copy(candidate)
    end

    local starter: types.PackStarter? = nil
    if source.starter ~= nil then
        if type(source.starter) ~= "table" then
            return nil, invalid("pack starter must be an object", id)
        end
        local s = source.starter :: types.JsonObject
        for key in pairs(s) do
            if not ALLOWED_STARTER_KEYS[key] then
                return nil, invalid("pack starter contains unknown field " .. tostring(key), id)
            end
        end
        local default_val: boolean? = nil
        if s.default ~= nil then
            if type(s.default) ~= "boolean" then
                return nil, invalid("pack starter default must be a boolean", id)
            end
            default_val = s.default :: boolean
        end
        local items: { types.ApplyItem } = {}
        if s.items ~= nil then
            local n = shape.array_length(s.items)
            if not n or n > types.LIMITS.items then
                return nil, invalid("pack starter items must be a bounded list", id)
            end
            for _, item in ipairs(s.items :: { unknown }) do
                if type(item) ~= "table" then
                    return nil, invalid("pack starter items must be apply item objects", id)
                end
                items[#items + 1] = item :: types.ApplyItem
            end
        end
        starter = { items = items, default = default_val }
    end

    if ui_app == nil and decl == nil and #requires == 0 then
        return nil, invalid("packs require a UI app id, a declaration, or required plugins", id)
    end

    return { ui_app = ui_app, requires = requires, declaration = decl, starter = starter }, nil
end

-- declaration builds the effective schema declaration for a pack, adding
-- required plugins and merging an optional caller override on top.
function M.declaration(data: types.PackData, override: types.Declaration?): (types.Declaration?, error?)
    local base: types.Declaration = declaration.copy(data.declaration or {})
    if #data.requires > 0 then
        local plugins: { types.PluginEntry } = base.plugins or {}
        local listed: { [string]: boolean } = {}
        for _, entry in ipairs(plugins) do listed[entry.use] = true end
        for _, plugin_id in ipairs(data.requires) do
            if not listed[plugin_id] then
                plugins[#plugins + 1] = { use = plugin_id }
                listed[plugin_id] = true
            end
        end
        base.plugins = plugins
    end
    if override == nil then return base, nil end
    return declaration.merge(base, override)
end

-- should_seed_starter decides whether catalog creation seeds a pack's starter
-- items: explicit caller boolean wins, else pack default (defaulting to true
-- when starter items are declared without an explicit default).
function M.should_seed_starter(data: types.PackData, requested: boolean?): boolean
    local starter = data.starter
    if not starter or not starter.items or #starter.items == 0 then return false end
    if requested ~= nil then return requested == true end
    if starter.default ~= nil then return starter.default == true end
    return true
end

return M
