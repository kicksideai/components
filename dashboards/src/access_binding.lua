-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The methods of the contract binding kickside.dashboards:page_access, run in the caller's security context.
local access_lib = require("access")

local M = {}

function M.can(input)
    return access_lib.new(access_lib.real_ports()).can(input)
end

function M.published(input)
    return access_lib.new(access_lib.real_ports()).published(input)
end

return M
