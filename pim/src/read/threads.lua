-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local consts = require("consts")
local failure = require("failure")
local handles = require("handles")
local types = require("types")
local M = {}

function M.open(): (types.ThreadsClient?, error?)
    local handle, err = handles.open("kickside.core:threads")
    return handle :: types.ThreadsClient?, err
end

function M.cover(client: types.ThreadsClient, catalog_id: string, token: string, deadline: types.Deadline): error?
    local result, err = client:await_projection({
        thread_id = catalog_id, kind = consts.PROJECTION_KIND, token = token, deadline = deadline.at,
    })
    if result and result.covered then return nil end
    if err and (err:details() or {}).reason ~= "cursor_inactive" then return err end
    return failure.projection_behind("the projection has not covered the write")
end

return M
