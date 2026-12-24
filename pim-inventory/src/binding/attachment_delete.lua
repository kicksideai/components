-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The component lifecycle runner commits one bounded cleanup page per call.
local ctx = require("ctx")
local security = require("security")
local component = require("component")
local identity = require("identity")
local store = require("store")
local consts = require("consts")
local persist_types = require("persist_types")
local types = require("types")
local M = {}
type Result = { success: boolean, error: error? }

function M.delete(): (Result?, error?)
    local id = ctx.get("component_id")
    if type(id) ~= "string" or id == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "component_id required", details = { code = "component_id_required" } })
    end
    local actor=security.actor()
    if not actor then return nil,errors.new({kind=errors.PERMISSION_DENIED,message="cleanup requires an actor",details={code="authentication_required"}}) end
    if not identity.is_maintenance_key(actor:id()) then
        local _,err=component.validate_access(id,component.ACCESS.DELETE)
        if err then return nil,err end
    end
    local catalog_id, cerr = store.read(function(db: persist_types.Executor): (string?, error?)
        return store.attachment_catalog(db, id)
    end)
    if cerr then return nil, cerr end
    if not catalog_id then return { success = true }, nil end
    local complete, err = store.transaction("inventory delete", function(tx: persist_types.Executor): (boolean?, error?)
        return store.delete_catalog_rows(tx, catalog_id, consts.LIMITS.page)
    end)
    if err then return nil, err end
    if not complete then
        return nil, errors.new({ kind = errors.CONFLICT, retryable = true,
            message = "inventory cleanup has another bounded page", details = { code = "cleanup_pending", cleanup_pending = true, needs_continue = true } })
    end
    return { success = true }, nil
end
return M
