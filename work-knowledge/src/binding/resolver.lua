-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board_client = require("board_client")
local search = require("search")
local work = require("work")

local function resolve_semantic(request: work.SearchRequest): (work.SearchMatch?, error?)
    if not request.stamp.as_of or not request.stamp.generation then
        return nil, errors.new({ kind = errors.INVALID, message = "Semantic search requires a Work read stamp",
            details = { code = "knowledge_stamp_required" } })
    end
    local board, open_err = board_client.board()
    if open_err or not board then return nil, open_err end
    local kb_id, base_err = search.base(board, request.board_id)
    if base_err or not kb_id then return nil, base_err end
    local match, err = search.match(board, kb_id, { board_id = request.board_id, query = request.query,
        limit = request.limit, stamp = request.stamp })
    if err or not match then return nil, err end
    local ids: { string } = {}
    for _, item in ipairs(match.items) do ids[#ids + 1] = item.id end
    return { ids = ids, incomplete = match.incomplete }, nil
end

return { resolve_semantic = resolve_semantic }
