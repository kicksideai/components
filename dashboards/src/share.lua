-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- HTTP handlers of the page header: what the caller may do, Share and Delete.
--
--   GET    /kickside-dashboards/pages/{id}/actions   what the header may offer. It writes nothing.
--   POST   /kickside-dashboards/pages/{id}/share     answers the component id for the Kickside Share dialog.
--                                                    It repairs a missing record of the creator, and it lets
--                                                    an eligible caller claim a page made before the access
--                                                    contract.
--   DELETE /kickside-dashboards/pages/{id}           starts the Kickside deletion of the page's component.
--
-- {id} is the page id of the core (without the registry namespace). Every answer for a caller that has no access
-- is the answer for a missing page. Service principals are refused.
--
-- A claim ends the old audience of a page: from then on only the grants of the record decide.
-- A header action needs READ on the record. A grantee with DELETE and no READ does not see the page, so the
-- header offers no Delete to that grantee.
local http = require("http")
local access_lib = require("access")

local M = {}

local NOT_FOUND = { success = false, error = "not_found" }
local UNAVAILABLE = { success = false, error = "unavailable" }

local function not_found() return 404, NOT_FOUND end

-- The page and its component id, or a status and a body for the caller.
local function open(ports, access, page_id)
    local id, uerr = access.user_id()
    if not id then
        if uerr and uerr.code == "service_principal" then
            return nil, 403, { success = false, error = "service_principal" }
        end
        return nil, 401, { success = false, error = "authentication required" }
    end
    local page = ports.page(page_id)
    if not page then return nil, 404, NOT_FOUND end
    local cid = access.component_id_of(page)
    if not cid then return nil, 404, NOT_FOUND end
    return { id = id, page = page, component_id = cid }
end

function M.new(ports, access)
    local self = {}
    local A = access_lib

    local function deletion_state(component_id)
        local result = ports.get(component_id)
        if type(result) ~= "table" or result.success ~= true or result.deleting_at == nil then
            return false, false
        end
        local job = type(result.deletion_job) == "table" and result.deletion_job or nil
        local failed = job ~= nil and (job.status == "dead" or job.status == "cancelled")
        return true, failed
    end

    function self.actions(page_id)
        local ctx, status, body = open(ports, access, page_id)
        if not ctx then return status, body end
        -- A failed lookup before the caller's access is known answers as for a missing page. A 500 would show
        -- that the page exists.
        local exists, eerr = ports.exists(ctx.component_id)
        if eerr then return not_found() end
        if exists == true then
            local level, lerr = ports.level(ctx.component_id)
            if lerr then return not_found() end
            if not A.has(level, A.READ) then return not_found() end
            local deleting, failed = deletion_state(ctx.component_id)
            return 200, {
                success = true,
                can_share = A.has(level, A.ADMIN),
                can_delete = A.has(level, A.DELETE),
                claim = false,
                deleting = deleting,
                delete_failed = failed,
            }
        end
        if type(ctx.page.created_by) == "string" and ctx.page.created_by ~= "" then
            if ctx.page.created_by ~= ctx.id then return not_found() end
            return 200, { success = true, can_share = true, can_delete = false, claim = false, deleting = false, delete_failed = false }
        end
        if access.claimable(ctx.page) then
            return 200, { success = true, can_share = true, can_delete = false, claim = true, deleting = false, delete_failed = false }
        end
        return not_found()
    end

    function self.share(page_id)
        local ctx, status, body = open(ports, access, page_id)
        if not ctx then return status, body end
        local exists, eerr = ports.exists(ctx.component_id)
        if eerr then return not_found() end
        local claimed = false
        local registered = false
        if exists ~= true then
            local result, err
            if type(ctx.page.created_by) == "string" and ctx.page.created_by ~= "" then
                if ctx.page.created_by ~= ctx.id then return not_found() end
                result, err = access.ensure(ctx.page)
            elseif access.claimable(ctx.page) then
                result, err = access.ensure(ctx.page, { claim = true })
            else
                return not_found()
            end
            if err or not result then return 500, UNAVAILABLE end
            registered = true
            claimed = result.created == true and ctx.page.created_by == nil
        end
        local level, lerr = ports.level(ctx.component_id)
        if lerr then
            -- After a registration the caller is known to be the owner, so this failure is a real failure.
            if registered then return 500, UNAVAILABLE end
            return not_found()
        end
        if not A.has(level, A.READ) then return not_found() end
        -- A claim succeeds only when the caller holds ADMIN after the registration. A caller who lost a race for
        -- the same legacy page sees the page as missing.
        if claimed and not A.has(level, A.ADMIN) then return not_found() end
        return 200, { success = true, component_id = ctx.component_id, admin = A.has(level, A.ADMIN), claimed = claimed }
    end

    function self.delete(page_id)
        local ctx, status, body = open(ports, access, page_id)
        if not ctx then return status, body end
        local exists, eerr = ports.exists(ctx.component_id)
        if eerr then return not_found() end
        if exists ~= true then return not_found() end
        local level, lerr = ports.level(ctx.component_id)
        if lerr then return not_found() end
        if not A.has(level, A.READ) then return not_found() end
        if not A.has(level, A.DELETE) then return 403, { success = false, error = "denied" } end
        local result, derr = ports.delete(ctx.component_id)
        if derr or type(result) ~= "table" or result.success ~= true then return 500, UNAVAILABLE end
        return 202, { success = true, component_id = ctx.component_id, in_progress = true, job_id = result.job_id }
    end

    return self
end

local function logic()
    local ports = access_lib.real_ports()
    return M.new(ports, access_lib.new(ports))
end

local function http_handler(run)
    return function()
        local req, res = http.request(), http.response()
        if not req or not res then return nil, "no http context" end
        res:set_header("Cache-Control", "no-store")
        res:set_content_type(http.CONTENT.JSON)
        local status, body = run(tostring(req:param("id") or ""))
        res:set_status(status or 500)
        res:write_json(body or UNAVAILABLE)
    end
end

M.actions_handler = http_handler(function(page_id) return logic().actions(page_id) end)
M.share_handler = http_handler(function(page_id) return logic().share(page_id) end)
M.delete_handler = http_handler(function(page_id) return logic().delete(page_id) end)

return M
