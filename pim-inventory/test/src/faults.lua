-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Registry import overrides inject catalog-scoped append and stamp failures.
local registry = require("registry")
local M = {}
function M.install(catalog_id: string, stamp: boolean): () -> ()
    local version = assert(registry.current_version())
    local publish = assert(registry.get("kickside.pim.inventory.service:publish"))
    local fault = assert(registry.get("app:publication_fault"))
    fault.data.catalog_id = catalog_id
    fault.data.boundary = stamp and "stamp" or "append"
    if stamp then
        publish.data.imports.store = "app:publication_store"
    else
        local modules = {}
        for _, name in ipairs(publish.data.modules or {}) do if name ~= "contract" then modules[#modules + 1] = name end end
        publish.data.modules = #modules > 0 and modules or nil
        publish.data.imports.contract = "app:publication_contract"
    end
    local snapshot = assert(registry.snapshot())
    local changes = snapshot:changes()
    changes:update(fault)
    changes:update(publish)
    assert(changes:apply())
    return function() assert(registry.apply_version(version)) end
end
return M
