-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Rows of the page table for the suites that need a stored page: the real hook, the share endpoint and the
-- teardown read the stored creator and creation id, as the core does.
local sql = require("sql")
local uuid = require("uuid")

local M = {}

-- Inserts a published row. creator and creation_id may be nil (a page made before the access contract).
-- Returns the creation id that was stored (nil for a legacy row).
function M.insert(page_id, creator, creation_id)
    local db, derr = sql.get("app:db")
    if derr or not db then error("page table unavailable: " .. tostring(derr)) end
    local route = "/t5/" .. page_id .. uuid.v4():sub(1, 4)
    local entry_id = "kickside.dashboards.pages:" .. page_id
    local query
    if creator then
        query = sql.builder.insert("dash_pages")
            :columns("page_id", "route", "title", "spec", "revision", "published", "entry_id", "author", "created_by", "creation_id")
            :values(page_id, route, "Page " .. page_id, "{}", 1, 1, entry_id, creator, creator, creation_id)
    else
        query = sql.builder.insert("dash_pages")
            :columns("page_id", "route", "title", "spec", "revision", "published", "entry_id")
            :values(page_id, route, "Page " .. page_id, "{}", 1, 1, entry_id)
    end
    local _, err = query:run_with(db):exec()
    db:release()
    if err then error("cannot store the page: " .. tostring(err)) end
    return creation_id
end

function M.drop(page_id)
    local db = sql.get("app:db")
    if not db then return end
    sql.builder.delete("dash_pages"):where(sql.builder.eq({ page_id = page_id })):run_with(db):exec()
    db:release()
end

function M.exists(page_id)
    local db, derr = sql.get("app:db")
    if derr or not db then error("page table unavailable: " .. tostring(derr)) end
    local rows = sql.builder.select("page_id"):from("dash_pages"):where(sql.builder.eq({ page_id = page_id })):run_with(db):query()
    db:release()
    return rows ~= nil and #rows > 0
end

-- The stored row of a page: { created_by, creation_id } or nil.
function M.row(page_id)
    local db, derr = sql.get("app:db")
    if derr or not db then error("page table unavailable: " .. tostring(derr)) end
    local rows = sql.builder.select("page_id", "created_by", "creation_id", "revision")
        :from("dash_pages")
        :where(sql.builder.eq({ page_id = page_id }))
        :run_with(db):query()
    db:release()
    return rows and rows[1] or nil
end

-- A new page id that no earlier test used.
function M.new_id()
    return "t5_" .. uuid.v4():gsub("%-", ""):sub(1, 12)
end

return M
