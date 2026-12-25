-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Resolves credentials and endpoints for a registered provider. OIDC handles
-- descriptors without custom connector operations.
local funcs = require("funcs")
local errors = require("errors")
local consts = require("sso_consts")
local config = require("sso_config")
local oidc = require("sso_oidc")
local legacy_provider = require("legacy_provider")

type ConnectorOps = {
    build_authorize_url: (descriptor: ResolvedDescriptor, params: { [string]: unknown }) -> string?,
    complete: (descriptor: ResolvedDescriptor, params: { [string]: unknown }) -> ({ [string]: unknown }?, error?),
    pkce: boolean?,
}

type ProviderEndpoints = {
    issuer: string?,
    authorize: string?,
    token: string?,
    userinfo: string?,
    jwks: string?,
    emails: string?,
}

type ResolvedDescriptor = {
    name: string,
    engine: string,
    connector: { authorize: unknown?, complete: unknown?, pkce: boolean? }?,
    operations: ConnectorOps?,
    pkce: boolean,
    client_id: string,
    client_secret: string,
    scopes: { string },
    trust_email: boolean,
    email_verified_claim: string?,
    shared_issuers: { string },
    group_claim_name: string,
    endpoints: ProviderEndpoints?,
}

local M = {}

-- merge_scopes unions the descriptor's default scopes with the admin-configured
-- extras, de-duplicated and order-preserving (defaults first).
local function merge_scopes(defaults: { string }?, extras: { string }?): { string }
    local out: { string } = {}
    local seen: { [string]: boolean } = {}
    local function add(s: unknown)
        if type(s) == "string" and s ~= "" and not seen[s] then
            seen[s] = true
            out[#out + 1] = s
        end
    end
    for _, s in ipairs(defaults or {}) do add(s) end
    for _, s in ipairs(extras or {}) do add(s) end
    return out
end

local function owned_operation(value: unknown, namespace: string?): boolean
    return type(value) == "string" and namespace ~= nil and (value :: string):match("^([^:]+):") == namespace
end

local declared_operations: ConnectorOps = {
    build_authorize_url = function(descriptor: ResolvedDescriptor, params: { [string]: unknown }): string?
        local conn = descriptor.connector
        if not conn then return nil end
        local url = funcs.call(tostring(conn.authorize), {
            client_id = descriptor.client_id,
            endpoints = descriptor.endpoints,
            scopes = descriptor.scopes,
        }, params)
        if type(url) == "string" then return url end
        return nil
    end,

    complete = function(descriptor: ResolvedDescriptor, params: { [string]: unknown }): ({ [string]: unknown }?, error?)
        local conn = descriptor.connector
        if not conn then
            return nil, consts.new_error(errors.INTERNAL, "provider completion failed", "PROVIDER_CONNECTOR_MISSING")
        end
        local result, err = funcs.call(tostring(conn.complete), {
            name = descriptor.name,
            client_id = descriptor.client_id,
            client_secret = descriptor.client_secret,
            endpoints = descriptor.endpoints,
            scopes = descriptor.scopes,
            trust_email = descriptor.trust_email,
            group_claim_name = descriptor.group_claim_name,
        }, params)
        if err or type(result) ~= "table" then
            return nil, consts.wrap_error(err, errors.UNAVAILABLE, "provider completion failed", "PROVIDER_COMPLETION_FAILED")
        end
        local res_tbl = result :: { identity: unknown?, error: unknown? }
        if res_tbl.identity == nil then
            if type(res_tbl.error) == "userdata" then
                return nil, res_tbl.error :: error
            end
            local msg = type(res_tbl.error) == "string" and (res_tbl.error :: string) or "provider completion failed"
            return nil, consts.new_error(errors.UNAVAILABLE, msg, "PROVIDER_COMPLETION_FAILED")
        end
        return res_tbl.identity :: { [string]: unknown }, nil
    end,
}

-- resolve returns a connector descriptor for an enabled, credentialed provider,
-- or (nil, error) explaining why it is unavailable.
function M.resolve(name: unknown): (ResolvedDescriptor?, error?)
    local cfg = config.provider(name)
    if not cfg then
        return nil, consts.new_error(errors.NOT_FOUND, consts.ERROR.PROVIDER_UNKNOWN, "PROVIDER_UNKNOWN")
    end
    if not cfg.enabled then
        return nil, consts.new_error(errors.INVALID, consts.ERROR.PROVIDER_DISABLED, "PROVIDER_DISABLED")
    end
    if not cfg.has_creds then
        return nil, consts.new_error(errors.INVALID, consts.ERROR.PROVIDER_MISCONFIGURED, "PROVIDER_MISCONFIGURED")
    end

    local desc = cfg.descriptor
    local connector = desc.connector
    local operations = legacy_provider.defaults(desc).connector :: ConnectorOps?
    if connector then
        if not owned_operation(connector.authorize, desc.owner_ns)
            or not owned_operation(connector.complete, desc.owner_ns) then
            return nil, consts.new_error(errors.INVALID, consts.ERROR.PROVIDER_MISCONFIGURED, "PROVIDER_MISCONFIGURED")
        end
        operations = declared_operations
    end
    local capabilities = connector or operations

    local base: ResolvedDescriptor = {
        name = cfg.name,
        engine = desc.engine,
        connector = connector,
        operations = operations,
        pkce = capabilities == nil or (capabilities :: { pkce: boolean? }).pkce ~= false,
        client_id = tostring(cfg.client_id),
        client_secret = tostring(cfg.client_secret),
        scopes = merge_scopes(desc.default_scopes, cfg.scopes),
        trust_email = cfg.trust_email,
        email_verified_claim = desc.email_verified_claim,
        shared_issuers = desc.shared_issuers,
        group_claim_name = config.global().group_claim_name,
        endpoints = nil,
    }

    -- Custom connectors own endpoint resolution. The default engine can also
    -- use static endpoints or discover them from the descriptor's issuer.
    if desc.endpoints or operations then
        base.endpoints = desc.endpoints :: ProviderEndpoints?
        return base, nil
    end

    local issuer: unknown = nil
    if desc.issuer_template then
        local tenant = (type(cfg.tenant) == "string" and cfg.tenant ~= "") and (cfg.tenant :: string) or "organizations"
        issuer = (desc.issuer_template:gsub("{tenant}", function(): string return tenant end))
    elseif desc.issuer_setting then
        issuer = cfg.issuer
    end

    if type(issuer) ~= "string" or issuer == "" then
        return nil, consts.new_error(errors.INVALID, "OIDC issuer is not configured", "OIDC_ISSUER_NOT_CONFIGURED")
    end

    local disc, derr = oidc.discover(issuer)
    if derr or not disc then
        local reason = type(derr) == "userdata" and (derr :: error):message() or tostring(derr or "discovery failed")
        return nil, consts.new_error(errors.UNAVAILABLE, "OIDC discovery failed: " .. reason, "OIDC_DISCOVERY_FAILED")
    end
    base.endpoints = disc :: ProviderEndpoints?
    return base, nil
end

-- maps_groups reports whether the group mapping applies to a provider's sign-ins, or
-- (nil, error) when the provider is unavailable.
function M.maps_groups(name: string): (boolean?, error?)
    local descriptor, err = M.resolve(name)
    if not descriptor then return nil, err end
    return not oidc.is_shared_issuer(descriptor), nil
end

function M.build_authorize_url(descriptor: ResolvedDescriptor, params: { [string]: unknown }): string?
    local operations = descriptor.operations
    local url: unknown = operations and operations.build_authorize_url(descriptor, params)
        or oidc.build_authorize_url(descriptor, params)
    if type(url) == "string" then return url end
    return nil
end

function M.complete(descriptor: ResolvedDescriptor, params: { [string]: unknown }): ({ [string]: unknown }?, error?)
    local operations = descriptor.operations
    if operations then
        return operations.complete(descriptor, params)
    end
    return oidc.complete(descriptor, params)
end

function M.uses_pkce(descriptor: ResolvedDescriptor): boolean
    return descriptor.pkce ~= false
end

return M
