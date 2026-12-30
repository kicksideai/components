-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local security = require("security")
local client = require("client")
local M = {}
local function allowed()
    return security.can("access","kickside.forms:admin.endpoint")
end
function M.packaged(ref: {id:string, revision:string})
    if not allowed() then return nil,errors.new({kind=errors.PERMISSION_DENIED,message="Manage forms required."}) end
    local entry,err=registry.get(ref.id)
    if err then return nil,err end
    if not entry or entry.meta.type~="kickside.forms:form" or entry.meta.revision~=ref.revision then
        return nil,errors.new({kind=errors.NOT_FOUND,message="Unknown form revision."})
    end
    return {id=ref.id,revision=ref.revision,definition=entry.data.definition}
end
function M.stored(ref)
    if not allowed() then return nil,errors.new({kind=errors.PERMISSION_DENIED,message="Manage forms required."}) end
    local service, err = client.open()
    if err then return nil,err end
    local result, read_err = service:stored(ref)
    if read_err then return nil,read_err end
    if result.status~=200 then return nil,errors.new({kind=errors.NOT_FOUND,message="Unknown form revision."}) end
    return result.body
end
function M.pull(req)
    if not security.can("access","kickside.forms:source") then
        return nil,errors.new({kind=errors.PERMISSION_DENIED,message="Form responses access required."})
    end
    local service, err = client.open()
    if err then return nil,err end
    return service:pull(req)
end
function M.validate_receipt(input)
    local actor=security.actor()
    local meta=input.item and input.item.metadata or {}
    if actor and input.action=="submitted" then
        local service, err = client.open()
        if err then return nil,err end
        local result, check_err = service:accepted({
            id=meta.form_id,request=meta.request_id or input.item_id,
            revision=meta.revision,receipt=input.form and input.form.receipt
        })
        if check_err then return nil,check_err end
        if result.accepted then return {ok=true} end
    end
    return {refusal={code="submission_required",message="Complete this form before closing the request."}}
end
return M
