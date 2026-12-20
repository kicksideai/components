-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")
local reconcile = require("reconcile")
type Map = fixture.Map

local function release(): (fixture.Board, string, fixture.Session)
    local board = fixture.board(true, false)
    local reviewer = fixture.session("member")
    fixture.call(board.session, "grant", { subject_id = reviewer.id, mask = 3 }, board.id)
    local item = fixture.op(board, { op = "create", type = "release",
        values = { title = "Ship a useful change", version = "1.2.0", priority = "normal" } }).item :: string
    fixture.transition(board, item, "submit")
    test.eq(fixture.item(board, item).state, "review")
    return board, item, reviewer
end

local function approve(board: fixture.Board, item: string, reviewer: fixture.Session)
    local result = fixture.call(reviewer, "approve", { item = item, visit = 2 }, board.id)
    test.eq(((result.outcomes :: { Map })[1]).status, "applied")
    test.eq(fixture.item(board, item).state, "building")
end

local function report(board: fixture.Board, item: string, attempt: integer, outcome: string): Map
    return fixture.call(board.session, "report", { item = item, visit = 3, attempt = attempt,
        outcome = outcome, outputs = { artifact = "release-bundle" } }, board.id)
end

local function define()
    test.describe("release pipeline", function()
        test.before_all(function()
            fixture.security_ready()
            assert(reconcile.trigger({ source = "process_test" }))
        end)
        test.after_each(fixture.cleanup)
        test.it("requires another member approval builds checks both regions and reaches released", function()
            local board, item, reviewer = release()
            local self = fixture.call(board.session, "approve", { item = item, visit = 2 }, board.id)
            test.eq(((self.outcomes :: { Map })[1]).status, "denied")
            test.eq(fixture.item(board, item).state, "review")
            local bypass = fixture.call(board.session, "apply", { ops = {
                { op = "transition", item = item, transition = "approve_release" },
            } }, board.id)
            test.is_true(((bypass.outcomes :: { Map })[1]).status ~= "applied")
            test.eq(fixture.item(board, item).state, "review")
            approve(board, item, reviewer)
            test.eq(#fixture.events(board, "approval.recorded"), 1)
            local entered = fixture.events(board, "stage.entered")
            test.eq(#entered, 1)
            test.eq(entered[1].state, "building")
            test.eq(entered[1].visit, 3)
            test.eq(entered[1].attempt, 1)
            test.eq(((report(board, item, 1, "passed").outcomes :: { Map })[1]).status, "applied")
            local regions = fixture.item(board, item).state :: Map
            test.eq(regions.functional, "functional_check")
            test.eq(regions.safety, "safety_check")
            fixture.op(board, { op = "transition", item = item, region = "functional", transition = "check_pass" })
            regions = fixture.item(board, item).state :: Map
            test.eq(regions.functional, "checked")
            test.eq(regions.safety, "safety_check")
            test.eq(fixture.item(board, item).category, "started")
            fixture.op(board, { op = "transition", item = item, region = "safety", transition = "check_pass" })
            test.eq(fixture.item(board, item).state, "released")
            test.eq(fixture.item(board, item).category, "completed")
            test.eq(#fixture.events(board, "stage.reported"), 1)
        end)

        test.it("retries failed builds rejects stale attempts and stops at the declared limit", function()
            local board, item, reviewer = release()
            approve(board, item, reviewer)
            for attempt = 1, 3 do
                local result = report(board, item, attempt, "failed")
                test.eq(((result.outcomes :: { Map })[1]).status, "applied")
                if attempt < 3 then
                    fixture.wait_for("next build attempt", function(): boolean
                        return #fixture.events(board, "stage.entered") == attempt + 1
                    end)
                    test.eq(fixture.item(board, item).state, "building")
                    local stale = report(board, item, attempt, "passed")
                    local finding = (((stale.outcomes :: { Map })[1]).findings :: { Map })[1]
                    test.eq(finding.code, "stage_attempt_finished")
                end
            end
            test.eq(fixture.item(board, item).state, "failed")
            test.eq(fixture.item(board, item).category, "canceled")
            test.eq(#fixture.events(board, "stage.entered"), 3)
            test.eq(#fixture.events(board, "stage.reported"), 3)
            fixture.transition(board, item, "retry")
            test.eq(fixture.item(board, item).state, "planned")
        end)

        test.it("returns rejected review to planning and supports canceling a build", function()
            local board, item, reviewer = release()
            local rejected = fixture.call(reviewer, "approve", { item = item, visit = 2, decision = "reject" }, board.id)
            test.eq(((rejected.outcomes :: { Map })[1]).status, "applied")
            test.eq(fixture.item(board, item).state, "planned")
            fixture.transition(board, item, "submit")
            local accepted = fixture.call(reviewer, "approve", { item = item, visit = 4 }, board.id)
            test.eq(((accepted.outcomes :: { Map })[1]).status, "applied")
            test.eq(fixture.item(board, item).state, "building")
            local stopped = fixture.call(board.session, "report", { item = item, visit = 5, attempt = 1, outcome = "canceled" }, board.id)
            test.eq(((stopped.outcomes :: { Map })[1]).status, "applied")
            test.eq(fixture.item(board, item).state, "canceled")
        end)
    end)
end
return { run = test.run_cases(define) }
