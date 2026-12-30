-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local repository = require("repository")
local notify = require("notify")
local time = require("time")

local function run()
    local status,result=repository.retire(time.now():unix())
    if status~=200 then return {success=false,error=result.message} end
    if result.deleted>0 then notify.changed() end
    return result
end
return {run=run}
