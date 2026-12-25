-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Mints a session token for an authenticated user through the
-- kickside.users:user_provisioning seam, which reloads the user fresh and
-- mirrors the password-login path exactly (same actor metadata, group->scope
-- derivation, token store). SSO sessions are therefore indistinguishable from
-- password sessions, so /user/me, groups, sharing, and token_auth all work
-- unchanged.

local contract = require("contract")
local errors = require("errors")
local consts = require("sso_consts")

type MintedSession = {
    token: string,
    is_admin: boolean?,
    scope: unknown?,
    expiration: unknown?,
}

type ProvisioningClient = {
    mint_session: (self: ProvisioningClient, req: { identifier: string, meta: { [string]: unknown } }) -> {
        ok: boolean?,
        token: string?,
        is_admin: boolean?,
        scope: unknown?,
        expiration: unknown?,
        error: unknown?,
    }?,
}

local M = {}

local PROVISIONING_CONTRACT = "kickside.users:user_provisioning"

-- mint returns { token, is_admin, scope, expiration } for a user (a value with a
-- user_id), or (nil, err). The session reflects the user's current groups, since
-- the contract reloads them at mint time.
function M.mint(user: { user_id: string }, meta_extra: { [string]: unknown }?): (MintedSession?, error?)
    if type(user) ~= "table" or type(user.user_id) ~= "string" or user.user_id == "" then
        return nil, consts.new_error(errors.INVALID, "user_id is required", "INVALID_USER")
    end

    local def, cerr = contract.get(PROVISIONING_CONTRACT)
    if not def then
        return nil, consts.wrap_error(cerr, errors.UNAVAILABLE, "user provisioning contract unavailable", "PROVISIONING_UNAVAILABLE")
    end
    local inst, oerr = def:open()
    if not inst then
        return nil, consts.wrap_error(oerr, errors.UNAVAILABLE, "user provisioning contract unavailable", "PROVISIONING_OPEN_FAILED")
    end

    local meta: { [string]: unknown } = { auth_method = "sso" }
    if type(meta_extra) == "table" then
        for k, v in pairs(meta_extra) do meta[k] = v end
    end

    local client = inst :: ProvisioningClient
    local r, merr = client:mint_session({ identifier = user.user_id, meta = meta })
    if merr then
        return nil, consts.wrap_error(merr, errors.INTERNAL, "session error", "SESSION_MINT_FAILED")
    end
    if not r or not r.ok or type(r.token) ~= "string" or r.token == "" then
        return nil, consts.new_error(errors.INTERNAL, "session error", "SESSION_MINT_FAILED", r and r.error)
    end

    return {
        token = r.token,
        is_admin = r.is_admin,
        scope = r.scope,
        expiration = r.expiration,
    }, nil
end

return M
