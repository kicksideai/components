-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local events = require("events")
local time = require("time")
local M = {}

-- until_true checks a state again on each event that announces a change of it.
function M.until_true(system, kind, failure, reached)
    local subscription = assert(events.subscribe(system, kind))
    local inbox, deadline = subscription:channel(), time.after("60s")
    local ok, err = pcall(function()
        while not reached() do
            local got = channel.select({inbox:case_receive(), deadline:case_receive()})
            assert(got.channel == inbox and got.ok, failure)
        end
    end)
    subscription:close()
    assert(ok, err)
end

-- announced runs work and waits until one event with this content follows it.
function M.announced(system, kind, content, failure, work)
    local subscription = assert(events.subscribe(system, kind))
    local inbox, deadline = subscription:channel(), time.after("60s")
    local ok, err = pcall(function()
        work()
        repeat
            local got = channel.select({inbox:case_receive(), deadline:case_receive()})
            assert(got.channel == inbox and got.ok, failure)
        until got.value.data == content
    end)
    subscription:close()
    assert(ok, err)
end

return M
