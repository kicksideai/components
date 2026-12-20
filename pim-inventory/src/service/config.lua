-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The host admits active plugins and supplies their validated configuration.
local catalog_client = require("catalog_client")
local consts = require("consts")
local types = require("types")
local M = {}
type Context = { attachment_id: string, config: types.Config, retention: { event_days: integer } }
type Catalog = { plugin_context: (Catalog, types.JsonObject) -> (Context?, error?) }
M.Context = Context
function M.context(catalog_id: string): (Context?, error?)
    local client, err = catalog_client.open()
    if err or not client then return nil, err end
    return (client :: Catalog):plugin_context({ catalog_id = catalog_id, plugin = consts.PLUGIN })
end
function M.read(catalog_id: string): (types.Config?, error?)
    local context, err = M.context(catalog_id)
    if err or not context then return nil, err end
    return context.config, nil
end
return M
