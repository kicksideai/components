-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Optional boot seed for SSO. Blank env variables are a no-op; complete
-- provider credential sets are written through kickside/settings and enabled.

local env = require("env")
local contract = require("contract")

local consts = require("sso_consts")
local legacy_provider = require("legacy_provider")
local providers_registry = require("sso_providers_registry")
local seed_plan = require("sso_seed_plan")

local ENV_NS = "kickside.sso.env"

local trim = require("trim_text").trim

local function read(id: string): string
    local value = env.get(id)
    return trim(tostring(value or ""))
end

local function settings()
    local def, derr = contract.get("kickside.settings:settings")
    if derr or not def then
        error("SSO settings seed: settings contract unavailable: " .. tostring(derr))
    end
    local inst, oerr = def:open()
    if oerr or not inst then
        error("SSO settings seed: settings open failed: " .. tostring(oerr))
    end
    return inst
end

local function set(inst: any, namespace: string, key: string, value: any)
    local result = inst:set({ namespace = namespace, key = key, value = value })
    if not result or not result.success then
        error("SSO settings seed: failed to set " .. namespace .. "/" .. key .. ": " .. tostring(result and result.error))
    end
end

-- Published bootstrap variables in the shared SSO namespace are keyed by
-- provider and field. New variables can live alongside the descriptor or its settings.
local function read_binding(provider, field: string, id: any): string
    if type(id) ~= "string" then return "" end
    local ns, name = id:match("^([^:]+):([^:]+)$")
    if ns == ENV_NS then
        if name ~= provider.id .. "_" .. field then return "" end
    elseif ns == nil or (ns ~= provider.owner_ns and ns ~= provider.settings_ns) then
        return ""
    end
    return read(id)
end

local function credentials(provider, bindings)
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

local function run()
    local inst
    local seeded = 0
    for _, provider in ipairs(providers_registry.find_providers()) do
        local ns = provider.settings_ns
        local bindings = legacy_provider.defaults(provider).seed_env
        local values = ns and bindings and credentials(provider, bindings)
        if values and ns then
            if not inst then inst = settings() end
            if values.issuer ~= "" then
                local key = provider.issuer_setting
                set(inst, ns, type(key) == "string" and key or "issuer", values.issuer)
            end
            set(inst, ns, "client_id", values.client_id)
            set(inst, ns, "client_secret", values.client_secret)
            if values.tenant ~= "" then
                local key = provider.tenant_setting
                set(inst, ns, type(key) == "string" and key or "tenant", values.tenant)
            end
            -- Enable after writing the credentials checked by the provider's validator.
            set(inst, ns, "enabled", true)
            seeded = seeded + 1
        end
    end

    if seeded == 0 then
        return { status = "success", message = "no complete SSO provider env; nothing seeded" }
    end

    local plan = seed_plan.global_plan({
        public_base_path = read(ENV_NS .. ":public_base_path"),
        allowed_email_domains = read(ENV_NS .. ":allowed_email_domains"),
        default_group = read(ENV_NS .. ":default_group"),
    })
    for _, item in ipairs(plan) do
        set(inst, consts.SETTINGS_NS, item.key, item.value)
    end

    return { status = "success", message = "seeded " .. tostring(seeded) .. " SSO provider(s) from env" }
end

return { run = run }
