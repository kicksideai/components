-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")

local function behind(): error
    return errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "the projection has not covered the write",
        details = { code = "projection_behind" } })
end

return { run = test.run_cases(function()
    test.describe("Fixture setup commands wait for the projection", function()
        test.it("repeats a command the projection has not covered until it is answered", function()
            local calls = 0
            local out, err = fixture.settled(function(): (unknown, error?)
                calls = calls + 1
                if calls < 3 then return nil, behind() end
                return { created = true }, nil
            end, 30)
            test.is_nil(err)
            test.eq(calls, 3)
            test.not_nil(out)
        end)

        test.it("answers any other error at once", function()
            local calls = 0
            local _, err = fixture.settled(function(): (unknown, error?)
                calls = calls + 1
                return nil, errors.new({ kind = errors.INVALID, message = "refused" })
            end, 30)
            test.eq(calls, 1)
            test.eq(assert(err):kind(), errors.INVALID)
        end)

        test.it("answers the pending error when the budget passes", function()
            local _, err = fixture.settled(function(): (unknown, error?)
                return nil, behind()
            end, 1)
            test.eq(assert(err):details().code, "projection_behind")
        end)
    end)
end) }
