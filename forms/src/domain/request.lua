-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A routing key, never proof of completion or authorization.
local hash = require("hash")
local json = require("json")
local function reference(actor, id, revision, request)
    local identity=json.encode({actor,id,revision,request})
    return "form-"..hash.sha256(identity)
end
return {reference=reference}
