-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The rules of the artifact tile's options and of the record that its data input gives (RC2-08,
-- interfaces.md section f).
--
--   check_artifact.options(where, tile, spec)  publish time: true, or nil plus { code = "invalid_spec", message }
--   check_artifact.record(record, options)     read time: true, or nil plus { code = "invalid_options", field, message }.
--                                              options is the tile's options of the page, so that a record
--                                              artifact_id beside a fixed or parameter artifact_id, or a record
--                                              props beside an artifact id, is refused (interfaces.md f.2, f.2a)
--   check_artifact.param_names(options)        the sorted, distinct names of every $param marker the options hold
--                                              (artifact_id and the top-level values of props); compile adds
--                                              them to the tile's params
--
-- The target of the tile has exactly one source (f.2):
--   a fixed artifact            artifact_id (text) + artifact_type, no data input
--   an artifact from a param    artifact_id { $param } + artifact_type, no data input
--   an artifact from the data   artifact_type, no artifact_id, no tag, a data input `main`
--   an installed component      tag (+ props), `main` optional (its record may give props)
local registry = require("registry")
local json = require("json")
local util = require("check_util")
local frame = require("frame")

local M = {}

local fail, is_table, is_array = util.fail, util.is_table, util.is_array

M.MAX_PROPS_BYTES = 16384

-- The page parameter types that a marker may name. artifact_id takes text parameters only.
local PROP_PARAM_TYPES = { select = true, string = true, number = true, boolean = true, date = true }
local ID_PARAM_TYPES = { select = true, string = true }

local MARKER = "$param"

-- A marker is a table with the one key $param. Returns the name (a string), false for a table that
-- has that key alone but not as a name, or nil for any other value.
local function marker_of(value)
    if not is_table(value) or value[MARKER] == nil then
        return nil
    end
    local count = 0
    for _ in pairs(value) do
        count = count + 1
    end
    if count ~= 1 then
        return nil
    end
    if type(value[MARKER]) ~= "string" or value[MARKER] == "" then
        return false
    end
    return value[MARKER]
end

