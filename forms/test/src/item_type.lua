-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")

local function run(value)
    for _, entry in ipairs(assert(registry.find({["meta.type"] = "inbox.item_type"}))) do
        if entry.meta.value == value then return {id = entry.id, meta = entry.meta} end
    end
    return nil, errors.new({kind = errors.NOT_FOUND, message = "unknown inbox item type: " .. value})
end

return {run = run}
