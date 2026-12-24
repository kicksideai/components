-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Agent/MCP tool ShareDashboard: inspects, grants, or revokes KickSide component ACLs on a dashboard page.
-- Enforces READ + ADMIN on the dashboard component, preserves owner immutability, and reminds callers
-- that sharing a dashboard does not share its underlying data sources.
local component = require("component")
local access_lib = require("access")
local share_lib = require("share")
local spec = require("spec")

local M = {}

local ACCESS_MASKS = {
    read = 1,   -- READ
    edit = 3,   -- READ | WRITE
    admin = 15, -- READ | WRITE | DELETE | ADMIN
}

local SUBJECT_TYPES = {
    user = true,
    group = true,
    service = true,
}

local DATA_SHARE_NOTE = "Sharing a dashboard does not share its underlying data sources (Workflows, readable tables, or saved queries); share those separately."

function M.new(ports)
    local access = access_lib.new(ports)
    local share = share_lib.new(ports, access)

    local function handler(args)
        if type(args) ~= "table" or type(args.page_id) ~= "string" or not spec.is_page_id(args.page_id) then
            return { ok = false, error = { code = "invalid_args", message = "A valid page_id is required" } }
        end
        local action = args.action
        if action ~= "list" and action ~= "grant" and action ~= "revoke" then
            return { ok = false, error = { code = "invalid_args", message = "action must be list, grant, or revoke" } }
        end

        local page_id = args.page_id
        local status, body = share.share(page_id)
        if status == 401 then
            return { ok = false, error = { code = "unauthenticated", message = "Sign in first" } }
        elseif status == 403 then
            return { ok = false, error = { code = body.error or "denied", message = "Only a signed-in user may manage dashboard sharing" } }
        elseif status == 404 then
            return { ok = false, error = { code = "not_found", message = "Unknown dashboard page" } }
        elseif status ~= 200 or type(body) ~= "table" or body.success ~= true or type(body.component_id) ~= "string" then
            return { ok = false, error = { code = "unavailable", message = "Could not inspect dashboard sharing" } }
        end

        if body.admin ~= true then
            return { ok = false, error = { code = "denied", message = "Only a dashboard admin may view or change sharing" } }
        end

        local cid = body.component_id
        local grants, owner, list_err = ports.list_access(cid)
        if list_err then
            return { ok = false, error = { code = "unavailable", message = "Could not read dashboard access grants" } }
        end

        if action == "list" then
            return {
                ok = true,
                page_id = page_id,
                component_id = cid,
                owner = owner,
                grants = grants or {},
                note = DATA_SHARE_NOTE,
            }
        end

        local subject_id = args.subject_id
        local subject_type = args.subject_type
        if type(subject_id) ~= "string" or subject_id == "" then
            return { ok = false, error = { code = "invalid_args", message = "subject_id is required" } }
        end
        if type(subject_type) ~= "string" or not SUBJECT_TYPES[subject_type] then
            return { ok = false, error = { code = "invalid_args", message = "subject_type must be user, group, or service" } }
        end
        if owner and subject_id == owner then
            return { ok = false, error = { code = "owner_immutable", message = "The owner's access cannot be changed" } }
        end

        if action == "grant" then
            local level_name = type(args.access) == "string" and args.access or "read"
            local mask = ACCESS_MASKS[level_name]
            if not mask then
                return { ok = false, error = { code = "invalid_args", message = "access must be read, edit, or admin" } }
            end
            local result, gerr = ports.grant_subtree(cid, { subject_id = subject_id, subject_type = subject_type }, mask)
            if gerr or type(result) ~= "table" or result.success ~= true then
                return { ok = false, error = { code = "unavailable", message = "Could not grant dashboard access" } }
            end
            return {
                ok = true,
                action = "grant",
                page_id = page_id,
                component_id = cid,
                subject_id = subject_id,
                subject_type = subject_type,
                access = level_name,
                access_mask = mask,
                note = DATA_SHARE_NOTE,
            }
        end

        local result, rerr = ports.revoke_subtree(cid, { subject_id = subject_id, subject_type = subject_type })
        if rerr or type(result) ~= "table" or result.success ~= true then
            return { ok = false, error = { code = "unavailable", message = "Could not revoke dashboard access" } }
        end
        return {
            ok = true,
            action = "revoke",
            page_id = page_id,
            component_id = cid,
            subject_id = subject_id,
            subject_type = subject_type,
        }
    end

    return { handler = handler }
end

function M.real_ports()
    local ports = access_lib.real_ports()
    function ports.list_access(component_id)
        return component.list_access(component_id)
    end
    function ports.grant_subtree(component_id, subject, mask)
        local service, err = component.get_service()
        if err or not service then return nil, err or "component service unavailable" end
        return service:grant_subtree({
            root_component_id = component_id,
            subject = subject,
            access_mask = mask,
        })
    end
    function ports.revoke_subtree(component_id, subject)
        local service, err = component.get_service()
        if err or not service then return nil, err or "component service unavailable" end
        return service:revoke_subtree({
            root_component_id = component_id,
            subject = subject,
        })
    end
    return ports
end

function M.handler(args)
    return M.new(M.real_ports()).handler(args)
end

return M
