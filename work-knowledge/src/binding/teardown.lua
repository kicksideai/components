-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local attachment = require("attachment")

local function delete(): ({ success: boolean }?, error?)
    local id = ctx.get("component_id")
    if type(id) ~= "string" or id == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "attachment component is required",
            details = { code = "knowledge_attachment_required" } })
    end
    local _, err = attachment.teardown(id)
    if err then return nil, err end
    return { success = true }, nil
end

return { delete = delete }
