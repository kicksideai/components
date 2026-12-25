-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/v1/sso/providers (authenticated, admin-only) — the full SSO config the
-- admin panel renders. The SSO settings are declared visible:false (so they stay
-- out of the generic Settings tab); the owning admin UI reads/writes them through
-- this dedicated endpoint instead. Global settings live in the base kickside.sso
-- namespace; each provider is a submodule owning its credentials in its own
-- namespace (descriptor.settings_ns). Returns:
--   providers: every discovered descriptor (enabled or not) + its settings
--              namespace and the ordered local field keys it owns; with a group
--              mapping set, group_mapping_applies tells whether an enabled
--              provider's sign-ins use it.
--   settings:  per-field metadata (value_type, schema, title, description, has_value) and
--              the current value, keyed by "<namespace>|<key>" — except secrets,
--              which return has_value only.
-- Admin authz is enforced by the router firewall (this endpoint is absent from the
-- user allowlist, like the settings writer); the actor is read only to reject the
-- unauthenticated case. Never returns a secret value.

local http = require("http")
local security = require("security")
local registry = require("registry")
local contract = require("contract")
local errors = require("errors")
local consts = require("sso_consts")
local providers_registry = require("sso_providers_registry")
local config = require("sso_config")
local connectors = require("sso_providers")
local logger = require("logger"):named("kickside.sso.admin")

type ProviderDescriptor = {
    id: string,
    label: string,
    icon: unknown?,
    engine: string,
    settings_ns: string?,
    ui_component: string?,
    ui: { [string]: unknown }?,
    tenant_setting: string?,
    issuer_setting: string?,
    trust_email_setting: string?,
}

type SettingDefinition = {
    namespace: string,
    key: string,
    value_type: unknown,
    schema: unknown,
    title: unknown,
    description: unknown,
    is_secret: boolean,
}

type SettingsReader = {
    get: (self: SettingsReader, req: { namespace: string, key: string }) -> { success: boolean?, value: unknown }?,
}

local DEFINITION_TYPE = "kickside.settings:definition"

-- cid builds the composite key the UI addresses a setting by: namespace + key.
local function cid(ns: string, key: string): string
    return ns .. "|" .. key
end

local function namespaces(descriptors: { ProviderDescriptor }): ({ [string]: boolean }, { [string]: boolean })
    local ns_map: { [string]: boolean } = { [consts.SETTINGS_NS] = true }
    local credential_keys: { [string]: boolean } = {}
    for _, descriptor in ipairs(descriptors) do
        local ns = descriptor.settings_ns or consts.SETTINGS_NS
        ns_map[ns] = true
        credential_keys[cid(ns, consts.PKEY.CLIENT_SECRET)] = true
    end
    return ns_map, credential_keys
end

-- read_definitions returns field metadata for every settings definition in the SSO
-- namespaces, keyed by composite key. Definition custom fields live under entry.data.
local function read_definitions(ns_set: { [string]: boolean }): { [string]: SettingDefinition }
    local out: { [string]: SettingDefinition } = {}
    local entries, err = registry.find({ ["meta.type"] = DEFINITION_TYPE })
    if err or type(entries) ~= "table" then return out end
    for _, entry in ipairs(entries :: { { [string]: unknown } }) do
        local e: { [string]: unknown } = (type(entry.data) == "table")
            and (entry.data :: { [string]: unknown })
            or entry
        if type(e.namespace) == "string" and ns_set[e.namespace :: string] and type(e.key) == "string" then
            local ns = e.namespace :: string
            local key = e.key :: string
            out[cid(ns, key)] = {
                namespace = ns,
                key = key,
                value_type = e.value_type,
                schema = e.schema,
                title = e.title,
                description = e.description,
                is_secret = e.value_type == "secret",
            }
        end
    end
    return out
end

local function open_settings(): SettingsReader?
    local def = contract.get(consts.SETTINGS_CONTRACT)
    if not def then return nil end
    return def:open() :: SettingsReader?
end

-- ordered_fields lists the local setting keys a descriptor owns: the per-provider
-- base four (enabled, client_id, client_secret, scopes), then any descriptor-declared
-- extras.
local function ordered_fields(d: ProviderDescriptor): { string }
    local fields: { string } = {
        consts.PKEY.ENABLED,
        consts.PKEY.CLIENT_ID,
        consts.PKEY.CLIENT_SECRET,
        consts.PKEY.SCOPES,
    }
    if d.tenant_setting then fields[#fields + 1] = d.tenant_setting end
    if d.issuer_setting then fields[#fields + 1] = d.issuer_setting end
    if d.trust_email_setting then fields[#fields + 1] = d.trust_email_setting end
    return fields
end

-- is_present reports whether a value counts as set: a non-empty string/table.
local function is_present(v: unknown): boolean
    if v == nil then return false end
    if v == "" then return false end
    if type(v) == "table" and next(v :: { [unknown]: unknown }) == nil then return false end
    return true
end

-- group_mapping_applies returns nil when no mapping is set, the provider is not
-- enabled, or its issuer cannot be read.
local function group_mapping_applies(name: string, mapped: boolean): boolean?
    if not mapped then return nil end
    local provider = config.provider(name)
    if not provider or not provider.enabled or not provider.has_creds then return nil end
    local applies, err = connectors.maps_groups(name)
    if err then
        logger:warn("provider issuer unavailable", { provider = name, reason = tostring(err) })
    end
    return applies
end

local function handler(): (nil, error?)
    local res = http.response()
    if not res then
        return nil, consts.new_error(errors.INTERNAL, "Failed to get HTTP context", "HTTP_CONTEXT_UNAVAILABLE")
    end
    res:set_content_type(http.CONTENT.JSON)

    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return nil, nil
    end

    local descriptors = providers_registry.find_providers()
    local ns_set, credential_keys = namespaces(descriptors)
    local meta = read_definitions(ns_set)
    local inst = open_settings()

    local settings: { [string]: { [string]: unknown } } = {}
    for id, m in pairs(meta) do
        local value: unknown = nil
        if inst and (not m.is_secret or credential_keys[id]) then
            local result = inst:get({ namespace = m.namespace, key = m.key })
            if result and result.success then value = result.value end
        end
        local entry: { [string]: unknown } = {
            namespace = m.namespace,
            key = m.key,
            value_type = m.value_type,
            schema = m.schema,
            title = m.title,
            description = m.description,
            has_value = is_present(value),
        }
        -- Never surface a secret's plaintext; report only whether one is stored.
        if not m.is_secret then
            entry.value = value
        end
        settings[id] = entry
    end

    local mapped = next(config.global().group_mapping) ~= nil

    local providers: { { [string]: unknown } } = {}
    for _, d in ipairs(descriptors) do
        providers[#providers + 1] = {
            id = d.id,
            label = d.label,
            icon = d.icon,
            engine = d.engine,
            namespace = d.settings_ns or consts.SETTINGS_NS,
            ui_component = d.ui_component,
            ui = d.ui,
            fields = ordered_fields(d),
            group_mapping_applies = group_mapping_applies(d.id, mapped),
        }
    end

    res:set_status(http.STATUS.OK)
    res:write_json({
        success = true,
        providers = providers,
        settings = settings,
        global_namespace = consts.SETTINGS_NS,
    })
    return nil, nil
end

return { handler = handler }
