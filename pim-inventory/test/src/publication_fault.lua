-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local M = {}
function M.refusal(catalog_id: string, boundary: string): error?
    local entry, err = registry.get("app:publication_fault")
    if err then return err end
    if entry.data.catalog_id == catalog_id and entry.data.boundary == boundary then
        return errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "publication boundary refuses the operation",
            details = { code = "publication_test_refusal", boundary = boundary, catalog_id = catalog_id } })
    end
    return nil
end
return M
