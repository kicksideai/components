-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Schema admission validates both principals; only apply provisions the constant
-- board child. The selected installer owns interruption recovery and collisions.
local component = require("component")
local component_types = require("component_types")
local values = require("values")
local execution_identity = require("execution_identity")
local identifiers = require("identifiers")
local automations = require("automations")
local failure = require("failure")
local error_envelope = require("error_envelope")
local writer = require("writer")
local types = require("types")
local command_types = require("command_types")
local M = {}
local SYNC = "kickside.sync:sync"
local SOURCE = "kickside.work.events:stage_entered_port"
local SINK = "kickside.work.sink:stage_launch_port"

local function matches(state: component_types.JsonMap, board_id: string): boolean
    local sink, source = state.sink, state.source
    return type(sink) == "table" and sink.port == SINK
        and type(sink.config) == "table" and sink.config.board_id == board_id
        and type(source) == "table" and source.port == SOURCE and source.thread_id == board_id
end

function M.matches(child: component_types.ComponentRow, board_id: string, access: integer): (boolean?, error?)
    if child.parent_id ~= board_id or child.impl_id ~= SYNC then return false, nil end
    local state, err = automations.read_state(child.component_id, access)
    if not state then return nil, err :: error? end
    return matches(state :: component_types.JsonMap, board_id), nil
end

local function occupied(): error
    return errors.new({ kind = errors.CONFLICT, message = "owned launcher ID is occupied", details = { code = "stage_launcher_occupied" } })
end

local function unacknowledged(): error
    return errors.new({ kind = errors.UNAVAILABLE, message = "launcher change returned no acknowledgement",
        details = { code = "stage_launcher_unacknowledged" } })
end

-- launcher reports whether the component at id is this board's launcher: placed under the board, the stage source and sink,
-- written by the installer (declaration receipt), run by a principal that administers the board, and, when a frame is
-- given, the frame the launcher's own receipt records.
function M.launcher(board_id: string, id: string, execution: unknown?): (boolean?, error?)
    local rows, err = component.list_system({ component_ids = { id },
        include = { placement = true, meta = false, private_context = true }, limit = 1 })
    if err then return nil, err end
    local child = rows and rows[1]
    if not child then return false, nil end
    if child.parent_id ~= board_id or child.impl_id ~= SYNC
        or not child.private_context or not matches(child.private_context, board_id) then return nil, occupied() end
    local receipt, receipt_err = component.get_identity_receipt(id)
    if receipt_err then return nil, receipt_err end
    local owned = receipt ~= nil and receipt.declaration_hash ~= nil
        and (execution == nil or values.equal(execution, receipt.execution_identity))
    if owned then
        local masks, mask_err = component.principal_masks_system(receipt.execution_identity.principal, { board_id })
        if mask_err then return nil, mask_err end
        owned = masks ~= nil and ((masks[board_id] or 0) & component.ACCESS.ADMIN) ~= 0
    end
    if not owned and execution == nil then return nil, occupied() end
    return owned, nil
end

local function bound(compiled: types.Compiled): boolean
    for _, p in ipairs(compiled.processes) do
        for _, state in ipairs(p.states) do if state.run and state.run.flow_ref then return true end end
    end
    return false
end

local function validate(request: command_types.StageBindingRequest): error?
    for _, p in ipairs(request.compiled.processes) do
        for _, state in ipairs(p.states) do
            local ref = state.run and state.run.flow_ref
            if ref then
                local _, access_err = component.validate_access(ref.id, component.ACCESS.READ)
                if access_err then return access_err :: error end
            end
        end
    end
    return nil
end

-- Creation has no stored execution identity yet. Validate the target under
-- the creator's authority; schema admission checks the registered identity.
function M.preflight(request: command_types.StageBindingRequest): (boolean?, error?)
    local err = validate(request)
    if err then return nil, err end
    return true, nil
end

