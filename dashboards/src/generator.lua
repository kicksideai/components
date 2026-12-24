-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Builds and writes the view.page entries of published pages (contracts section 11).
-- registry.apply cannot be scoped to a namespace (contracts section 13), so this module
-- refuses in code every change that is not to an entry the module owns: an id inside
-- kickside.dashboards.pages whose entry carries meta.managed_by = "kickside.dashboards".
-- The generator runs inside the page service (restore.lua), under the service identity;
-- code elsewhere goes through broker.lua.
local registry = require("registry")
local page_identity = require("page_identity")
local hooks = require("hooks")
local routes = require("routes")

local M = {}

M.MANAGED_BY = page_identity.MANAGED_BY
M.inside_namespace = page_identity.inside_namespace
M.page_id_of = page_identity.page_id_of
M.owned = page_identity.owned

local inside_namespace = M.inside_namespace
local APPLY_TRIES = 5

function M.build_entry(spec)
    local page_routes = routes.page_routes_enabled()
    local dashed = (spec.id:gsub("_", "-"))
    return {
        id = page_identity.entry_id(spec.id),
        kind = "registry.entry",
        meta = {
            type = "view.page",
            name = "dash-" .. dashed,
            title = spec.title,
            icon = spec.icon or "tabler:layout-dashboard",
            order = spec.order or 100,
            announced = page_routes,
            secure = true,
            url = "/kickside-dashboards",
            base_path = "page",
            entry_point = "app.html",
            route = spec.route,
            mountRoute = page_routes and routes.mount_route(spec.route) or nil,
            resource_id = spec.id,
            managed_by = M.MANAGED_BY,
            -- One nav group for every dashboard page in the Host's sidebar.
            group = "Dashboards",
            group_icon = "tabler:layout-dashboard",
            group_order = 50,
            -- The page hosts PrimeVue web components in the board: the Host injects the theme, the PrimeVue
            -- styles and the facade's custom CSS, as the page app of the module declares in its package.json.
            proxy = {
                enabled = true,
                injections = {
                    css = {
                        fonts = true,
                        themeConfig = true,
                        iframe = true,
                        primevue = true,
                        markdown = false,
                        customCss = true,
                        customVariables = true,
                    },
                    tailwindConfig = false,
                    resizeObserver = false,
                    preventLinkClicks = false,
                    iconifyIcons = false,
                    errorCapture = true,
                },
            },
        },
    }
end

-- A kept entry follows the route setting. The reconcile plan can also suppress the mount when
-- another page holds it. Returns a copy; route is the page route.
function M.with_route_mode(entry, route, allow_mount)
    local meta = {}
    for k, v in pairs(entry.meta or {}) do
        meta[k] = v
    end
    if allow_mount ~= false and routes.page_routes_enabled() then
        if meta.mountRoute == nil then
            meta.mountRoute = routes.mount_route(route)
            meta.announced = true
        end
    else
        meta.route = route
        meta.mountRoute = nil
        meta.announced = false
    end
    return { id = entry.id, kind = entry.kind, meta = meta, data = entry.data }
end

-- Numbers compare by value, so 100 and 100.0 are equal.
local function same_value(a, b)
    if type(a) ~= type(b) then
        return false
    end
    if type(a) ~= "table" then
        return a == b
    end
    for k, v in pairs(a) do
        if not same_value(v, b[k]) then
            return false
        end
    end
    for k in pairs(b) do
        if a[k] == nil then
            return false
        end
    end
    return true
end

-- True when the stored entry has the same kind and meta as the entry built from a spec.
function M.same(existing, desired)
    return type(existing) == "table" and existing.kind == desired.kind and same_value(existing.meta, desired.meta)
end

-- Every change of the changeset must be to an id inside the namespace.
local function ops_inside_namespace(changes, expected)
    local ops = changes:ops()
    if type(ops) ~= "table" then
        return false
    end
    local count = 0
    for _, op in ipairs(ops) do
        count = count + 1
        -- Every changeset op carries its entry; an op without one is refused.
        local id = type(op.entry) == "table" and op.entry.id or nil
        if not inside_namespace(id) then
            return false
        end
    end
    return count == expected
