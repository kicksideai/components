-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local registry = require("registry")
local config = require("config")
local types = require("types")

local M = {}
local CONTRACT = "kickside.mail:transport"

local function not_installed(): error
    return config.setup_error("The active mail driver is not installed", "driver_not_installed",
        "Choose an installed delivery service for Mail.")
end

function M.open(id: string?): (types.Transport?, error?)
    if not id or id == "" then
        return nil, config.setup_error("An active mail driver is required", "driver_required", "Choose a delivery service for Mail.")
    end
    if not id:match("^[%w_.-]+:[%w_.-]+$") then return nil, not_installed() end
    local instance, err = contract.open(id)
    if err then
        if err:kind() == errors.PERMISSION_DENIED then return nil, config.driver_not_admitted() end
        if err:kind() == errors.NOT_FOUND then return nil, not_installed() end
        return nil, err
    end
    if not contract.is(instance, CONTRACT) then return nil, not_installed() end
    return instance :: types.Transport, nil
end

local function read_status(id: string, transport: types.Transport): (types.AdmittedTransport?, error?)
    local raw, err = transport:status()
    if err then return nil, err end
    local invalid = config.transport_status_error(raw, id)
    if invalid then return nil, invalid end
    local status = raw :: types.TransportStatus
    return {id = id, title = status.title, icon = status.icon, description = status.description, settings_ns = status.settings_ns,
        ready = status.ready, idempotent = status.idempotent, code = status.code, reason = status.reason,
        max_recipients = status.max_recipients, max_message_bytes = status.max_message_bytes}, nil
end

function M.status(id: string?): (types.AdmittedTransport?, error?, types.Transport?)
    local transport, err = M.open(id)
    if err then return nil, err end
    local status, status_err = read_status(id :: string, transport :: types.Transport)
    if status_err then return nil, status_err end
    return status :: types.AdmittedTransport?, nil, transport
end

function M.list(): ({types.AdmittedTransport}?, error?)
    local ids, err = contract.find_implementations(CONTRACT)
    if err then return nil, err end
    local descriptors, discovery_err = registry.find({[".kind"] = "registry.entry", ["meta.type"] = "kickside.mail.driver"})
    if discovery_err then return nil, discovery_err end
    local by_namespace: {[string]: registry.Entry} = {}
    for _, descriptor in ipairs(descriptors) do
        if type(descriptor.data) ~= "table" then continue end
        local namespace = descriptor.data.settings_ns
        if type(namespace) == "string" and namespace ~= "" then
            local previous = by_namespace[namespace]
            if previous then
                local first, second = previous.id, descriptor.id
                if first > second then first, second = second, first end
                return nil, errors.new({kind = errors.CONFLICT, retryable = false,
                    message = "Mail driver descriptors claim the same settings namespace: " .. namespace,
                    details = {code = "driver_settings_conflict", settings_ns = namespace, descriptors = {first, second}}})
            end
            by_namespace[namespace] = descriptor
        end
    end
    local result: {types.AdmittedTransport} = {}
    for _, id in ipairs(ids) do
        local instance, open_err = contract.open(id)
        if open_err then
            local kind = open_err:kind()
            if kind ~= errors.PERMISSION_DENIED and kind ~= errors.NOT_FOUND then return nil, open_err end
        else
            local status, status_err = read_status(id, instance :: types.Transport)
            if status_err then return nil, status_err end
            local admitted = status :: types.AdmittedTransport
            local namespace = admitted.settings_ns
            local descriptor = namespace and by_namespace[namespace] or nil
            if descriptor and registry.parse_id(descriptor.id).ns == registry.parse_id(id).ns then
                local component = descriptor.data.ui_component
                if type(component) == "string" and component ~= "" then admitted.ui_component = component end
            else
                admitted.settings_ns = nil
            end
            result[#result + 1] = admitted
        end
    end
    table.sort(result, function(a: types.AdmittedTransport, b: types.AdmittedTransport): boolean
        if a.title ~= b.title then return a.title < b.title end
        return a.id < b.id
    end)
    return result, nil
end

return M
