-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Generic OIDC engine shared by the google, microsoft, and oidc connectors.
-- Authorization-code + PKCE, id_token validation, and userinfo enrichment.
--
-- id_token trust: the RS256 or ES256 signature is verified against the provider
-- JWKS and the iss/aud/exp/nonce claims are validated. If the JWKS cannot be
-- fetched or no compatible key matches, token validation fails closed.

local http_client = require("http_client")
local json = require("json")
local crypto = require("crypto")
local errors = require("errors")
local registry = require("registry")
local util = require("sso_util")
local jwk = require("sso_jwk")

type OidcEndpoints = {
    issuer: string?,
    authorize: string?,
    token: string?,
    userinfo: string?,
    jwks: string?,
}

type OidcDescriptor = {
    name: string?,
    client_id: string,
    client_secret: string?,
    scopes: { string }?,
    trust_email: boolean?,
    email_verified_claim: string?,
    shared_issuers: { string }?,
    group_claim_name: string?,
    endpoints: OidcEndpoints?,
}

type NormalizedIdentity = {
    provider: string?,
    subject: string?,
    email: string?,
    email_verified: boolean,
    name: string?,
    avatar: string?,
    groups: { string }?,
    keep_groups: boolean,
}

local M = {}

local CLOCK_SKEW = 120

-- Stands for the token's own tenant in an issuer that serves many tenants.
local TENANT_PLACEHOLDER = "{tenantid}"

local function invalid(message: string, code: string): error
    return errors.new({ kind = errors.INVALID, message = message, details = { code = code } }) :: error
end

local function unavailable(message: string, code: string): error
    return errors.new({ kind = errors.UNAVAILABLE, message = message, details = { code = code } }) :: error
end

local BLOCKED_HOSTNAMES: { [string]: boolean } = {
    ["localhost"] = true,
    ["localhost.localdomain"] = true,
    ["169.254.169.254"] = true,
    ["metadata.google.internal"] = true,
    ["metadata.azure.internal"] = true,
    ["metadata.aws.internal"] = true,
    ["metadata.goog"] = true,
    ["instance-data"] = true,
}

-- Parses a canonical IPv4 dotted-quad (4 decimal octets 0..255, no leading zeros).
local function parse_canonical_ipv4(s: string): (integer?, integer?, integer?, integer?)
    local a, b, c, d = s:match("^(%d+)%.(%d+)%.(%d+)%.(%d+)$")
    if not a or not b or not c or not d then return nil, nil, nil, nil end
    for _, part in ipairs({ a, b, c, d }) do
        if #part > 1 and part:sub(1, 1) == "0" then return nil, nil, nil, nil end
    end
    local o1, o2, o3, o4 = tonumber(a), tonumber(b), tonumber(c), tonumber(d)
    if not o1 or not o2 or not o3 or not o4 then return nil, nil, nil, nil end
    if o1 > 255 or o2 > 255 or o3 > 255 or o4 > 255 then return nil, nil, nil, nil end
    return math.floor(o1), math.floor(o2), math.floor(o3), math.floor(o4)
end

-- Detects alternate IPv4 encodings (single decimal integer like 2852039166,
-- hex 0xa9fea9fe, octal 0251.0376.0251.0376, or short dotted numeric forms
-- like 169.254.43518 / 127.1) that OS resolvers normalize to IPv4 literals.
local function is_noncanonical_ipv4(host: string): boolean
    if host:match("^%d+$") or host:match("^0x[%da-f]+$") then
        return true
    end
    local all_numeric = true
    local count = 0
    for seg in host:gmatch("[^%.]+") do
        count = count + 1
        if not seg:match("^%d+$") and not seg:match("^0x[%da-f]+$") then
            all_numeric = false
            break
        end
    end
    if all_numeric and count >= 1 then
        local o1 = parse_canonical_ipv4(host)
        return o1 == nil
    end
    return false
end

