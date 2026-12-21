-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local store = require("store")
local fault = require("fault")
local persist_types = require("persist_types")
local types = require("types")
local M = {}
for name, operation in pairs(store) do M[name] = operation end
function M.mark_published(tx: persist_types.Executor, catalog_id: string, movement_ids: { string }, at: string): error?
    local refusal = fault.refusal(catalog_id, "stamp")
    if refusal then return refusal end
    return store.mark_published(tx, catalog_id, movement_ids, at)
end
return M
