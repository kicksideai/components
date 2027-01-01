-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Deletes the finished workflows of polish. PolishStatus, RestorePolishRevision and a continuation read the state of a run
-- from its workflow, so a workflow stays as long as the stored rows of polish do.
--
--   flows.expire(before)  -> the number of deleted workflows | nil, err   a workflow that cannot be deleted does not stop the rest
--
-- before: unix seconds. Workflows created earlier go, unless a stored row still names them. One call deletes at most LIMIT
-- workflows, oldest first; the next cleanup goes on with the rest.
local client = require("df_client")
local database = require("database")

local M = {}

local ENDED = "kickside.dashboards.agent:polish_ended"
local PAGE = 100
M.LIMIT = 500

-- Dataflow gives a workflow a UUIDv7: its first 48 bits are the creation time in milliseconds, and a page is in this order.
local function created_at(id: string): number
    return (tonumber(id:sub(1, 8) .. id:sub(10, 13), 16) or 0) / 1000
end

-- The ids that a stored row of polish names.
local function named(ids: { string }): (any, any)
    local db, err = database.get()
    if not db then return nil, err end
    local marks = {}
    for i = 1, #ids do marks[i] = "?" end
    local list = table.concat(marks, ", ")
    local found = {}
    for _, column in ipairs({ "run_id", "first_run_id" }) do
        local rows, read_err = db:query(("SELECT %s AS id FROM dash_polish_runs WHERE %s IN (%s)"):format(column, column, list), ids)
        if not rows then
            db:release()
            return nil, read_err
        end
        for _, row in ipairs(rows) do found[row.id] = true end
    end
    db:release()
    return found
end

function M.expire(before: number): (number?, any)
    local c, client_err = client.new()
    if not c then return nil, client_err end
    local deleted, after = 0, nil
    local failure
    while deleted < M.LIMIT do
        local page, page_err = c:list_finished(ENDED, after, PAGE)
        if not page then return nil, page_err end
        local ids = {}
        for _, row in ipairs(page) do
            if created_at(row.dataflow_id) >= before then break end
            ids[#ids + 1] = row.dataflow_id
        end
        if #ids == 0 then break end
        local keep, read_err = named(ids)
        if not keep then return nil, read_err end
        for _, id in ipairs(ids) do
            if not keep[id] then
                local _, delete_err = c:delete_finished(id, ENDED)
                if delete_err then failure = failure or delete_err else deleted = deleted + 1 end
            end
        end
        if #ids < PAGE then break end
        after = ids[#ids]
    end
    if failure then return nil, failure end
    return deleted
end

return M
