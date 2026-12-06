-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /pim/catalogs/{id}/history - change history newest first.
local access = require("access")
local types = require("types")

local function handler()
    access.read(function(catalog: types.Catalog) return catalog.list_history end, { product = true, text = { "before", "token" }, int = { "limit" } })
end

return { handler = handler }
