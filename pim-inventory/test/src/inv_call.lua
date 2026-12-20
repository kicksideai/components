-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs one inventory operation under the caller's actor (harness only):
-- methods of kickside.pim.inventory:inventory, the link target binding, and
-- component deletion of the attachment.
local contract = require("contract")
local funcs = require("funcs")
local security = require("security")
local component = require("component")

local M = {}

local METHODS = { upsert_location = true, list_locations = true, get_stock = true, receive = true, adjust = true,
    reserve = true, commit = true, release = true, get_reservation = true, list_reservations = true, sweep = true }

type Service = { [string]: (Service, unknown) -> (unknown, error?) }

local function open(contract_id: string, binding: string?): Service
    local def = assert(contract.get(contract_id))
    def = def:with_actor(security.actor()):with_scope(security.scope())
    return assert(def:open(binding)) :: Service
end

function M.run(input: unknown): (unknown, error?)
    local op, id, req = input.op, input.catalog_id, input.request or {}
    if op == "direct" then return funcs.call(req.id, req.input) end
    if METHODS[op] then
        req.catalog_id = id
        local service = open("kickside.pim.inventory:inventory")
        local method = assert(service[op], "inventory has no method " .. op)
        return method(service, req)
    end
    if op == "teardown" then
        local def = assert(contract.get("kickside.contract:deletable"))
        local binding, err = def:with_actor(security.actor()):with_scope(security.scope()):open("kickside.pim.inventory.binding:attachment", req)
        if err then return nil, err end
        local result, derr = binding:delete({})
        if derr then return nil, derr end
        return result, result and result.error
    end
    if op == "link" then
        local target = open("kickside.pim:link_target", "kickside.pim.inventory.binding:location_target")
        local method = assert(target[req.method], "link target has no method " .. tostring(req.method))
        return method(target, { catalog_id = id, ids = req.ids })
    end
    if op == "delete_component" then
        local service = assert(component.get_service())
        return service:delete({ component_id = req.component_id })
    end
    return nil, errors.new({ kind = errors.INVALID, message = "unknown op " .. tostring(op) })
end

return M
