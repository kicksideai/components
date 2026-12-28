-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Discovers catalog packs from admitted kickside.pim:plugin descriptions and
-- standalone kickside.pim.pack registry entries, validating required plugins,
-- pack declarations and seam conflicts across both sources.
local contract = require("contract")
local failure = require("failure")
local hash = require("hash")
local pack_shape = require("pack_shape")
local plugins = require("plugins")
local registry = require("registry")
local types = require("types")
local values = require("values")
local plugins_types = require("plugins_types")

local M = {}

local PLUGIN = "kickside.pim:plugin"
local MAX_PACKS = 200

type PackSource = { owner: string, meta: unknown, data: unknown, problem: string? }

local function plugin_namespaces(): ({ [string]: boolean }?, error?)
    local ids, err = contract.find_implementations(PLUGIN)
    if err then return nil, failure.coded(err, "contract_unavailable") end
    local namespaces: { [string]: boolean } = {}
    for _, id in ipairs(ids or {}) do
        local namespace = id:match("^([^:]+):")
        if namespace then namespaces[namespace] = true end
    end
    return namespaces, nil
end

local function sources(seams: plugins_types.Seams, id: string?): ({ [string]: PackSource }?, error?)
    local namespaces, nerr = plugin_namespaces()
    if nerr or not namespaces then return nil, nerr end
    local packs: { [string]: PackSource } = {}
    for seam_id, claim in pairs(seams.claims) do
        if claim.pack and (not id or seam_id == id) then
            local pack = claim.pack
            packs[seam_id] = {
                owner = claim.owner,
                meta = pack,
                data = pack.data,
                problem = claim.conflicting and "pack id is declared by multiple plugins" or nil,
            }
        end
    end
    local selector: { [string]: unknown } = { [".kind"] = "registry.entry", ["meta.type"] = "kickside.pim.pack" }
    if id then selector[".id"] = id end
    local entries, err = registry.find(selector)
    if err then return nil, failure.coded(err, "pack_lookup_failed") end
    for _, entry in ipairs(entries or {}) do
        local entry_id = tostring(entry.id or "")
        local namespace = entry_id:match("^([^:]+):")
        if namespace and not namespaces[namespace] then
            local held = packs[entry_id]
            if held then
                held.problem = held.problem or "pack id is declared by multiple sources"
            else
                packs[entry_id] = { owner = entry_id, meta = entry.meta, data = entry.data }
            end
        end
    end
    return packs, nil
end

local function resolve_plugins(requires: { string }): ({ types.PackPluginView }?, error?)
    local views: { types.PackPluginView } = {}
    for _, required in ipairs(requires) do
        local manifest, err = plugins.load(required)
        if err and err:kind() ~= errors.INVALID then return nil, err end
        local details = err and err:details() or {}
        local code = details.code :: string?
        local installed = manifest ~= nil or (code ~= "unknown_plugin" and code ~= "plugin_not_admitted")
        views[#views + 1] = {
            plugin = required,
            installed = installed,
            title = manifest and manifest.title or nil,
            description = manifest and manifest.description or nil,
            icon = manifest and manifest.icon or nil,
            config_schema = manifest and manifest.config_schema or nil,
            problem = err and { code = code or "plugin_invalid", message = err:message(), field = details.field :: string? } or nil,
        }
    end
    return views, nil
end

local function decode(id: string, source: PackSource): (types.LoadedPack?, error?)
    if source.problem then
        return nil, failure.invalid(source.problem, { code = "invalid_pack", pack = id })
    end
    local data, verr = pack_shape.validate(id, source.meta, source.data)
    if verr or not data then return nil, verr end
    local plugin_views, perr = resolve_plugins(data.requires)
    if perr or not plugin_views then return nil, perr end
    local digest, derr = hash.sha256(values.canonical(data))
    if derr or not digest then return nil, derr or failure.corrupt("pack digest is missing") end
    local meta = source.meta :: types.JsonObject
    return {
        id = id,
        title = meta.title :: string,
        version = type(meta.version) == "string" and meta.version or nil,
        icon = type(meta.icon) == "string" and meta.icon or nil,
        description = type(meta.description) == "string" and meta.description or nil,
        ui_app = data.ui_app,
        digest = tostring(digest),
        requires = data.requires,
        plugins = plugin_views,
        has_declaration = data.declaration ~= nil,
        data = data,
    }, nil
end

local function summarize(pack: types.LoadedPack): types.PackSummary
    local has_starter = pack.data.starter ~= nil and pack.data.starter.items ~= nil and #pack.data.starter.items > 0
    return {
        id = pack.id,
        title = pack.title,
        version = pack.version,
        icon = pack.icon,
        description = pack.description,
        ui_app = pack.ui_app,
        requires = pack.requires,
        plugins = #pack.plugins > 0 and pack.plugins or nil,
        has_declaration = pack.has_declaration,
        has_starter = has_starter or nil,
    }
end

function M.list(discovered: plugins_types.Seams?, include_invalid: boolean?): ({ types.PackSummary }?, error?)
    local seams, serr = discovered, nil
    if not seams then seams, serr = plugins.seams() end
    if serr or not seams then return nil, serr end
    local all, aerr = sources(seams)
    if aerr or not all then return nil, aerr end
    local out: { types.PackSummary } = {}
    for id, source in pairs(all) do
        local pack, derr = decode(id, source)
        if derr then
            if derr:kind() ~= errors.INVALID then return nil, derr end
            if include_invalid ~= false then
                local meta = type(source.meta) == "table" and source.meta :: types.JsonObject or {}
                out[#out + 1] = {
                    id = id,
                    title = type(meta.title) == "string" and meta.title or nil,
                    version = type(meta.version) == "string" and meta.version or nil,
                    icon = type(meta.icon) == "string" and meta.icon or nil,
                    description = type(meta.description) == "string" and meta.description or nil,
                    has_declaration = false,
                    problem = { code = "invalid_pack", message = derr:message() },
                }
            end
        elseif pack then
            out[#out + 1] = summarize(pack)
        end
    end
    if #out > MAX_PACKS then
        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "PIM discovery exceeds the installed pack limit",
            details = { code = "options_limit", type = "pack", limit = MAX_PACKS } })
    end
    table.sort(out, function(a: types.PackSummary, b: types.PackSummary): boolean return a.id < b.id end)
    return out, nil
end

function M.load(id: string, version: string?, discovered: plugins_types.Seams?): (types.LoadedPack?, error?)
    local seams, serr = discovered, nil
    if not seams then seams, serr = plugins.seams() end
    if serr or not seams then return nil, serr end
    local all, aerr = sources(seams, id)
    if aerr or not all then return nil, aerr end
    local source = all[id]
    if not source then
        return nil, failure.invalid("catalog pack is unavailable: " .. id, { code = "invalid_pack", pack = id })
    end
    local pack, derr = decode(id, source)
    if derr or not pack then return nil, derr end
    if version ~= nil and version ~= pack.version then
        return nil, failure.invalid("requested pack version is unavailable",
            { code = "pack_version_unavailable", pack = id, version = version })
    end
    for _, plugin in ipairs(pack.plugins) do
        if plugin.problem then
            return nil, failure.invalid(plugin.problem.message, { code = plugin.problem.code, plugin = plugin.plugin, pack = id })
        end
    end
    return pack, nil
end

return M
