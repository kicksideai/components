-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local identity = require("identity")
local M = {}

type StoredIdentity = { component_id: string?, principal: unknown, authorized_by: unknown,
    link_id: string?, workload_scope: unknown? }

function M.matches(parent_id: string, child_id: string, child_identity: unknown): (boolean?, error?)
    if not identity.validate(child_identity) then return false, nil end
    local child = child_identity :: StoredIdentity
    if child.component_id ~= child_id and child.component_id ~= parent_id then return false, nil end
    local receipt, err = component.get_identity_receipt(parent_id)
    if err then return nil, err end
    local parent = (receipt and receipt.execution_identity) :: StoredIdentity?
    if not parent or not identity.validate(parent) then return false, nil end
    return identity.same_principal(child.principal, parent.principal) == true
        and identity.same_principal(child.authorized_by, parent.authorized_by) == true
        and child.link_id == parent.link_id
        and identity.same_workload_scope(child.workload_scope, parent.workload_scope) == true, nil
end

return M
