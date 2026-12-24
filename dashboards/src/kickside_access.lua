-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Page access of the Kickside host. Each dashboard page gets one Kickside component record when its creator
-- publishes it. The record gives the creator full access and nobody else a grant. Grants made in the Kickside
-- Share dialog then decide who may open, change or delete the page.
--
--   access.component_id(page_id, creation_id) -> UUID text
--   access.new(ports) -> { can, published, ensure, level, claimable }
--
-- Rules for a page, asked by the core access helper (kickside.dashboards:access) through the binding:
--   create                      the plugin permission dashboards.create
--   record exists               view needs READ and edit needs WRITE. remove is false, because a registered
--                               page is deleted in Kickside.
--   no record, created_by set   only that actor may view, edit or remove. The creator's next publish or Share
--                               makes the record.
--   no record, no created_by    a page made before the access contract. The checks of a plain Wippy app apply:
--                               view on page:<entry id>, and dashboards.publish for edit and remove.
-- No rule gives administrators access to private pages. A read never writes.
-- Any failure answers false: the binding fails closed.
--
-- The hook for published pages and ensure never trust a page that the caller passes in. They read the stored
-- page and use its creator and creation id only.
--
-- The functions that call ensure must carry the policy kickside.dashboards:kind_admission. The kind is
-- closed, so only these functions may create a record of it.
local security = require("security")
local funcs = require("funcs")
local hash = require("hash")
local logger = require("logger")
local component = require("component")
local page_store = require("page_store")
local remove = require("remove")
local page_identity = require("page_identity")

local M = {}

M.KIND = "kickside.dashboards:dashboard"
M.CREATE_ACTION = "dashboards.create"
M.CREATE_RESOURCE = "kickside.dashboards:dashboards"
-- The right to claim a page made before the access contract. Kickside administrators hold it through their
-- wildcard grant. No member policy gives it. dashboards.publish cannot be used here, because the core denies it to
-- the user group, and in the Kickside request scope that deny also reaches administrators.
M.CLAIM_ACTION = "dashboards.claim"
M.LEGACY_ACTION = "dashboards.publish"
M.LEGACY_RESOURCE = "kickside.dashboards:pages"
M.EXISTS_FUNC = "kickside.component.system:exists"

-- Kickside access bits.
M.READ = 1
M.WRITE = 2
M.DELETE = 4
M.ADMIN = 8

local ACTIONS = { create = true, view = true, edit = true, remove = true }
local MAX_WARNINGS = 10

local function has(level, bit)
    return type(level) == "number" and math.floor(level / bit) % 2 == 1
end
M.has = has

-- The component id of one creation of a page. A legacy page has no creation_id. It keeps one id, because at
-- most one legacy row can exist for a page id.
function M.component_id(page_id, creation_id)
    if type(page_id) ~= "string" or page_id == "" then return nil end
    local token = (type(creation_id) == "string" and creation_id ~= "") and creation_id or "legacy"
    local digest = tostring(hash.sha256(M.KIND .. "\0" .. page_id .. "\0" .. token) or "")
    if not digest:match("^[0-9a-fA-F]+$") or #digest < 32 then return nil end
    local hex = digest:lower():sub(1, 32)
    hex = hex:sub(1, 12) .. "5" .. hex:sub(14, 16) .. "8" .. hex:sub(18)
    return table.concat({ hex:sub(1, 8), hex:sub(9, 12), hex:sub(13, 16), hex:sub(17, 20), hex:sub(21, 32) }, "-")
end

-- Users have a plain actor id. Services, groups and framework actors have a reserved prefix.
function M.is_user_id(id)
    if type(id) ~= "string" or id == "" then return false end
    return id:sub(1, 7) ~= "system:" and id:sub(1, 10) ~= "principal:"
end

local function error_kind(err)
    local ok, kind = pcall(function() return err:kind() end)
    if ok and type(kind) == "string" then return kind end
    return nil
end

local function failure(code)
    return { code = code }
end

