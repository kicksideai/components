-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A read's limit starts once it has its connection. SQLite has one connection, which a writer holds here.
local time = require("time")
local test = require("test")
local fixture = require("fixture")
local steps = require("steps")
local database = require("database")
local clock = require("clock")
local budget = require("budget")
local access = require("access")
local storage = require("storage")

local LIMIT_MS = 1000
local HOLD = "1200ms"

local function define()
    test.describe("read limit", function()
        local hold_settings, reset_settings = steps.held_settings({ "read_deadline_ms" })
        test.after_each(reset_settings)

        local function limited(): fixture.Handle
            local h = fixture.board({ bare = true })
            hold_settings(h)
            assert(h.call("set_setting", { namespace = "kickside.work", key = "read_deadline_ms", value = LIMIT_MS }).success)
            return h
        end

        -- hold keeps a write transaction open for span and answers once the transaction has the connection.
        local function hold(span: string)
            local connection = assert(database.open())
            local tx = assert(connection:begin())
            coroutine.spawn(function()
                time.after(span):receive()
                assert(tx:rollback())
                connection:release()
            end)
        end

        local function read(h: fixture.Handle, caller: string?, prepare: (() -> error?)?, work: (storage.Executor) -> error?, before: (() -> ())?): (unknown, error?)
            local allowance = assert(budget.start(caller and { deadline = caller } or nil))
            if before then before() end
            return access.with_snapshot(h.id, nil, function(tx): ({ seen: boolean, as_of: integer?, generation: integer? }?, error?)
                local err = work(tx)
                if err then return nil, err end
                return { seen = true }, nil
            end, { allowance = allowance, admitted = { [h.id] = true }, holders = {} }, nil, nil, nil, prepare)
        end

        local function one(tx: storage.Executor): error?
            local _, err = tx:query("SELECT 1 AS n", {})
            return err
        end

        test.it("answers after a writer held the connection past the limit before the read began", function()
            local result, err = read(limited(), nil, nil, one, function() hold(HOLD) end)
            test.is_nil(err)
            test.is_true(assert(result).seen)
        end)

        test.it("answers after a writer held the connection past the limit between two steps of the read", function()
            local result, err = read(limited(), nil, function(): error?
                hold(HOLD)
                return nil
            end, one)
            test.is_nil(err)
            test.is_true(assert(result).seen)
        end)

        test.it("ends a read whose own work passes the limit", function()
            local started = time.now()
            local result, err = read(limited(), nil, nil, function(tx): error?
                local until_at = clock.deadline(LIMIT_MS, time.now())
                while not clock.passed(until_at, time.now()) do
                    local failed = one(tx)
                    if failed then return failed end
                end
                return nil
            end)
            test.is_nil(result)
            test.eq(assert(err):kind(), errors.TIMEOUT)
            test.eq(err:details().code, "read_deadline")
            test.is_true(time.now():sub(started):milliseconds() >= LIMIT_MS)
        end)

        test.it("keeps the caller's own instant while the read waits", function()
            local h = limited()
            local caller = clock.deadline(400, time.now())
            local result, err = read(h, caller.at, function(): error?
                hold("600ms")
                return nil
            end, function(tx): error?
                while not clock.passed(caller, time.now()) do
                    local failed = one(tx)
                    if failed then return failed end
                end
                return nil
            end)
            test.is_nil(result)
            test.eq(assert(err):details().code, "read_deadline")
        end)
    end)
end

return { run = test.run_cases(define) }
