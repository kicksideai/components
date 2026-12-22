-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local publication = require("publication")

local function run(input: { limit: integer }): (boolean?, error?)
    return publication.run(input.limit)
end

return { run = run }
