-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The default binding of kickside.dashboards:page_access: the static permissions that a plain Wippy app uses.
-- It runs as the caller, so security.can answers for the caller. The file is the source of two function
-- entries (the methods of the binding) and of the library that the core calls in place for the default.
local security = require("security")

local function can(input)
    input = type(input) == "table" and input or {}
    local page = type(input.page) == "table" and input.page or {}
    if input.action == "view" then
        if type(page.entry_id) ~= "string" or page.entry_id == "" then
            return { allowed = false }
        end
        return { allowed = security.can("view", "page:" .. page.entry_id) == true }
    end
    if input.action == "create" or input.action == "edit" or input.action == "remove" then
        return { allowed = security.can("dashboards.publish", "kickside.dashboards:pages") == true }
    end
    return { allowed = false }
end

local function published()
    return {}
end

return { can = can, published = published }
