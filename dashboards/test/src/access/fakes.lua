-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Fake ports for the access library. A fake keeps its records in memory.
--   fakes.ports(state) -> ports
--   state.actor      the actor id of the caller
--   state.rights     { ["action:resource"] = true } for security.can
--   state.records    { [component_id] = { owner, levels = { [actor] = mask } } }
--   state.pages      { [page_id] = page }
--   state.exists_err, state.level_err   make that port fail
--   state.calls      a list of what the ports did
local M = {}

function M.ports(state)
    state.calls = state.calls or {}
    state.records = state.records or {}
    state.rights = state.rights or {}
    state.pages = state.pages or {}
    local function note(text) state.calls[#state.calls + 1] = text end
    local ports = {}
    ports.security = { can = function(action, resource)
        note("can:" .. action .. ":" .. tostring(resource))
        return state.rights[action .. ":" .. tostring(resource)] == true
    end }
    ports.actor_id = function() return state.actor end
    ports.exists = function(id)
        note("exists")
        if state.exists_err then return nil, "exists failed" end
        return state.records[id] ~= nil
    end
    ports.level = function(id)
        note("level")
        if state.level_err then return nil, "level failed" end
        local record = state.records[id]
        return record and record.levels[state.actor] or 0
    end
    ports.register = function(request)
        note("register")
        if state.register_err then return nil, "register failed" end
        if state.records[request.component_id] then
            return { success = false, kind = errors.CONFLICT, error = "component already exists" }
        end
        state.records[request.component_id] = {
            owner = state.actor, request = request, levels = { [state.actor] = 15 },
        }
        return { success = true, component_id = request.component_id }
    end
    ports.owner = function(id)
        note("owner")
        local record = state.records[id]
        return record and record.owner or nil
    end
    ports.delete = function(id)
        note("delete")
        if state.delete_err then return nil, "delete failed" end
        state.deleted = id
        return { success = true, in_progress = true, job_id = "job-1" }
    end
    ports.get = function(id)
        note("get")
        local record = state.records[id]
        if not record then return nil, "missing" end
        return { success = true, deleting_at = record.deleting_at, deletion_job = record.deletion_job }
    end
    ports.page = function(page_id)
        local page = state.pages[page_id]
        if not page then return nil, { code = "not_found" } end
        return page
    end
    ports.cleanup = function(page_id, opts)
        note("cleanup")
        state.cleanup_args = { page_id = page_id, opts = opts }
        if state.cleanup_err then return nil, state.cleanup_err end
        return { id = page_id, removed = not state.cleanup_absent }
    end
    return ports
end

return M
