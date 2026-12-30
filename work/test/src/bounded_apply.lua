-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local apply_ops = require("apply_ops")
local clock = require("clock")
local commands = require("commands")

local function run(input: { request: commands.ApplyRequest, offset_ms: integer }): (commands.ApplyResult?, error?)
    return apply_ops.apply(input.request, clock.deadline(input.offset_ms, time.now()))
end

return { run = run }
