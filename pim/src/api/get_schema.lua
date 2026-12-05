-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /pim/catalogs/{id}/schema - the declaration and compiled schema.
local access = require("access")
local security = require("security")
local types = require("types")

type EditorSchema = types.SchemaView & { can_edit_schema: boolean }

local function can_edit_schema(access_rights: types.CatalogAccess): (boolean, error?)
    if not access_rights.admin then return false, nil end
    for _, method in ipairs({ "plan_schema", "apply_schema" }) do
        local admitted, endpoint_err = security.can("access", "kickside.pim.api:" .. method .. ".endpoint")
        if endpoint_err or not admitted then return false, endpoint_err end
        local callable, call_err = security.can("contract.call", method)
        if call_err or not callable then return false, call_err end
    end
    return true, nil
end

local function schema_for_editor(catalog: types.Catalog, input: types.CatalogRequest<types.GetSchemaRequest>): (types.SchemaView?, error?)
    local schema, err = catalog:get_schema(input)
    if err or not schema then return nil, err end
    local allowed, permission_err = can_edit_schema(schema.access)
    if permission_err then return nil, permission_err end
    local editor = schema :: EditorSchema
    editor.can_edit_schema = allowed
    return schema, nil
end

local function handler()
    access.read(function() return schema_for_editor end, { int = { "generation" } })
end

return { handler = handler }
