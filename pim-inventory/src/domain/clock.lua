-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Canonical RFC3339 UTC timestamps the inventory tables store as TEXT, so
-- they compare as text.
local time = require("time")

local M = {}

function M.utc_now(): string
    return time.now():utc():format(time.RFC3339)
end

-- offset is the canonical timestamp seconds from now.
function M.offset(seconds: integer): string
    return time.now():utc():add(seconds * time.SECOND):format(time.RFC3339)
end

-- ago is the canonical timestamp days before now.
function M.ago(days: integer): string
    return time.now():utc():add(-days * 24 * time.HOUR):format(time.RFC3339)
end

return M
