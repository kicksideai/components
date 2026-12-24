-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local store = require("store")
local uuid = require("uuid")
local hash = require("hash")

local function provisioning_mint_session(args)
    local s = store.get("app.tests.server_browser:observations")
    local duration = s:get("duration") or 600
    local token = uuid.v4()
    s:set("mint", { user = args.identifier, seconds = args.max_seconds, digest = hash.sha256(token) })
    s:set("valid." .. hash.sha256(token), true)
    s:release()
    local expires = time.unix(math.floor(time.now():unix_nano() / 1e9) + duration, 0):utc():format_rfc3339()
    if duration == 0 then expires = nil end
    return { ok = true, token = token, expires_at = expires }
end

return { provisioning_mint_session = provisioning_mint_session }
