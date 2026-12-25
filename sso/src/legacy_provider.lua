-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Compatibility for provider releases published before seed_env and connector.
local github = require("legacy_oauth")

type LegacyDefaults = {
    seed_env: { [string]: unknown }?,
    connector: { build_authorize_url: unknown, complete: unknown, pkce: boolean }?,
}

local seed_bindings: { [string]: { [string]: string } } = {
    google = {
        client_id = "kickside.sso.env:google_client_id",
        client_secret = "kickside.sso.env:google_client_secret",
    },
    microsoft = {
        client_id = "kickside.sso.env:microsoft_client_id",
        client_secret = "kickside.sso.env:microsoft_client_secret",
        tenant = "kickside.sso.env:microsoft_tenant",
    },
    github = {
        client_id = "kickside.sso.env:github_client_id",
        client_secret = "kickside.sso.env:github_client_secret",
    },
    oidc = {
        client_id = "kickside.sso.env:oidc_client_id",
        client_secret = "kickside.sso.env:oidc_client_secret",
        issuer = "kickside.sso.env:oidc_issuer",
    },
}

local connectors: { [string]: { build_authorize_url: unknown, complete: unknown, pkce: boolean } } = {
    github = {
        build_authorize_url = github.build_authorize_url,
        complete = github.complete,
        pkce = false,
    },
}

local M = {}

function M.defaults(descriptor: { id: string, engine: string, seed_env: { [string]: unknown }?, connector: unknown? }): LegacyDefaults
    return {
        seed_env = descriptor.seed_env or seed_bindings[descriptor.id],
        connector = descriptor.connector == nil and connectors[descriptor.engine] or nil,
    }
end

return M
