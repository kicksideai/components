-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /pim/packs - caller-visible catalog packs and UI apps.
local access = require("access")
local security = require("security")
local types = require("types")

type PackDirectory = types.ListPacksResult & { can_create_catalog: boolean }

local function directory(catalog: types.Catalog, input: {}): (types.ListPacksResult?, error?)
    local result, err = catalog:list_packs(input)
    if err or not result then return nil, err end
    local create, create_err = security.can("access", "kickside.pim.api:create.endpoint")
    if create_err then return nil, create_err end
    if create then
        create, create_err = security.can("contract.call", "create")
        if create_err then return nil, create_err end
    end
    local page = result :: PackDirectory
    page.can_create_catalog = create == true
    return result, nil
end

local function handler()
    access.read(function() return directory end, {}, false)
end

return { handler = handler }
