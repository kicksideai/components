-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local summary = require("summary")
local time = require("time")

local args = { page_id = "expenses", tile_ids = { "a", "b" }, line_target = { reader = "test:reader", target = "test:line" } }

local function timed(read_delay)
    local calls, cancelled = 0, 0
    local start = time.now()
    local result = summary.write(args, {
        snapshot = function() return { written_at = "1970-01-01T00:00:00" } end,
        tiles = function() return { a = { data = { main = "one" } }, b = { data = { main = "two" } } } end,
        read = function()
            time.after(read_delay):receive()
            return 200, { state = "ready", data = { value = 10 } }
        end,
        agent = function(_, run)
            calls = calls + 1
            run.cancel = function() cancelled = cancelled + 1 end
            time.after("60s"):receive()
            return "Ten."
        end,
    })
    return result.error.code, time.now():sub(start):milliseconds() / 1000, calls, cancelled
end

local function cases()
    test.describe("Summary deadlines", function()
        test.it("stops a sleeping agent within the whole call limit", function()
            local code, seconds, calls, cancelled = timed("1500ms")
            test.eq(calls, 1)
            test.eq(cancelled, 1)
            test.eq(code, "agent_timeout")
            test.ok(seconds >= 49 and seconds <= 52, tostring(seconds))
        end)
        test.it("waits for a save that has started", function()
            local saved = false
            local result = summary.write({ page_id = "expenses", tile_ids = { "a" }, line_target = args.line_target }, {
                snapshot = function() return { written_at = "1970-01-01T00:00:00" } end,
                tiles = function() return { a = { data = { main = "one" } } } end,
                read = function() return 200, { state = "ready", data = { value = 10 } } end,
                agent = function()
                    time.after("47s"):receive()
                    return "It is 10."
                end,
                replace = function()
                    time.after("3500ms"):receive()
                    saved = true
                    return true
                end,
            })
            test.ok(saved)
            test.ok(result.success)
        end)
        test.it("shares ten seconds between both reads", function()
            local code, seconds, calls = timed("6s")
            test.eq(code, "tile_failed")
            test.eq(calls, 0)
            test.ok(seconds >= 9 and seconds <= 11, tostring(seconds))
        end)
    end)
end

return { run = test.run_cases(cases) }
