-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Times are milliseconds. A due signal covers every notice since the previous
-- signal, including the last notice in a burst.
local M = {}

function M.due(now, sent_at, pending_at)
    return pending_at or math.max(now + 250, (sent_at or -math.huge) + 2000)
end

return M