local function is_private_or_reserved_ipv4(o1: integer, o2: integer, o3: integer, _o4: integer): boolean
    if o1 == 0 then return true end -- 0.0.0.0/8 ("this" network)
    if o1 == 10 then return true end -- 10.0.0.0/8 (RFC 1918)
    if o1 == 100 and o2 >= 64 and o2 <= 127 then return true end -- 100.64.0.0/10 (CGNAT / shared)
    if o1 == 127 then return true end -- 127.0.0.0/8 (loopback)
    if o1 == 169 and o2 == 254 then return true end -- 169.254.0.0/16 (link-local / cloud metadata)
    if o1 == 172 and o2 >= 16 and o2 <= 31 then return true end -- 172.16.0.0/12 (RFC 1918)
    if o1 == 192 and o2 == 0 and o3 == 0 then return true end -- 192.0.0.0/24 (IETF protocol)
    if o1 == 192 and o2 == 168 then return true end -- 192.168.0.0/16 (RFC 1918)
    if o1 == 198 and (o2 == 18 or o2 == 19) then return true end -- 198.18.0.0/15 (benchmark)
    if o1 >= 224 then return true end -- 224.0.0.0/4 multicast + 240.0.0.0/4 reserved/broadcast
    return false
end

-- Expands an IPv6 literal (supporting :: compression and trailing canonical IPv4
-- dotted quad like ::ffff:169.254.169.254) into 8 unsigned 16-bit groups.
local function parse_ipv6_groups(raw: string): { integer }?
    local s = string.lower(raw)
    if s == "" or s:find(":::", 1, true) then return nil end

    local prefix, v4 = s:match("^(.*:)([^:]+%.[^:]+)$")
    if v4 then
        local o1, o2, o3, o4 = parse_canonical_ipv4(v4)
        if not o1 or not o2 or not o3 or not o4 then return nil end
        s = (prefix :: string) .. string.format("%x:%x", o1 * 256 + o2, o3 * 256 + o4)
    elseif s:find(".", 1, true) then
        return nil
    end

    local double_pos = s:find("::", 1, true)
    local left_parts: { integer } = {}
    local right_parts: { integer } = {}

    local function parse_side(part: string, out: { integer }): boolean
        if part == "" then return true end
        if part:sub(1, 1) == ":" or part:sub(-1) == ":" then return false end
        for seg in (part .. ":"):gmatch("([^:]*):") do
            if seg == "" or #seg > 4 or not seg:match("^[%da-f]+$") then return false end
            local val = tonumber(seg, 16)
            if not val then return false end
            out[#out + 1] = math.floor(val)
        end
        return true
    end

    if double_pos then
        if s:find("::", double_pos + 2, true) then return nil end
        local left = s:sub(1, double_pos - 1)
        local right = s:sub(double_pos + 2)
        if not parse_side(left, left_parts) or not parse_side(right, right_parts) then return nil end
        local missing = 8 - (#left_parts + #right_parts)
        if missing < 1 then return nil end
        local groups: { integer } = {}
        for _, v in ipairs(left_parts) do groups[#groups + 1] = v end
        for _ = 1, missing do groups[#groups + 1] = 0 end
        for _, v in ipairs(right_parts) do groups[#groups + 1] = v end
        return groups
    end

    if not parse_side(s, left_parts) or #left_parts ~= 8 then return nil end
    return left_parts
end

local function is_private_or_reserved_ipv6(groups: { integer }): boolean
    local g1, g2, g3, g4, g5, g6, g7, g8 =
        groups[1], groups[2], groups[3], groups[4],
        groups[5], groups[6], groups[7], groups[8]
    -- Unspecified :: and loopback ::1
    if g1 == 0 and g2 == 0 and g3 == 0 and g4 == 0 and g5 == 0 and g6 == 0 and g7 == 0 and (g8 == 0 or g8 == 1) then
        return true
    end
    -- Unique local (private) fc00::/7 (includes AWS EC2 IPv6 IMDS fd00:ec2::254)
    if g1 >= 0xfc00 and g1 <= 0xfdff then return true end
    -- Link-local fe80::/10 and deprecated site-local fec0::/10
    if g1 >= 0xfe80 and g1 <= 0xfeff then return true end
    -- Multicast ff00::/8
    if g1 >= 0xff00 then return true end
    -- Embedded IPv4: IPv4-mapped (::ffff:0:0/96), IPv4-compatible (::/96),
    -- IPv4-translated (::ffff:0:0:0/96), NAT64 (64:ff9b::/96 and 64:ff9b:1::/48)
    local embedded_v4 =
        (g1 == 0 and g2 == 0 and g3 == 0 and g4 == 0 and g5 == 0 and (g6 == 0xffff or g6 == 0))
        or (g1 == 0 and g2 == 0 and g3 == 0 and g4 == 0 and g5 == 0xffff and g6 == 0)
        or (g1 == 0x0064 and g2 == 0xff9b and g3 == 0 and g4 == 0 and g5 == 0 and g6 == 0)
        or (g1 == 0x0064 and g2 == 0xff9b and g3 == 0x0001)
    if embedded_v4 then
        local o1 = math.floor(g7 / 256)
        local o2 = g7 % 256
        local o3 = math.floor(g8 / 256)
        local o4 = g8 % 256
        if is_private_or_reserved_ipv4(o1, o2, o3, o4) then return true end
    end
    -- 6to4 (2002::/16) carrying an embedded IPv4 address in g2:g3
    if g1 == 0x2002 then
        local o1 = math.floor(g2 / 256)
        local o2 = g2 % 256
        local o3 = math.floor(g3 / 256)
        local o4 = g3 % 256
        if is_private_or_reserved_ipv4(o1, o2, o3, o4) then return true end
    end
    return false
end

-- Returns loopback HTTP prefixes explicitly admitted via a test/deployment
-- override on kickside.sso.api:provider_http_egress_policy. Production policy
-- only grants http_client.request on https://*, so this always returns {}.
local function allowed_loopback_prefixes(): { string }
    local entry, err = registry.get("kickside.sso.api:provider_http_egress_policy")
    if err or type(entry) ~= "table" then return {} end
    local data = (entry :: { data: unknown? }).data
    if type(data) ~= "table" then return {} end
    local policy = (data :: { policy: unknown? }).policy
    if type(policy) ~= "table" then return {} end
    local p = policy :: { actions: unknown?, resources: unknown? }

    local has_private_ip = false
    if type(p.actions) == "string" then
        has_private_ip = (p.actions :: string) == "http_client.private_ip"
    elseif type(p.actions) == "table" then
        for _, a in ipairs(p.actions :: { unknown }) do
            if a == "http_client.private_ip" then
                has_private_ip = true
                break
            end
        end
    end
    if not has_private_ip then return {} end

    local resources: { string } = {}
    if type(p.resources) == "string" then
        resources[1] = p.resources :: string
    elseif type(p.resources) == "table" then
        for _, r in ipairs(p.resources :: { unknown }) do
            if type(r) == "string" then
                resources[#resources + 1] = r :: string
            end
        end
    end

    local allows_loopback_ip = false
    local prefixes: { string } = {}
    for _, r in ipairs(resources) do
        if r == "127.0.0.1" then
            allows_loopback_ip = true
        else
            local base = r:match("^(http://127%.0%.0%.1:%d+/[^%*]*)%*$")
            if base then
                prefixes[#prefixes + 1] = base
            elseif r:match("^http://127%.0%.0%.1:%d+/?$") then
                prefixes[#prefixes + 1] = r
            end
        end
    end
    if not allows_loopback_ip then return {} end
    return prefixes
end

local function matches_loopback_prefix(url: string, prefixes: { string }): boolean
    for _, prefix in ipairs(prefixes) do
        if url:sub(1, #prefix) == prefix then
            return true
        end
    end
    return false
end

-- validate_endpoint_url verifies that an OIDC endpoint URL uses https:// and
-- targets a public host, rejecting private/loopback/link-local/metadata IPv4,
-- IPv6, and non-canonical IPv4 literals. Loopback http://127.0.0.1:<port>/...
-- is permitted only when matching an explicit loopback test override prefix.
function M.validate_endpoint_url(raw: unknown, loopback_prefixes: { string }?): (string?, error?)
    if type(raw) ~= "string" then
        return nil, invalid("OIDC endpoint URL must be a string", "OIDC_INVALID_ENDPOINT_URL")
    end
    local value = raw :: string
    if value == "" or #value > 2048 then
        return nil, invalid("OIDC endpoint URL is invalid", "OIDC_INVALID_ENDPOINT_URL")
    end
    if value:find("[%c%s#\\]") then
        return nil, invalid("OIDC endpoint URL contains disallowed characters", "OIDC_INVALID_ENDPOINT_URL")
    end

    local scheme, rest = value:match("^([A-Za-z][A-Za-z0-9%+%.%-]*)://(.+)$")
    if not scheme or not rest then
        return nil, invalid("OIDC endpoint URL must include a valid scheme", "OIDC_INVALID_ENDPOINT_URL")
    end
    local lscheme = scheme:lower()

    local authority = (rest :: string):match("^([^/%?]+)")
    if not authority or authority == "" or authority:find("@", 1, true) then
        return nil, invalid("OIDC endpoint URL has invalid authority", "OIDC_INVALID_ENDPOINT_URL")
    end

    local is_loopback_override = false
    if lscheme == "http" then
        if loopback_prefixes and #loopback_prefixes > 0 and matches_loopback_prefix(value, loopback_prefixes) then
            is_loopback_override = true
        else
            return nil, invalid("OIDC endpoint URL must use https://", "OIDC_INSECURE_ENDPOINT_URL")
        end
    elseif lscheme ~= "https" then
        return nil, invalid("OIDC endpoint URL must use https://", "OIDC_INSECURE_ENDPOINT_URL")
    end

    local port_str: string? = nil
    if authority:sub(1, 1) == "[" then
        if is_loopback_override then
            return nil, invalid("OIDC endpoint URL host is not allowed", "OIDC_PRIVATE_ENDPOINT_HOST")
        end
        local v6, p = authority:match("^%[([%da-fA-F:%.]+)%]:?(%d*)$")
        if not v6 then
            return nil, invalid("OIDC endpoint URL has invalid IPv6 host", "OIDC_INVALID_ENDPOINT_URL")
        end
        local groups = parse_ipv6_groups(v6)
        if not groups then
            return nil, invalid("OIDC endpoint URL has invalid IPv6 host", "OIDC_INVALID_ENDPOINT_URL")
        end
        if is_private_or_reserved_ipv6(groups) then
            return nil, invalid("OIDC endpoint URL targets a private or reserved IPv6 address", "OIDC_PRIVATE_ENDPOINT_HOST")
        end
        port_str = p ~= "" and p or nil
    else
        local h, p = authority:match("^([^:]+):(%d+)$")
        if authority:find(":", 1, true) and not p then
            return nil, invalid("OIDC endpoint URL has invalid host or port", "OIDC_INVALID_ENDPOINT_URL")
        end
        local host = string.lower(h or authority)
        port_str = p
        if not host:match("^[a-z0-9][a-z0-9%.%-]*$") or host:find("..", 1, true) or host:match("[%.%-]$") then
            return nil, invalid("OIDC endpoint URL has invalid hostname", "OIDC_INVALID_ENDPOINT_URL")
        end
        if is_noncanonical_ipv4(host) then
            return nil, invalid("OIDC endpoint URL uses non-canonical IPv4 host encoding", "OIDC_PRIVATE_ENDPOINT_HOST")
        end
        local o1, o2, o3, o4 = parse_canonical_ipv4(host)
        if o1 and o2 and o3 and o4 then
            if is_private_or_reserved_ipv4(o1, o2, o3, o4) then
                if not (is_loopback_override and host == "127.0.0.1") then
                    return nil, invalid("OIDC endpoint URL targets a private or reserved IPv4 address", "OIDC_PRIVATE_ENDPOINT_HOST")
                end
            end
        else
            if BLOCKED_HOSTNAMES[host] or host:sub(-10) == ".localhost" or host:sub(-6) == ".local" or host:sub(-9) == ".internal" then
                return nil, invalid("OIDC endpoint URL targets a blocked local or metadata host", "OIDC_PRIVATE_ENDPOINT_HOST")
            end
        end
    end

    if port_str then
        local pnum = tonumber(port_str)
        if not pnum or pnum < 1 or pnum > 65535 then
            return nil, invalid("OIDC endpoint URL has invalid port", "OIDC_INVALID_ENDPOINT_URL")
        end
    end

    return value, nil
end

-- discover fetches and maps an issuer's OIDC configuration.
function M.discover(issuer: unknown): (OidcEndpoints?, error?)
    if type(issuer) ~= "string" or issuer == "" then
        return nil, invalid("issuer required", "OIDC_ISSUER_REQUIRED")
    end
    local loopback = allowed_loopback_prefixes()
    local validated_issuer, ierr = M.validate_endpoint_url(issuer, loopback)
    if ierr or not validated_issuer then
        return nil, ierr
    end

    -- Only permit loopback discovered endpoints when the issuer itself was an
    -- explicitly overridden loopback test issuer (an https:// issuer must never
    -- redirect discovered endpoints to loopback).
    local discovered_loopback: { string }? = nil
    if validated_issuer:sub(1, 7):lower() == "http://" then
        discovered_loopback = loopback
    end

    local base = validated_issuer:gsub("/+$", "")
    local resp, err = http_client.get(base .. "/.well-known/openid-configuration",
        { headers = { ["Accept"] = "application/json" } })
    if err or not resp then return nil, unavailable("discovery failed", "OIDC_DISCOVERY_FAILED") end
    if resp.status_code >= 400 then
        return nil, unavailable("discovery http " .. tostring(resp.status_code), "OIDC_DISCOVERY_HTTP_ERROR")
    end
    local doc, derr = json.decode(resp.body or "")
    if derr or type(doc) ~= "table" then return nil, unavailable("discovery parse failed", "OIDC_DISCOVERY_PARSE_FAILED") end
    local d = doc :: { [string]: unknown }

    local authorize: string? = nil
    if d.authorization_endpoint ~= nil then
        local v, verr = M.validate_endpoint_url(d.authorization_endpoint, discovered_loopback)
        if verr then return nil, verr end
        authorize = v
    end

    local token: string? = nil
    if d.token_endpoint ~= nil then
        local v, verr = M.validate_endpoint_url(d.token_endpoint, discovered_loopback)
        if verr then return nil, verr end
        token = v
    end

    local userinfo: string? = nil
    if d.userinfo_endpoint ~= nil then
        local v, verr = M.validate_endpoint_url(d.userinfo_endpoint, discovered_loopback)
        if verr then return nil, verr end
        userinfo = v
    end

    local jwks: string? = nil
    if d.jwks_uri ~= nil then
        local v, verr = M.validate_endpoint_url(d.jwks_uri, discovered_loopback)
        if verr then return nil, verr end
        jwks = v
    end

    return {
        issuer = type(d.issuer) == "string" and (d.issuer :: string) or issuer,
        authorize = authorize,
        token = token,
        userinfo = userinfo,
        jwks = jwks,
    }, nil
end

local function scopes_with_openid(scopes: { string }?): { string }
    local out: { string } = {}
    local has_openid = false
    for _, s in ipairs(scopes or {}) do
        out[#out + 1] = s
        if s == "openid" then has_openid = true end
    end
    if #out == 0 then out = { "email", "profile" } end
    if not has_openid then table.insert(out, 1, "openid") end
    return out
end

-- build_authorize_url builds the provider's authorization redirect.
function M.build_authorize_url(d: OidcDescriptor, p: { [string]: unknown }): string
    local q: { { unknown } } = {
        { "client_id", d.client_id },
        { "redirect_uri", p.redirect_uri },
        { "response_type", "code" },
        { "scope", table.concat(scopes_with_openid(d.scopes), " ") },
        { "state", p.state },
        { "nonce", p.nonce },
        { "code_challenge", p.code_challenge },
        { "code_challenge_method", "S256" },
    }
    local authorize = d.endpoints and d.endpoints.authorize or ""
    return authorize .. "?" .. util.query_string(q)
end

local function aud_matches(aud: unknown, client_id: string): boolean
    if type(aud) == "string" then return aud == client_id end
    if type(aud) == "table" then
        for _, a in ipairs(aud :: { unknown }) do
            if a == client_id then return true end
        end
    end
    return false
end

-- validate_claims checks the iss/aud/exp/nonce claims of a decoded id_token.
function M.validate_claims(d: OidcDescriptor, claims: unknown, nonce: string?): ({ [string]: unknown }?, error?)
    if type(claims) ~= "table" then
        return nil, invalid("id_token has no claims", "OIDC_NO_CLAIMS")
    end
    local c = claims :: { [string]: unknown }

    -- Issuer pinning. A concrete issuer is matched exactly. A multi-tenant
    -- template ("…/{tenantid}/v2.0", Microsoft) is pinned to the token's own
    -- `tid`, so another tenant cannot pass with a matching aud.
    local expected_iss = d.endpoints and d.endpoints.issuer
    if expected_iss and expected_iss:find(TENANT_PLACEHOLDER, 1, true) then
        if type(c.tid) ~= "string" or c.tid == "" then
            return nil, invalid("id_token missing tid for multi-tenant issuer", "OIDC_MISSING_TID")
        end
        local tid = c.tid :: string
        expected_iss = (expected_iss:gsub(TENANT_PLACEHOLDER, function(): string return tid end))
    end
    if expected_iss and c.iss ~= expected_iss then
        return nil, invalid("id_token issuer mismatch", "OIDC_ISSUER_MISMATCH")
    end
    if not aud_matches(c.aud, d.client_id) then
        return nil, invalid("id_token audience mismatch", "OIDC_AUDIENCE_MISMATCH")
    end
    if type(c.exp) ~= "number" or ((c.exp :: number) + CLOCK_SKEW) < os.time() then
        return nil, invalid("id_token expired", "OIDC_TOKEN_EXPIRED")
    end
    if nonce and c.nonce ~= nonce then
        return nil, invalid("id_token nonce mismatch", "OIDC_NONCE_MISMATCH")
    end
    return c, nil
end

-- validate_id_token verifies the signature against the provider JWKS and checks
-- the iss/aud/exp/nonce claims; returns the claim set or fails closed.
function M.validate_id_token(d: OidcDescriptor, id_token: string, nonce: string?): ({ [string]: unknown }?, error?)
    local pem, perr, alg = jwk.pem_for_token(d.endpoints and d.endpoints.jwks, id_token)
    if not pem then
        local reason = type(perr) == "userdata" and (perr :: error):message() or tostring(perr or "no signing key")
        return nil, unavailable("id_token key unavailable: " .. reason, "OIDC_KEY_UNAVAILABLE")
    end

    local claims, verr = crypto.jwt.verify(id_token, pem, alg, true)
    if verr then
        return nil, invalid("id_token signature invalid: " .. tostring(verr), "OIDC_SIGNATURE_INVALID")
    end

    return M.validate_claims(d, claims, nonce)
end

function M.fetch_userinfo(url: unknown, access_token: unknown): { [string]: unknown }?
    if type(url) ~= "string" or url == "" or type(access_token) ~= "string" or access_token == "" then return nil end
    local validated_url, uerr = M.validate_endpoint_url(url, allowed_loopback_prefixes())
    if uerr or not validated_url then return nil end
    local resp, err = http_client.get(validated_url, {
        headers = { ["Accept"] = "application/json", ["Authorization"] = "Bearer " .. access_token },
    })
    if err or not resp or resp.status_code >= 400 then return nil end
    local data = json.decode(resp.body or "")
    if type(data) ~= "table" then return nil end
    return data :: { [string]: unknown }
end

-- is_shared_issuer reports whether the issuer signs for organizations or people
-- beyond one tenant: a templated issuer, or one the descriptor declares shared.
function M.is_shared_issuer(d: OidcDescriptor): boolean
    local issuer = d.endpoints and d.endpoints.issuer
    if type(issuer) ~= "string" then return false end
    if issuer:find(TENANT_PLACEHOLDER, 1, true) then return true end
    for _, shared in ipairs(d.shared_issuers or {}) do
        if issuer == shared then return true end
    end
    return false
end

-- email_verified reports whether a claim set vouches for the email it carries.
-- Under a shared issuer only the claim the descriptor names counts; providers send
-- it as true or "1".
local function email_verified(d: OidcDescriptor, claims: { [string]: unknown }): boolean
    if type(claims.email) ~= "string" or claims.email == "" then return false end
    if M.is_shared_issuer(d) then
        local confirmed = d.email_verified_claim and claims[d.email_verified_claim] or nil
        return confirmed == true or confirmed == "1"
    end
    return claims.email_verified == true or d.trust_email == true
end

-- same_email compares two addresses the way accounts are looked up, by lower case.
local function same_email(a: unknown, b: unknown): boolean
    return type(a) == "string" and type(b) == "string" and (a :: string):lower() == (b :: string):lower()
end

-- extract_groups reads the configured groups claim from a claim set, returning a
-- clean array of non-empty group strings, or nil when the claim is absent or not a
-- list. The mapping from these IdP strings to internal groups happens later, in the
-- provisioner, against the admin-curated allowlist. The mapping applies when
-- the issuer belongs to one tenant.
local function extract_groups(d: OidcDescriptor, source: unknown, claim_name: string): { string }?
    if M.is_shared_issuer(d) then return nil end
    if type(source) ~= "table" or claim_name == "" then
        return nil
    end
    local raw = (source :: { [string]: unknown })[claim_name]
    if type(raw) ~= "table" then return nil end
    local out: { string } = {}
    for _, g in ipairs(raw :: { unknown }) do
        if type(g) == "string" and g ~= "" then out[#out + 1] = g end
    end
    if #out == 0 then return nil end
    return out
end

function M.normalize_identity(d: OidcDescriptor, claims: { [string]: unknown }, claim_name: string?): NormalizedIdentity
    local resolved_claim = claim_name or ((type(d.group_claim_name) == "string" and d.group_claim_name ~= "")
        and (d.group_claim_name :: string) or "groups")
    return {
        provider = d.name,
        subject = claims.sub ~= nil and tostring(claims.sub) or nil,
        email = type(claims.email) == "string" and (claims.email :: string) or nil,
        email_verified = email_verified(d, claims),
        name = type(claims.name) == "string" and (claims.name :: string) or nil,
        avatar = type(claims.picture) == "string" and (claims.picture :: string) or nil,
        groups = extract_groups(d, claims, resolved_claim),
        keep_groups = M.is_shared_issuer(d),
    }
end

-- complete exchanges the code, validates the id_token, and returns a normalized
-- identity { provider, subject, email, email_verified, name, avatar, groups, keep_groups }.
function M.complete(d: OidcDescriptor, p: { [string]: unknown }): (NormalizedIdentity?, error?)
    local token_url, terr_url = M.validate_endpoint_url(d.endpoints and d.endpoints.token, allowed_loopback_prefixes())
    if terr_url or not token_url then return nil, terr_url end
    local resp, err = http_client.post(token_url, {
        headers = {
            ["Content-Type"] = "application/x-www-form-urlencoded",
            ["Accept"] = "application/json",
        },
        body = util.form_encode({
            grant_type = "authorization_code",
            code = p.code,
            redirect_uri = p.redirect_uri,
            client_id = d.client_id,
            client_secret = d.client_secret,
            code_verifier = p.code_verifier,
        }),
    })
    if err or not resp then return nil, unavailable("token exchange request failed", "TOKEN_EXCHANGE_FAILED") end
    if resp.status_code >= 400 then
        return nil, unavailable("token exchange http " .. tostring(resp.status_code), "TOKEN_EXCHANGE_HTTP_ERROR")
    end

    local tok, terr = json.decode(resp.body or "")
    if terr then return nil, unavailable("token response is not valid JSON", "TOKEN_RESPONSE_INVALID_JSON") end
    if type(tok) ~= "table" or type((tok :: { [string]: unknown }).id_token) ~= "string" then
        return nil, unavailable("no id_token in response", "OIDC_NO_ID_TOKEN")
    end
    local token_tbl = tok :: { [string]: unknown }

    local claims, verr = M.validate_id_token(d, token_tbl.id_token :: string, type(p.nonce) == "string" and (p.nonce :: string) or nil)
    if verr or not claims then return nil, verr end

    local claim_name = (type(d.group_claim_name) == "string" and d.group_claim_name ~= "")
        and (d.group_claim_name :: string) or "groups"

    local identity = M.normalize_identity(d, claims, claim_name)
    if not identity.subject or identity.subject == "" then
        return nil, invalid("id_token missing sub", "OIDC_MISSING_SUB")
    end

    if (not identity.email or not identity.name or not identity.avatar or not identity.groups) and token_tbl.access_token then
        local ui = M.fetch_userinfo(d.endpoints and d.endpoints.userinfo, token_tbl.access_token)
        if ui then
            if ui.sub ~= nil and tostring(ui.sub) ~= identity.subject then
                return nil, invalid("userinfo subject mismatch", "OIDC_USERINFO_SUB_MISMATCH")
            end
            identity.email = identity.email or (type(ui.email) == "string" and (ui.email :: string) or nil)
            if not identity.email_verified and same_email(ui.email, identity.email) then
                identity.email_verified = email_verified(d, ui)
            end
            identity.name = identity.name or (type(ui.name) == "string" and (ui.name :: string) or nil)
            identity.avatar = identity.avatar or (type(ui.picture) == "string" and (ui.picture :: string) or nil)
            identity.groups = identity.groups or extract_groups(d, ui, claim_name)
        end
    end

    return identity, nil
end

return M
