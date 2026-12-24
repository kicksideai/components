-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Route rules of a page (contracts section 3): the shape of a route, the reserved
-- first segments, the mount route of the generated view.page entry, and the check
-- that a route does not collide with another page or view.page entry.
-- Owner: WP4 (RC1).
-- validate_route and check_route_free return the value, or nil plus
-- { code, message } with the publication codes of contracts section 3.
local registry = require("registry")
local access = require("access")
local page_identity = require("page_identity")

local M = {}

M.MOUNT_SUFFIX = "/:part(.*)*"

local RESERVED = {
    login = true, logout = true, chat = true, keeper = true, c = true,
    web = true, page = true, app = true, api = true, wc = true,
}

local function fail(code, message)
    return nil, { code = code, message = message }
end

function M.page_routes_enabled()
    if access.hides() then
        return false
    end
    local config = registry.get("kickside.dashboards:page_link_config")
    local value = config and config.meta and config.meta.page_routes
    return value ~= false and value ~= "false"
end

function M.mount_route(route)
    return route .. M.MOUNT_SUFFIX
end

local function split_segments(path)
    local segs = {}
    for seg in tostring(path):gmatch("[^/]+") do
        table.insert(segs, seg)
    end
    return segs
end

function M.validate_route(route)
    if type(route) ~= "string" then
        return fail("invalid_route", "route must be a string")
    end
    if route:sub(1, 1) ~= "/" or route:sub(-1) == "/" then
        return fail("invalid_route", "route must start with / and must not end with /")
    end
    local segs = split_segments(route)
    if #segs < 1 or #segs > 4 or route ~= "/" .. table.concat(segs, "/") then
        return fail("invalid_route", "route must have 1 to 4 segments")
    end
    for _, seg in ipairs(segs) do
        if not seg:match("^[a-z0-9][a-z0-9%-]*$") then
            return fail("invalid_route", "route segments use lower case letters, digits and hyphens")
        end
    end
    if RESERVED[segs[1]] then
        return fail("reserved_route", "the first route segment '" .. segs[1] .. "' is reserved")
    end
    return route
end

-- Static segments of a route or mountRoute: everything before the first
-- parameter segment (a segment that starts with ':').
local function static_segments(path)
    local out = {}
    for _, seg in ipairs(split_segments(path)) do
        if seg:sub(1, 1) == ":" then
            break
        end
        table.insert(out, seg:lower())
    end
    return out
end

-- Two mount routes collide when one static prefix contains the other.
local function routes_overlap(a, b)
    local sa, sb = static_segments(a), static_segments(b)
    local n = math.min(#sa, #sb)
    if n == 0 then
        return false
    end
    for i = 1, n do
        if sa[i] ~= sb[i] then
            return false
        end
    end
    return true
end

M.overlap = routes_overlap

-- A generated entry without a mount still reserves its stored dashboard route.
function M.claim(entry)
    local meta = entry.meta
    return meta and (meta.mountRoute or (page_identity.owned(entry) and meta.route or nil))
end

-- Refuses a route that collides with the claim of any view.page
-- entry in the registry (except the page's own entry), or with the route of another
-- stored page. other_rows: { { page_id, route }, ... } from dash_pages.
-- skip_entry(entry) -> true leaves an entry out of the check (the reconciler skips entries
-- of its own that have no stored page, because it removes them in the same change).
function M.check_route_free(route, own_entry_id, own_page_id, other_rows, skip_entry)
    local pages, err = registry.find({ ["meta.type"] = "view.page" })
    if err then
        return fail("internal", "cannot read the registry")
    end
    for _, e in ipairs(pages or {}) do
        local mount = M.claim(e)
        if e.id ~= own_entry_id and type(mount) == "string" and routes_overlap(route, mount)
            and not (skip_entry and skip_entry(e)) then
            return fail("duplicate_route", "route '" .. route .. "' collides with an existing page")
        end
    end
    for _, row in ipairs(other_rows or {}) do
        if row.page_id ~= own_page_id and routes_overlap(route, row.route) then
            return fail("duplicate_route", "route '" .. route .. "' is used by another stored page")
        end
    end
    return true
end

return M
