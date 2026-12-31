-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A read shares one scan allowance and the earlier of its caller and module deadlines.
local work_types = require("work_types")
local time = require("time")
local clock = require("clock")
local types = require("types")
local limits = require("limits")
local M = {}
function M.start(asked: work_types.ReadBudget?, now: time.Time?): (types.ReadAllowance?, error?)
    local rows = asked and asked.rows or 200000
    if math.tointeger(rows) == nil or rows < 1 or rows > 200000 then
        return nil, errors.new({ kind = errors.INVALID, message = "read scan allowance is 1..200000", details = { code = "invalid_read_budget" } })
    end
    local settings, err = limits.read()
    if err or not settings then return nil, err end
    local started = now or time.now()
    local deadline = clock.deadline(settings.read_deadline_ms, started)
    local caller: work_types.Deadline? = nil
    if asked and asked.deadline then
        local at, err = time.parse(time.RFC3339, asked.deadline)
        if err or not at then return nil, errors.new({ kind = errors.INVALID, message = "read deadline is an instant", details = { code = "invalid_read_budget" } }) end
        caller = { at = asked.deadline, ns = at:unix_nano() }
        if caller.ns < deadline.ns then deadline = caller end
    end
    return { rows = rows, remaining = rows, deadline = deadline, caller = caller, waiting = started,
        storage_batch = settings.storage_batch }, nil
end
-- Time between waiting and connected is not the read's own: the limit moves by it, a caller's instant stays.
function M.waiting(allowance: types.ReadAllowance)
    allowance.waiting = allowance.waiting or time.now()
end
function M.connected(allowance: types.ReadAllowance): work_types.Deadline
    local since, caller = allowance.waiting, allowance.caller
    if since then
        allowance.deadline = clock.extend(allowance.deadline, time.now():unix_nano() - since:unix_nano())
        if caller and caller.ns < allowance.deadline.ns then allowance.deadline = caller end
        allowance.waiting = nil
    end
    return allowance.deadline
end
function M.expired(allowance: types.ReadAllowance): boolean
    return allowance.remaining <= 0 or clock.passed(allowance.deadline, allowance.waiting or time.now())
end
function M.check(allowance: types.ReadAllowance, now: time.Time?): error?
    if clock.passed(allowance.deadline, allowance.waiting or now or time.now()) then
        return clock.read_deadline()
    end
    return nil
end
function M.usage(allowance: types.ReadAllowance): (work_types.BudgetUsage?, error?)
    local now = time.now()
    local err = M.check(allowance, now)
    if err then return nil, err end
    return { rows_scanned = allowance.rows - allowance.remaining, rows_remaining = allowance.remaining,
        deadline_remaining_ms = math.max(0, math.floor((allowance.deadline.ns - now:unix_nano()) / 1000000)) }, nil
end

-- Point reads keep one deadline through snapshot work and reference resolution.
function M.run<T>(request: { budget: work_types.ReadBudget? }, read: (types.ReadContext) -> (T?, error?)): (T?, error?)
    local allowance, err = M.start(request.budget)
    if err or not allowance then return nil, err end
    local context: types.ReadContext = { allowance = allowance, admitted = {}, holders = {} }
    local result, rerr = read(context)
    if rerr then return nil, rerr end
    local expired = M.check(allowance)
    if expired then return nil, expired end
    return result, nil
end
return M
