-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/sso/providers (public) — the providers the login UI should offer:
-- those that are enabled and credentialed. Display metadata (label, icon) comes
-- from the registry descriptors; the list and order are registry-driven. Returns
-- only display metadata and the start URL; never any secret.

local http = require("http")
local errors = require("errors")
local config = require("sso_config")
local providers_registry = require("sso_providers_registry")

local function handler(): (nil, error?)
    local res = http.response()
    if not res then
        return nil, errors.new({ kind = errors.INTERNAL, message = "Failed to get HTTP context", details = { code = "HTTP_CONTEXT_UNAVAILABLE" } }) :: error
    end
    res:set_content_type(http.CONTENT.JSON)

    local base = config.global().public_base_path

    local enabled: { [string]: boolean } = {}
    for _, id in ipairs(config.enabled_providers()) do
        enabled[id] = true
    end

    local out: { { [string]: unknown } } = {}
    for _, d in ipairs(providers_registry.find_providers()) do
        if enabled[d.id] then
            out[#out + 1] = {
                id = d.id,
                label = d.label,
                icon = d.icon,
                start = base .. "/" .. d.id .. "/start",
            }
        end
    end

    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, providers = out })
    return nil, nil
end

return { handler = handler }
