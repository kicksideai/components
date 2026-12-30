-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run()
    local api = contract.get("kplat.jobs:api")
    local sink = contract.open("kplat.jobs:port_binding")
    return api, sink, "kplat.jobs:api_binding"
end
return { run = run }
