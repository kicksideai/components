-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/sso/{provider}/start — begins a login. Generates state (CSRF) and, for
-- OIDC providers, a PKCE verifier/challenge and a nonce; stores the flow payload
-- server-side keyed by state; plants the state in an HttpOnly cookie; and 302s the
-- browser to the provider's authorization endpoint.

local http = require("http")
local crypto = require("crypto")
local hash = require("hash")
local errors = require("errors")
local logger = require("logger"):named("kickside.sso.start")

local consts = require("sso_consts")
local config = require("sso_config")
local util = require("sso_util")
local providers = require("sso_providers")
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

local function json_error(res: HttpResponse, status: number, message: string)
    res:set_content_type(http.CONTENT.JSON)
    res:set_status(status)
    res:write_json({ success = false, error = message })
end

local function handler(): (nil, error?)
    local res = http.response() :: HttpResponse?
    local req = http.request()
    if not req or not res then
        return nil, consts.new_error(errors.INTERNAL, "Failed to get HTTP context", "HTTP_CONTEXT_UNAVAILABLE")
    end

    local provider = req:param("provider")
    if not consts.is_known_provider(provider) then
        json_error(res, http.STATUS.NOT_FOUND, consts.ERROR.PROVIDER_UNKNOWN)
        return nil, nil
    end

    local descriptor, derr = providers.resolve(provider)
    if not descriptor then
        local status, safe_msg, is_internal = consts.public_error(derr, consts.ERROR.PROVIDER_DISABLED)
        if is_internal then
            logger:error("provider resolution failed", { provider = provider, err = tostring(derr) })
            json_error(res, status, "Provider is temporarily unavailable")
        else
            json_error(res, status, safe_msg)
        end
        return nil, nil
    end

    local global_cfg = config.global()
    local redirect_uri = reqinfo.public_base(req, global_cfg.public_base_path) .. "/" .. provider .. "/callback"

    local state, serr = crypto.random.string(32)
    if not state then
        logger:error("failed to generate state", { provider = provider, err = tostring(serr) })
        json_error(res, http.STATUS.INTERNAL_ERROR, "Failed to start sign-in")
        return nil, nil
    end

    local params: { [string]: unknown } = { redirect_uri = redirect_uri, state = state }
    local payload: { [string]: unknown } = {
        provider = provider,
        redirect_uri = redirect_uri,
        post_login = redirect.safe(req:query("redirect"), global_cfg.redirect_allowlist),
        mode = "login",
        created_at = os.time(),
    }

    if providers.uses_pkce(descriptor) then
        local verifier, verr = crypto.random.string(64, consts.PKCE_CHARS)
        if not verifier then
            logger:error("failed to generate PKCE verifier", { provider = provider, err = tostring(verr) })
            json_error(res, http.STATUS.INTERNAL_ERROR, "Failed to start sign-in")
            return nil, nil
        end
        local challenge_raw, herr = hash.sha256(verifier, true)
        if herr or type(challenge_raw) ~= "string" then
            logger:error("failed to derive PKCE challenge", { provider = provider, err = tostring(herr) })
            json_error(res, http.STATUS.INTERNAL_ERROR, "Failed to start sign-in")
            return nil, nil
        end
        local nonce, nerr = crypto.random.string(32)
        if not nonce then
            logger:error("failed to generate nonce", { provider = provider, err = tostring(nerr) })
            json_error(res, http.STATUS.INTERNAL_ERROR, "Failed to start sign-in")
            return nil, nil
        end
        params.code_challenge = util.base64url_encode(challenge_raw)
        params.nonce = nonce
        payload.code_verifier = verifier
        payload.nonce = nonce
    end

    local url = providers.build_authorize_url(descriptor, params)
    if not url then
        logger:error("failed to build authorization URL", { provider = provider })
        json_error(res, http.STATUS.INTERNAL_ERROR, "Failed to start sign-in")
        return nil, nil
    end

    local ok, perr = flow_store.put(state, payload)
    if not ok then
        logger:error("failed to persist login flow", { provider = provider, err = tostring(perr) })
        json_error(res, http.STATUS.INTERNAL_ERROR, "Failed to start sign-in")
        return nil, nil
    end

    res:set_header("Set-Cookie", cookies.build(consts.FLOW_COOKIE, state, consts.FLOW_TTL_SECONDS, reqinfo.is_secure(req, global_cfg.public_base_path)))
    res:set_header("Location", url)
    res:set_status(http.STATUS.FOUND)
    return nil, nil
end

return { handler = handler }
