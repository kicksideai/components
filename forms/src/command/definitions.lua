-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local schema = require("schema")
local function fail(code, message)
    return code, {message=message}
end
local function resolve(ref)
    if type(ref)~="table" or type(ref.provider)~="string" or type(ref.id)~="string" or type(ref.revision)~="string" then
        return fail(400,"Provide a definition reference.")
    end
    local p,err=contract.open(ref.provider)
    if err or not p or not contract.is(p,"kickside.forms:definition_provider") then return fail(403,"Provider not available.") end
    local snapshot,read_err=p:resolve({id=ref.id,revision=ref.revision})
    if read_err or not snapshot or snapshot.id~=ref.id or snapshot.revision~=ref.revision then return fail(404,"Revision unavailable.") end
    local invalid=schema.check(snapshot.definition)
    if invalid then return fail(422,invalid) end
    return 200,snapshot
end
return {resolve=resolve}
