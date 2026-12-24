-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Clients have permission to call the helpers, never to open their stores.
local logger = require("logger")
local funcs = require("funcs")
local database = require("database")
local access = require("access")

local M = { READ_BURST = 60, READ_RATE = 10 }
local PAGES = "kickside.dashboards:read_pages"
local LIMIT = "kickside.dashboards:read_limit"

local function call(id, request)
    local ok, result, err = pcall(function() return funcs.new():call(id, request) end)
    if ok and not err then return result end
end

-- The same select serves a cold cache and a failed cache call. Keep the spec
-- as JSON so each read decodes its own copy, including empty arrays.
function M.select_page(id)
    local db, err = database.get()
    if not db then return nil, err end
    local rows, qerr = db:query([[
        SELECT spec, revision, created_by, creation_id, created_at
        FROM dash_pages WHERE page_id = ? AND published = 1
    ]], { id })
    db:release()
    if qerr then return nil, qerr end
    local row = rows and rows[1]
    if row then
        return { spec = row.spec, revision = row.revision, row = access.page_snapshot(id, row) }
    end
end

function M.page(id)
    local result = call(PAGES, { id = id })
    if type(result) ~= "table" then return M.select_page(id) end
    if result.page then return result.page end
    local page, err = M.select_page(id)
    if page and result.generation then
        call(PAGES, { id = id, fill = page, generation = result.generation })
    end
    return page, err
end

-- Drops a cached page. true when the page is not cached afterwards (also when it was not cached). false when
-- the drop did not run: the caller lacks dashboards.page_drop, or the cache call failed. A failure is logged,
-- except with opts.quiet, for a caller that hands a failed drop on to the page service (remove.lua).
function M.drop(id, opts)
    local dropped = call(PAGES, { id = id, drop = true }) == true
    if not dropped and not (opts and opts.quiet) then
        logger:warn("dashboards: page cache drop failed", { page = id })
    end
    return dropped
end

function M.take(viewer, page, now)
    local result = call(LIMIT, { viewer = viewer, page = page, now = now })
    if type(result) == "table" then return result.refused end
end

return M
