-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local codec = require("codec")
local comments = require("comments")
local database = require("database")
local domain = require("domain")
local jobs = require("jobs")
local operation_repo = require("operation_repo")
local retention = require("retention")
local storage = require("storage")
local threads = require("threads")
local M = {}

local function retire_comments(db: storage.Database, board_id: string, limit: integer, item_id: string?, boundary: integer?): (storage.Pruned?, error?)
    local bound = math.min(100, limit // 2)
    if bound == 0 then return { removed = 0, more = true }, nil end
    local page, err = comments.retirable_page(db, board_id, item_id, boundary, bound)
    if err or not page then return nil, err end
    if #page == 0 then return { removed = 0, more = false }, nil end
    local ids: { string } = {}
    local subjects: { string } = {}
    for _, row in ipairs(page) do
        local id, ierr = codec.need(row, "comment_id")
        if ierr or not id then return nil, ierr end
        ids[#ids + 1], subjects[#subjects + 1] = id, "c:" .. id
    end
    local retirement_err = threads.retire(board_id, subjects)
    if retirement_err then return nil, retirement_err end
    return database.with_tx(function(tx): (storage.Pruned?, error?)
        local deleted, delete_err = comments.delete_ids(tx, board_id, ids)
        if delete_err or not deleted then return nil, delete_err end
        return { removed = #ids + deleted, more = #ids == bound }, nil
    end, db)
end

local function collect(db: storage.Database, board_id: string, limit: integer): (storage.Pruned?, error?)
    local id, err = retention.pending_item(db, board_id)
    if err then return nil, err end
    if not id then return { removed = 0, more = false }, nil end
    -- Jobs removes at most 100 run rows and one slot.
    if limit < 103 then return { removed = 0, more = true }, nil end
    local n, job_err = jobs.purge_slot({ namespace = "kickside.work", scope = board_id, key = "advance:" .. id })
    if job_err then
        local details = job_err:details() or {}
        if details.cleanup_pending then return { removed = codec.int(details.deleted_runs) or 0, more = true }, nil end
        return nil, job_err
    end
    local reserved = n == 1 and 101 or 0
    local page, comment_err = retire_comments(db, board_id, limit - reserved, id)
    if comment_err or not page then return nil, comment_err end
    reserved = reserved + page.removed
    if page.more or limit - reserved < 2 then return { removed = reserved, more = true }, nil end
    local retirement_err = threads.retire(board_id, { "i:" .. id })
    if retirement_err then return nil, retirement_err end
    reserved = reserved + 1
    local collected, collection_err = database.with_tx(function(tx)
        return retention.collect_item(tx, board_id, id, limit - reserved)
    end, db)
    if collection_err or not collected then return nil, collection_err end
    collected.removed = collected.removed + reserved
    return collected, nil
end

function M.prune(db: storage.Database, board_id: string, limit: integer, cursor: string?, cuts: domain.RetentionCutoffs, boundary: integer): (storage.Pruned?, error?)
    local collected, err = collect(db, board_id, limit)
    if err or not collected then return nil, err end
    if collected.more then collected.cursor = cursor; return collected, nil end
    local removed, more = 0, false
    if boundary > 0 then
        local page, comment_err = retire_comments(db, board_id, limit, nil, boundary)
        if comment_err or not page then return nil, comment_err end
        removed, more = page.removed, page.more
    end
    if removed == limit then return { removed = removed, more = true, cursor = cursor }, nil end
    local pruned, prune_err = database.with_tx(function(tx, dialect)
        return retention.prune_page(tx, dialect, board_id, limit - removed, cursor, cuts, boundary)
    end, db)
    if prune_err or not pruned then return nil, prune_err end
    local spent = pruned.spent or pruned.removed
    pruned.spent = (spent :: integer) + removed
    pruned.removed = pruned.removed + removed
    pruned.more = pruned.more or more
    return pruned, nil
end

-- retire_operation takes the next expired operation behind after: whether it went, the position behind it and whether it was only read.
-- The position keeps the cutoff of its first operation, so a walk ends while more operations expire.
function M.retire_operation(db: storage.Database, board_id: string, cutoff: string, after: string): (boolean?, error?, string?, boolean?)
    local before = cutoff
    if after ~= "" then
        local position, position_err = codec.stored(after, {} :: storage.OperationPosition)
        if position_err or not position then return nil, position_err end
        before = position.through or cutoff
    end
    local row, rerr = operation_repo.retirement_candidate(db, db:type(), board_id, before, after)
    if rerr then return nil, rerr end
    if not row then return false, nil end
    local next_after = codec.encode({ at = row.retention_at, id = row.operation_id, through = before }) :: string
    local id = row.operation_id :: string
    local open = row.status == "pending" or row.status == "running"
    if open then
        local job_id = row.job_id :: string
        local statuses, read_err = jobs.get_job_statuses(job_id == "" and {} or { job_id })
        if read_err or not statuses then return nil, read_err end
        local status = statuses[job_id] :: string?
        if status == "pending" or status == "running" then return false, nil, next_after, true end
        local settle_err = operation_repo.settle_missing_outcome(db, board_id, id, job_id, status)
        if settle_err then return nil, settle_err end
    end
    if codec.int(row.eligible) ~= 1 then return false, nil, next_after, not open end
    local subject = (row.kind :: string) .. ":" .. id
    local _, perr = jobs.purge_slot({ namespace = "kickside.work", scope = board_id, key = subject })
    if perr then
        local details = perr:details() or {}
        if details.cleanup_pending then return false, nil, details.needs_continue and after or next_after end
        return nil, perr
    end
    local retirement_err = threads.retire(board_id, { subject })
    if retirement_err then return nil, retirement_err end
    local deleted, derr = operation_repo.delete_retirable(db, db:type(), board_id, id, before)
    return deleted, derr, next_after
end

return M
