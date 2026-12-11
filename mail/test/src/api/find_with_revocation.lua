-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local funcs = require("funcs")
local security = require("security")

local function revoke(id)
    local sharing = assert(assert(contract.get("kickside.mail:library_sharing")):open())
    return sharing:revoke({subject = {subject_type = "user", subject_id = id}})
end

local function run(input)
    local row, err = funcs.call("kickside.core.threads:find_method", input)
    if err or input.subject ~= "part/revoked-before-publication" then return row, err end
    local result = assert(funcs.call("app.mail_api:revoke_during_find", security.actor():id()))
    assert(result.changes_made)
    return row, nil
end

return {run = run, revoke = revoke}
