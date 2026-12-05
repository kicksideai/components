-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local faults = require("faults")
local types = require("types")

local M = {}

function M.observe(input: types.ProjectionAddress): ({ token: string }?, error?)
    local fault = faults.take(input.thread_id, { pause_observe = true, pause_observe_result = true })
    if fault and fault.mode == "pause_observe" and fault.request then faults.rendezvous(fault.request) end
    local position, err = faults.native():observe_projection(input)
    if fault and fault.mode == "pause_observe_result" and fault.request then faults.rendezvous(fault.request) end
    return position, err
end

function M.await(input: { thread_id: string, token: string, deadline: string }): ({ covered: boolean }?, error?)
    local fault = faults.take(input.thread_id, { pause_await = true, fail_await = true })
    if fault and fault.mode == "fail_await" then
        return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "fixture observation unavailable",
            details = { code = "fixture_await_failed" } })
    end
    if fault and fault.request then faults.rendezvous(fault.request) end
    return faults.native():await_projection(input)
end

return M
