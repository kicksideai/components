-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local funcs = require("funcs")
local security = require("security")
local client = require("client")
local component_envelope = require("component_envelope")
local content = require("content")
local resource = require("resource")
local types = require("types")

local SERVICE = "kickside.mail.command:library_sharing_service"

local function protected(subject: types.ShareSubject, owner: string?): boolean
    return subject.subject_type == "user"
        and (subject.subject_id == owner or subject.subject_id == "system:kickside.mail.library_sharing"
            or subject.subject_id == "system:kickside.mail.retention")
end

local function check_subject(subject: types.ShareSubject): error?
    local definition, get_err = contract.get("kickside.contract:directory")
    if get_err then return get_err end
    local opened, open_err = definition:open()
    if open_err then return open_err end
    local directory = opened :: types.PrincipalDirectory
    local ref = {type = subject.subject_type, id = subject.subject_id}
    local result, err = directory:exists(ref)
    if err then return err end
    if not result then return resource.error(errors.UNAVAILABLE, "mail_directory_unavailable", "Principal directory returns no result") end
    if result.exists then
        if ref.type == "group" then return nil end
        local resolved, resolve_err = directory:resolve({refs = {ref}})
        if resolve_err then return resolve_err end
        local principal = resolved and resolved.principals[1]
        if principal and principal.type == ref.type and principal.id == ref.id then return nil end
    end
    return resource.error(errors.INVALID, "mail_library_unknown_subject", "Choose an existing directory user or group")
end

local function component_request(method: types.ComponentShareMethod, subject: types.ShareSubject?, mask: integer?):
    (types.LibraryShareList | types.ShareChange | nil, error?)
    local definition, get_err = contract.get("kickside.component:component_service")
    if get_err then return nil, get_err end
    local opened, open_err = definition:open()
    if open_err then return nil, open_err end
    local service = opened :: types.ComponentSharing
    local id = content.library_component_id()
    local request = subject and {root_component_id = id, subject = subject :: types.ShareSubject, access_mask = mask} or {component_id = id}
    local result, err = service[method](service, request)
    local denied = err or component_envelope.error_of(result, method)
    if denied then return nil, denied end
    if method == "list_access" then return {component_id = id, access = result.access or {}, owner = result.owner}, nil end
    return {component_id = id, changes_made = result.changes_made == true}, nil
end

local function run(operation: types.ShareOperation, input: types.ShareRequest?): (types.LibraryAccess | types.ShareChange | nil, error?)
    if not security.can("access", "kickside.mail:library_sharing") then
        return nil, resource.error(errors.PERMISSION_DENIED, "mail_library_sharing_denied", "Share mail library access is required")
    end
    local subject = type(input) == "table" and input.subject or nil
    local mask = type(input) == "table" and input.access_mask or nil
    if operation ~= "list" and (type(subject) ~= "table" or type(subject.subject_id) ~= "string" or subject.subject_id == ""
        or (subject.subject_type ~= "user" and subject.subject_type ~= "group")) then
        return nil, client.invalid_request("Provide a directory user or group ID")
    end
    if operation == "share" and mask ~= 1 and mask ~= 3 then
        return nil, client.invalid_request("Choose read (1) or edit (3) access")
    end

    local list_result, list_err = funcs.call(SERVICE, "list_access")
    if list_err then return nil, list_err end
    local listed = list_result :: types.LibraryShareList

    if operation == "list" then
        local access: {types.LibraryGrant} = {}
        for _, grant in ipairs(listed.access) do
            if (grant.subject_type == "group" or grant.subject_type == "user") and not protected(grant, listed.owner) then
                access[#access + 1] = {subject_id = grant.subject_id, subject_type = grant.subject_type, access_mask = grant.access_mask}
            end
        end
        return {component_id = listed.component_id, access = access}, nil
    end

    subject = subject :: types.ShareSubject
    if protected(subject, listed.owner) then
        return nil, resource.error(errors.PERMISSION_DENIED, "mail_library_service_grant", "Mail manages infrastructure grants")
    end
    if operation == "share" then
        local subject_err = check_subject(subject)
        if subject_err then return nil, subject_err end
        local change, err = funcs.call(SERVICE, "grant_subtree", subject, mask)
        return change :: types.ShareChange?, err
    end
    for _, grant in ipairs(listed.access) do
        if grant.subject_id == subject.subject_id and grant.subject_type == subject.subject_type then
            local change, err = funcs.call(SERVICE, "revoke_subtree", subject)
            return change :: types.ShareChange?, err
        end
    end
    return {component_id = listed.component_id, changes_made = false}, nil
end

return {
    component_request = component_request,
    list_access = function() return run("list") end,
    share = function(input: types.ShareRequest) return run("share", input) end,
    revoke = function(input: types.ShareRequest) return run("revoke", input) end,
}
