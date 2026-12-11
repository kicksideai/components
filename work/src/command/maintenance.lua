-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local consts = require("consts")
local types = require("types")
local writer = require("writer")
local codec = require("codec")
local threads = require("threads")
local M = {}

function M.rank_range(board_id: string, range: types.RankRange, count: integer, trace: types.TraceContext?, deadline: types.Deadline): error?
    local event: types.Event = { trace_context = trace, type = consts.EVENTS.RANK_REBALANCED, subject = "rank",
        body = { range = range, count = count, source = "rebalance" } }
    local _, err = writer.system(board_id, nil, { { group = "rank", events = { event }, ops = {} } }, {}, deadline)
    return err
end

function M.rebuild_range(board_id: string, range: types.RecomputeRange, trace: types.TraceContext?, deadline: types.Deadline): error?
    local event: types.Event = { trace_context = trace, type = consts.EVENTS.ROLLUPS_RECOMPUTED, subject = "recompute",
        body = { recompute = range, source = "recompute" } }
    local _, err = writer.system(board_id, nil, { { group = "recompute", events = { event }, ops = {} } }, {}, deadline)
    return err
end

function M.purge_items(client: types.ThreadClient, board_id: string, expired: { types.Row }, at: string): (integer?, error?)
    local purged = 0
    for _, item in ipairs(expired) do
        local id, err = codec.need(item, "item_id")
        if err or not id then return nil, err end
        local version, version_err = codec.need_int(item, "version")
        if version_err or not version then return nil, version_err end
        local subject = "i:" .. id
        local event: types.Event = { type = consts.EVENTS.ITEM_PURGED, subject = subject,
            body = { item = id, actor = writer.actor_id(), at = at, source = "retention" } }
        local _, append_err = threads.append(client, board_id, { { group = subject, ops = {}, events = { event },
            expect_subject = subject, expect_version = version } })
        if append_err and not threads.mismatch(append_err, "version_mismatch") then return nil, append_err end
        if not append_err then purged = purged + 1 end
    end
    return purged, nil
end

return M
