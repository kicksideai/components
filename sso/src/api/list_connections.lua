-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/sso/connections (authenticated) — the current user's linked provider
-- identities, for the account "connected logins" panel. Returns no secrets.

local http = require("http")
local security = require("security")
local errors = require("errors")
local logger = require("logger"):named("kickside.sso.connections")
local consts = require("sso_consts")
local identities_repo = require("identities_repo")

local function handler(): (nil, error?)
    local res = http.response()
    if not res then
        return nil, consts.new_error(errors.INTERNAL, "Failed to get HTTP context", "HTTP_CONTEXT_UNAVAILABLE")
    end
    res:set_content_type(http.CONTENT.JSON)

    local actor = security.actor()
    if not actor then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "Not authenticated" })
        return nil, nil
    end

    local list, err = identities_repo.list_by_user(actor:id())
    if err then
        local status, safe_msg, is_internal = consts.public_error(err, "Failed to load connections")
        if is_internal then
            logger:error("failed to load user SSO connections", { user_id = actor:id(), err = tostring(err) })
        end
        res:set_status(status)
        res:write_json({ success = false, error = safe_msg })
        return nil, nil
    end

    local out: { { [string]: unknown } } = {}
    for _, r in ipairs(list or {}) do
        out[#out + 1] = {
            provider = r.provider,
            email = r.email,
            created_at = r.created_at,
            last_login_at = r.last_login_at,
        }
    end

    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, connections = out })
    return nil, nil
end

return { handler = handler }
