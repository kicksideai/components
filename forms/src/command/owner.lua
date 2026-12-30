-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local notify = require("notify")
local removal = require("removal")

local function run(): removal.Report
    local report = removal.retire(time.now():unix())
    if report.success and report.deleted > 0 then notify.changed() end
    return report
end

return {run = run}
