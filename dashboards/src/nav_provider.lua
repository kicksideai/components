-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local core_access = require("core_access")
local registry = require("registry")
local access = require("access")
local page_identity = require("page_identity")
local spec = require("spec")

local M = {}
local CONFIG = "kickside.dashboards:nav_config"
local MOUNT_SUFFIX = "/:part(.*)*"

local function page_route(meta)
    local route = spec.validate_route(meta.route)
    if route then return route end
    local mount = meta.mountRoute
    if type(mount) ~= "string" or mount:sub(-#MOUNT_SUFFIX) ~= MOUNT_SUFFIX then return nil end
    -- Reverse spec.mount_route so the nav path uses the same literal route as agent links.
    route = mount:sub(1, -#MOUNT_SUFFIX - 1)
    if route:sub(1, 1) == "/" then return route end
    return nil
end

local function readable_components(ports)
    local rows, err = ports.query({ impl_ids = { access.KIND }, access_mask = access.READ, include = { meta = false } })
    if err or type(rows) ~= "table" then return nil end
    local ids = {}
    for _, row in ipairs(rows) do
        if type(row) ~= "table" or type(row.component_id) ~= "string" then return nil end
        ids[row.component_id] = true
    end
    return ids
end

local function visible(ports, actor, readable, page_id)
    local page, err = ports.snapshot(page_id)
    if err or not page then return false end
    local id = access.component_id(page_id, page.creation_id)
    if not id then return false end
    if readable[id] then return true end

    -- A missing grant and a missing record look alike in the filtered query.
    local creator = page.created_by
    if creator and (creator ~= actor or not access.is_user_id(actor)) then return false end
    local exists, exists_err = ports.exists(id)
    if exists_err or exists ~= false then return false end
    return creator ~= nil or ports.security.can("view", "page:" .. page.entry_id) == true
end

function M.new(entries, ports)
    local function list(_args)
        local config, config_err = entries.get(CONFIG)
        if config_err then return nil, config_err end
        local base = config and config.meta and config.meta.base
        if type(base) ~= "string" or base:sub(1, 1) ~= "/" or base:sub(1, 2) == "//"
            or base:find("[?#%z\1-\31\127]") or base:find("\\", 1, true) then
            return nil, "dashboard nav base must be an absolute application path"
        end
        base = base:gsub("/+$", "")
        local pages, err = entries.find({ [".kind"] = "registry.entry",
            ["meta.type"] = "view.page", ["meta.managed_by"] = "kickside.dashboards" })
        if err then return nil, err end
        local actor = ports.actor_id()
        if not actor or #pages == 0 then return { items = {}, categories = {} } end
        local ok, readable = pcall(readable_components, ports)
        if not ok or not readable then return { items = {}, categories = {} } end
        local items = {}
        for _, page in ipairs(pages) do
            local meta = page.meta or {}
            local route = page_route(meta)
            local page_id = page_identity.page_id_of(page.id)
            if meta.type == "view.page" and meta.managed_by == "kickside.dashboards"
                and route and page_id then
                local checked, allowed = pcall(visible, ports, actor, readable, page_id)
                if checked and allowed then
                    items[#items + 1] = {
                        id = page.id, label = meta.title, icon = meta.icon or "tabler:layout-dashboard",
                        order = meta.order or 100, path = base .. route,
                        route_name = page.id, category = "dashboards", render = "component",
                        component_tag = "kickside-dashboard-page",
                    }
                end
            end
        end
        if #items == 0 then return { items = {}, categories = {} } end
        table.sort(items, function(a, b)
            if a.order ~= b.order then return a.order < b.order end
            return a.id < b.id
        end)
        return { items = items, categories = {
            { key = "dashboards", label = "Dashboards", icon = "tabler:layout-dashboard", order = 50, collapsed = false },
        } }
    end
    return { list = list }
end

local ports = access.real_ports()
ports.query = component.query
ports.snapshot = core_access.snapshot
M.list = M.new(registry, ports).list
return M
