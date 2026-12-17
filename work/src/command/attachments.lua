-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Committed desired configuration converges through the component service.
-- The board creates each attachment under a fresh id and records it; a recorded id names a component the board created.
local child_registration = require("child_registration")
local component = require("component")
local component_envelope = require("component_envelope")
local component_types = require("component_types")
local contract = require("contract")
local domain = require("domain")
local values = require("values")
local uuid = require("uuid")
local M = {}

local function recorded(row: domain.PluginAttachment): (component_types.ComponentRow?, error?)
    if row.attachment_id == "" then return nil, nil end
    local found, err = component.list_system({ component_ids = { row.attachment_id }, include = { private_context = true }, limit = 1 })
    if err then return nil, err :: error end
    return found and found[1], nil
end

local function installed(impl_id: string): (boolean, error?)
    local kinds, err = contract.find_implementations("kickside.contract:component")
    if err then return false, err end
    for _, kind in ipairs(kinds or {}) do
        if kind == impl_id then return true, nil end
    end
    return false, nil
end

function M.remove(board_id: string, row: domain.PluginAttachment, before_delete: () -> error?): error?
    local existing, aerr = recorded(row)
    if aerr then return aerr end
    if not existing then return nil end
    local available, kerr = installed(row.impl_id)
    if kerr then return kerr end
    if not available then
        return errors.new({ kind = errors.UNAVAILABLE, retryable = true,
            message = "Restore the plugin before removing its attachment.",
            details = { code = "plugin_cleanup_unavailable", plugin = row.plugin } })
    end
    local derr = before_delete()
    if derr then return derr end
    local _, err = component.system_delete(row.attachment_id)
    return err :: error?
end

-- record stores the new id on the activation before anything else observes the attachment.
function M.ensure(board_id: string, row: domain.PluginAttachment, manifest: string?, actor: string?, record: (string) -> error?): error?
    local existing, aerr = recorded(row)
    if aerr then return aerr end
    if not manifest then
        return errors.new({ kind = errors.INVALID, message = "plugin custody manifest is required",
            details = { code = "plugin_invalid", plugin = row.plugin } })
    end
    if not existing then
        local available, kerr = installed(row.impl_id)
        if kerr then return kerr end
        if not available then
            return errors.new({ kind = errors.INVALID, message = row.plugin .. " attachment must name a component binding",
                details = { code = "plugin_invalid", plugin = row.plugin } })
        end
        local id, id_err = uuid.v4()
        if id_err or not id then return id_err end
        local registered = child_registration.register_root_attachment({
            component_id = id,
            impl_id = row.impl_id,
            private_context = { board_id = board_id, plugin = row.plugin, config = row.config },
            meta = { title = row.plugin },
            additional_access = actor and { { subject_id = actor, subject_type = "user",
                access_mask = component.ACCESS.ADMIN | component.ACCESS.READ | component.ACCESS.WRITE } } or nil,
        }, board_id, manifest)
        local refused = component_envelope.error_of(registered :: component_types.ServiceEnvelope, "register")
        if refused then return refused end
        return record(id)
    end
    if existing.private_context and values.equal(existing.private_context.config, row.config) then return nil end
    local _, uerr = component.update(row.attachment_id, { { type = "PATCH_CONTEXT", payload = { patch = { config = row.config } } } })
    return uerr :: error?
end
return M
