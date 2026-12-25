-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Provider discovery. The set of SSO providers is registry-driven: each provider
-- ships as a `registry.entry` with `meta.type = sso.provider` carrying its display
-- metadata and connector descriptor (engine + endpoint resolution). Adding an IdP
-- is a single descriptor entry, no code change. Custom fields live under entry.data
-- (the registry.entry convention), so a descriptor is read off there.

local registry = require("registry")

type ProviderDescriptor = {
    id: string,
    owner_ns: string?,
    seed_env: { [string]: unknown }?,
    connector: { authorize: unknown?, complete: unknown?, pkce: boolean? }?,
    label: string,
    icon: unknown?,
    engine: string,
    settings_ns: string?,
    ui_component: string?,
    ui: { [string]: unknown }?,
    endpoints: { [string]: unknown }?,
    issuer_template: string?,
    issuer_setting: string?,
    tenant_setting: string?,
    trust_email: boolean,
    trust_email_setting: string?,
    email_verified_claim: string?,
    shared_issuers: { string },
    default_scopes: { string },
    order: number,
}

local M = {}

M.META_TYPE = "sso.provider"

-- normalize maps a registry entry's descriptor fields to a stable shape with
-- defaults; returns nil for a descriptor without an id.
local function normalize(entry: { [string]: unknown }): ProviderDescriptor?
    local e: { [string]: unknown } = (type(entry.data) == "table")
        and (entry.data :: { [string]: unknown })
        or entry
    if type(e.id) ~= "string" or e.id == "" then return nil end
    local id = e.id :: string
    local owner_ns: string? = type(entry.id) == "string" and (entry.id :: string):match("^([^:]+):") or nil
    local label = (type(e.label) == "string" and e.label ~= "") and (e.label :: string) or id
    local engine = (type(e.engine) == "string" and e.engine ~= "") and (e.engine :: string) or "oidc"
    local shared_issuers: { string } = (type(e.shared_issuers) == "table") and (e.shared_issuers :: { string }) or {}
    local default_scopes: { string } = (type(e.default_scopes) == "table") and (e.default_scopes :: { string }) or {}
    return {
        id = id,
        owner_ns = owner_ns,
        seed_env = type(e.seed_env) == "table" and (e.seed_env :: { [string]: unknown }) or nil,
        connector = type(e.connector) == "table" and (e.connector :: { authorize: unknown?, complete: unknown?, pkce: boolean? }) or nil,
        label = label,
        icon = e.icon,
        engine = engine,
        settings_ns = (type(e.settings_ns) == "string" and e.settings_ns ~= "") and (e.settings_ns :: string) or nil,
        ui_component = (type(e.ui_component) == "string" and e.ui_component ~= "") and (e.ui_component :: string) or nil,
        ui = (type(e.ui) == "table") and (e.ui :: { [string]: unknown }) or nil,
        endpoints = (type(e.endpoints) == "table") and (e.endpoints :: { [string]: unknown }) or nil,
        issuer_template = (type(e.issuer_template) == "string") and (e.issuer_template :: string) or nil,
        issuer_setting = (type(e.issuer_setting) == "string") and (e.issuer_setting :: string) or nil,
        tenant_setting = (type(e.tenant_setting) == "string") and (e.tenant_setting :: string) or nil,
        trust_email = e.trust_email == true,
        trust_email_setting = (type(e.trust_email_setting) == "string" and e.trust_email_setting ~= "")
            and (e.trust_email_setting :: string) or nil,
        email_verified_claim = (type(e.email_verified_claim) == "string" and e.email_verified_claim ~= "")
            and (e.email_verified_claim :: string) or nil,
        shared_issuers = shared_issuers,
        default_scopes = default_scopes,
        order = tonumber(e.order) or 1000,
    }
end

-- find_providers returns every sso.provider descriptor, sorted by order then id.
function M.find_providers(): { ProviderDescriptor }
    local entries, err = registry.find({ ["meta.type"] = M.META_TYPE })
    local out: { ProviderDescriptor } = {}
    if err or type(entries) ~= "table" then return out end
    for _, entry in ipairs(entries :: { { [string]: unknown } }) do
        local d = normalize(entry)
        if d then out[#out + 1] = d end
    end
    table.sort(out, function(a: ProviderDescriptor, b: ProviderDescriptor): boolean
        if a.order ~= b.order then return a.order < b.order end
        return a.id < b.id
    end)
    return out
end

-- get_provider returns the descriptor for one id, or nil.
function M.get_provider(id: unknown): ProviderDescriptor?
    if type(id) ~= "string" then return nil end
    for _, d in ipairs(M.find_providers()) do
        if d.id == id then return d end
    end
    return nil
end

-- is_known_provider reports whether a descriptor exists for id.
function M.is_known_provider(id: unknown): boolean
    return M.get_provider(id) ~= nil
end

return M
