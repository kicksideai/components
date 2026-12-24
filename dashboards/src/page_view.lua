-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The props of a published page (data point contract section 4, RC1-06).
-- The HTTP handler (page_props.lua) calls props(); the tests call it in process, under the
-- security context of the caller. Owner: WP2 (RC1).
--
--   props(page_id) -> http_status, body
--
-- 404 not_found: no such page, or no stored page ("not available").
-- 403 denied: the page exists and the viewer may not view it ("access denied"). With a host access binding
-- (access-host) a refused viewer gets the 404 of a missing page.
-- 200 { state = "pending", reason }: the page is stored but its route is taken (RC1-12); no registry
-- entry exists. The viewer needs the right to view it, as for any page.
-- 500 page_broken: the page names a part that is no longer installed. error.missing names it for a viewer who may edit it.
-- A 200 body is the compiled props of dashboard-layout plus `author`, the id of the
-- actor that published the page (left out for a page stored before authors were kept).
local json = require("json")
local database = require("database")
local entries = require("entries")
local spec_lib = require("spec")
local compile = require("compile")
local access = require("access")

local M = {}

local function fail(status, code, message)
    return status, { error = { code = code, message = message } }
end

-- The answer for a viewer that access.can refused: 403 for the default binding, the answer of a missing
-- page for a host binding.
local function refused()
    if access.hides() then
        return fail(404, "not_found", "Unknown page")
    end
    return fail(403, "denied", "You may not view this page")
end

-- The stored row of a page, with its pending reason. A database that has no pending_reason column
-- yet (the column comes with the route-safety migration of WP4) gives the row with an empty reason.
local function load_row(id)
    local db, derr = database.get()
    if derr then
        return nil, "Database unavailable"
    end
    local rows, qerr = db:query(
        "SELECT spec, revision, author, published, pending_reason, build_id FROM dash_pages WHERE page_id = ?", { id })
    if qerr then
        rows, qerr = db:query("SELECT spec, revision, author, published FROM dash_pages WHERE page_id = ?", { id })
    end
    db:release()
    if qerr then
        return nil, "Cannot read the page"
    end
    return rows and rows[1] or false
end

function M.props(id)
    if not spec_lib.is_page_id(id) then
        return fail(404, "not_found", "Unknown page")
    end

    -- A host binding decides first. The lookups below answer differently for a page that exists and for one that
    -- does not (a 403 from the registry, a 500 from the database, the pending state), so a viewer that the
    -- host refuses must not reach them. A missing page is refused by the host check too.
    local hidden = access.hides()
    if hidden and not access.can("view", id) then
        return refused()
    end

    local entry_id = spec_lib.entry_id(id)
    local row, rerr = load_row(id)
    if row == nil then
        -- A caller that cannot open the database: refused when it may not read the registry either,
        -- "not available" when the page is not there.
        local found, lookup = entries.get(entry_id)
        if not found then
            if lookup == "denied" then
                return fail(403, "denied", "You may not view this page")
            end
            return fail(404, "not_found", "Unknown page")
        end
        return fail(500, "internal", rerr)
    end

    -- A staged page (RC2-03) belongs to a build that has not committed: it does not exist for anyone, whatever
    -- the viewer may see, and no entry lookup says otherwise.
    if row and row.build_id ~= nil and tonumber(row.published) == 0 then
        return fail(404, "not_found", "Unknown page")
    end

    -- A page whose route is taken waits as pending and has no registry entry. The viewer still needs
    -- the right to view it; the answer gives the state and the reason in place of the page.
    if row and type(row.pending_reason) == "string" and row.pending_reason ~= "" then
        if not hidden and not access.can("view", id) then
            return refused()
        end
        return 200, { state = "pending", reason = row.pending_reason }
    end

    -- A stored page without its registry entry (after a restart) is not served.
    local entry, lookup = entries.get(entry_id)
    if not entry then
        if lookup == "denied" then
            return fail(403, "denied", "You may not view this page")
        end
        return fail(404, "not_found", "Unknown page")
    end

    if not hidden and not access.can("view", id) then
        return refused()
    end

    if not row or row.published ~= 1 then
        return fail(404, "not_found", "Unknown page")
    end

    local spec, jerr = json.decode(row.spec)
    if jerr or type(spec) ~= "table" then
        return fail(500, "internal", "Stored page is unreadable")
    end

    local props, cerr = compile.compile(spec, id, row.revision)
    if not props then
        local status, body = fail(500, "page_broken", "The page names a declaration that is gone")
        -- Only a viewer who may edit the page gets the name of the missing part.
        if access.can("edit", id) then body.error.missing = (tostring(cerr):gsub(" is gone$", "")) end
        return status, body
    end
    if type(row.author) == "string" and row.author ~= "" then
        props.author = row.author
    end
    return 200, props
end

return M
