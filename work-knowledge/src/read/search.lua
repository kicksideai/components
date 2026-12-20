-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Knowledge results are candidates only: every item is read back through Work
-- under the caller before it is returned.
local db = require("db")
local funcs = require("funcs")
local state_repo = require("state_repo")
local time = require("time")
local types = require("types")
local work = require("work")

local PLUGIN = "kickside.work.knowledge:plugin"
local PROJECTION = "kickside.work.knowledge:documents"
local PAGE = 100
local CANDIDATE_LIMIT = 500

local M = {}

type Request = { board_id: string, query: string, limit: integer, exclude: string?, stamp: work.ReadStamp? }

local function unavailable(code: string, message: string): error
    return errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = message, details = { code = code } })
end

-- The knowledge base serving the board's active attachment.
function M.base(board: work.BoardClient, board_id: string): (string?, error?)
    local context, err = board:plugin_context({ board_id = board_id, plugin = PLUGIN })
    if err or not context then return nil, err end
    local projection = context.projections[PROJECTION]
    local state_name = context.lifecycle.state
    if not context.attachment_id or state_name == "failed" or state_name == "stale" or (projection and projection.parked) then
        return nil, unavailable("knowledge_unavailable", "Work Knowledge is unavailable on this board")
    end
    local attachment = context.attachment_id :: string
    local state, load_err = db.with_db(function(ex: db.Executor): (types.State?, error?)
        return state_repo.load(ex, attachment)
    end)
    if load_err then return nil, load_err end
    local active = state and not state.deleting and state.active
    if not active or not active.kb_id then
        return nil, unavailable("knowledge_indexing", "Work Knowledge is building its index")
    end
    return active.kb_id, nil
end

local function verify(board: work.BoardClient, request: Request, ids: { string }, deadline: string): (work.QueryResult?, error?)
    local stamp = request.stamp
    local page, err = board:query({ board_id = request.board_id, min_seq = stamp and stamp.as_of or nil,
        where = { field = "id", op = "in", value = ids }, limit = #ids, budget = { deadline = deadline } })
    if err or not page then return nil, err end
    if stamp and (page.as_of ~= stamp.as_of or page.generation ~= stamp.generation) then
        return nil, unavailable("knowledge_snapshot_changed", "Work changed while verifying knowledge candidates")
    end
    if page.reindexing or (page.after and not page.incomplete) then
        return nil, unavailable("knowledge_verification_pending", "Work Knowledge could not verify its candidate page")
    end
    return page, nil
end

-- Returns readable items in knowledge rank order, at most request.limit of them.
function M.match(board: work.BoardClient, kb_id: string, request: Request): (types.Match?, error?)
    local deadline = time.now():utc():add(1500 * time.MILLISECOND):format(time.RFC3339NANO)
    local items: { work.ItemView } = {}
    local seen: { [string]: boolean } = {}
    if request.exclude then seen[request.exclude] = true end
    local offset, scanned = 0, 0
    while scanned < CANDIDATE_LIMIT do
        local raw, err = funcs.call("kickside.work.knowledge.command:knowledge_query", { kb_id = kb_id, query = request.query,
            limit = PAGE, offset = offset })
        if err then return nil, err end
        local candidates = raw :: types.QueryPage
        local ids: { string } = {}
        for _, id in ipairs(candidates.ids) do
            if not seen[id] then
                seen[id] = true
                ids[#ids + 1] = id
            end
        end
        scanned = scanned + PAGE
        if #ids > 0 then
            local page, read_err = verify(board, request, ids, deadline)
            if read_err and read_err:kind() == errors.TIMEOUT then return { items = items, incomplete = true }, nil end
            if read_err or not page then return nil, read_err end
            local visible: { [string]: work.ItemView } = {}
            for _, item in ipairs(page.items) do visible[item.id] = item end
            for _, id in ipairs(ids) do
                local item = visible[id]
                if item then
                    if #items == request.limit then return { items = items, incomplete = true }, nil end
                    items[#items + 1] = item
                end
            end
            if page.incomplete then return { items = items, incomplete = true }, nil end
        end
        if not candidates.next_offset then return { items = items }, nil end
        offset = candidates.next_offset :: integer
    end
    return { items = items, incomplete = true }, nil
end

return M
