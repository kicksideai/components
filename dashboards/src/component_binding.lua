-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The methods of the component kind kickside.dashboards:dashboard.
--
-- delete() is the deletable teardown. Kickside runs it in the deletion worker after the owner presses Delete.
-- The worker runs as the actor system:kickside.component.retention. The function carries the policy
-- cleanup_policy, which gives it the core right dashboards.cleanup. The function refuses every other actor,
-- and the member grants do not list it. The teardown removes the page of this record
-- and nothing else. A page that is gone already counts as success, so a retry is safe.
local ctx = require("ctx")
local time = require("time")
local access_lib = require("access")

local M = {}

function M.get_status()
    local page_id = ctx.get("page_id")
    return {
        description = "dashboard: " .. tostring(page_id or "unknown"),
        updated_at = time.now():utc():format_rfc3339(),
    }
end

-- Runs the teardown with a cleanup function, so a test can replace the core call.
function M.teardown(cleanup, context)
    local page_id = context.page_id
    if type(page_id) ~= "string" or page_id == "" then
        return { success = false, error = "the component has no page id" }
    end
    local target
    if type(context.creation_id) == "string" and context.creation_id ~= "" then
        target = { creation_id = context.creation_id }
    elseif context.legacy == true then
        target = { legacy = true }
    else
        return { success = false, error = "the component has no creation id" }
    end
    local result, err = cleanup(page_id, { cleanup = target })
    if result then return { success = true } end
    return { success = false, error = "page cleanup failed: " .. tostring(type(err) == "table" and (err.code or err.message) or err) }
end

-- The only actor that may run the teardown: the Kickside deletion worker.
M.WORKER = "system:kickside.component.retention"

-- Refuses every actor except the deletion worker, then runs the teardown. A member who calls this function
-- directly gets a refusal and no page is removed.
function M.guarded(actor, cleanup, context)
    if actor ~= M.WORKER then
        return { success = false, error = "only the deletion worker may run the teardown" }
    end
    return M.teardown(cleanup, context)
end

function M.delete()
    local ports = access_lib.real_ports()
    return M.guarded(ports.actor_id(), ports.cleanup,
        { page_id = ctx.get("page_id"), creation_id = ctx.get("creation_id"), legacy = ctx.get("legacy") })
end

return M
