-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local store = require("store")
local hash = require("hash")

local function session_revoker(args)
    if args.user_id or not args.token then return { success = false } end
    local s = store.get("app.tests.server_browser:observations")
    local fails = s:get("revoke_fails") or 0
    if fails > 0 then
        s:set("revoke_fails", fails - 1)
        s:release()
        return { success = false }
    end
    s:set("valid." .. hash.sha256(args.token), false)
    s:release()
    return { success = true }
end

return { session_revoker = session_revoker }
