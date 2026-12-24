-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Agent/MCP tool DeleteDashboard: starts KickSide component deletion for a dashboard page.
-- Enforces READ + DELETE on the page's KickSide component and requires confirmed=true.
local access_lib = require("access")
local share_lib = require("share")
local spec = require("spec")

local M = {}

function M.new(ports)
    local access = access_lib.new(ports)
    local share = share_lib.new(ports, access)

    local function handler(args)
        if type(args) ~= "table" or type(args.page_id) ~= "string" or not spec.is_page_id(args.page_id) then
            return { ok = false, error = { code = "invalid_args", message = "A valid page_id is required" } }
        end
        local page_id = args.page_id

        -- Check permissions first so unauthorized callers always get not_found/denied before any confirmation prompt.
        local astatus, abody = share.actions(page_id)
        if astatus == 401 then
            return { ok = false, error = { code = "unauthenticated", message = "Sign in first" } }
        elseif astatus == 403 then
            return { ok = false, error = { code = abody.error or "denied", message = "Only a signed-in user may delete dashboards" } }
        elseif astatus ~= 200 or type(abody) ~= "table" or abody.success ~= true then
            return { ok = false, error = { code = "not_found", message = "Unknown dashboard page" } }
        end
        if abody.can_delete ~= true then
            return { ok = false, error = { code = "denied", message = "You do not have delete permission on this dashboard" } }
        end
        if abody.deleting == true and abody.delete_failed ~= true then
            return { ok = true, page_id = page_id, in_progress = true, already_deleting = true }
        end

        if args.confirmed ~= true then
            return {
                ok = false,
                needs_confirmation = true,
                page_id = page_id,
                message = "Deleting a dashboard removes it for you and everyone it is shared with. Ask the user to confirm, then call DeleteDashboard again with confirmed: true.",
            }
        end

        local status, body = share.delete(page_id)
        if status == 202 or status == 200 then
            return {
                ok = true,
                page_id = page_id,
                component_id = body.component_id,
                in_progress = true,
                job_id = body.job_id,
            }
        end
        if status == 403 then
            return { ok = false, error = { code = body.error or "denied", message = "You do not have delete permission on this dashboard" } }
        end
        if status == 404 then
            return { ok = false, error = { code = "not_found", message = "Unknown dashboard page" } }
        end
        return { ok = false, error = { code = "unavailable", message = "Dashboard deletion could not be started" } }
    end

    return { handler = handler }
end

function M.handler(args)
    return M.new(access_lib.real_ports()).handler(args)
end

return M
