-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Optional boot seed for SSO. Blank env variables are a no-op; complete
-- provider credential sets are written through kickside/settings and enabled.

local env = require("env")
local contract = require("contract")
local errors = require("errors")

local consts = require("sso_consts")
local legacy_provider = require("legacy_provider")
local providers_registry = require("sso_providers_registry")
local seed_plan = require("sso_seed_plan")

type SettingsWriter = {
    set: (self: SettingsWriter, req: { namespace: string, key: string, value: unknown }) -> { success: boolean?, error: unknown? }?,
}

type ProviderSummary = {
    id: string,
    owner_ns: string?,
    settings_ns: string?,
    issuer_setting: string?,
    tenant_setting: string?,
}

type ProviderCredentials = {
    client_id: string,
    client_secret: string,
    issuer: string,
    tenant: string,
}

type SeedResult = {
    status: string,
    message: string,
}

local ENV_NS = "kickside.sso.env"

local trim = require("trim_text").trim

local function read(id: string): string
    local value = env.get(id)
    return trim(tostring(value or ""))
end

local function settings(): (SettingsWriter?, error?)
    local def, derr = contract.get("kickside.settings:settings")
    if derr or not def then
        return nil, consts.wrap_error(derr, errors.UNAVAILABLE, "SSO settings seed: settings contract unavailable", "SETTINGS_CONTRACT_UNAVAILABLE")
    end
    local inst, oerr = def:open()
    if oerr or not inst then
        return nil, consts.wrap_error(oerr, errors.UNAVAILABLE, "SSO settings seed: settings open failed", "SETTINGS_OPEN_FAILED")
    end
    return inst :: SettingsWriter, nil
end

local function set(inst: SettingsWriter, namespace: string, key: string, value: unknown): error?
    local result, serr = inst:set({ namespace = namespace, key = key, value = value })
    if serr then
        return consts.wrap_error(serr, errors.INTERNAL, "SSO settings seed: failed to set " .. namespace .. "/" .. key, "SETTINGS_SET_FAILED")
    end
    if not result or not result.success then
        return consts.new_error(errors.INTERNAL, "SSO settings seed: failed to set " .. namespace .. "/" .. key, "SETTINGS_SET_FAILED", result and result.error)
    end
    return nil
end

-- Published bootstrap variables in the shared SSO namespace are keyed by
-- provider and field. New variables can live alongside the descriptor or its settings.
local function read_binding(provider: ProviderSummary, field: string, id: unknown): string
    if type(id) ~= "string" then return "" end
    local ns, name = (id :: string):match("^([^:]+):([^:]+)$")
    if ns == ENV_NS then
        if name ~= provider.id .. "_" .. field then return "" end
    elseif ns == nil or (ns ~= provider.owner_ns and ns ~= provider.settings_ns) then
        return ""
    end
    return read(id :: string)
end

local function credentials(provider: ProviderSummary, bindings: { [string]: unknown }): ProviderCredentials?
    local client_id = read_binding(provider, "client_id", bindings.client_id)
    if client_id == "" then return nil end
    local client_secret = read_binding(provider, "client_secret", bindings.client_secret)
    if client_secret == "" then return nil end

    local issuer = read_binding(provider, "issuer", bindings.issuer)
    if bindings.issuer ~= nil and issuer == "" then return nil end
    return {
        client_id = client_id,
        client_secret = client_secret,
        issuer = issuer,
        tenant = read_binding(provider, "tenant", bindings.tenant),
    }
end

local function run(): (SeedResult?, error?)
    local inst: SettingsWriter? = nil
    local seeded = 0
    for _, provider in ipairs(providers_registry.find_providers()) do
        local ns = provider.settings_ns
        local bindings = legacy_provider.defaults(provider).seed_env
        local values = ns and bindings and credentials(provider, bindings) or nil
        if values and ns then
            if not inst then
                local opened, oerr = settings()
                if oerr or not opened then return nil, oerr end
                inst = opened
            end
            local writer = inst :: SettingsWriter
            if values.issuer ~= "" then
                local key = provider.issuer_setting
                local err = set(writer, ns, type(key) == "string" and key or "issuer", values.issuer)
                if err then return nil, err end
            end
            local cid_err = set(writer, ns, "client_id", values.client_id)
            if cid_err then return nil, cid_err end
            local sec_err = set(writer, ns, "client_secret", values.client_secret)
            if sec_err then return nil, sec_err end
            if values.tenant ~= "" then
                local key = provider.tenant_setting
                local err = set(writer, ns, type(key) == "string" and key or "tenant", values.tenant)
                if err then return nil, err end
            end
            -- Enable after writing the credentials checked by the provider's validator.
            local en_err = set(writer, ns, "enabled", true)
            if en_err then return nil, en_err end
            seeded = seeded + 1
        end
    end

    if seeded == 0 then
        return { status = "success", message = "no complete SSO provider env; nothing seeded" }, nil
    end

    local writer = inst :: SettingsWriter
    local plan = seed_plan.global_plan({
        public_base_path = read(ENV_NS .. ":public_base_path"),
        allowed_email_domains = read(ENV_NS .. ":allowed_email_domains"),
        default_group = read(ENV_NS .. ":default_group"),
    })
    for _, item in ipairs(plan) do
        local err = set(writer, consts.SETTINGS_NS, item.key, item.value)
        if err then return nil, err end
    end

    return { status = "success", message = "seeded " .. tostring(seeded) .. " SSO provider(s) from env" }, nil
end

return { run = run }
