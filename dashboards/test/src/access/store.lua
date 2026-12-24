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
    local err
    if creator then
        local _, e = db:execute([[
            INSERT INTO dash_pages (page_id, route, title, spec, revision, published, entry_id, author, created_by, creation_id)
            VALUES (?, ?, ?, '{}', 1, 1, ?, ?, ?, ?)
        ]], { page_id, route, "Page " .. page_id, entry_id, creator, creator, creation_id })
        err = e
    else
        local _, e = db:execute([[
            INSERT INTO dash_pages (page_id, route, title, spec, revision, published, entry_id)
            VALUES (?, ?, ?, '{}', 1, 1, ?)
        ]], { page_id, route, "Page " .. page_id, entry_id })
        err = e
    end
    db:release()
    if err then error("cannot store the page: " .. tostring(err)) end
    return creation_id
end

function M.drop(page_id)
    local db = sql.get("app:db")
    if not db then return end
    db:execute("DELETE FROM dash_pages WHERE page_id = ?", { page_id })
    db:release()
end

function M.exists(page_id)
    local db, derr = sql.get("app:db")
    if derr or not db then error("page table unavailable: " .. tostring(derr)) end
    local rows = db:query("SELECT page_id FROM dash_pages WHERE page_id = ?", { page_id })
    db:release()
    return rows ~= nil and #rows > 0
end

-- The stored row of a page: { created_by, creation_id } or nil.
function M.row(page_id)
    local db, derr = sql.get("app:db")
    if derr or not db then error("page table unavailable: " .. tostring(derr)) end
    local rows = db:query("SELECT page_id, created_by, creation_id, revision FROM dash_pages WHERE page_id = ?", { page_id })
    db:release()
    return rows and rows[1] or nil
end

-- A new page id that no earlier test used.
function M.new_id()
    return "t5_" .. uuid.v4():gsub("%-", ""):sub(1, 12)
end

return M