end

-- Applies a list of changes in one changeset of the given snapshot, so the registry never shows a
-- half change, and a change of the registry since the snapshot makes the apply fail:
--   { kind = "put", entry = <built entry> }   create, or update when it exists
--   { kind = "delete", id = <entry id> }      a missing entry counts as deleted
-- Refuses the whole list when an id is outside the namespace, when an entry that exists at an id
-- is not owned by the module, or when a test hook says the registry write must fail.
-- Returns the number of changes made, or nil, err, retry. retry is true when the registry changed
-- after the snapshot: the caller reads the registry again and plans again (see transact).
function M.apply(ops, snap)
    if #ops == 0 then
        return 0
    end
    if hooks.on("fail_registry_write") then
        return nil, "registry write failed (test hook)", false
    end

    local changes, cerr = snap:changes()
    if cerr then
        return nil, "changeset failed", false
    end

    local expected = 0
    for _, op in ipairs(ops) do
        local id = op.kind == "put" and op.entry and op.entry.id or op.id
        if type(id) ~= "string" or not inside_namespace(id) then
            return nil, "refused: entry id outside " .. page_identity.ENTRY_NAMESPACE, false
        end
        local existing = snap:get(id)
        if existing and not M.owned(existing) then
            return nil, "refused: " .. id .. " is not an entry of this module", false
        end
        if op.kind == "put" then
            local _, werr
            if existing then
                _, werr = changes:update(op.entry)
            else
                _, werr = changes:create(op.entry)
            end
            if werr then
                return nil, "changeset rejected the entry", false
            end
            expected = expected + 1
        elseif op.kind == "delete" then
            if existing then
                local _, derr = changes:delete(id)
                if derr then
                    return nil, "changeset rejected the delete", false
                end
                expected = expected + 1
            end
        else
            return nil, "refused: unknown change", false
        end
    end

    if expected == 0 then
        return 0
    end
    if not ops_inside_namespace(changes, expected) then
        return nil, "refused: change outside " .. page_identity.ENTRY_NAMESPACE, false
    end

    local _, aerr = changes:apply()
    if aerr then
        return nil, "apply failed: " .. tostring(aerr), true
    end
    return expected
end

-- Reads the registry, plans and applies against ONE snapshot. build(snap) reads what it needs from
-- the snapshot and returns the changes and a result, or nil and an error table { code, message }.
-- When the registry changed between the snapshot and the apply, the whole build runs again on a
-- fresh snapshot, so a plan is never applied to a registry it was not made from.
-- Returns the result, or nil, { code, message }.
function M.transact(build)
    local last = { code = "internal", message = "apply failed" }
    for _ = 1, APPLY_TRIES do
        local snap, err = registry.snapshot()
        if err then
            return nil, { code = "internal", message = "snapshot failed" }
        end
        local ops, result = build(snap)
        if ops == nil then
            return nil, result
        end
        local _, aerr, retry = M.apply(ops, snap)
        if aerr == nil then
            return result
        end
        last = { code = "internal", message = tostring(aerr) }
        if not retry then
            return nil, last
        end
    end
    return nil, last
end

-- Creates the entry, or updates it when it exists. Returns entry_id, or nil, err (text).
function M.write(spec)
    local entry = M.build_entry(spec)
    local id, err = M.transact(function()
        return { { kind = "put", entry = entry } }, entry.id
    end)
    if not id then
        return nil, err.message
    end
    return id
end

-- Deletes the view.page entry of a page. A page whose entry is already gone counts as removed.
-- Returns entry_id, or nil, err (text).
function M.remove(page_id)
    local entry_id = page_identity.entry_id(page_id)
    local id, err = M.transact(function()
        return { { kind = "delete", id = entry_id } }, entry_id
    end)
    if not id then
        return nil, err.message
    end
    return id
end

return M
