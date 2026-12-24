-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Page and generated-entry identity shared by access, routes and the generator.
local M = {}

M.ENTRY_NAMESPACE = "kickside.dashboards.pages"

function M.is_page_id(v)
    return type(v) == "string" and #v >= 2 and #v <= 41 and v:match("^[a-z][a-z0-9_]*$") ~= nil
end

function M.entry_id(page_id)
    return M.ENTRY_NAMESPACE .. ":" .. page_id
end

M.MANAGED_BY = "kickside.dashboards"

local PREFIX = M.ENTRY_NAMESPACE .. ":"

local function inside_namespace(id)
    return type(id) == "string"
        and id:sub(1, #PREFIX) == PREFIX
        and M.is_page_id(id:sub(#PREFIX + 1))
end

M.inside_namespace = inside_namespace

-- The page id of an entry id inside the namespace, or nil.
function M.page_id_of(id)
    if inside_namespace(id) then
        return id:sub(#PREFIX + 1)
    end
    return nil
end

-- An entry the module owns: inside the namespace and marked managed_by.
function M.owned(entry)
    return type(entry) == "table"
        and inside_namespace(entry.id)
        and type(entry.meta) == "table"
        and entry.meta.type == "view.page"
        and entry.meta.managed_by == M.MANAGED_BY
end

return M
