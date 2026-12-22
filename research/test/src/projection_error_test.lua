-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")

local function define_tests()
    test.describe("Research projection worker", function()
        test.it("answers a refused event with the kind of the original error", function()
            local result, err = funcs.new():call("kickside.research:projection_worker", {
                thread_id = "018fa746-bd62-7000-a000-000000000001",
                events = { { type = "kickside.research.events:request", body = {} } },
                range = { to_seq = 1 },
            })
            test.is_nil(result)
            test.not_nil(err)
            test.contains(tostring(err), "request event missing research_id")
            test.is_true(errors.is(err, errors.INVALID), "kind " .. tostring((err :: error):kind()))
        end)
    end)
end

local cases = test.run_cases(define_tests)
return { run = function(options) return cases(options) end }
