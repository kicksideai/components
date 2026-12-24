-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Small helpers shared by the spec checks (src/spec.lua and src/check/*.lua).
-- Owner: coordinator. A package that needs another helper keeps it private.
local M = {}

-- Returns nil plus the error table { code, message } of the publication codes
-- (contracts section 3).
function M.fail(code, message)
    return nil, { code = code, message = message }
end

function M.is_table(v)
    return type(v) == "table"
end

-- A Lua table that decodes from a JSON array: keys 1..n and nothing else.
function M.is_array(t)
    if type(t) ~= "table" then
        return false
    end
    local n = 0
    for _ in pairs(t) do
        n = n + 1
    end
    for i = 1, n do
        if t[i] == nil then
            return false
        end
    end
    return true
end

-- A local name: a tile id, a point name, an action name, a parameter name.
function M.is_name(v)
    return type(v) == "string" and v:match("^[a-z][a-z0-9_]*$") ~= nil and #v >= 1 and #v <= 41
end

-- The readable name of a page or a tile, for CSS (data model: Page.name and Tile.name).
-- The limit is 41, as for an id, so that the default name of any id is a name that can be set.
M.NAME_RULE = "^[a-z][a-z0-9-]{0,40}$"

function M.is_readable_name(v)
    return type(v) == "string" and #v >= 1 and #v <= 41 and v:match("^[a-z][a-z0-9-]*$") ~= nil
end

-- The name that a page or a tile has when it sets none: its id with each _ written as -.
function M.default_name(id)
    return (tostring(id):gsub("_", "-"))
end

-- The name in force: the set name, or the default from the id.
function M.effective_name(name, id)
    if name ~= nil then
        return name
    end
    return M.default_name(id)
end

return M