-- The ports that talk to Kickside and the core. A test replaces them.
function M.real_ports()
    local ports = {}
    ports.security = security
    function ports.actor_id()
        local actor = security.actor()
        local id = actor and actor:id() or nil
        if type(id) == "string" and id ~= "" then return id end
        return nil
    end
    -- True when a record of this component id exists. It tells "no record" from "no access".
    function ports.exists(component_id)
        return funcs.call(M.EXISTS_FUNC, component_id)
    end
    -- The access bits of the caller on a record: 0 when the caller has none, nil and an error on a failure.
    function ports.level(component_id)
        local snapshot, err = component.get_context_snapshot(component_id, component.ACCESS.READ, false)
        if err then
            if error_kind(err) == errors.PERMISSION_DENIED or error_kind(err) == errors.NOT_FOUND then return 0 end
            return nil, err
        end
        return tonumber(snapshot and snapshot.access_level) or 0
    end
    function ports.register(request)
        local service, err = component.get_service()
        if err or not service then return nil, err or "component service unavailable" end
        return service:register(request)
    end
    function ports.owner(component_id)
        return component.component_owner(component_id)
    end
    function ports.delete(component_id)
        local service, err = component.get_service()
        if err or not service then return nil, err or "component service unavailable" end
        return service:delete({ component_id = component_id })
    end
    function ports.get(component_id)
        local service, err = component.get_service()
        if err or not service then return nil, err or "component service unavailable" end
        return service:get({ component_id = component_id })
    end
    function ports.page(page_id)
        local page, err = page_store.get(page_id)
        if not page then return nil, err end
        return page
    end
    function ports.cleanup(page_id, opts)
        return remove.remove(page_id, opts)
    end
    return ports
end

