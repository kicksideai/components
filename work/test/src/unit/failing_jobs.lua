-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A Jobs library whose enqueue refuses every job.
local M = {}

function M.enqueue(): (unknown, error?)
    return nil, errors.new({ kind = errors.UNAVAILABLE, message = "jobs unavailable" })
end

return M
