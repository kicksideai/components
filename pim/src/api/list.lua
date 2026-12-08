-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /pim/catalogs - the caller's catalog directory, with optional filters.
local access = require("access")
local security = require("security")
local types = require("types")

type Directory = types.ListResult & { can_create_catalog: boolean, can_manage_defaults: boolean }

local function directory(catalog: types.Catalog, input: types.ListRequest): (types.ListResult?, error?)
    local result, err = catalog:list(input)
    if err or not result then return nil, err end
    local create, create_err = security.can("access", "kickside.pim.api:create.endpoint")
    if create_err then return nil, create_err end
    if create then
        create, create_err = security.can("contract.call", "create")
        if create_err then return nil, create_err end
    end
    local defaults, defaults_err = security.can("access", "kickside.settings.api:put_settings.endpoint")
    if defaults_err then return nil, defaults_err end
    local page = result :: Directory
    page.can_create_catalog = create == true
    page.can_manage_defaults = defaults == true
    return result, nil
end

local function handler()
    access.read(function() return directory end, { text = { "text", "ui_app" }, bool = { "admin_only" }, int = { "limit", "after" } }, false)
end

return { handler = handler }
