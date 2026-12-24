-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")
local reconcile = require("reconcile")
type Map = fixture.Map

local function define()
    test.describe("support response", function()
        test.before_all(function()
            fixture.security_ready()
            assert(reconcile.trigger({ source = "process_test" }))
        end)
        test.after_each(fixture.cleanup)
        test.it("moves a request through response waiting resolution and reopening", function()
            local board = fixture.board(true, false)
            local item = fixture.op(board, { op = "create", type = "request", values = {
                title = "Help with access", requester = "member@example.test", channel = "email", priority = "high",
            } }).item :: string
            test.eq(fixture.item(board, item).state, "new")
            fixture.transition(board, item, "respond")
            test.eq(fixture.item(board, item).state, "responding")
            fixture.transition(board, item, "wait")
            test.eq(fixture.item(board, item).state, "waiting")
            fixture.transition(board, item, "resume")
            test.eq(fixture.item(board, item).state, "responding")
            fixture.op(board, { op = "set", item = item, values = { resolution = "Access restored" } })
            fixture.transition(board, item, "resolve")
            test.eq(fixture.item(board, item).state, "resolved")
            test.eq(fixture.item(board, item).category, "completed")
            fixture.transition(board, item, "reopen")
            test.eq(fixture.item(board, item).state, "new")
            test.is_nil((fixture.item(board, item).values :: Map).resolution)
            test.eq(#fixture.events(board, "item.transitioned"), 5)
        end)

        test.it("requires a resolution and rejects channels outside the declared vocabulary", function()
            local board = fixture.board(true, false)
            local item = fixture.op(board, { op = "create", type = "request", values = {
                title = "Investigate a question", channel = "portal",
            } }).item :: string
            fixture.transition(board, item, "respond")
            local missing = fixture.call(board.session, "apply", { ops = {
                { op = "transition", item = item, transition = "resolve" },
            } }, board.id)
            test.is_true(((missing.outcomes :: { Map })[1]).status ~= "applied")
            test.eq(fixture.item(board, item).state, "responding")
            local invalid = fixture.call(board.session, "apply", { ops = {
                { op = "set", item = item, values = { channel = "unknown" } },
            } }, board.id)
            test.eq(((invalid.outcomes :: { Map })[1]).status, "invalid")
            test.eq((fixture.item(board, item).values :: Map).channel, "portal")
        end)
    end)
end
return { run = test.run_cases(define) }
