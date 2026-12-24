-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Resolves credentials and endpoints for a registered provider. OIDC handles
-- descriptors without custom connector operations.
local funcs = require("funcs")
local consts = require("sso_consts")
local config = require("sso_config")
local oidc = require("sso_oidc")
local legacy_provider = require("legacy_provider")

local M = {}

-- merge_scopes unions the descriptor's default scopes with the admin-configured
-- extras, de-duplicated and order-preserving (defaults first).
local function merge_scopes(defaults, extras)
    local out, seen = {}, {}
    local function add(s)
        if type(s) == "string" and s ~= "" and not seen[s] then
            seen[s] = true
            out[#out + 1] = s
        end
    end
    for _, s in ipairs(defaults or {}) do add(s) end
    for _, s in ipairs(extras or {}) do add(s) end
    return out
end

local function owned_operation(value, namespace)
    return type(value) == "string" and namespace ~= nil and value:match("^([^:]+):") == namespace
end

local declared_operations = {}

function declared_operations.build_authorize_url(descriptor, params)
    local url = funcs.call(tostring(descriptor.connector.authorize), {
        client_id = descriptor.client_id,
        endpoints = descriptor.endpoints,
        scopes = descriptor.scopes,
    }, params)
    if type(url) == "string" then return url end
    return nil
end

function declared_operations.complete(descriptor, params)
    local result, err = funcs.call(tostring(descriptor.connector.complete), {
        name = descriptor.name,
        client_id = descriptor.client_id,
        client_secret = descriptor.client_secret,
        endpoints = descriptor.endpoints,
        scopes = descriptor.scopes,
        trust_email = descriptor.trust_email,
        group_claim_name = descriptor.group_claim_name,
    }, params)
    if err or type(result) ~= "table" then
        return nil, "provider completion failed"
    end
    return result.identity, result.error
end

-- resolve returns a connector descriptor for an enabled, credentialed provider,
-- or (nil, error) explaining why it is unavailable.
function M.resolve(name)
    local cfg = config.provider(name)
    if not cfg then return nil, consts.ERROR.PROVIDER_UNKNOWN end
    if not cfg.enabled then return nil, consts.ERROR.PROVIDER_DISABLED end
    if not cfg.has_creds then return nil, consts.ERROR.PROVIDER_MISCONFIGURED end

    local desc = cfg.descriptor
    local connector = desc.connector
    local operations = legacy_provider.defaults(desc).connector
    if connector then
        if not owned_operation(connector.authorize, desc.owner_ns)
            or not owned_operation(connector.complete, desc.owner_ns) then
            return nil, consts.ERROR.PROVIDER_MISCONFIGURED
        end
        operations = declared_operations
    end
    local capabilities = connector or operations

    local base = {
        name = name,
        engine = desc.engine,
        connector = connector,
        operations = operations,
        pkce = capabilities == nil or capabilities.pkce ~= false,
        client_id = cfg.client_id,
        client_secret = cfg.client_secret,
        scopes = merge_scopes(desc.default_scopes, cfg.scopes),
        trust_email = cfg.trust_email,
        email_verified_claim = desc.email_verified_claim,
        shared_issuers = desc.shared_issuers,
        group_claim_name = config.global().group_claim_name,
    }

    -- Custom connectors own endpoint resolution. The default engine can also
    -- use static endpoints or discover them from the descriptor's issuer.
    if desc.endpoints or operations then
        base.endpoints = desc.endpoints
        return base
    end

    local issuer
    if desc.issuer_template then
        local tenant = (type(cfg.tenant) == "string" and cfg.tenant ~= "") and cfg.tenant or "organizations"
        issuer = (desc.issuer_template:gsub("{tenant}", function() return tenant end))
    elseif desc.issuer_setting then
        issuer = cfg.issuer
    end

    if type(issuer) ~= "string" or issuer == "" then
        return nil, "OIDC issuer is not configured"
    end

    local disc, derr = oidc.discover(issuer)
    if derr then return nil, "OIDC discovery failed: " .. derr end
    base.endpoints = disc
    return base
end

-- maps_groups reports whether the group mapping applies to a provider's sign-ins, or
-- (nil, error) when the provider is unavailable.
function M.maps_groups(name)
    local descriptor, err = M.resolve(name)
    if not descriptor then return nil, err end
    return not oidc.is_shared_issuer(descriptor)
end

function M.build_authorize_url(descriptor, params): string?
    local operations = descriptor.operations or oidc
    local url = operations.build_authorize_url(descriptor, params)
    if type(url) == "string" then return url end
    return nil
end

function M.complete(descriptor, params)
    local operations = descriptor.operations or oidc
    return operations.complete(descriptor, params)
end

function M.uses_pkce(descriptor)
    return descriptor.pkce ~= false
end

return M
