-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The entry supplies explicit denies if Lua cannot set a narrowed scope.
local read = require("read")

local function run(input)
    local status, body, info = read.uncached(input.page_id, input.point, input.args, input.opts, input.refused)
    return { status = status, body = body, info = info }
end

return { run = run }
