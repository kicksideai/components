-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Helpers that run as the calling actor and scope. Each entry that uses a file function carries its own imports,
-- so the libraries are required inside the functions.
local M = {}

-- The page header logic. args.page replaces the stored page, so a suite needs no database row.
function M.share_logic(args)
    local access = require("access")
    local share = require("share")
    local ports = access.real_ports()
    if type(args.page) == "table" then
        ports.page = function(id)
            if id ~= args.page.page_id then return nil, { code = "not_found" } end
            local copy = {}
            for key, value in pairs(args.page) do copy[key] = value end
            return copy
        end
    elseif args.no_page == true then
        ports.page = function() return nil, { code = "not_found" } end
    end
    if args.exists_fails == true then
        ports.exists = function() return nil, "exists failed" end
    end
    local logic = share.new(ports, access.new(ports))
    local page_id = args.page_id or (args.page and args.page.page_id)
    local status, body
    if args.op == "share" then
        status, body = logic.share(page_id)
    elseif args.op == "delete" then
        status, body = logic.delete(page_id)
    else
        status, body = logic.actions(page_id)
    end
    return { status = status, body = body }
end

function M.ensure_logic(args)
    local access = require("access")
    local ports = access.real_ports()
    ports.page = function(id)
        if id ~= args.page.page_id then return nil, { code = "not_found" } end
        local copy = {}
        for key, value in pairs(args.page) do copy[key] = value end
        return copy
    end
    local result, err = access.new(ports).ensure({ page_id = args.input_page_id or args.page.page_id }, args.opts)
    return { result = result, err = err }
end

function M.plain_register(args)
    local component = require("component")
    local service, err = component.get_service()
    if err or not service then return { err = tostring(err) } end
    local result, rerr = service:register({
        impl_id = "kickside.dashboards:dashboard", component_id = args.id,
        meta = { page_id = args.page_id, title = "x" }, private_context = { page_id = args.page_id },
    })
    return { result = result, err = rerr and tostring(rerr) or nil }
end

function M.plain_update(args)
    local component = require("component")
    local ok, err = component.set_meta(args.id, { title = "changed" })
    local code
    if type(err) == "userdata" then
        local called, details = pcall(function() return err:details() end)
        if called and type(details) == "table" then code = details.code end
    end
    return { ok = ok, err = err and tostring(err) or nil, code = code }
end

function M.owner_of(args)
    local component = require("component")
    local owner, err = component.component_owner(args.id)
    return { owner = owner, err = err and tostring(err) or nil }
end

function M.share_grant(args)
    local component = require("component")
    local service, err = component.get_service()
    if err or not service then return { err = tostring(err) } end
    local result, gerr = service:grant_subtree({
        root_component_id = args.id,
        subject = { subject_id = args.subject, subject_type = args.subject_type or "user" },
        access_mask = args.mask,
    })
    return { result = result, err = gerr and tostring(gerr) or nil }
end

return M
