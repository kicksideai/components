-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local people = require("people")
local suite = require("suite")

return {run = test.run_cases(function()
    test.describe("a mailbox driver", function()
        local owner, reader, stranger = people.person(), people.person(), people.person()
        local account = people.mailbox(owner, "Shared mail")
        people.share(owner, account, reader)
        for _, case in ipairs(suite.cases({
            call = function(method: string, input: any): (any, any) return people.driver(reader, account, method, input) end,
            stranger = function(method: string, input: any): (any, any) return people.driver(stranger, account, method, input) end,
            deliver = function(sample: any) people.deliver(account, sample) end,
            lose_position = function() people.change(account, {generation = 2}) end,
        })) do
            test.it(case.title, case.run)
        end
    end)
end)}
