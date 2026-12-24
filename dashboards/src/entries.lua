-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Looks up a registry entry for the engine's handlers and tells a missing entry apart from a
-- refused lookup. A caller who may not read the registry is refused (403), never told that the page
-- is not there (404). Owner: WP2 (RC1).
--
--   get(id) -> entry, nil        the entry
--           -> nil, "missing"    no such entry
--           -> nil, "denied"     the caller lacks the right to read it
local registry = require("registry")

local M = {}

local function kind_of(err)
    local ok, kind = pcall(function()
        return err:kind()
    end)
    if ok and type(kind) == "string" then
        return string.lower(kind)
    end
    return ""
end

function M.get(id)
    local entry, err = registry.get(id)
    if entry then
        return entry
    end
    if err ~= nil then
        local kind = kind_of(err)
        local text = string.lower(tostring(err))
        if kind:find("permission", 1, true) or kind:find("denied", 1, true)
            or text:find("permission", 1, true) or text:find("denied", 1, true) then
            return nil, "denied"
        end
    end
    return nil, "missing"
end

return M
