-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local removal = require("removal")

local function run(input: {change: removal.Change?}?): removal.Report
    return removal.retire(time.now():unix(), input and input.change)
end

return {run = run}
