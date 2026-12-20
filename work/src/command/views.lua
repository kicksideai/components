-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Saved views carry query and presentation data and evaluate under the viewer.
local component = require("component")
local child_registration = require("child_registration")
local security = require("security")
local identity = require("identity")
local component_envelope = require("component_envelope")
local component_types = require("component_types")
local types = require("types")
local access = require("access")
local domain = require("domain")
local values = require("values")
local views = require("views")
local M = {}
local KIND = "kickside.work.binding:view"
local function invalid(message: string, code: string?): error
    return errors.new({ kind = errors.INVALID, message = message, details = { code = code or "invalid_view" } })
end
local function denied(): error
    return errors.new({ kind = errors.PERMISSION_DENIED, message = "view owner or board ADMIN required", details = { code = "access_denied" } })
end

local function anchor(view_id: string): (types.ViewAnchor?, error?)
    local rows, err = component.list_system({ component_ids = { view_id }, impl_ids = { KIND },
        include = { placement = true, meta = false, private_context = true }, limit = 1 })
    if err then return nil, err end
    local row = rows and rows[1]
    if not row then return nil, denied() end
    if row.parent_id then return { board_id = row.parent_id, personal = false }, nil end
    local context = row.private_context
    if not context or type(context.board_id) ~= "string" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "view board reference is missing", details = { code = "row_corrupt" } })
    end
    return { board_id = context.board_id :: string, personal = true }, nil
end

local function managed(view_id: string, mask: integer): error?
    local target, err = anchor(view_id)
    if err or not target then return err end
    local owner_allowed = false
    if target.personal then
        local _, access_err = component.validate_access(view_id, mask)
        if not access_err then
            local _, owner, owner_err = component.list_access(view_id)
            local actor = security.actor()
            owner_allowed = not owner_err and actor ~= nil and owner == actor:id()
            access_err = owner_err
        end
        if access_err and not errors.is(access_err, errors.PERMISSION_DENIED) then return access_err :: error end
    end
    if not owner_allowed then
        local _, access_err = component.validate_access(target.board_id, component.ACCESS.ADMIN)
        if access_err then
            if errors.is(access_err, errors.PERMISSION_DENIED) then return denied() end
            return access_err :: error
        end
    end
    local current, read_err = anchor(view_id)
    if read_err then return read_err end
    if not current or current.board_id ~= target.board_id or current.personal ~= target.personal then return denied() end
    return nil
end

function M.rename(request: domain.RenameViewRequest): (domain.ViewResult?, error?)
    local err = managed(request.view_id, component.ACCESS.WRITE)
    if err then return nil, err end
    local updated, write_err = component.set_runtime_meta(request.view_id, { title = request.title })
    if not updated or write_err then return nil, write_err end
    return { view_id = request.view_id }, nil
end

function M.delete(request: { view_id: string }): (domain.DeleteViewResult?, error?)
    local err = managed(request.view_id, component.ACCESS.DELETE)
    if err then return nil, err end
    local deleted, delete_err = component.system_delete(request.view_id)
    if delete_err and (not errors.is(delete_err, errors.CONFLICT) or (delete_err:details() or {}).cleanup_pending ~= true) then
        return nil, delete_err
    end
    return { view_id = request.view_id, deleted = deleted, in_progress = not deleted }, nil
end

function M.create(request: domain.CreateViewRequest, component_id: string?): (domain.ViewResult?, error?)
    local aerr = access.admit(request.board_id, request.personal and component.ACCESS.READ or component.ACCESS.WRITE)
    if aerr then return nil, aerr end
    local verr = views.validate(request.board_id, request.view)
    if verr then return nil, verr end
    local grants: { component_types.AccessGrant } = {}
    if request.personal then
        local actor, err = security.actor()
        if err or not actor then return nil, err or denied() end
        local owner, owner_err = identity.principal_of_key(actor:id())
        if owner_err or not owner then return nil, owner_err :: error? end
        grants[1] = { subject_id = owner.id, subject_type = owner.kind, access_mask = component.ACCESS.FULL }
    end
    local registration = { component_id = component_id, impl_id = KIND, parent_id = not request.personal and request.board_id or nil,
        additional_access = grants, private_context = { board_id = request.board_id, view = request.view },
        meta = { title = request.title or "View", board_id = request.board_id, personal = request.personal and "true" or nil } }
    local out, err
    if request.personal then
        local service, serr = component.get_service()
        if serr or not service then return nil, serr :: error? end
        out, err = service:register(registration)
    else
        out = child_registration.register_owned_child(registration)
    end
    if err then return nil, err :: error end
    local eerr = component_envelope.error_of(out :: component_types.ServiceEnvelope, "register")
    if eerr then return nil, eerr end
    return { view_id = out.component_id :: string }, nil
end

-- install keeps one shared component identity for a pack's named view.
function M.install(component_id: string, request: domain.CreateViewRequest, revision: integer?): (domain.ViewResult?, error?)
    local rows, err = component.query({ component_ids = { component_id }, impl_ids = { KIND }, include = { meta = true }, limit = 1 })
    if err then return nil, err :: error end
    if not rows or #rows == 0 then return M.create(request, component_id) end
    local context, cerr = component.get_context(component_id, component.ACCESS.READ)
    if cerr then return nil, cerr :: error end
    if not context or (context :: domain.ViewContext).board_id ~= request.board_id then return nil, invalid("pack view identity belongs to its board", "idempotency_conflict") end
    if values.equal((context :: domain.ViewContext).view, request.view) and rows[1].meta and rows[1].meta.title == request.title then
        return { view_id = component_id }, nil
    end
    return M.save({ view_id = component_id, view = request.view, title = request.title }, revision)
end

function M.save(request: domain.SaveViewRequest, revision: integer?): (domain.ViewResult?, error?)
    local title: component_types.Command? = nil
    if request.title ~= nil then
        local terr = managed(request.view_id, component.ACCESS.WRITE)
        if terr then return nil, terr end
        title = { type = "SET_META", payload = { fields = { title = request.title } } }
    end
    local context, err = views.load(request.view_id, component.ACCESS.WRITE :: integer)
    if err or not context then return nil, err end
    if request.view.boards then
        local aerr = access.admit(context.board_id)
        if aerr then return nil, aerr end
    end
    local verr = views.validate(context.board_id, request.view)
    if verr then return nil, verr end
    local commands: { component_types.Command } = { { type = "PATCH_CONTEXT", payload = { patch = { view = request.view } } } }
    if title then commands[#commands + 1] = title end
    local updated, uerr = component.update(request.view_id, commands, { expected_revision = revision })
    if uerr or not updated then return nil, uerr :: error? end
    return { view_id = request.view_id }, nil
end

return M
