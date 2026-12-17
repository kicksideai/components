-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Attachments belong to the catalog lifecycle and hold each plugin's private state.
local uuid = require("uuid")
local component = require("component")
local registration = require("registration")
local component_types = require("component_types")
local envelope = require("envelope")
local contract = require("contract")
local types = require("types")
local values = require("values")
local M = {}

-- ensure converges the attachment the catalog recorded for this activation. Without a recorded component it creates one
-- under a fresh id and calls record before anything else observes it.
function M.ensure(catalog_id: string, plugin_id: string, manifest: string, generation: integer, kind: string, title: string?, config: types.JsonObject, recorded: string?, record: (string) -> (string?, error?)): (string?, boolean?, error?)
    if recorded then
        local rows, rerr = component.list_system({ component_ids = { recorded }, include = { private_context = true }, limit = 1 })
        if rerr then return nil, nil, rerr end
        local row = rows and rows[1]
        if row then
            if not values.equal(row.private_context and row.private_context.config, config) then
                local _, cerr = component.update(recorded, { { type = "PATCH_CONTEXT", payload = { patch = { config = config } } } })
                if cerr then return nil, nil, cerr end
            end
            return recorded, false, nil
        end
    end
    local id, ierr = uuid.v4()
    if ierr or not id then return nil, nil, ierr end
    local registered = registration.register_root_attachment({
        component_id = id, impl_id = kind,
        private_context = { catalog_id = catalog_id, pim_plugin = plugin_id, generation = generation, config = config },
        meta = { title = title or "Plugin" },
    }, catalog_id, manifest)
    local eerr = envelope.error_of(registered :: component_types.ServiceEnvelope?, "register")
    if eerr then return nil, nil, eerr end
    local stored, rerr = record(id)
    if rerr or not stored then return nil, nil, rerr end
    return stored, true, nil
end

-- An uninstalled component kind cannot run its deletion hook.
function M.cleanup_ready(id: string, member_read: boolean?): (boolean?, error?)
    local query = member_read and component.query or component.list_system
    local rows, lookup_err = query({ component_ids = { id }, limit = 1 })
    if lookup_err then return nil, lookup_err end
    local row = rows and rows[1]
    if not row then return false, nil end
    local bindings, err = contract.find_implementations("kickside.contract:deletable")
    if err then return nil, err end
    for _, binding in ipairs(bindings or {}) do
        if binding == row.impl_id then return true, nil end
    end
    return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true,
        message = "Restore the package that provides the attachment deletion binding.",
        details = { code = "plugin_cleanup_unavailable", binding = row.impl_id } })
end

function M.remove(id: string, before_delete: (string) -> error?): error?
    local present, cleanup_err = M.cleanup_ready(id)
    if cleanup_err then return cleanup_err end
    if present then
        local detach_err = before_delete(id)
        if detach_err then return detach_err end
        local service, err = component.get_service()
        if err or not service then return err end
        local result, delete_err = service:delete({ component_id = id })
        if delete_err then return delete_err :: error end
        local envelope_err = envelope.error_of(result :: component_types.ServiceEnvelope?, "delete")
        if envelope_err then return envelope_err end
    end
    return nil
end
return M
