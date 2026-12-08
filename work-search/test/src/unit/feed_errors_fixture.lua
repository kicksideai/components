-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local types = require("types")

local M = { loaded = nil :: types.State?, held = nil :: types.State?, feed_calls = 0, schema_error = nil :: error? }

function M.reset(loaded: types.State?, held: types.State?, schema_error: error?)
    M.loaded, M.held, M.feed_calls, M.schema_error = loaded, held, 0, schema_error
end

function M.board(): (any, error?)
    return {
        get_schema = function()
            if M.schema_error then return nil, M.schema_error end
            return { generation = 1, declaration = { scopes = { "kickside.work.search:key" } } }, nil
        end,
        plugin_feed = function(_self: any, request: any)
            M.feed_calls = M.feed_calls + 1
            return { generation = 1, attachment_id = request.attachment_id, changes = {}, done = true }, nil
        end,
    }, nil
end

return M
