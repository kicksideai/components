-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GitHub connector. GitHub is OAuth2 (not OIDC): no id_token, so identity comes
-- from the REST API. The primary verified email is read from /user/emails (the
-- /user endpoint omits the email when it is private), and verification is taken
-- from GitHub's own `verified` flag. GitHub does not support PKCE, so CSRF
-- protection rests on the state cookie.

local http_client = require("http_client")
local json = require("json")
local errors = require("errors")
local util = require("sso_util")

type GitHubEndpoints = {
    authorize: string?,
    token: string?,
    userinfo: string?,
    emails: string?,
}

type GitHubDescriptor = {
    client_id: string,
    client_secret: string?,
    scopes: { string }?,
    endpoints: GitHubEndpoints,
}

type GitHubIdentity = {
    provider: string,
    subject: string,
    email: string?,
    email_verified: boolean,
    name: string?,
    avatar: string?,
}

local M = {}

local function unavailable(message: string, code: string): error
    return errors.new({ kind = errors.UNAVAILABLE, message = message, details = { code = code } }) :: error
end

local function scopes(d: GitHubDescriptor): { string }
    if d.scopes and #d.scopes > 0 then return d.scopes end
    return { "read:user", "user:email" }
end

function M.build_authorize_url(d: GitHubDescriptor, p: { [string]: unknown }): string
    local q: { { unknown } } = {
        { "client_id", d.client_id },
        { "redirect_uri", p.redirect_uri },
        { "scope", table.concat(scopes(d), " ") },
        { "state", p.state },
    }
    return tostring(d.endpoints.authorize or "") .. "?" .. util.query_string(q)
end

local function primary_verified_email(endpoints: GitHubEndpoints, headers: { [string]: string }): (string?, boolean)
    local resp, err = http_client.get(tostring(endpoints.emails or ""), { headers = headers })
    if err or not resp or resp.status_code >= 400 then return nil, false end
    local emails = json.decode(resp.body or "")
    if type(emails) ~= "table" then return nil, false end

    for _, item in ipairs(emails :: { unknown }) do
        if type(item) == "table" then
            local e = item :: { email: unknown?, primary: unknown?, verified: unknown? }
            if e.primary and e.verified and type(e.email) == "string" then
                return e.email :: string, true
            end
        end
    end
    for _, item in ipairs(emails :: { unknown }) do
        if type(item) == "table" then
            local e = item :: { email: unknown?, verified: unknown? }
            if e.verified and type(e.email) == "string" then
                return e.email :: string, true
            end
        end
    end
    return nil, false
end

function M.complete(d: GitHubDescriptor, p: { [string]: unknown }): (GitHubIdentity?, error?)
    local resp, err = http_client.post(tostring(d.endpoints.token or ""), {
        headers = {
            ["Content-Type"] = "application/x-www-form-urlencoded",
            ["Accept"] = "application/json",
        },
        body = util.form_encode({
            client_id = d.client_id,
            client_secret = d.client_secret,
            code = p.code,
            redirect_uri = p.redirect_uri,
        }),
    })
    if err or not resp then return nil, unavailable("token exchange request failed", "TOKEN_EXCHANGE_FAILED") end
    if resp.status_code >= 400 then
        return nil, unavailable("token exchange http " .. tostring(resp.status_code), "TOKEN_EXCHANGE_HTTP_ERROR")
    end

    local tok, terr = json.decode(resp.body or "")
    if terr then return nil, unavailable("token response is not valid JSON", "TOKEN_RESPONSE_INVALID_JSON") end
    if type(tok) ~= "table" or type((tok :: { [string]: unknown }).access_token) ~= "string" then
        return nil, unavailable("no access token in response", "GITHUB_NO_ACCESS_TOKEN")
    end
    local access_token = (tok :: { access_token: string }).access_token

    local headers: { [string]: string } = {
        ["Accept"] = "application/vnd.github+json",
        ["Authorization"] = "Bearer " .. access_token,
        ["User-Agent"] = "kickside-sso",
    }

    local ures, uerr = http_client.get(tostring(d.endpoints.userinfo or ""), { headers = headers })
    if uerr or not ures or ures.status_code >= 400 then
        return nil, unavailable("userinfo request failed", "USERINFO_FAILED")
    end
    local raw_u = json.decode(ures.body or "")
    if type(raw_u) ~= "table" or (raw_u :: { [string]: unknown }).id == nil then
        return nil, unavailable("invalid userinfo response", "USERINFO_INVALID")
    end
    local u = raw_u :: { [string]: unknown }

    local email, verified = primary_verified_email(d.endpoints, headers)
    if not email and type(u.email) == "string" then
        email = u.email :: string
    end
    local display_name: string? = type(u.name) == "string" and (u.name :: string)
        or (type(u.login) == "string" and (u.login :: string) or nil)

    return {
        provider = "github",
        subject = tostring(u.id),
        email = email,
        email_verified = verified,
        name = display_name,
        avatar = type(u.avatar_url) == "string" and (u.avatar_url :: string) or nil,
    }, nil
end

return M
