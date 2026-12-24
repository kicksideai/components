-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- History expires by the host's event window; the sweep keeps bounded catalog progress.
local sql = require("sql")
local time = require("time")
local clock = require("clock")
local persist_types = require("persist_types")
local types = require("types")
local rows = require("rows")
local M = {}
type Position = { catalog_after: string, deadline_ms: integer? }
M.Position = Position
local MOVEMENT = "kickside_pim_inventory_movement"
local RESERVATION = "kickside_pim_inventory_reservation"
local HISTORY = {
    { name = MOVEMENT, key = "movement_id", at = "published_at", filter = "published_at IS NOT NULL" },
    { name = RESERVATION, key = "reservation_id", at = "updated_at", filter = "state <> 'held'" },
}
local UNREFERENCED = " AND NOT EXISTS (SELECT 1 FROM " .. MOVEMENT .. " m WHERE m.catalog_id=r.catalog_id AND m.reservation_id=r.reservation_id)"

function M.position(db: persist_types.Executor): (Position?, error?)
    local found, err = db:query("SELECT catalog_after,deadline_ms FROM kickside_pim_inventory_retention WHERE owner_id='inventory'", {})
    if err then return nil, err end
    if not found[1] then return nil, errors.new({kind=errors.INTERNAL, retryable=false, message="inventory sweep position is missing", details={code="row_corrupt"}}) end
    local derr = rows.check(found[1], {"catalog_after"}, {})
    if derr then return nil, derr end
    return { catalog_after = found[1].catalog_after :: string, deadline_ms = tonumber(found[1].deadline_ms) :: integer? }, nil
end

function M.advance(db: persist_types.Executor, position: Position): error?
    local _, err = db:execute("UPDATE kickside_pim_inventory_retention SET catalog_after=$1,deadline_ms=$2 WHERE owner_id='inventory'",
        {position.catalog_after,position.deadline_ms or sql.NULL})
    return err
end

function M.catalogs(db: persist_types.Executor, after: string, limit: integer): ({ string }?, error?)
    local found, err = db:query("SELECT catalog_id FROM kickside_pim_inventory_attachment WHERE catalog_id>$1 ORDER BY catalog_id LIMIT $2", {after,limit})
    if err then return nil, err end
    local out: { string } = {}
    for _, row in ipairs(found) do
        local derr = rows.check(row, {"catalog_id"}, {})
        if derr then return nil, derr end
        out[#out+1] = row.catalog_id :: string
    end
    return out, nil
end

-- Publication keeps a reservation until every movement that refers to it is gone.
function M.prune(tx: persist_types.Executor, catalog_id: string, days: integer, limit: integer): ({ deleted: integer, more: boolean }?, error?)
    local cutoff = clock.ago(days)
    local deleted, more = 0, false
    for _, class in ipairs(HISTORY) do
        local eligible = class.filter .. " AND " .. class.at .. "<$2"
        if class.name == RESERVATION then eligible = eligible .. UNREFERENCED end
        if deleted < limit then
            local result, err = tx:execute("DELETE FROM " .. class.name .. " WHERE catalog_id=$1 AND " .. class.key ..
                " IN (SELECT " .. class.key .. " FROM " .. class.name .. " r WHERE catalog_id=$1 AND " .. eligible ..
                " ORDER BY " .. class.at .. "," .. class.key .. " LIMIT " .. (limit-deleted) .. ")", {catalog_id,cutoff})
            if err then return nil, err end
            deleted = deleted + result.rows_affected
        end
        local remaining, rerr = tx:query("SELECT 1 AS present FROM " .. class.name .. " r WHERE catalog_id=$1 AND " .. eligible .. " LIMIT 1", {catalog_id,cutoff})
        if rerr then return nil, rerr end
        more = more or #remaining > 0
    end
    return {deleted=deleted,more=more}, nil
end

-- Each row class seeks its first timestamp that is not eligible yet.
function M.deadline(db: persist_types.Executor, catalog_id: string, days: integer): (integer?, error?)
    local deadline: integer? = nil
    for _, class in ipairs(HISTORY) do
        local found, err = db:query("SELECT " .. class.at .. " AS at FROM " .. class.name ..
            " WHERE catalog_id=$1 AND " .. class.filter .. " AND " .. class.at .. ">=$2 ORDER BY " .. class.at .. " LIMIT 1", {catalog_id,clock.ago(days)})
        if err then return nil, err end
        if found[1] then
            local instant, ierr = time.parse(time.RFC3339, found[1].at :: string)
            if ierr then return nil, ierr end
            local next_ms = math.floor(instant:unix_nano()/1000000) + days*86400000 + 1000
            deadline = deadline and math.min(deadline,next_ms) or next_ms
        end
    end
    return deadline, nil
end
return M
