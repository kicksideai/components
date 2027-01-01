-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Deletes the finished workflows of polish. PolishStatus, RestorePolishRevision and a continuation read the state of a run
-- from its workflow, so a workflow stays as long as the stored rows of polish do.
--
--   flows.expire(before)  -> the number of deleted workflows | nil, err   a workflow that cannot be deleted does not stop the rest
--
-- before: unix seconds. Workflows created earlier go, unless a stored row names them or a run that continues them. One call deletes at most LIMIT
-- workflows, oldest first; the next cleanup goes on with the rest.
local sql = require("sql")
local json = require("json")
local client = require("df_client")
local consts = require("consts")
local database = require("database")

local M = {}

local ENDED = "kickside.dashboards.agent:polish_ended"
local PAGE = 100
M.LIMIT = 500

-- Dataflow gives a workflow a UUIDv7: its first 48 bits are the creation time in milliseconds, and a page is in this order.
local function created_at(id: string): number
    return (tonumber(id:sub(1, 8) .. id:sub(10, 13), 16) or 0) / 1000
end

local function marks(ids: { string }): string
    local out = {}
    for i = 1, #ids do out[i] = "?" end
    return table.concat(out, ", ")
end

-- The ids that a stored row of polish names.
local function named(ids: { string }): (any, any)
    local db, err = database.get()
    if not db then return nil, err end
    local list = marks(ids)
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

-- The run that continues each of these runs.
local function continued(ids: { string }): (any, any)
    local db, err = sql.get(consts.APP_DB)
    if not db then return nil, err end
    local rows, read_err = sql.builder.select("dataflow_id", "metadata"):from("dataflows")
        :where("dataflow_id IN (" .. marks(ids) .. ")", table.unpack(ids)):run_with(db):query()
    db:release()
    if not rows then return nil, read_err end
    local next_run = {}
    for _, row in ipairs(rows) do
        local metadata: any = row.metadata
        if type(metadata) == "string" then
            local decoded = json.decode(metadata)
            metadata = decoded
        end
        local decision = type(metadata) == "table" and metadata.polish_continuation or nil
        next_run[row.dataflow_id] = type(decision) == "table" and decision.run_id or nil
    end
    return next_run
end

-- The ids that a stored row names, directly or through the runs that continue them.
local function in_use(ids: { string }): (any, any)
    local keep, at = {}, {}
    for _, id in ipairs(ids) do at[id] = id end
    while next(at) do
        local current, seen = {}, {}
        for _, id in pairs(at) do
            if not seen[id] then
                seen[id] = true
                current[#current + 1] = id
            end
        end
        local found, err = named(current)
        if not found then return nil, err end
        local next_run, link_err = continued(current)
        if not next_run then return nil, link_err end
        local ahead = {}
        for id, run_id in pairs(at) do
            if found[run_id] then keep[id] = true else ahead[id] = next_run[run_id] end
        end
        at = ahead
    end
    return keep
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
        local keep, read_err = in_use(ids)
        if not keep then return nil, read_err end
        for _, id in ipairs(ids) do
            if deleted == M.LIMIT then break end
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
