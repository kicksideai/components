-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local rows = require("rows")
local time = require("time")
return { run = function()
    local id = ctx.get("dataflow_id")
    local deadline = time.now():add(45 * time.SECOND)
    while rows.query([[SELECT p.mode FROM workflow_runs r JOIN work_delivery_probe p ON p.board_id = r.trigger_id
        WHERE r.dataflow_id = $1 AND p.mode = 'hold']], { id })[1] do
        assert(time.now():before(deadline), "test did not release the held Flow")
        time.sleep("100ms")
    end
    return { answer = 42, object = table.create(0, 1), list = {}, values = { 1, nil, 3 } }
end }
