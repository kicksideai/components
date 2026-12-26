-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/sso/{provider}/callback — completes a login or a link. Verifies the
-- state cookie (CSRF), consumes the one-time flow payload, exchanges the code and
-- validates the identity, then either links it to the in-flight user or resolves a
-- local user and mints a session. The outcome is handed back to the SPA as a URL
-- fragment on the (allowlist-vetted) post-login target.

local http = require("http")
local errors = require("errors")
local logger = require("logger"):named("kickside.sso.callback")

local consts = require("sso_consts")
local providers = require("sso_providers")
local provisioner = require("sso_provisioner")
local session = require("sso_session")
local flow_store = require("sso_flow_store")
local cookies = require("sso_cookies")
local reqinfo = require("sso_reqinfo")
local redirect = require("sso_redirect")
local config = require("sso_config")

type ExternalIdentity = {
    provider: string,
    subject: unknown,
    email: string?,
    email_verified: boolean?,
    name: string?,
    groups: { string }?,
    keep_groups: boolean?,
}

type HttpResponse = {
    set_content_type: (self: any, ct: string) -> (),
    set_header: (self: any, name: string, value: string) -> (),
    set_status: (self: any, code: number) -> (),
    write_json: (self: any, body: { [string]: unknown }) -> (),
}

local function redirect_to(res: HttpResponse, location: string)
    res:set_header("Location", location)
    res:set_status(http.STATUS.FOUND)
end

local function fail(res: HttpResponse, secure: boolean, target: string, message: string)
    res:set_header("Set-Cookie", cookies.expire(consts.FLOW_COOKIE, secure))
    redirect_to(res, redirect.with_fragment(target, "sso_error", message))
end

local function fail_error(res: HttpResponse, secure: boolean, target: string, provider: string, stage: string, err: unknown, fallback: string)
    local _, safe_msg, is_internal = consts.public_error(err, fallback)
    if is_internal then
        logger:error("SSO callback failed", { provider = provider, stage = stage, err = tostring(err) })
    end
    fail(res, secure, target, safe_msg)
end

local function json_error(res: HttpResponse, secure: boolean, status: number, message: string)
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Set-Cookie", cookies.expire(consts.FLOW_COOKIE, secure))
    res:set_status(status)
    res:write_json({ success = false, error = message })
end

local function handler(): (nil, error?)
    local res = http.response() :: HttpResponse?
    local req = http.request()
    if not req or not res then
        return nil, consts.new_error(errors.INTERNAL, "Failed to get HTTP context", "HTTP_CONTEXT_UNAVAILABLE")
    end

    local provider = tostring(req:param("provider") or "")
    local global_cfg = config.global()
    local secure = reqinfo.is_secure(req, global_cfg.public_base_path)

    local q_state = req:query("state")
    local cookie_state = cookies.read(req, consts.FLOW_COOKIE)

    -- CSRF: the callback state must match the cookie planted at start.
    if not q_state or q_state == "" or not cookie_state or cookie_state ~= q_state then
        json_error(res, secure, http.STATUS.BAD_REQUEST, consts.ERROR.STATE_MISMATCH)
        return nil, nil
    end

    local payload, perr = flow_store.take(q_state)
    if perr then
        local status, safe_msg, is_internal = consts.public_error(perr, "Failed to verify login flow")
        if is_internal then
            logger:error("failed to consume login flow", { provider = provider, err = tostring(perr) })
        end
        json_error(res, secure, status, safe_msg)
        return nil, nil
    end
    if not payload then
        json_error(res, secure, http.STATUS.BAD_REQUEST, consts.ERROR.FLOW_EXPIRED)
        return nil, nil
    end

    if payload.provider ~= provider then
        json_error(res, secure, http.STATUS.BAD_REQUEST, consts.ERROR.STATE_MISMATCH)
        return nil, nil
    end

    local target = redirect.safe(payload.post_login, global_cfg.redirect_allowlist)

    local q_error = req:query("error")
    if type(q_error) == "string" and q_error ~= "" then
        fail(res, secure, target, consts.sanitize_provider_error(q_error, "Provider authentication failed"))
        return nil, nil
    end

    local q_code = req:query("code")
    if type(q_code) ~= "string" or q_code == "" then
        fail(res, secure, target, "missing authorization code")
        return nil, nil
    end

    local descriptor, derr = providers.resolve(provider)
    if not descriptor then
        fail_error(res, secure, target, provider, "resolve", derr, consts.ERROR.PROVIDER_DISABLED)
        return nil, nil
    end

    local identity, ierr = providers.complete(descriptor, {
        code = q_code,
        redirect_uri = payload.redirect_uri,
        code_verifier = payload.code_verifier,
        nonce = payload.nonce,
    })
    if not identity then
        fail_error(res, secure, target, provider, "complete", ierr, consts.ERROR.USERINFO_FAILED)
        return nil, nil
    end
    local ident = identity :: ExternalIdentity

    -- Account-link flow: attach to the in-flight user; no new session.
    if payload.mode == "link" and payload.link_user_id then
        local _, lerr = provisioner.link(payload.link_user_id, ident)
        if lerr then
            fail_error(res, secure, target, provider, "link", lerr, "Failed to link account")
            return nil, nil
        end
        res:set_header("Set-Cookie", cookies.expire(consts.FLOW_COOKIE, secure))
        redirect_to(res, redirect.with_fragment(target, "sso_linked", ident.provider))
        return nil, nil
    end

    -- Login flow: resolve to a local user (find/link/create/deny) and mint a session.
    local user, uerr = provisioner.resolve(ident)
    if not user then
        fail_error(res, secure, target, provider, "provision", uerr, "Authentication failed")
        return nil, nil
    end

    local minted, merr = session.mint(user, {
        ip_address = req:remote_addr() or "unknown",
        user_agent = req:header("User-Agent") or "unknown",
        sso_provider = ident.provider,
    })
    if not minted then
        fail_error(res, secure, target, provider, "session_mint", merr, "Authentication failed")
        return nil, nil
    end

    res:set_header("Set-Cookie", cookies.expire(consts.FLOW_COOKIE, secure))
    redirect_to(res, redirect.with_fragment(target, "sso_token", minted.token))
    return nil, nil
end

return { handler = handler }