function M.selected(request: command_types.StageBindingRequest): (boolean?, error?)
    local aerr = writer.require_access(request.board_id, writer.admin_access())
    if aerr then return nil, aerr end
    local receipt, identity_err = component.get_identity_receipt(request.board_id)
    if identity_err then return nil, identity_err end
    local identity = receipt and receipt.execution_identity
    local valid, ierr = execution_identity.validate(identity)
    if not valid then return nil, ierr :: error? end
    local principal = (identity :: { principal: types.PrincipalDecl }).principal
    if writer.actor_id() ~= execution_identity.actor_key(principal) then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "launcher requires the stored board principal", details = { code = "stage_launch_principal_denied" } })
    end
    local err = validate(request)
    if err then return nil, err end
    if not request.install then return true, nil end
    local id, id_err = identifiers.uuid("kickside.work.launcher.v1\0" .. request.board_id)
    if id_err or not id then return nil, id_err end
    local exists, eerr = M.launcher(request.board_id, id)
    if eerr then return nil, eerr end
    local poll = (request.compiled.policy.stage_max_active_runs or 0) > 0 and { page_size = 1, max_unresolved = 1 } or nil
    if exists then
        local artifact, artifact_err = automations.export_artifact(id)
        if artifact_err or not artifact then return nil, artifact_err :: error? end
        local declaration = artifact.spec.input
        if values.equal(declaration.trigger.poll, poll) then return true, nil end
        declaration.trigger.poll = poll
        local applied, apply_err = automations.reconfigure(id, declaration)
        if apply_err then return nil, apply_err :: error end
        if not applied or not applied.result or applied.result.success ~= true then return nil, unacknowledged() end
        return true, nil
    end
    if not bound(request.compiled) then return true, nil end
    local installed, install_err = automations.install_type_selected(SYNC, {
        title = "Work stage launcher", enabled = true,
        trigger = { v = 2, source = SOURCE, config = { thread_id = request.board_id }, backfill = "none", poll = poll },
        sink_port = SINK, sink_config = { board_id = request.board_id }, transform = { kind = "none" },
    }, { component_id = id, parent_id = request.board_id, request_id = "work/stage-launcher/v1", principal = principal })
    if install_err then return nil, install_err :: error end
    if not installed then return nil, unacknowledged() end
    -- A success receipt can outlive the original placement.
    local owned, ownership_err = M.launcher(request.board_id, id)
    if ownership_err then return nil, ownership_err end
    if owned ~= true then return nil, occupied() end
    return true, nil
end

function M.admit(request: command_types.StageBindingRequest): (boolean?, error?)
    local aerr = writer.require_access(request.board_id, writer.admin_access())
    if aerr then return nil, aerr end
    if not bound(request.compiled) then
        -- Pinned attempts can still use the owned launcher after bindings are removed.
        if not request.reconfigure then return true, nil end
        local id, id_err = identifiers.uuid("kickside.work.launcher.v1\0" .. request.board_id)
        if id_err or not id then return nil, id_err end
        local exists, err = M.launcher(request.board_id, id)
        if err then return nil, err end
        if not exists then return true, nil end
    end
    local err = validate(request)
    if err then return nil, err end
    local receipt, identity_err = component.get_identity_receipt(request.board_id)
    if identity_err then
        if not errors.is(identity_err, errors.INVALID) then return nil, identity_err end
        return nil, error_envelope.wrap(identity_err, "board holds no valid execution identity", { code = "board_identity_absent" })
    end
    local identity = receipt and receipt.execution_identity
    if not identity then return nil, failure.invalid("board holds no execution identity", { code = "board_identity_absent" }) end
    local valid, ierr = execution_identity.validate(identity)
    if not valid then return nil, ierr :: error? end
    if writer.actor_id() ~= execution_identity.actor_key((identity :: { principal: types.PrincipalDecl }).principal) then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "launcher requires the stored board principal", details = { code = "stage_launch_principal_denied" } })
    end
    local result, run_err = execution_identity.run_as(identity, "kickside.work.command:stage_binding_selected", request,
        { deferred_owner = "kickside.work.command:stage_binding", execution_root = request.board_id })
    return result :: boolean?, run_err :: error?
end
return M
