-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local steps = require("steps")

local function covered(deadline: unknown): (unknown, error?)
    return { covered = true }, nil
end

local function pending(): error
    return errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "the projection has not covered the write",
        details = { code = "projection_pending" } })
end

return { run = test.run_cases(function()
    test.describe("Setup commands wait for the projection", function()
        test.it("repeats a command the projection has not covered until it is answered", function()
            local calls = 0
            local out, err = steps.settled(function(op: string, request: unknown): (unknown, error?)
                calls = calls + 1
                if calls < 3 then return nil, pending() end
                return { op = op, request = request }, nil
            end, covered, "apply", "same", 30)
            test.is_nil(err)
            test.eq(calls, 3)
            test.eq(assert(out).request, "same")
        end)

        test.it("answers any other error at once", function()
            local calls = 0
            local _, err = steps.settled(function(): (unknown, error?)
                calls = calls + 1
                return nil, errors.new({ kind = errors.INVALID, message = "refused" })
            end, covered, "apply", {}, 30)
            test.eq(calls, 1)
            test.eq(assert(err):kind(), errors.INVALID)
        end)

        test.it("answers the pending error when the budget passes", function()
            local _, err = steps.settled(function(): (unknown, error?)
                return nil, pending()
            end, covered, "apply", {}, 1)
            test.eq(assert(err):details().code, "projection_pending")
        end)
    end)
end) }
