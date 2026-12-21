-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Which driver serves the connections of a provider: the binding of the driver
-- contract whose meta.provider names it.
local types = require("types")
local contract = require("contract")
local registry = require("registry")

local M = {}

-- Provider -> binding id, for the drivers the caller may use.
function M.all(): ({[string]: string}?, error?)
    local ids, err = contract.find_implementations(types.DRIVER)
    if err then return nil, err end
    local drivers: {[string]: string} = {}
    for _, id in ipairs(ids or {}) do
        local entry, entry_err = registry.get(id)
        if entry_err and not errors.is(entry_err, errors.PERMISSION_DENIED) then return nil, entry_err end
        local provider = entry and entry.meta and entry.meta.provider
        if type(provider) == "string" and provider ~= "" then
            if drivers[provider] then
                return nil, errors.new({kind = errors.CONFLICT, retryable = false,
                    message = "Two mailbox drivers serve " .. provider .. ": " .. drivers[provider] .. " and " .. id,
                    details = {code = "driver_conflict"}})
            end
            drivers[provider] = id
        end
    end
    return drivers, nil
end

return M
