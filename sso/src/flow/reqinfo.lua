-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Derives the public origin/scheme of an incoming request so the module can build
-- its own absolute callback URL and decide whether to mark cookies Secure. Never
-- trusts spoofable X-Forwarded-Host or X-Forwarded-Proto headers; treats only
-- exact loopback hosts (localhost, 127.0.0.1, ::1) as plain HTTP so local
-- development works without allowing subdomain tricks to downgrade Secure cookies.

local M = {}

local function clean_host(raw: unknown): string?
    if type(raw) ~= "string" or raw == "" then return nil end
    -- Reject whitespace, control characters, path/query/userinfo/backslash separators.
    if raw:find("[%s%c/\\@?#]") then return nil end
    return raw
end

local function extract_hostname(host: string): string
    local h = host:lower()
    -- Bracketed IPv6 literal: [::1] or [::1]:8080
    local bracketed = h:match("^%[([^%]]+)%]")
    if bracketed then
        return bracketed
    end
    -- Strip optional :port on IPv4 / hostname (single colon only).
    local without_port = h:match("^([^:]+):%d+$")
    if without_port then
        h = without_port
    end
    -- Strip optional trailing DNS root dot.
    h = h:gsub("%.+$", "")
    return h
end

local function scheme_from_base(base: unknown): string?
    if type(base) ~= "string" then return nil end
    local s = base:match("^(https?)://")
    if s then return s:lower() end
    return nil
end

-- host returns the validated request Host (which the runtime exposes via
-- request:host(), not the header map). Untrusted X-Forwarded-Host headers are
-- ignored; deployments behind a host-rewriting proxy should configure an
-- absolute public_base_path.
function M.host(req: any): string
    local h = clean_host(req and req:host())
    if h then return h end
    return "localhost"
end

function M.is_local_host(host: unknown): boolean
    local h = clean_host(host)
    if not h then return false end
    local name = extract_hostname(h)
    return name == "localhost" or name == "127.0.0.1" or name == "::1"
end

function M.is_local(req: any): boolean
    return M.is_local_host(M.host(req))
end

-- scheme derives "http" or "https". When an absolute public_base_path is
-- configured, its scheme takes precedence; otherwise only exact loopback hosts
-- use "http" and all other hosts default to "https". Untrusted X-Forwarded-Proto
-- headers are never honored.
function M.scheme(req: any, base: string?): string
    local configured = scheme_from_base(base)
    if configured then return configured end
    if M.is_local(req) then return "http" end
    return "https"
end

function M.origin(req: any, base: string?): string
    return M.scheme(req, base) .. "://" .. M.host(req)
end

function M.is_secure(req: any, base: string?): boolean
    return M.scheme(req, base) == "https"
end

-- public_base resolves the external base of the public SSO endpoints. When the
-- configured value is an absolute URL it is used verbatim (robust behind proxies
-- and load balancers); otherwise it is treated as a path under the request origin.
function M.public_base(req: any, base: string?): string
    if type(base) == "string" and base:match("^https?://") then
        return (base:gsub("/+$", ""))
    end
    return M.origin(req) .. (base or "")
end

return M
