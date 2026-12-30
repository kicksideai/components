-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local time = require("time")
local M = {}

function M.get_status()
    return {description = "form: " .. tostring(ctx.get("component_id")), updated_at = time.now():utc():format_rfc3339()}
end

return M
