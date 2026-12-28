-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Discovers catalog UI apps from admitted kickside.pim:plugin descriptions and
-- standalone kickside.pim.ui.app registry entries, preserving seam-conflict
-- detection across both sources.
local contract = require("contract")
local failure = require("failure")
local plugin_shape = require("plugin_shape")
local plugins = require("plugins")
local registry = require("registry")
local types = require("types")
local plugins_types = require("plugins_types")

local M = {}

local PLUGIN = "kickside.pim:plugin"
local MAX_UI_APPS = 200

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

local function standalone(namespaces: { [string]: boolean }, id: string?): ({ types.UIApp }?, error?)
    local selector: { [string]: unknown } = { [".kind"] = "registry.entry", ["meta.type"] = "kickside.pim.ui.app" }
    if id then selector[".id"] = id end
    local entries, err = registry.find(selector)
    if err then return nil, failure.coded(err, "ui_app_lookup_failed") end
    local out: { types.UIApp } = {}
    for _, entry in ipairs(entries or {}) do
        local entry_id = tostring(entry.id or "")
        local namespace = entry_id:match("^([^:]+):")
        if namespace and not namespaces[namespace] then
            local app = plugin_shape.ui_app(entry_id, entry.meta)
            if app then out[#out + 1] = app end
        end
    end
    return out, nil
end

function M.list(discovered: plugins_types.Seams?): ({ types.UIApp }?, error?)
    local seams, serr = discovered, nil
    if not seams then seams, serr = plugins.seams() end
    if serr or not seams then return nil, serr end
    local namespaces, nerr = plugin_namespaces()
    if nerr or not namespaces then return nil, nerr end
    local host_apps, herr = standalone(namespaces)
    if herr or not host_apps then return nil, herr end

    local claims: { [string]: { owner: string, conflicting: string?, app: types.UIApp } } = {}
    for id, claim in pairs(seams.claims) do
        if claim.app then
            claims[id] = { owner = claim.owner, conflicting = claim.conflicting, app = claim.app }
        end
    end
    for _, app in ipairs(host_apps) do
        local held = claims[app.id]
        if not held then
            claims[app.id] = { owner = app.id, app = app }
        elseif held.owner ~= app.id then
            held.conflicting = held.conflicting or app.id
        end
    end

    local apps: { types.UIApp } = {}
    for _, claim in pairs(claims) do
        if not claim.conflicting then apps[#apps + 1] = claim.app end
    end
    if #apps > MAX_UI_APPS then
        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "PIM discovery exceeds the installed UI app limit",
            details = { code = "options_limit", type = "ui.app", limit = MAX_UI_APPS } })
    end
    table.sort(apps, function(a: types.UIApp, b: types.UIApp): boolean return a.id < b.id end)
    return apps, nil
end

function M.validate(id: string, discovered: plugins_types.Seams?): error?
    local namespace = id:match("^([^:?%s]+):[^:?%s]+$")
    if not namespace then
        return failure.invalid("catalog UI app is unavailable: " .. tostring(id), { code = "invalid_ui_app", ui_app = id })
    end
    local seams, serr = discovered, nil
    if not seams then seams, serr = plugins.seams() end
    if serr or not seams then return serr end
    local claim = seams.claims[id]
    if claim then
        if claim.conflicting or not claim.app then
            return failure.invalid("catalog UI app is unavailable: " .. id, { code = "invalid_ui_app", ui_app = id })
        end
        return nil
    end
    local namespaces, nerr = plugin_namespaces()
    if nerr or not namespaces then return nerr end
    if namespaces[namespace] then
        return failure.invalid("catalog UI app is unavailable: " .. id, { code = "invalid_ui_app", ui_app = id })
    end
    local host_apps, herr = standalone(namespaces, id)
    if herr then return herr end
    if host_apps and #host_apps == 1 then return nil end
    return failure.invalid("catalog UI app is unavailable: " .. id, { code = "invalid_ui_app", ui_app = id })
end

return M
