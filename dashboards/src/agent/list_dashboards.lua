-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Agent/MCP tool ListDashboards: lists published dashboard pages visible to the calling user.
-- Runs as the caller under the nav_pages_read registry policy (same visibility rules as nav_provider).
local component = require("component")
local core_access = require("core_access")
local registry = require("registry")
local access = require("access")
local page_identity = require("page_identity")
local spec = require("spec")
local build = require("build")

local M = {}
local MOUNT_SUFFIX = "/:part(.*)*"
local DEFAULT_LIMIT = 50
local MAX_LIMIT = 200

local function page_route(meta)
    local route = spec.validate_route(meta.route)
    if route then return route end
    local mount = meta.mountRoute
    if type(mount) ~= "string" or mount:sub(-#MOUNT_SUFFIX) ~= MOUNT_SUFFIX then return nil end
    route = mount:sub(1, -#MOUNT_SUFFIX - 1)
    if route:sub(1, 1) == "/" then return route end
    return nil
end

local function readable_components(ports)
    local rows, err = ports.query({ impl_ids = { access.KIND }, access_mask = access.READ, include = { meta = false } })
    if err or type(rows) ~= "table" then return nil end
    local by_id = {}
    for _, row in ipairs(rows) do
        if type(row) ~= "table" or type(row.component_id) ~= "string" then return nil end
        by_id[row.component_id] = tonumber(row.access_level) or access.READ
    end
    return by_id
end

local function page_access_info(ports, actor, readable, page_id)
    local snap, err = ports.snapshot(page_id)
    if err or not snap then return nil end
    local cid = access.component_id(page_id, snap.creation_id)
    if not cid then return nil end
    local level = readable[cid]
    if level then
        return {
            component_id = cid,
            revision = snap.revision,
            can_edit = access.has(level, access.WRITE),
            can_share = access.has(level, access.ADMIN),
            can_delete = access.has(level, access.DELETE),
        }
    end
    local creator = snap.created_by
    if creator and (creator ~= actor or not access.is_user_id(actor)) then return nil end
    local exists, exists_err = ports.exists(cid)
    if exists_err or exists ~= false then return nil end
    if creator ~= nil then
        return {
            component_id = cid,
            revision = snap.revision,
            can_edit = true,
            can_share = true,
            can_delete = false,
        }
    end
    if ports.security.can("view", "page:" .. snap.entry_id) == true then
        return {
            component_id = cid,
            revision = snap.revision,
            can_edit = ports.security.can(access.LEGACY_ACTION, access.LEGACY_RESOURCE) == true,
            can_share = ports.security.can(access.CLAIM_ACTION, access.CREATE_RESOURCE) == true,
            can_delete = false,
        }
    end
    return nil
end

function M.new(entries, ports, link_fn)
    local make_link = link_fn or build.page_link

    local function handler(args)
        args = type(args) == "table" and args or {}
        local query = args.query
        if query ~= nil and type(query) ~= "string" then
            return { ok = false, error = { code = "invalid_args", message = "query must be a string" } }
        end
        local limit = args.limit
        if limit == nil then
            limit = DEFAULT_LIMIT
        elseif type(limit) ~= "number" or limit % 1 ~= 0 or limit < 1 or limit > MAX_LIMIT then
            return { ok = false, error = { code = "invalid_args", message = "limit must be an integer from 1 to 200" } }
        end

        local actor = ports.actor_id()
        if not actor then
            return { ok = false, error = { code = "unauthenticated", message = "Sign in first" } }
        end

        local pages, err = entries.find({
            [".kind"] = "registry.entry",
            ["meta.type"] = "view.page",
            ["meta.managed_by"] = "kickside.dashboards",
        })
        if err then
            return { ok = false, error = { code = "unavailable", message = "Could not list dashboards" } }
        end
        if #pages == 0 then
            return { ok = true, dashboards = {}, total = 0 }
        end

        local ok, readable = pcall(readable_components, ports)
        if not ok or not readable then
            return { ok = false, error = { code = "unavailable", message = "Could not read dashboard permissions" } }
        end

        local needle = type(query) == "string" and query ~= "" and query:lower() or nil
        local visible = {}
        for _, page in ipairs(pages) do
            local meta = type(page.meta) == "table" and page.meta or {}
            local route = page_route(meta)
            local page_id = page_identity.page_id_of(page.id)
            if meta.type == "view.page" and meta.managed_by == "kickside.dashboards" and route and page_id then
                local title = type(meta.title) == "string" and meta.title ~= "" and meta.title or page_id
                local matches = needle == nil
                    or title:lower():find(needle, 1, true) ~= nil
                    or page_id:lower():find(needle, 1, true) ~= nil
                    or route:lower():find(needle, 1, true) ~= nil
                if matches then
                    local checked, info = pcall(page_access_info, ports, actor, readable, page_id)
                    if checked and info then
                        local url = make_link(route)
                        visible[#visible + 1] = {
                            page_id = page_id,
                            title = title,
                            route = route,
                            url = url,
                            link = "[" .. title .. "](" .. url .. ")",
                            revision = info.revision,
                            component_id = info.component_id,
                            can_edit = info.can_edit,
                            can_share = info.can_share,
                            can_delete = info.can_delete,
                        }
                    end
                end
            end
        end

        table.sort(visible, function(a, b)
            local at, bt = a.title:lower(), b.title:lower()
            if at ~= bt then return at < bt end
            return a.page_id < b.page_id
        end)

        local total = #visible
        local out = {}
        for i = 1, math.min(total, limit) do
            out[i] = visible[i]
        end
        return { ok = true, dashboards = out, total = total }
    end

    return { handler = handler }
end

local function real_handler(args)
    local ports = access.real_ports()
    ports.query = component.query
    ports.snapshot = core_access.snapshot
    return M.new(registry, ports, build.page_link).handler(args)
end

M.handler = real_handler
return M
