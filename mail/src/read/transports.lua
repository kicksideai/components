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

local function apply_descriptors(namespace: string, admitted: {types.AdmittedTransport}): error?
    local descriptors, err = registry.find({
        [".kind"] = "registry.entry", [".ns"] = namespace, ["meta.type"] = "kickside.mail.driver",
    })
    if err then return err end

    local by_settings: {[string]: {types.AdmittedTransport}} = {}
    for _, driver in ipairs(admitted) do
        local matches = by_settings[driver.settings_ns] or {}
        matches[#matches + 1] = driver
        by_settings[driver.settings_ns] = matches
    end

    local seen: {[string]: string} = {}
    for _, descriptor in ipairs(descriptors) do
        local id = descriptor.id :: string
        local data = descriptor.data
        local settings_ns = type(data) == "table" and data.settings_ns or nil
        if registry.parse_id(id).ns == namespace and type(settings_ns) == "string" and settings_ns ~= "" then
            local drivers = by_settings[settings_ns]
            if not drivers or (settings_ns ~= namespace and settings_ns:sub(1, #namespace + 1) ~= namespace .. ".") then
                return errors.new({kind = errors.INVALID, retryable = false,
                    message = "Mail driver descriptor must name the package-owned settings namespace reported by its transport",
                    details = {code = "driver_settings_mismatch", descriptor = id, settings_ns = settings_ns}})
            end
            local previous = seen[settings_ns]
            if previous then
                local ids = {previous, id}
                table.sort(ids)
                return errors.new({kind = errors.CONFLICT, retryable = false,
                    message = "Mail driver descriptors claim the same settings namespace: " .. settings_ns,
                    details = {code = "driver_settings_conflict", settings_ns = settings_ns, descriptors = ids}})
            end
            seen[settings_ns] = id
            local tag = type(data.ui_component) == "string" and data.ui_component:match("^%s*(.-)%s*$") or nil
            if tag and tag ~= "" then
                for _, driver in ipairs(drivers) do driver.ui_component = tag end
            end
        end
    end
    return nil
end

function M.list(): ({types.AdmittedTransport}?, error?)
    local ids, err = contract.find_implementations(CONTRACT)
    if err then return nil, err end
    local result: {types.AdmittedTransport} = {}
    local packages: {[string]: {types.AdmittedTransport}} = {}
    local namespaces: {string} = {}
    for _, id in ipairs(ids) do
        local instance, open_err = contract.open(id)
        if open_err then
            local kind = open_err:kind()
            if kind ~= errors.PERMISSION_DENIED and kind ~= errors.NOT_FOUND then return nil, open_err end
        else
            local status, status_err = read_status(id, instance :: types.Transport)
            if status_err then return nil, status_err end
            local admitted = status :: types.AdmittedTransport
            local namespace = registry.parse_id(id).ns
            local drivers = packages[namespace]
            if not drivers then
                drivers = {}
                packages[namespace] = drivers
                namespaces[#namespaces + 1] = namespace
            end
            drivers[#drivers + 1] = admitted
            result[#result + 1] = admitted
        end
    end
    for _, namespace in ipairs(namespaces) do
        local descriptor_err = apply_descriptors(namespace, packages[namespace] :: {types.AdmittedTransport})
        if descriptor_err then return nil, descriptor_err end
    end
    table.sort(result, function(a: types.AdmittedTransport, b: types.AdmittedTransport): boolean
        if a.title ~= b.title then return a.title < b.title end
        return a.id < b.id
    end)
    return result, nil
end

return M
