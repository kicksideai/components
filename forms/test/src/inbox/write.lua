-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function write(request)
    return {success = true, status = "completed", effect = "upsert", result = "created", dest_ref = {item_id = request.identity_key}}
end

return {write = write}
