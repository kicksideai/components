-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local clock = require("clock")
local event_bounds = require("event_bounds")
local failure = require("failure")
local narrow = require("narrow")
local read_threads = require("read_threads")
local types = require("types")

local M = { open = read_threads.open, cover = read_threads.cover }

function M.await_head(client: types.ThreadsClient, thread_id: string, kind: string, deadline: types.Deadline): (string?, error?)
    local observation, err = client:observe_projection({ thread_id = thread_id, kind = kind, through = "head" })
    if err then return nil, failure.coded(err, "projection_catch_up_failed") end
    if not observation then return nil, failure.corrupt("projection observation returned no token") end
    if not clock.passed(deadline) then
        local result, wait_err = client:await_projection({
            thread_id = thread_id, token = observation.token, deadline = deadline.at,
        })
        if wait_err then return nil, failure.coded(wait_err, "projection_catch_up_failed") end
        if result and result.covered then return observation.token, nil end
    end
    if clock.passed(deadline) then
        return nil, failure.coded(errors.new({ kind = errors.UNAVAILABLE, retryable = true,
            message = "projection catch-up reached the caller's deadline before the cursor reached the target sequence" }),
            "projection_catch_up_failed")
    end
    return nil, nil
end

function M.verify_head(client: types.ThreadsClient, thread_id: string, token: string): error?
    local result, err = client:await_projection({ thread_id = thread_id, token = token, deadline = clock.deadline(0).at })
    if err then return failure.coded(err, "projection_catch_up_failed") end
    if result and result.covered then return nil end
    return failure.projection_behind("the projection has not reached the required position")
end

function M.append(client: types.ThreadsClient, thread_id: string, events: { types.Event }, expect: types.ThreadExpect?,
    reserve: (() -> (boolean?, error?))?): (integer?, error?, string?, boolean?)
    local size_err = event_bounds.check(events)
    if size_err then return nil, size_err end
    if reserve then
        local reserved, err = reserve()
        if err then return nil, err end
        if not reserved then return nil, nil end
    end
    local result, err = client:append_events({ thread_id = thread_id, events = events, expect = expect })
    if err then return nil, failure.coded(err, "append_failed") end
    local max_seq = result and narrow.int(result.max_seq)
    if not max_seq then
        return nil, errors.new({ kind = errors.INTERNAL, message = "append returned no max_seq", details = { code = "internal" } })
    end
    return max_seq, nil, result and result.token, result ~= nil and result.duplicates > 0
end

function M.mismatch(err: error, reason: string): boolean
    if err:kind() ~= errors.CONFLICT then return false end
    return (err:details() or {}).reason == reason
end

function M.ensure(client: types.ThreadsClient, request: { [string]: unknown }): (boolean?, error?)
    local result, err = client:ensure_thread(request)
    if err then return nil, failure.coded(err, "thread_ensure_failed") end
    if not result then return nil, failure.corrupt("thread ensure returned no result") end
    return true, nil
end

function M.register_projection(client: types.ThreadsClient, request: types.ProjectionRegistration): (boolean?, error?)
    local result, err = client:register_projection(request)
    if err then return nil, err end
    if not result then return nil, failure.corrupt("projection registration returned no result") end
    return true, nil
end

function M.remove_projection(client: types.ThreadsClient, thread_id: string, projection_id: string): (boolean?, error?)
    local result, err = client:remove_projection({ thread_id = thread_id, projection_id = projection_id })
    if err then return nil, err end
    if not result then return nil, failure.corrupt("projection removal returned no result") end
    return true, nil
end

function M.retire_subjects(client: types.ThreadsClient, thread_id: string, subjects: { string }): (integer?, error?)
    local result, err = client:retire_subjects({ thread_id = thread_id, subjects = subjects })
    if err then return nil, err end
    if not result then return nil, failure.corrupt("subject retirement returned no result") end
    return result.retired, nil
end

return M
