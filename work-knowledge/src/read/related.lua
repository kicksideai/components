-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board_client = require("board_client")
local document = require("document")
local search = require("search")
local types = require("types")

local LIMIT = 10

local function invalid(message: string): error
    return errors.new({ kind = errors.INVALID, message = message, details = { code = "invalid_request" } })
end

-- Items on the same board closest in meaning to the given item, read under the caller.
local function related(request: types.RelatedRequest): (types.RelatedResult?, error?)
    if type(request.board_id) ~= "string" or request.board_id == "" or type(request.item_id) ~= "string" or request.item_id == "" then
        return nil, invalid("board and item are required")
    end
    local board, open_err = board_client.board()
    if open_err or not board then return nil, open_err end
    local current, get_err = board:get({ board_id = request.board_id, item = { id = request.item_id } })
    if get_err or not current then return nil, get_err end
    local query = document.query(current.item.values)
    if not query then return { items = {} }, nil end
    local kb_id, base_err = search.base(board, request.board_id)
    if base_err or not kb_id then return nil, base_err end
    local match, err = search.match(board, kb_id, { board_id = request.board_id, query = query, limit = LIMIT,
        exclude = request.item_id })
    if err or not match then return nil, err end
    local items: { types.RelatedItem } = {}
    for _, item in ipairs(match.items) do
        items[#items + 1] = { id = item.id, key = item.key, title = document.title(item.values) }
    end
    return { items = items, incomplete = match.incomplete }, nil
end

return { related = related }
