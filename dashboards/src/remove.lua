-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Removes a published page (contracts section 3, DELETE /api/v1/dashboards/pages/{id}).
-- Shared by the HTTP handler (unpublish.lua) and by callers that remove from Lua.
-- remove(id) returns { id, removed = true, entry_removed }, or nil plus { status, code, message }.
-- The caller needs the remove right on the page from the page access binding (access-host; the default
-- binding checks dashboards.publish). A host binding answers a refused caller as for a missing page.
--
-- remove(id, { cleanup = { creation_id } }) is for a host that removes the page of a record that it deleted. The
-- caller needs dashboards.cleanup on kickside.dashboards:pages, and the remove access check does not run. The
-- delete statement itself names creation_id, so a page that was removed and created again (a new creation_id)
-- stays. A page that is absent, or that has another creation_id, answers { id, removed = false }.
-- remove(id, { cleanup = { legacy = true } }) removes the row of a page made before migration 12, whose
-- creation_id is NULL. Every later creation has a creation_id, so it stays. The delete
-- also drops the queued publications of the page, so a publication that is queued in the same instant can lose
-- its intent. The publisher must repeat it.
--
-- The stored row goes first and the registry entry follows (RC1-12): the stored pages are the truth,
-- so the route of a removed page is free for another page as soon as the row is gone. The page
-- service then reconciles the registry, which removes the entry (under the module's own identity).
-- When that fails the page is still removed: entry_removed is false and the service's timer
-- removes the entry.
local security = require("security")
local access = require("access")
local database = require("database")
local logger = require("logger")
local spec_lib = require("spec")
local broker = require("broker")
local read_memory = require("read_memory")

local function after_delete(id)
    -- Invalidate even if registry repair fails. A caller without the drop right (a host's cleanup function)
    -- hands the drop to the page service, which does it as part of its reconciliation and logs a failure there.
    local request = {}
    if not read_memory.drop(id, { quiet = true }) then request.removed_page = id end
    local answer, err = broker.call("reconcile", request)
    -- The page service drops a handed-on page before its pass, so a refused pass still dropped it. When the
    -- request did not reach the service or got no answer, nobody may have dropped the page: it can stay cached
    -- for up to 5 s.
    local undelivered = err and (err.code == "unavailable" or err.code == "denied" or err.code == "timeout")
    if undelivered and request.removed_page then
        logger:warn("dashboards: page cache drop failed", { page = id, error = err.message })
    end
    return answer, err
end

-- Deletes the stored page that matches and its polish runs, or nothing. One transaction, because a page that comes back
-- under the same id must not find the runs of the old one. A run with a page in the server browser keeps its row until this
-- page is closed (polish/browsers.lua). Returns the number of deleted pages, or nil and the error.
local function delete_page(db, id, condition, params)
    local tx, terr = db:begin()
    if terr or not tx then return nil, terr or "cannot start a transaction" end
    local count, _
    local res, err = tx:execute("DELETE FROM dash_pages WHERE page_id = ? AND published = 1" .. condition, { id, table.unpack(params or {}) })
    if not err then
        count = res and res.rows_affected or 0
        if count > 0 then _, err = tx:execute("DELETE FROM dash_polish_runs WHERE page_id = ? AND lease_id IS NULL", { id }) end
    end
    if not err then _, err = tx:commit() end
    if err then
        tx:rollback()
        return nil, err
    end
    return count
end

local function fail(status, code, message)
    return nil, { status = status, code = code, message = message }
end

-- remove(id, opts): opts.revision limits the removal to the publication with that revision (the agent
-- build removes only the pages it created). A page that has another revision is left alone and the
-- answer is { id, removed = false, skipped = true }. Under a host binding a call with no revision is bound to
-- the revision that the access check read, so an edit or a replacement in between also answers skipped.
local function remove(id, opts)
    local revision = type(opts) == "table" and opts.revision or nil
    local cleanup = type(opts) == "table" and opts.cleanup or nil
    if cleanup ~= nil then
        if not security.can("dashboards.cleanup", "kickside.dashboards:pages") then
            return fail(403, "denied", "You may not clean up dashboard pages")
        end
        -- Exactly one of the two: a creation_id, or legacy = true for a page without one.
        local by_creation = type(cleanup) == "table" and type(cleanup.creation_id) == "string" and cleanup.creation_id ~= ""
            and cleanup.legacy == nil
        local legacy = type(cleanup) == "table" and cleanup.legacy == true and cleanup.creation_id == nil
        if not by_creation and not legacy then
            return fail(400, "bad_request", "cleanup needs the creation_id of the page, or legacy = true for a page without one")
        end
        if not spec_lib.is_page_id(id) then
            return { id = id, removed = false }
        end
        local cdb, cderr = database.get()
        if cderr then
            return fail(500, "internal", "Database unavailable")
        end
        local count, xerr
        if legacy then
            count, xerr = delete_page(cdb, id, " AND creation_id IS NULL")
        else
            count, xerr = delete_page(cdb, id, " AND creation_id = ?", { cleanup.creation_id })
        end
        if xerr then
            cdb:release()
            logger:warn("dashboards: page row not removed by cleanup", { page = id, error = tostring(xerr) })
            return fail(500, "internal", "Cannot remove the stored page")
        end
        if count == 0 then
            cdb:release()
            return { id = id, removed = false }
        end
        -- A publication of this page that is still waiting for the service must not bring it back.
        cdb:execute("DELETE FROM dash_page_intents WHERE page_id = ?", { id })
        cdb:release()
        local _, cserr = after_delete(id)
        if cserr then
            logger:warn("dashboards: page entry not removed, the timer removes it", { page = id, error = cserr.message })
            return { id = id, removed = true, entry_removed = false }
        end
        logger:info("dashboards: page removed by cleanup", { page = id })
        return { id = id, removed = true, entry_removed = true }
    end
    -- Under a host binding the delete is bound to the revision that the access check saw, so a page that was
    -- edited or replaced after the check is left alone. The snapshot is read before the check on purpose: a
    -- change between the two reads then only makes the delete skip. A call that names a revision keeps it.
    local hides = access.hides()
    local seen
    if hides and revision == nil then
        seen = access.snapshot(id)
    end
    if not access.can("remove", id) then
        if hides then
            return fail(404, "not_found", "Unknown page")
        end
        return fail(403, "denied", "You may not remove dashboard pages")
    end
    if not spec_lib.is_page_id(id) then
        return fail(404, "not_found", "Unknown page")
    end
    if hides and revision == nil then
        if not seen then return fail(404, "not_found", "Unknown page") end
        revision = seen.revision
    end

    local db, derr = database.get()
    if derr then
        return fail(500, "internal", "Database unavailable")
    end
    local rows, qerr = db:query("SELECT page_id, revision FROM dash_pages WHERE page_id = ? AND published = 1", { id })
    if qerr then
        db:release()
        return fail(500, "internal", "Cannot read the page")
    end
    if not rows or not rows[1] then
        db:release()
        return fail(404, "not_found", "Unknown page")
    end

    -- Row first. The publish counter (dash_page_revisions) stays, so a page that is published
    -- again never repeats a revision.
    if revision ~= nil and tonumber(rows[1].revision) ~= revision then
        db:release()
        return { id = id, removed = false, skipped = true }
    end
    local xerr
    if revision ~= nil then
        -- The revision is part of the delete itself, so a republication in between is never removed. A
        -- removal that is bound to a revision leaves the queued publications alone: the one that made this
        -- revision is consumed already, and any other belongs to another publisher.
        local count, derr = delete_page(db, id, " AND revision = ?", { revision })
        xerr = derr
        if count == 0 then
            db:release()
            return { id = id, removed = false, skipped = true }
        end
    else
        local _, derr = delete_page(db, id, "")
        xerr = derr
        -- A publication of this page that is still waiting for the service must not bring it back.
        if not xerr then db:execute("DELETE FROM dash_page_intents WHERE page_id = ?", { id }) end
    end
    db:release()
    if xerr then
        logger:warn("dashboards: page row not removed", { page = id, error = tostring(xerr) })
        return fail(500, "internal", "Cannot remove the stored page")
    end

    local _, serr = after_delete(id)
    if serr then
        logger:warn("dashboards: page entry not removed, the timer removes it", { page = id, error = serr.message })
        return { id = id, removed = true, entry_removed = false }
    end
    logger:info("dashboards: page removed", { page = id })
    return { id = id, removed = true, entry_removed = true }
end

return { remove = remove }
