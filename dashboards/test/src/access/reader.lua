-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reads one registry entry as the calling actor and scope. It shows what a member may read.
local registry = require("registry")

local M = {}

function M.read(args)
    local entry, err = registry.get(args.id)
    return { found = entry ~= nil, err = err and tostring(err) or nil }
end

function M.find(args)
    local entries, err = registry.find({ ["meta.type"] = "view.page" })
    local ids = {}
    for _, entry in ipairs(entries or {}) do ids[#ids + 1] = entry.id end
    return { ids = ids, err = err and tostring(err) or nil }
end

return M
