-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local execution_identity = require("execution_identity")
local funcs = require("funcs")
local client = require("client")
local component_envelope = require("component_envelope")
local content = require("content")
local types = require("types")

-- People share the library with directory users and groups. Execution identity
-- classifies an actor key; service and maintenance actors are never share subjects.
local function is_person(subject: types.ShareSubject): boolean
    if subject.subject_type == "group" then return true end
    local principal = execution_identity.principal_of_key(subject.subject_id)
    return principal ~= nil and principal.kind == execution_identity.KIND.USER
end

local function list_access(service: types.ComponentSharing, id: string): (types.LibraryAccess?, error?)
    local result, err = service:list_access({component_id = id})
    if err then return nil, err end
    local denied = component_envelope.error_of(result, "list_access")
    if denied then return nil, denied end

    local access: {types.LibraryGrant} = {}
    for _, grant in ipairs(result.access or {}) do
        if (grant.subject_type == "group" or grant.subject_type == "user") and not grant.owner
            and is_person(grant) then
            access[#access + 1] =
                {subject_id = grant.subject_id, subject_type = grant.subject_type, access_mask = grant.access_mask}
        end
    end
    return {component_id = id, access = access}, nil
end

local function validate(input: types.ShareRequest?, operation: types.ShareOperation): error?
    local subject = type(input) == "table" and input.subject or nil
    if type(subject) ~= "table" or type(subject.subject_id) ~= "string" or subject.subject_id == ""
        or (subject.subject_type ~= "user" and subject.subject_type ~= "group")
        or (subject.subject_type == "user" and subject.subject_id:find("@", 1, true)) then
        return errors.new({kind = errors.INVALID, message = "Provide a directory user or group ID",
            details = {code = "invalid_request"}})
    end
    if not is_person(subject) then
        return errors.new({kind = errors.PERMISSION_DENIED, message = "Mail manages infrastructure grants",
            details = {code = "mail_library_service_grant"}})
    end
    if operation == "share" and input.access_mask ~= 1 and input.access_mask ~= 3 then
        return errors.new({kind = errors.INVALID, message = "Choose read (1) or edit (3) access",
            details = {code = "invalid_request"}})
    end
    return nil
end

local function run(command: types.ShareCommand): (types.LibraryAccess | types.ShareChange | nil, error?)
    local operation = type(command) == "table" and command.operation or nil
    if operation ~= "list" and operation ~= "share" and operation ~= "revoke" then
        return nil, errors.new({kind = errors.INVALID, message = "Choose list, share, or revoke",
            details = {code = "invalid_request"}})
    end
    if operation ~= "list" then
        local invalid = validate(command.request, operation)
        if invalid then return nil, invalid end
    end
    local definition, get_err = contract.get("kickside.component:component_service")
    if get_err then return nil, get_err end
    local opened, open_err = definition:open()
    if open_err then return nil, open_err end
    local service = opened :: types.ComponentSharing
    local id = content.library_component_id()
    if operation == "list" then return list_access(service, id) end

    local input = command.request :: types.ShareRequest
    local result, err
    if operation == "share" then
        result, err = service:grant_subtree({root_component_id = id, subject = input.subject,
            access_mask = input.access_mask :: integer})
    else
        result, err = service:revoke_subtree({root_component_id = id, subject = input.subject})
    end
    if err then return nil, err end
    local denied = component_envelope.error_of(result, operation)
    if denied then return nil, denied end
    return {component_id = id, changes_made = result.changes_made == true}, nil
end

local function sharing(operation: types.ShareOperation, input: types.ShareRequest?): (unknown, error?)
    local denied = client.require_sharing()
    if denied then return nil, denied end
    return funcs.call("kickside.mail.command:library_sharing", {operation = operation, request = input})
end

return {
    run = run,
    list_access = function() return sharing("list") end,
    share = function(input: types.ShareRequest) return sharing("share", input) end,
    revoke = function(input: types.ShareRequest) return sharing("revoke", input) end,
}