local function sorted_keys(t)
    local keys = {}
    for k in pairs(t) do
        keys[#keys + 1] = tostring(k)
    end
    table.sort(keys)
    return keys
end

function M.param_names(options)
    local seen, names = {}, {}
    local function take(value)
        local name = marker_of(value)
        if type(name) == "string" and not seen[name] then
            seen[name] = true
            names[#names + 1] = name
        end
    end
    if is_table(options) then
        take(options.artifact_id)
        if is_table(options.props) then
            for _, key in ipairs(sorted_keys(options.props)) do
                take(options.props[key])
            end
        end
    end
    table.sort(names)
    return names
end

-- The namespace of the module's own components: the tiles, the board and the page view. They take their data
-- addresses and their page from the engine, so an artifact tile never shows one of them.
local OWN_NAMESPACE = "kickside.dashboards.components:"

-- Returns whether an installed component has this tag, and whether it is one of the module's own.
local function component_with_tag(tag)
    local installed, own = false, false
    local entries = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = "view.component" })
    for _, entry in ipairs(type(entries) == "table" and entries or {}) do
        if is_table(entry.meta) and entry.meta.tag_name == tag then
            installed = true
            own = own or tostring(entry.id):sub(1, #OWN_NAMESPACE) == OWN_NAMESPACE
        end
    end
    return installed, own
end

-- Prop names that only the tiles of the module set. The tile leaves them out too (dash-tiles, lib/artifact.ts).
local KEPT_PROPS = { ["style"] = true, ["allowed-tags"] = true, ["allowed-attributes"] = true, ["data-sources"] = true, ["actions"] = true }

-- The parameter that a marker names must be declared on the page and have one of the allowed types.
local function check_param(where, option, name, spec, allowed, allowed_text)
    local declared = is_table(spec) and is_table(spec.params) and spec.params[name] or nil
    if not is_table(declared) then
        return fail("invalid_spec", where .. ": option " .. option .. " names the parameter '" .. name .. "', which the page does not declare")
    end
    if not allowed[declared.type] then
        return fail("invalid_spec", where .. ": option " .. option .. " names the parameter '" .. name .. "' of type "
            .. tostring(declared.type) .. "; use a parameter of type " .. allowed_text)
    end
    return true
end

-- The props object of the options (fixed values and top-level markers).
local function check_props(where, props, spec)
    if not is_table(props) or (next(props) ~= nil and is_array(props)) then
        return fail("invalid_spec", where .. ": option props must be an object")
    end
    if props[MARKER] ~= nil then
        return fail("invalid_spec", where .. ": option props cannot be a parameter; name a parameter for each prop instead (page parameters hold single values)")
    end
    for _, key in ipairs(sorted_keys(props)) do
        -- The tile writes each prop as an HTML attribute, and HTML attribute names ignore case.
        local attribute = tostring(key):lower()
        if attribute:sub(1, 2) == "on" or KEPT_PROPS[attribute] then
            return fail("invalid_spec", where .. ": a prop cannot have the name '" .. tostring(key)
                .. "'; names that start with \"on\" and the names style, allowed-tags, allowed-attributes, data-sources and actions are not allowed")
        end
        local name = marker_of(props[key])
        if name == false then
            return fail("invalid_spec", where .. ": prop '" .. key .. "' has a malformed parameter marker; use { \"$param\": \"<name>\" }")
        elseif name ~= nil then
            local ok, err = check_param(where, "props." .. key, name, spec, PROP_PARAM_TYPES, "select, string, number, boolean or date")
            if not ok then
                return nil, err
            end
        end
    end
    local text, err = json.encode(props)
    if err or type(text) ~= "string" then
        return fail("invalid_spec", where .. ": option props cannot be encoded")
    end
    if #text > M.MAX_PROPS_BYTES then
        return fail("invalid_spec", where .. ": option props is larger than 16 KiB")
    end
    return true
end

function M.options(where, tile, spec)
    tile = is_table(tile) and tile or {}
    local options = is_table(tile.options) and tile.options or {}
    local has_id, has_tag = options.artifact_id ~= nil, options.tag ~= nil
    local has_main = is_table(tile.data) and tile.data.main ~= nil

    if has_id and has_tag then
        return fail("invalid_spec", where .. ": use either artifact_id or tag, not both")
    end
    if not has_id and not has_tag and not has_main then
        return fail("invalid_spec", where .. ": options need artifact_id with artifact_type, or tag, or a data input main that gives the artifact_id")
    end

    if not has_tag then
        -- A target that is an artifact: fixed, from a parameter, or from the data input.
        if has_id then
            local marker = marker_of(options.artifact_id)
            if marker == false then
                return fail("invalid_spec", where .. ": option artifact_id has a malformed parameter marker; use { \"$param\": \"<name>\" }")
            elseif marker ~= nil then
                local ok, err = check_param(where, "artifact_id", marker, spec, ID_PARAM_TYPES, "select or string")
                if not ok then
                    return nil, err
                end
            elseif type(options.artifact_id) ~= "string" or options.artifact_id == "" then
                return fail("invalid_spec", where .. ": option artifact_id must be text or a parameter marker")
            end
            if has_main then
                return fail("invalid_spec", where .. ": option artifact_id and the data input main both give the artifact; use one source")
            end
        end
        if options.artifact_type ~= "page" and options.artifact_type ~= "component" then
            return fail("invalid_spec", where .. ": option artifact_type must be page or component")
        end
        if options.props ~= nil then
            return fail("invalid_spec", where .. ": option props goes with tag, not with artifact_id")
        end
        return true
    end

    -- An installed component.
    if options.artifact_type ~= nil then
        return fail("invalid_spec", where .. ": option artifact_type goes with artifact_id, not with tag")
    end
    local installed, own = component_with_tag(options.tag)
    if type(options.tag) ~= "string" or not installed then
        return fail("invalid_spec", where .. ": option tag '" .. tostring(options.tag) .. "' is not an installed web component")
    end
    if own then
        return fail("invalid_spec", where .. ": option tag '" .. options.tag .. "' is a component of the dashboards; an artifact tile shows components of other modules")
    end
    if options.props ~= nil then
        return check_props(where, options.props, spec)
    end
    return true
end

-- ── the record of the data input ─────────────────────────────────────

local function invalid(field, message)
    return nil, { code = "invalid_options", field = field, message = message }
end

-- A value of the record that is there: not absent and not the empty-cell marker.
local function given(value)
    return value ~= nil and not frame.is_null(value)
end

function M.record(record, options)
    options = is_table(options) and options or {}
    local has_id, has_tag = options.artifact_id ~= nil, options.tag ~= nil
    local id_from_record = not has_id and not has_tag
    if has_tag then
        local _, own = component_with_tag(options.tag)
        if own then
            return invalid("tag", tostring(options.tag) .. " is a component of the dashboards and cannot show in an artifact tile")
        end
    end
    if not is_table(record) or frame.is_null(record) then
        return invalid(id_from_record and "artifact_id" or "props", "the data is not a record")
    end
    local record_id, record_props = record.artifact_id, record.props

    if given(record_id) then
        if has_id or has_tag then
            return invalid("artifact_id", "the page and the record both give the artifact; use one source")
        end
        if type(record_id) ~= "string" or record_id == "" then
            return invalid("artifact_id", "artifact_id must be text that is not empty")
        end
    elseif id_from_record then
        return invalid("artifact_id", "the record gives no artifact_id")
    end

    if given(record_props) then
        if not has_tag then
            return invalid("props", "props goes with a component tag, not with an artifact_id")
        end
        if not is_table(record_props) then
            return invalid("props", "props must be an object")
        end
        -- Empty Lua tables can encode as arrays. Check the shape that the tile receives.
        local props_text, props_err = json.encode(record_props)
        if props_err or type(props_text) ~= "string" then
            return invalid("props", "props cannot be encoded")
        end
        if props_text:sub(1, 1) ~= "{" then
            return invalid("props", "props must be an object")
        end
        -- The merge of the page's props and the record's props, as the tile builds it (f.2a rule 2): a record
        -- key replaces the base key at the top level. A marker counts as it is written; its value is not known here.
        local merged = {}
        if is_table(options.props) then
            for k, v in pairs(options.props) do
                merged[k] = v
            end
        end
        for k, v in pairs(record_props) do
            merged[k] = v
        end
        local text, err = json.encode(merged)
        if err or type(text) ~= "string" then
            return invalid("props", "props cannot be encoded")
        end
        if #text > M.MAX_PROPS_BYTES then
            return invalid("props", "props is larger than 16 KiB")
        end
    end
    return true
end

return M
