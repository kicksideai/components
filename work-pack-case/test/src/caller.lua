-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local security = require("security")
local component = require("component")
local envelope = require("envelope")
local component_types = require("component_types")

type Map = { [string]: unknown }
type Service = { [string]: (Service, unknown) -> (unknown, error?) }
type Request = { op: string, request: Map, board_id: string? }
local M = {}

local function invoke(id: string, method: string, request: Map): (unknown, error?)
    local definition, err = contract.get(id)
    if err or not definition then return nil, err end
    local acting, aerr = definition:with_actor(security.actor())
    if aerr or not acting then return nil, aerr end
    local scoped, serr = acting:with_scope(security.scope())
    if serr or not scoped then return nil, serr end
    local opened, oerr = scoped:open()
    if oerr or not opened then return nil, oerr end
    local service = opened :: Service
    local method_fn = service[method]
    if not method_fn then
        return nil, errors.new({ kind = errors.INVALID, message = "contract method is unavailable",
            details = { code = "test_method_unavailable" } })
    end
    return method_fn(service, request)
end

function M.run(input: Request): (unknown, error?)
    local request = input.request
    if input.op == "delete" then
        local service, err = component.get_service()
        if err or not service then return nil, err end
        local result, derr = service:delete({ component_id = input.board_id })
        if derr then return nil, derr :: error end
        local failure = envelope.error_of(result :: component_types.ServiceEnvelope, "delete")
        if failure then return nil, failure end
        return result, nil
    end
    if input.op == "grant" then
        local service, err = component.get_service()
        if err or not service then return nil, err end
        return service:grant_subtree({ root_component_id = input.board_id,
            subject = { subject_id = request.subject_id, subject_type = "user" }, access_mask = request.mask })
    end
    if input.op == "events" then
        return invoke("kickside.core:threads", "list_events", {
            thread_id = input.board_id, from_seq = 1, ascending = true, limit = 1000,
        })
    end
    local view_method = input.op:match("^(%a+)_view$")
    if view_method then return invoke("kickside.work:view", view_method, request) end
    if input.board_id then request.board_id = input.board_id end
    return invoke("kickside.work:board", input.op, request)
end

return M
