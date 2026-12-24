-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Resolves request product references through the catalog contract as the caller.
local catalog_client = require("catalog_client")
local consts = require("consts")
local types = require("types")

local M = {}

type Client = {
    get: (Client, types.JsonObject) -> (unknown, error?),
}


type Product = { product_id: string, sku: string, reorder_point: integer? }
M.Product = Product

-- reorder_point_of reads the product's inventory.reorder_point value, when the
-- product resolves one.
local function reorder_point_of(values: unknown): integer?
    if type(values) ~= "table" then return nil end
    local cell = (values :: types.JsonObject)[consts.REORDER_POINT]
    if type(cell) ~= "table" then return nil end
    local value = (cell :: types.JsonObject).value
    if math.type(value) ~= "integer" then return nil end
    return value :: integer
end

-- product answers the id, sku and reorder point of a live product the ref names.
function M.product(catalog_id: string, ref: types.ProductRef): (Product?, error?)
    local opened, err = catalog_client.open()
    local client = opened :: Client?
    if err or not client then return nil, err end
    local out, gerr = client:get({ catalog_id = catalog_id, product = { id = ref.id, sku = ref.sku } })
    if gerr then return nil, gerr end
    local product = type(out) == "table" and (out :: types.JsonObject).product or nil
    if type(product) ~= "table" then return nil, errors.new({ details = { code = "product_not_found" }, kind = errors.NOT_FOUND, message = "product not found" }) end
    local p = product :: types.JsonObject
    return { product_id = tostring(p.product_id), sku = tostring(p.sku), reorder_point = reorder_point_of((out :: types.JsonObject).values) }, nil
end

return M
