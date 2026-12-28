-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- POST /pim/catalogs/{id}/packs/plan - classify a catalog pack without applying it.
local access = require("access")
local types = require("types")

local function handler()
    access.command(function(catalog: types.Catalog) return catalog.pack_plan end)
end

return { handler = handler }
