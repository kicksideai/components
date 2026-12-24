-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Surface types: the open set of names that a tile can carry in `surface` (tile contract, "Surface
-- types"). A surface type is a registry.entry record with meta.type kickside.dashboards.surface and, in
-- meta, name, title, description and base (card or plain). The core declares card and plain. A host
-- app declares more.
--
--   surfaces.read(entries)   the valid records of a list of registry entries, and the diagnostics
--   surfaces.declared()      the valid records of the registry, sorted: card, plain, then by name
--   surfaces.names()         the declared names in that order
--   surfaces.base_of(name)   the base of a declared name, or "card" for a name that is not declared
--
-- A record with a wrong field is not used and gives a diagnostic. Two valid records with one name
-- give a diagnostic each and neither is used. The names card and plain belong to the core records:
-- a record of any other entry id with one of these names is not used, and the core record stays.
local registry = require("registry")

local M = {}

M.META_TYPE = "kickside.dashboards.surface"
M.NAME_PATTERN = "^[a-z][a-z0-9_]*$"
M.LIMITS = { name = 40, title = 60, description = 300 }
M.BASES = { card = true, plain = true }

-- The ids of the core records, by the name that each one declares.
M.CORE = {
    card = "kickside.dashboards:surface.card",
    plain = "kickside.dashboards:surface.plain",
}

local CORE_NAME_BY_ID = {}
for name, id in pairs(M.CORE) do
    CORE_NAME_BY_ID[id] = name
end

local function is_table(v)
    return type(v) == "table"
end

local function text(v)
    return type(v) == "string" and v ~= ""
end

-- Sorts card, plain, then the other names.
local function order(list)
    local function rank(item)
        if item.name == "card" then
            return 1
        elseif item.name == "plain" then
            return 2
        end
        return 3
    end
    table.sort(list, function(a, b)
        local ra, rb = rank(a), rank(b)
        if ra ~= rb then
            return ra < rb
        end
        return a.name < b.name
    end)
    return list
end

-- The number of characters of a text: the bytes that do not continue a UTF-8 sequence. (This runtime
-- needs no utf8 library for it.)
local function chars(v)
    return select(2, v:gsub("[^\128-\191]", ""))
end

local function name_form_ok(name)
    return text(name) and #name <= M.LIMITS.name and name:match(M.NAME_PATTERN) ~= nil
end

-- Returns the valid records of `entries` (each { name, title, description, base }, sorted) and a list
-- of diagnostics { entry, field, reason }.
function M.read(entries)
    local diagnostics = {}
    local function diagnose(id, field, reason)
        diagnostics[#diagnostics + 1] = { entry = id, field = field, reason = reason }
    end

    -- Two records with one name are both unused, whatever else is wrong with either of them. A record
    -- claims its name when the name has the right form and is not a core name on a host record.
    local function claims_name(entry)
        local meta = is_table(entry.meta) and entry.meta or {}
        if not name_form_ok(meta.name) then
            return false
        end
        local core_name = CORE_NAME_BY_ID[tostring(entry.id)]
        if core_name ~= nil then
            return meta.name == core_name
        end
        return M.CORE[meta.name] == nil
    end
    local claimed = {}
    for _, entry in ipairs(entries or {}) do
        if claims_name(entry) then
            claimed[entry.meta.name] = (claimed[entry.meta.name] or 0) + 1
        end
    end

    local out = {}
    for _, entry in ipairs(entries or {}) do
        local meta = is_table(entry.meta) and entry.meta or {}
        local id = tostring(entry.id)
        local count = 0
        local function bad(field, reason)
            count = count + 1
            diagnose(id, field, reason)
        end
        if not text(meta.name) then
            bad("name", "is required")
        elseif not name_form_ok(meta.name) then
            bad("name", "must be lower case letters, digits and _, start with a letter and have at most " .. M.LIMITS.name .. " characters")
        else
            local core_name = CORE_NAME_BY_ID[id]
            if core_name ~= nil and meta.name ~= core_name then
                bad("name", "the core record " .. id .. " must declare the name '" .. core_name .. "'")
            elseif core_name == nil and M.CORE[meta.name] ~= nil then
                bad("name", "'" .. meta.name .. "' belongs to the core and cannot be declared again")
            elseif claimed[meta.name] > 1 then
                bad("name", "'" .. meta.name .. "' is declared by " .. claimed[meta.name] .. " records; none of them is used")
            end
        end
        if not text(meta.title) then
            bad("title", "is required")
        elseif chars(meta.title) > M.LIMITS.title then
            bad("title", "must have at most " .. M.LIMITS.title .. " characters")
        end
        if not text(meta.description) then
            bad("description", "is required")
        elseif chars(meta.description) > M.LIMITS.description then
            bad("description", "must have at most " .. M.LIMITS.description .. " characters")
        end
        if not text(meta.base) or not M.BASES[meta.base] then
            bad("base", "must be card or plain")
        end
        if count == 0 then
            out[#out + 1] = { name = meta.name, title = meta.title, description = meta.description, base = meta.base }
        end
    end
    return order(out), diagnostics
end

-- The registry entries that declare a surface type. Returns the list, or an empty list plus the error
-- of the registry.
function M.find()
    local entries, err = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = M.META_TYPE })
    if err then
        return {}, err
    end
    if not is_table(entries) then
        return {}, "the registry returned no list"
    end
    return entries
end

-- The valid records of the registry. When the registry cannot be read it returns an empty list plus the
-- error, so a caller can tell "none declared" from "could not read".
function M.declared()
    local entries, err = M.find()
    if err then
        return {}, err
    end
    local list = M.read(entries)
    return list
end

function M.names()
    local names = {}
    local list = M.declared()
    for _, item in ipairs(list) do
        names[#names + 1] = item.name
    end
    return names
end

-- The base of a declared name. A name that is not declared (any more) is drawn as a card.
function M.base_of(name, list)
    if list == nil then
        list = M.declared()
    end
    for _, item in ipairs(list) do
        if item.name == name then
            return item.base
        end
    end
    return "card"
end

return M