function M.new(ports)
    local self = {}

    local function actor_id()
        return ports.actor_id()
    end

    -- Who the actor is, as the access rules need it: a user id, or nil and a failure code.
    local function user_id()
        local id = actor_id()
        if not id then return nil, failure("denied") end
        if not M.is_user_id(id) then return nil, failure("service_principal") end
        return id
    end
    self.user_id = user_id

    local function legacy_edit()
        return ports.security.can(M.LEGACY_ACTION, M.LEGACY_RESOURCE) == true
    end

    -- The page ids of the core are bare ids. The entry id is the page id behind the pages namespace.
    local function page_component_id(page)
        if type(page) ~= "table" then return nil end
        return M.component_id(page.page_id, page.creation_id)
    end
    self.component_id_of = page_component_id

    local function decide(input)
        if type(input) ~= "table" or not ACTIONS[input.action] then return false end
        if input.action == "create" then
            return ports.security.can(M.CREATE_ACTION, M.CREATE_RESOURCE) == true
        end
        local page = input.page
        if type(page) ~= "table" or type(page.page_id) ~= "string" or page.page_id == "" then return false end
        local id = actor_id()
        if not id then return false end
        local cid = page_component_id(page)
        if not cid then return false end
        local exists, eerr = ports.exists(cid)
        if eerr then return false end
        if exists == true then
            if input.action == "remove" then return false end
            local level, lerr = ports.level(cid)
            if lerr then return false end
            return has(level, input.action == "edit" and M.WRITE or M.READ)
        end
        if exists ~= false then return false end
        if type(page.created_by) == "string" and page.created_by ~= "" then
            -- A service principal never has creator rights, because it cannot own a record.
            return M.is_user_id(id) and page.created_by == id
        end
        if input.action == "view" then
            return ports.security.can("view", "page:" .. tostring(page.entry_id)) == true
        end
        return legacy_edit()
    end

    -- can({ action, page }) -> { allowed }. Fails closed.
    function self.can(input)
        local ok, allowed = pcall(decide, input)
        if not ok then
            logger:warn("dashboards: page access check failed")
            return { allowed = false }
        end
        return { allowed = allowed == true }
    end

    -- The record of a stored page, registered as the caller. stored is a page that page_store.get returned,
    -- never a page that a caller supplied. The caller must be the stored creator, or must claim a legacy page.
    local function register_stored(stored, id, claim, title)
        local creator = type(stored.created_by) == "string" and stored.created_by ~= "" and stored.created_by or nil
        if creator then
            if creator ~= id then return nil, failure("not_creator") end
        elseif not claim then
            return nil, failure("not_creator")
        end
        local cid = page_component_id(stored)
        if not cid then return nil, failure("bad_page") end
        if type(title) ~= "string" or title == "" then
            title = type(stored.title) == "string" and stored.title ~= "" and stored.title or stored.page_id
        end
        local context = { page_id = stored.page_id }
        if type(stored.creation_id) == "string" and stored.creation_id ~= "" then
            context.creation_id = stored.creation_id
        else
            context.legacy = true
        end
        local result, rerr = ports.register({
            impl_id = M.KIND, component_id = cid,
            meta = { page_id = stored.page_id, title = title },
            private_context = context,
        })
        if rerr or type(result) ~= "table" then
            logger:warn("dashboards: component registration failed", { error = tostring(rerr) })
            return nil, failure("register_failed")
        end
        if result.success == true then
            return { component_id = cid, owner = id, created = true }
        end
        if result.kind ~= errors.CONFLICT then
            logger:warn("dashboards: component registration refused", { kind = tostring(result.kind) })
            return nil, failure("register_failed")
        end
        local owner, oerr = ports.owner(cid)
        if oerr or type(owner) ~= "string" or owner == "" then
            logger:warn("dashboards: component owner unreadable")
            return nil, failure("register_failed")
        end
        return { component_id = cid, owner = owner, created = false }
    end

    -- ensure(page, opts) -> { component_id, owner, created } or nil, { code }
    -- It registers the record as the caller, so the caller becomes the owner. An existing record counts as
    -- success. It returns the stored owner, also after a race. Only page.page_id of the input counts. The
    -- creator and the creation id come from the stored page. opts.claim lets the caller register a legacy page
    -- (no stored creator). The caller must have checked that the caller may claim it.
    function self.ensure(page, opts)
        local id, uerr = user_id()
        if not id then return nil, uerr end
        if type(page) ~= "table" or type(page.page_id) ~= "string" or page.page_id == "" then
            return nil, failure("bad_page")
        end
        local stored = ports.page(page.page_id)
        if type(stored) ~= "table" then return nil, failure("bad_page") end
        stored.page_id = stored.page_id or page.page_id
        local claim = type(opts) == "table" and opts.claim == true
        return register_stored(stored, id, claim, type(opts) == "table" and opts.title or nil)
    end

    -- published({ pages }) -> { warnings }. The core calls it in the caller's request after a publish or a
    -- build commit. The input is not trusted, because a member can call the binding directly. Only the page id
    -- and the creation id of an item count. The hook reads the stored page and registers it only when the stored
    -- creator is the caller and the stored creation id equals the one of the item. A page with no stored
    -- creator is never registered here. Only the Share claim registers it. The hook is safe to run twice. A
    -- failure becomes a warning, and the page stays published.
    function self.published(input)
        local warnings = {}
        local function warn(page_id)
            if #warnings < MAX_WARNINGS then
                warnings[#warnings + 1] = "The page " .. tostring(page_id)
                    .. " is published, but its access record could not be made. Press Share on the page to repair it."
            end
        end
        local pages = type(input) == "table" and type(input.pages) == "table" and input.pages or {}
        local id = actor_id()
        if not id or not M.is_user_id(id) then return { warnings = warnings } end
        for _, item in ipairs(pages) do
            if type(item) == "table" and type(item.page_id) == "string" and type(item.creation_id) == "string"
                and item.creation_id ~= "" then
                local ok, done = pcall(function()
                    local stored, serr = ports.page(item.page_id)
                    if type(stored) ~= "table" then
                        if type(serr) == "table" and serr.code == "not_found" then return nil end
                        return false
                    end
                    stored.page_id = stored.page_id or item.page_id
                    if stored.creation_id ~= item.creation_id then return nil end
                    if type(stored.created_by) ~= "string" or stored.created_by ~= id then return nil end
                    local cid = page_component_id(stored)
                    if not cid then return false end
                    local exists, eerr = ports.exists(cid)
                    if eerr then return false end
                    if exists == true then return true end
                    local _, err = register_stored(stored, id, false)
                    return err == nil
                end)
                if not ok or done == false then warn(item.page_id) end
            end
        end
        return { warnings = warnings }
    end

    -- Whether the caller could claim a page that has no record and no creator. The caller needs the view right on
    -- the page entry (the old audience) and the claim permission dashboards.claim. A caller who is not in
    -- the old audience cannot take the page.
    function self.claimable(page)
        if type(page) ~= "table" or (type(page.created_by) == "string" and page.created_by ~= "") then return false end
        if type(page.page_id) ~= "string" or page.page_id == "" then return false end
        local entry_id = page_identity.entry_id(page.page_id)
        return ports.security.can("view", "page:" .. entry_id) == true
            and ports.security.can(M.CLAIM_ACTION, M.CREATE_RESOURCE) == true
    end

    return self
end

return M
