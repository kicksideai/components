-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Deletes the finished workflows of polish. PolishStatus, RestorePolishRevision and a continuation read the state of a run
-- from its workflow, so the workflows of a run and its continuations stay as long as the stored row of the run does.
--
--   flows.expire(before)  -> the number of deleted workflows | nil, err   a workflow that cannot be deleted does not stop the rest
--
-- before: unix seconds. Workflows created earlier go, unless a stored row stands for their run. One call deletes at most LIMIT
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

-- The first run of each workflow. start.lua writes it into the metadata of a continuation; a first run has none.
local function first_runs(ids: { string }): (any, any)
    local db, err = sql.get(consts.APP_DB)
    if not db then return nil, err end
    local rows, read_err = sql.builder.select("dataflow_id", "metadata"):from("dataflows")
        :where("dataflow_id IN (" .. marks(ids) .. ")", table.unpack(ids)):run_with(db):query()
    db:release()
    if not rows then return nil, read_err end
    local first = {}
    for _, row in ipairs(rows) do
        local metadata: any = row.metadata
        if type(metadata) == "string" then
            local decoded = json.decode(metadata)
            metadata = decoded
        end
        first[row.dataflow_id] = type(metadata) == "table" and metadata.polish_first_run_id or row.dataflow_id
    end
    return first
end

-- The ids in a column of the stored rows.
local function stored(column: string, ids: { string }): (any, any)
    local db, err = database.get()
    if not db then return nil, err end
    local rows, read_err = db:query(("SELECT %s AS id FROM dash_polish_runs WHERE %s IN (%s)"):format(column, column, marks(ids)), ids)
    db:release()
    if not rows then return nil, read_err end
    local found = {}
    for _, row in ipairs(rows) do found[row.id] = true end
    return found
end

-- The workflows whose run has a stored row.
local function in_use(ids: { string }): (any, any)
    local first, first_err = first_runs(ids)
    if not first then return nil, first_err end
    local roots = {}
    for i, id in ipairs(ids) do roots[i] = first[id] or id end
    local by_first, by_first_err = stored("first_run_id", roots)
    if not by_first then return nil, by_first_err end
    local by_run, by_run_err = stored("run_id", ids)
    if not by_run then return nil, by_run_err end
    local keep = {}
    for i, id in ipairs(ids) do keep[id] = by_first[roots[i]] or by_run[id] end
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
