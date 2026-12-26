-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Authenticated account-linking endpoints (bound to the app's authenticated
-- router, so security.actor() is the current user):
--   start_link → POST /api/sso/{provider}/link : returns the authorize URL for the
--                SPA to navigate to, and plants the flow cookie (mode=link).
--   unlink     → DELETE /api/sso/{provider}/link : removes a provider link.
-- The provider redirect lands on the public callback, which sees mode=link and
-- attaches the identity to link_user_id instead of minting a new session.

local http = require("http")
local security = require("security")
local crypto = require("crypto")
local hash = require("hash")
local errors = require("errors")
local logger = require("logger"):named("kickside.sso.link")

local consts = require("sso_consts")
local config = require("sso_config")
local util = require("sso_util")
local providers = require("sso_providers")
local provisioner = require("sso_provisioner")
local flow_store = require("sso_flow_store")
local cookies = require("sso_cookies")
local reqinfo = require("sso_reqinfo")
local redirect = require("sso_redirect")

type HttpResponse = {
    set_content_type: (self: any, ct: string) -> (),
    set_header: (self: any, name: string, value: string) -> (),
    set_status: (self: any, code: number) -> (),
    write_json: (self: any, body: { [string]: unknown }) -> (),
}

local function respond(res: HttpResponse, status: number, body: { [string]: unknown })
    res:set_content_type(http.CONTENT.JSON)
    res:set_status(status)
    res:write_json(body)
end

local function current_user_id(): string?
    local actor = security.actor()
    if not actor then return nil end
    return actor:id()
end

local function start_link(): (nil, error?)
    local res = http.response() :: HttpResponse?
    local req = http.request()
    if not req or not res then
        return nil, consts.new_error(errors.INTERNAL, "Failed to get HTTP context", "HTTP_CONTEXT_UNAVAILABLE")
    end

    local user_id = current_user_id()
    if not user_id then
        respond(res, http.STATUS.UNAUTHORIZED, { success = false, error = "Not authenticated" })
        return nil, nil
    end

    local eligible, eligibility_err = provisioner.check_credentials(user_id)
    if not eligible then
        local status, safe_msg, is_internal = consts.public_error(eligibility_err, "Authentication failed")
        if is_internal then
            logger:error("credential eligibility check failed", { user_id = user_id, err = tostring(eligibility_err) })
            respond(res, status, { success = false, error = safe_msg })
        else
            respond(res, http.STATUS.FORBIDDEN, { success = false, error = safe_msg })
        end
        return nil, nil
    end

    local provider = tostring(req:param("provider") or "")
    if not consts.is_known_provider(provider) then
        respond(res, http.STATUS.NOT_FOUND, { success = false, error = consts.ERROR.PROVIDER_UNKNOWN })
        return nil, nil
    end

    local descriptor, derr = providers.resolve(provider)
    if not descriptor then
        local status, safe_msg, is_internal = consts.public_error(derr, consts.ERROR.PROVIDER_DISABLED)
        if is_internal then
            logger:error("provider resolution failed for link", { provider = provider, err = tostring(derr) })
            respond(res, status, { success = false, error = "Provider is temporarily unavailable" })
        else
            respond(res, status, { success = false, error = safe_msg })
        end
        return nil, nil
    end

    local global_cfg = config.global()
    local redirect_uri = reqinfo.public_base(req, global_cfg.public_base_path) .. "/" .. provider .. "/callback"
    local state, serr = crypto.random.string(32)
    if not state then
        logger:error("failed to generate state for link", { provider = provider, err = tostring(serr) })
        respond(res, http.STATUS.INTERNAL_ERROR, { success = false, error = "Failed to start account linking" })
        return nil, nil
    end

    local params: { [string]: unknown } = { redirect_uri = redirect_uri, state = state }
    local payload: { [string]: unknown } = {
        provider = provider,
        redirect_uri = redirect_uri,
        post_login = redirect.safe(req:query("redirect"), global_cfg.redirect_allowlist),
        mode = "link",
        link_user_id = user_id,
        created_at = os.time(),
    }

    if providers.uses_pkce(descriptor) then
        local verifier, verr = crypto.random.string(64, consts.PKCE_CHARS)
        if not verifier then
            logger:error("failed to generate verifier for link", { provider = provider, err = tostring(verr) })
            respond(res, http.STATUS.INTERNAL_ERROR, { success = false, error = "Failed to start account linking" })
            return nil, nil
        end
        local challenge_raw, herr = hash.sha256(verifier, true)
        if herr or type(challenge_raw) ~= "string" then
            logger:error("failed to derive challenge for link", { provider = provider, err = tostring(herr) })
            respond(res, http.STATUS.INTERNAL_ERROR, { success = false, error = "Failed to start account linking" })
            return nil, nil
        end
        local nonce, nerr = crypto.random.string(32)
        if not nonce then
            logger:error("failed to generate nonce for link", { provider = provider, err = tostring(nerr) })
            respond(res, http.STATUS.INTERNAL_ERROR, { success = false, error = "Failed to start account linking" })
            return nil, nil
        end
        params.code_challenge = util.base64url_encode(challenge_raw)
        params.nonce = nonce
        payload.code_verifier = verifier
        payload.nonce = nonce
    end

    local url = providers.build_authorize_url(descriptor, params)
    if not url then
        logger:error("failed to build authorize URL for link", { provider = provider })
        respond(res, http.STATUS.INTERNAL_ERROR, { success = false, error = "Failed to start account linking" })
        return nil, nil
    end

    local ok, perr = flow_store.put(state, payload)
    if not ok then
        logger:error("failed to store link flow", { provider = provider, err = tostring(perr) })
        respond(res, http.STATUS.INTERNAL_ERROR, { success = false, error = "Failed to start account linking" })
        return nil, nil
    end

    res:set_header("Set-Cookie", cookies.build(consts.FLOW_COOKIE, state, consts.FLOW_TTL_SECONDS, reqinfo.is_secure(req, global_cfg.public_base_path)))
    respond(res, http.STATUS.OK, { success = true, url = url })
    return nil, nil
end

local function unlink(): (nil, error?)
    local res = http.response() :: HttpResponse?
    local req = http.request()
    if not req or not res then
        return nil, consts.new_error(errors.INTERNAL, "Failed to get HTTP context", "HTTP_CONTEXT_UNAVAILABLE")
    end

    local provider = tostring(req:param("provider") or "")
    if not consts.is_known_provider(provider) then
        respond(res, http.STATUS.NOT_FOUND, { success = false, error = consts.ERROR.PROVIDER_UNKNOWN })
        return nil, nil
    end

    local user_id = current_user_id()
    if not user_id then
        respond(res, http.STATUS.UNAUTHORIZED, { success = false, error = "Not authenticated" })
        return nil, nil
    end

    local ok, err = provisioner.unlink(user_id, provider)
    if not ok then
        local status, safe_msg, is_internal = consts.public_error(err, "Failed to unlink provider")
        if is_internal then
            logger:error("failed to unlink provider", { user_id = user_id, provider = provider, err = tostring(err) })
            respond(res, status, { success = false, error = safe_msg })
        else
            respond(res, http.STATUS.BAD_REQUEST, { success = false, error = safe_msg })
        end
        return nil, nil
    end
    respond(res, http.STATUS.OK, { success = true })
    return nil, nil
end

return {
    start_link = start_link,
    unlink = unlink,
}
