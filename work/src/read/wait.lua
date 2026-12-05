-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local access = require("access")
local clock = require("clock")
local consts = require("consts")
local domain = require("domain")
local feeds = require("feeds")
local item_view = require("item_view")
local threads = require("threads")
local time = require("time")
local types = require("types")

local M = {}

local function check_item(ctx: types.WaitContext): (types.WaitMatch?, error?)
    local result, err = access.with_snapshot(ctx.board_id, nil,
        function(tx, board: domain.Board, _dialect: string): (types.WaitObservation?, error?)
            local item, err = item_view.find(tx, board, { id = ctx.item })
            if err then return nil, err end
            if not item then
                return nil, errors.new({ kind = errors.NOT_FOUND, message = "item not found", details = { code = "item_not_found" } })
            end
            local match: types.WaitMatch? = nil
            if item.life == "live" and item.work and item.work.regions then
                return nil, errors.new({ kind = errors.INVALID, message = "Work item waits require a single active state",
                    details = { code = "work_wait_parallel_unsupported" } })
            end
            if item.life == "live" and item.state == ctx.state then
                match = { id = item.item_id, state = ctx.state, version = item.version }
            end
            return { cursor = feeds.head(board), item = match }, nil
        end, nil, ctx.budget)
    if err or not result then return nil, err end
    ctx.cursor = result.cursor
    return result.item, nil
end

local function projection_unavailable(): error
    return errors.new({ kind = errors.UNAVAILABLE, message = "Work board projection is unavailable",
        details = { code = "work_wait_projection_unavailable" }, retryable = true })
end

local function follow(ctx: types.WaitContext): (types.WaitMatch?, error?)
    repeat
        local token, observe_err = threads.observe(ctx.board_id, consts.PROJECTION_KIND)
        if not token then
            if errors.is(observe_err, errors.NOT_FOUND) then return nil, projection_unavailable() end
            return nil, observe_err
        end
        local item, read_err = check_item(ctx)
        if item or read_err then return item, read_err end
        local _, wait_err = threads.await(ctx.board_id, token, ctx.deadline.at)
        local reason = wait_err and (wait_err:details() or {}).reason
        if reason == "cursor_inactive" then return nil, projection_unavailable() end
        if wait_err and reason ~= "cursor_changed" then return nil, wait_err end
    until clock.passed(ctx.deadline, time.now())
    return nil, nil
end

function M.wait(board_id: string, id: string, state: string, timeout_ms: integer): (types.WaitResult?, error?)
    local deadline = clock.deadline(timeout_ms, time.now())
    local ctx: types.WaitContext = { board_id = board_id, item = id, state = state, budget = { deadline = deadline.at }, deadline = deadline }
    local item, read_err = follow(ctx)
    if read_err and (not ctx.cursor or read_err:kind() ~= errors.TIMEOUT or not clock.passed(deadline, time.now())) then
        return nil, read_err
    end
    if not ctx.cursor then return nil, read_err end
    local cursor = ctx.cursor
    local floor, floor_err = threads.prune_boundary(board_id)
    if floor_err or not floor then return nil, floor_err end
    cursor.floor = math.max(cursor.floor or 0, floor)
    if item then return { status = "matched", cursor = cursor, item = item }, nil end
    return { status = "timed_out", cursor = cursor }, nil
end

return M
