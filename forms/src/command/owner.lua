-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local removal = require("removal")

local function run(): removal.Report
    return removal.retire(time.now():unix())
end

return {run = run}
