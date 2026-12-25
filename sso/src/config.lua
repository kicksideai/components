-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reads SSO configuration from the kickside/settings service (admin-editable,
-- secrets decrypted on read). Global flags plus per-provider credentials, with
-- list parsing for domains/scopes. All reads go through the settings contract, so
-- a settings change takes effect without redeploy.

local trim = require("trim_text").trim
local contract = require("contract")
local consts = require("sso_consts")
local providers_registry = require("sso_providers_registry")

type SettingsClient = {
    get: (self: SettingsClient, req: { namespace: string, key: string }) -> { success: boolean?, value: unknown }?,
}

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

type GlobalConfig = {
    enabled: boolean,
    auto_provision: boolean,
    allowed_email_domains: { string },
    default_group: unknown,
    group_claim_name: string,
    group_mapping: { [string]: string },
    redirect_allowlist: { string },
    public_base_path: string,
}

type ProviderConfig = {
    name: string,
    descriptor: ProviderDescriptor,
    enabled: boolean,
    client_id: unknown,
    client_secret: unknown,
    scopes: { string },
    trust_email: boolean,
    tenant: unknown?,
    issuer: unknown?,
    has_creds: boolean,
}

local M = {}

local function open_settings(): SettingsClient?
    local def = contract.get(consts.SETTINGS_CONTRACT)
    if not def then return nil end
    local inst = def:open()
    return inst :: SettingsClient?
end

-- read fetches one setting value from a namespace. Global settings live in the
-- base sso namespace; each provider's credentials live in the provider submodule's
-- own namespace (descriptor.settings_ns).
local function read(inst: SettingsClient?, ns: string, key: string): unknown
    if not inst then return nil end
    local r = inst:get({ namespace = ns, key = key })
    if r and r.success then return r.value end
    return nil
end

-- read_global fetches a global (module-wide) setting from the base namespace.
local function read_global(inst: SettingsClient?, key: string): unknown
    return read(inst, consts.SETTINGS_NS, key)
end

local function as_bool(v: unknown): boolean
    return v == true or v == "true" or v == 1
end

-- as_list accepts a JSON array (already decoded by the json setting type) or a
-- comma/space-separated string; returns a clean list.
local function as_list(v: unknown, lower: boolean): { string }
    local out: { string } = {}
    local function push(s: unknown)
        if type(s) ~= "string" then return end
        local cleaned = trim(s)
        if cleaned == "" then return end
        out[#out + 1] = lower and cleaned:lower() or cleaned
    end

    if type(v) == "table" then
        for _, item in ipairs(v :: { unknown }) do push(item) end
    elseif type(v) == "string" then
        for token in (v :: string):gmatch("[^%s,]+") do push(token) end
    end
    return out
end

-- global returns module-wide configuration.
function M.global(): GlobalConfig
    local inst = open_settings()
    local raw_base = read_global(inst, consts.KEY.PUBLIC_BASE_PATH)
    local base: string = (type(raw_base) == "string" and raw_base ~= "")
        and (raw_base :: string)
        or consts.DEFAULT_PUBLIC_BASE_PATH

    local raw_claim = read_global(inst, consts.KEY.GROUP_CLAIM_NAME)
    local claim: string = (type(raw_claim) == "string" and raw_claim ~= "")
        and (raw_claim :: string)
        or consts.DEFAULT_GROUP_CLAIM

    local raw_mapping = read_global(inst, consts.KEY.GROUP_MAPPING)
    local mapping: { [string]: string } = type(raw_mapping) == "table"
        and (raw_mapping :: { [string]: string })
        or {}

    return {
        enabled = as_bool(read_global(inst, consts.KEY.ENABLED)),
        auto_provision = as_bool(read_global(inst, consts.KEY.AUTO_PROVISION)),
        allowed_email_domains = as_list(read_global(inst, consts.KEY.ALLOWED_EMAIL_DOMAINS), true),
        default_group = read_global(inst, consts.KEY.DEFAULT_GROUP),
        group_claim_name = claim,
        group_mapping = mapping,
        redirect_allowlist = as_list(read_global(inst, consts.KEY.REDIRECT_ALLOWLIST), false),
        public_base_path = base,
    }
end

-- provider returns the configuration for one provider id, or nil for an unknown
-- provider. The descriptor (registry-driven) declares which extra settings to
-- read — tenant_setting / issuer_setting — so per-provider branching lives in the
-- descriptor, not here. has_creds reports whether both client id and secret are
-- present; cfg.descriptor carries the resolved descriptor for the connector.
function M.provider(name: unknown): ProviderConfig?
    if type(name) ~= "string" then return nil end
    local desc = providers_registry.get_provider(name)
    if not desc then return nil end

    -- Credentials live in the provider submodule's own namespace; the descriptor
    -- declares it. A descriptor without one falls back to the base namespace.
    local ns = desc.settings_ns or consts.SETTINGS_NS

    local inst = open_settings()
    local client_id = read(inst, ns, consts.PKEY.CLIENT_ID)
    local client_secret = read(inst, ns, consts.PKEY.CLIENT_SECRET)
    local trust_email = desc.trust_email
    local tenant: unknown = nil
    local issuer: unknown = nil

    if desc.tenant_setting then
        tenant = read(inst, ns, desc.tenant_setting)
    end
    if desc.issuer_setting then
        issuer = read(inst, ns, desc.issuer_setting)
    end
    if desc.trust_email_setting then
        trust_email = trust_email or as_bool(read(inst, ns, desc.trust_email_setting))
    end

    local has_creds = type(client_id) == "string" and client_id ~= ""
        and type(client_secret) == "string" and client_secret ~= ""

    return {
        name = name,
        descriptor = desc,
        enabled = as_bool(read(inst, ns, consts.PKEY.ENABLED)),
        client_id = client_id,
        client_secret = client_secret,
        scopes = as_list(read(inst, ns, consts.PKEY.SCOPES), false),
        trust_email = trust_email,
        tenant = tenant,
        issuer = issuer,
        has_creds = has_creds,
    }
end

-- enabled_providers lists providers that are both enabled and credentialed, the
-- set the login UI should offer. Honors the module-wide enable flag. Iterates the
-- discovered descriptors, so a new provider appears with no code change.
function M.enabled_providers(): { string }
    local g = M.global()
    local out: { string } = {}
    if not g.enabled then return out end

    for _, desc in ipairs(providers_registry.find_providers()) do
        local p = M.provider(desc.id)
        if p and p.enabled and p.has_creds then
            out[#out + 1] = desc.id
        end
    end
    return out
end

return M
