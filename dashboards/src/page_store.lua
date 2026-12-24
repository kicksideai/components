-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reads a stored page for the engine's own callers, such as the agent tools (interfaces.md sections c
-- and d). It checks no right: the caller decides who may see the page (the view right on page:<entry id>).
--
--   page_store.get(page_id)
--       -> { page_id, title, route, spec (a table), revision, author, created_by, creation_id, created_at, published_at, pending_reason } | nil, err
--          A staged page (published = 0) and a missing page both give nil, { code = "not_found" }.
--   page_store.find_by_title(title)
--       -> a list of { page_id, title, route, revision, created_by? } whose title equals the text without regard to case
--          (the ASCII fold of database.fold), ordered by page id
local json = require("json")
local database = require("database")
local spec_lib = require("spec")

local M = {}

local function fail(code, message)
    return nil, { code = code, message = message }
end

function M.get(page_id)
    if not spec_lib.is_page_id(page_id) then
        return fail("not_found", "Unknown page")
    end
    local db, derr = database.get()
    if derr then
        return fail("internal", "Database unavailable")
    end
    local rows, qerr = db:query([[
        SELECT page_id, title, route, spec, revision, author, created_by, creation_id, created_at, published_at, pending_reason
        FROM dash_pages WHERE page_id = ? AND published = 1
    ]], { page_id })
    db:release()
    if qerr then
        return fail("internal", "Cannot read the page")
    end
    local row = rows and rows[1]
    if not row then
        return fail("not_found", "Unknown page")
    end
    local spec, jerr = json.decode(row.spec)
    if jerr or type(spec) ~= "table" then
        return fail("internal", "Stored page is unreadable")
    end
    local pending = type(row.pending_reason) == "string" and row.pending_reason ~= "" and row.pending_reason or nil
    return {
        page_id = row.page_id,
        title = row.title,
        route = row.route,
        spec = spec,
        revision = tonumber(row.revision) or 0,
        author = type(row.author) == "string" and row.author ~= "" and row.author or nil,
        created_by = type(row.created_by) == "string" and row.created_by ~= "" and row.created_by or nil,
        creation_id = type(row.creation_id) == "string" and row.creation_id ~= "" and row.creation_id or nil,
        created_at = row.created_at,
        published_at = row.published_at,
        pending_reason = pending,
    }
end

function M.find_by_title(title)
    if type(title) ~= "string" then
        return {}
    end
    local db, derr = database.get()
    if derr then
        return nil, { code = "internal", message = "Database unavailable" }
    end
    local rows, qerr = db:query("SELECT page_id, title, route, revision, created_by FROM dash_pages WHERE published = 1 ORDER BY page_id")
    db:release()
    if qerr then
        return nil, { code = "internal", message = "Cannot read the pages" }
    end
    -- The comparison of the build: outer spaces, each run of spaces as one, and the case of A to Z.
    local function key(text)
        return database.fold((tostring(text):gsub("%s+", " "):gsub("^ ", ""):gsub(" $", "")))
    end
    local wanted = key(title)
    local found = {}
    for _, row in ipairs(rows or {}) do
        if key(row.title) == wanted then
            table.insert(found, {
                page_id = row.page_id, title = row.title, route = row.route, revision = tonumber(row.revision) or 0,
                created_by = type(row.created_by) == "string" and row.created_by ~= "" and row.created_by or nil,
            })
        end
    end
    return found
end

return M
