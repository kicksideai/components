-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local channel = require("channel")
local probe = require("probe")
local rows = require("rows")
local time = require("time")
return { run = function()
    local id = ctx.get("dataflow_id")
    local function held()
        return rows.query([[SELECT p.mode FROM workflow_runs r JOIN work_delivery_probe p ON p.board_id = r.trigger_id
            WHERE r.dataflow_id = $1 AND p.mode = 'hold']], { id })[1]
    end
    if held() then
        local inbox = assert(process.listen("work.fixture.release_run"))
        probe.set(id, tostring(assert(process.pid())))
        if held() then
            local timeout = time.after("60s")
            assert(channel.select({ inbox:case_receive(), timeout:case_receive() }).channel == inbox,
                "test did not release the held Flow")
        end
        process.unlisten(inbox)
    end
    return { answer = 42, object = table.create(0, 1), list = {}, values = { 1, nil, 3 } }
end }
