-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reconcile (RC1-12): makes the registry match the stored pages, and applies a publication.
--
-- The database is the only input of the page service. The stored rows of dash_pages are the truth;
-- their view.page entries are a copy that the registry loses at every restart. A reconcile pass
--   * creates the entry of a page that has none,
--   * updates an entry that differs from the page,
--   * removes an entry the module owns (marked managed_by) whose page is gone,
--   * and gives a page whose route another view.page entry holds the state "pending": no entry,
--     and dash_pages.pending_reason says why. The next pass tries again.
-- It never writes a route that overlaps another entry, never touches an entry it does not own,
-- and puts all changes of a pass into one changeset of one registry snapshot. When the registry
-- changed after the snapshot, the pass reads again and plans again.
--
-- A publication (apply_intent) is the same: the engine stored an intent row (the validated spec and a
-- single-use token) as the user who may publish, and the service applies exactly that row after it
-- checked the route against the same snapshot. A message names a page and a token, nothing else.
--
-- This library runs inside the page service (restore.lua), which holds the service identity.
-- plan() is a pure function of its input, so the cases are tested without a registry.
local json = require("json")
local logger = require("logger")
local sql = require("sql")
local database = require("database")
local read_memory = require("read_memory")
local clock = require("clock")
local time = require("time")
local uuid = require("uuid")
local hooks = require("hooks")
local routes = require("routes")
local generator = require("generator")
local spec_lib = require("spec")
local publish_keys = require("publish_keys")
local staging = require("staging")
local dataflow_repo = require("dataflow_repo")

local M = {}

-- The columns that reconcile and publication read, and the table of intents: what the migrations
-- of the module give.
local PAGE_COLUMNS = {
    "page_id", "route", "spec", "revision", "published", "entry_id",
    "author", "published_at", "tile_versions", "pending_reason",
}
local INTENT_COLUMNS = {
    "token", "page_id", "spec", "author", "published_at", "tile_versions", "created_at",
}
-- What the migrations 09 and 10 of RC2 add: the staging columns of the pages and the fields of an intent.
local RC2_PAGE_COLUMNS = { "build_id", "staged_at", "staged_extra" }
local RC2_INTENT_COLUMNS = {
    "base_revision", "idem_viewer", "idem_key", "extra", "build_id",
}
-- The tables that the page service writes besides the pages: the key table and the build records.
local TABLES = { "dash_publish_keys", "dash_builds" }

-- An intent that is not applied within this time is dead: its token no longer works.
M.INTENT_TTL = 120

-- Opens the database. The page service started by the module uses the module's database; a test
-- can point a service of its own at another one (use_database).
local opener = function() return database.get() end

function M.use_database(id)
    opener = function() return database.open(id) end
end

-- Returns a handle, or nil, err.
function M.open()
    local db, err = opener()
    if not db then
        return nil, err or "database unavailable"
    end
    return db
end

local columns_of = database.columns

-- True when the tables and columns that reconcile and publication use all exist, that is when the
-- migrations of the module have run. db is an open handle. Returns true or false, and the missing
-- piece as text.
function M.schema_ready(db)
    local pages, err = columns_of(db, "dash_pages")
    if not pages then
        return false, tostring(err)
    end
    for _, name in ipairs(PAGE_COLUMNS) do
        if not pages[name] then
            return false, "dash_pages." .. name
        end
    end
    local counter = columns_of(db, "dash_page_revisions")
    if not counter or not counter.revision then
        return false, "dash_page_revisions"
    end
    local intents = columns_of(db, "dash_page_intents")
    for _, name in ipairs(INTENT_COLUMNS) do
        if not intents or not intents[name] then
            return false, "dash_page_intents." .. name
        end
    end
    for _, name in ipairs(RC2_PAGE_COLUMNS) do
        if not pages[name] then
            return false, "dash_pages." .. name
        end
    end
    if not pages.created_by then
        return false, "dash_pages.created_by"
    end
    if not pages.creation_id then
        return false, "dash_pages.creation_id"
    end
    for _, name in ipairs(RC2_INTENT_COLUMNS) do
        if not intents or not intents[name] then
            return false, "dash_page_intents." .. name
        end
    end
    for _, name in ipairs(TABLES) do
        local have = columns_of(db, name)
        if not have or next(have) == nil then
            return false, name
        end
    end
    return true
end

-- ── the plan ──────────────────────────────────────────────────────────

local function reason_for(route, holder)
    return "route '" .. route .. "' is used by " .. holder
end

local function owned_route(entry)
    local meta = entry and entry.meta
    if not meta then
        return nil
    end
    if type(meta.route) == "string" then
        return meta.route
    end
    local mount = routes.claim(entry)
    if type(mount) == "string" then
        local suffix = routes.MOUNT_SUFFIX
        return mount:sub(-#suffix) == suffix and mount:sub(1, -#suffix - 1) or mount
    end
    return nil
end

-- input:
--   rows      { { page_id, spec (JSON text), published_at, pending_reason }, ... } published pages
--   owned     { [page_id] = entry } entries the module owns
--   taken     { [page_id] = true }  entry ids of pages that another module's entry holds
--   foreign   { { id, mount }, ... } view.page entries the module does not own
-- Returns { ops, pending, counts }:
--   ops      the generator changes, deletes first
--   pending  { [page_id] = reason } for pages that cannot be repaired or mounted
--   counts   { created, updated, removed, unchanged, pending, unreadable }
-- An entry of a page whose row cannot be read stays where it is, and its route stays taken. A page
-- whose row cannot be read and that has no entry is pending, with the reason.
function M.plan(input)
    local owned = input.owned or {}
    local taken = input.taken or {}

    local desired = {}
    local unreadable = {}
    local pending = {}
    local counts = { created = 0, updated = 0, removed = 0, unchanged = 0, pending = 0, unreadable = 0 }

    for _, row in ipairs(input.rows or {}) do
        local pid = row.page_id
        local spec, jerr = json.decode(row.spec)
        local why
        if jerr or type(spec) ~= "table" then
            why = "its spec is not a JSON object"
        elseif type(spec.route) ~= "string" then
            why = "its spec has no route"
        elseif type(spec.id) ~= "string" or spec.id ~= pid then
            why = "the id in its spec does not match the page id"
        end
        if why then
            unreadable[pid] = why
            counts.unreadable = counts.unreadable + 1
            logger:warn("dashboards: reconcile: unreadable spec", { page = pid, reason = why })
        else
            local valid, verr = routes.validate_route(spec.route)
            if not valid then
                pending[pid] = "route '" .. spec.route .. "' is not allowed: " .. verr.message
            elseif taken[pid] then
                pending[pid] = "the entry id of the page is used by another module"
            else
                local entry = generator.build_entry(spec)
                local current = owned[pid]
                table.insert(desired, {
                    page_id = pid,
                    route = spec.route,
                    entry = entry,
                    published_at = row.published_at or "~",
                    -- An entry that already holds the route keeps it against a newcomer.
                    rank = (owned_route(current) == spec.route) and 0 or 1,
                })
            end
        end
    end

    table.sort(desired, function(a, b)
        if a.rank ~= b.rank then
            return a.rank < b.rank
        end
        if a.published_at ~= b.published_at then
            return a.published_at < b.published_at
        end
        return a.page_id < b.page_id
    end)

    -- Keep foreign claims and the routes of kept entries that already have a mount.
    -- With Web Host routes off, kept entries still reserve their stored dashboard routes.
    local routes_enabled = routes.page_routes_enabled()
    local obstacles = {}
    for _, f in ipairs(input.foreign or {}) do
        table.insert(obstacles, { mount = f.mount, holder = "the page '" .. tostring(f.id) .. "'" })
    end
    for pid in pairs(unreadable) do
        local entry = owned[pid]
        local claim = entry and (entry.meta.mountRoute or (not routes_enabled and routes.claim(entry)))
        if type(claim) == "string" then
            table.insert(obstacles, { mount = claim, holder = "the page '" .. pid .. "'" })
        end
    end

    local function collision(route)
        for _, obstacle in ipairs(obstacles) do
            if routes.overlap(route, obstacle.mount) then
                return obstacle
            end
        end
    end

    local accepted = {}
    for _, d in ipairs(desired) do
        local collider = collision(d.route)
        if collider then
            pending[d.page_id] = reason_for(d.route, collider.holder)
        else
            accepted[d.page_id] = d
            table.insert(obstacles, { mount = routes.mount_route(d.route), holder = "the page '" .. d.page_id .. "'" })
        end
    end

    -- A page that cannot be read and has no entry cannot be served and cannot be repaired from its row.
    -- It is marked pending with the reason, so that nobody sees a published page that is silently missing.
    -- (A page that has an entry keeps it, as above.)
    for pid, why in pairs(unreadable) do
        if not owned[pid] and not taken[pid] then
            pending[pid] = "the stored page cannot be read: " .. why
        end
    end

    local ops = {}
    -- Deletes first: an entry that gives way, an orphan, or the entry of a pending page.
    local owned_ids = {}
    for pid in pairs(owned) do
        table.insert(owned_ids, pid)
    end
    table.sort(owned_ids)
    for _, pid in ipairs(owned_ids) do
        if not accepted[pid] and not unreadable[pid] then
            table.insert(ops, { kind = "delete", id = owned[pid].id })
            counts.removed = counts.removed + 1
        end
    end
    for _, d in ipairs(desired) do
        if accepted[d.page_id] then
            local current = owned[d.page_id]
            if not current then
                table.insert(ops, { kind = "put", entry = d.entry })
                counts.created = counts.created + 1
            elseif not generator.same(current, d.entry) then
                table.insert(ops, { kind = "put", entry = d.entry })
                counts.updated = counts.updated + 1
            else
                counts.unchanged = counts.unchanged + 1
            end
        end
    end
    -- A kept entry of an unreadable page follows the page_routes setting (generator.with_route_mode).
    local kept_ids = {}
    for pid in pairs(unreadable) do
        if owned[pid] and owned_route(owned[pid]) then
            table.insert(kept_ids, pid)
        end
    end
    table.sort(kept_ids)
    for _, pid in ipairs(kept_ids) do
        local current = owned[pid]
        local route = owned_route(current)
        local collider
        if routes_enabled and current.meta.mountRoute == nil then
            collider = collision(route)
            if collider then
                pending[pid] = reason_for(route, collider.holder)
            else
                table.insert(obstacles, { mount = routes.mount_route(route), holder = "the page '" .. pid .. "'" })
            end
        end
        local adjusted = generator.with_route_mode(current, route, collider == nil)
        if not generator.same(current, adjusted) then
            table.insert(ops, { kind = "put", entry = adjusted })
            counts.updated = counts.updated + 1
        end
    end
    for _ in pairs(pending) do
        counts.pending = counts.pending + 1
    end

    return { ops = ops, pending = pending, counts = counts }
end

-- ── reading the world ─────────────────────────────────────────────────

-- The view.page entries of a snapshot, split into the ones the module owns, the ones it does not,
-- and the page ids whose entry id another module holds. Returns nil, text on failure.
local function read_world(snap)
    local pages, err = snap:find({ ["meta.type"] = "view.page" })
    if err then
        return nil, "cannot read the registry"
    end
    local owned, foreign, taken = {}, {}, {}
    for _, e in ipairs(pages or {}) do
        if generator.owned(e) then
            owned[generator.page_id_of(e.id)] = e
        else
            local pid = generator.page_id_of(e.id)
            if pid then
                taken[pid] = true
            end
            local mount = routes.claim(e)
            if type(mount) == "string" then
                table.insert(foreign, { id = e.id, mount = mount })
            end
        end
    end
    return { owned = owned, foreign = foreign, taken = taken }
end

local function read_rows(db)
    local rows, err = db:query(
        "SELECT page_id, route, spec, published_at, pending_reason FROM dash_pages WHERE published = 1 ORDER BY page_id")
    if err then
        return nil, tostring(err)
    end
    return rows or {}
end

local function write_pending(rows, pending)
    local changed = {}
    for _, row in ipairs(rows) do
        local want = pending[row.page_id]
        local have = type(row.pending_reason) == "string" and row.pending_reason ~= "" and row.pending_reason or nil
        if want ~= have then
            table.insert(changed, { page_id = row.page_id, reason = want })
        end
    end
    if #changed == 0 then
        return true
    end
    local db, derr = M.open()
    if not db then
        return nil, tostring(derr)
    end
    for _, c in ipairs(changed) do
        local _, xerr = db:execute("UPDATE dash_pages SET pending_reason = ? WHERE page_id = ?", { c.reason or sql.as.null(), c.page_id })
        if xerr then
            db:release()
            return nil, tostring(xerr)
        end
    end
    db:release()
    return true
end

-- Removes the intents that were never applied, and returns how many went.
local function purge_intents(db)
    local _, err = db:execute("DELETE FROM dash_page_intents WHERE created_at < ?", { clock.now() - M.INTENT_TTL })
    if err then
        logger:warn("dashboards: old intents not removed", { error = tostring(err) })
    end
end

-- Removes what a stopped or slow publication left behind: the staged pages of builds that did not commit
-- (those from before the start of the server on the first pass after it, the old ones on any other pass; a committed build record
-- stays), and the idempotency keys that are past their window or dead. A failure is logged and does not
-- stop the pass.
local function sweep(db, opts)
    local now = clock.now()
    local swept, serr = staging.sweep(db, now, opts)
    if not swept then
        logger:warn("dashboards: staged pages not swept", { error = tostring(serr) })
    elseif swept.pages > 0 or swept.builds > 0 then
        logger:info("dashboards: staged pages removed", { pages = swept.pages, builds = swept.builds })
    end
    local _, kerr = publish_keys.sweep(db, now)
    if kerr then
        logger:warn("dashboards: old publish keys not removed", { error = tostring(kerr) })
    end
end

-- One pass. opts.startup is true for the first pass after the service starts. Returns the plan's counts,
-- or nil, err, and the counts when the plan was made but not applied.
function M.run(opts)
    local db, derr = M.open()
    if not db then
        return nil, "database unavailable: " .. tostring(derr)
    end
    local ready, missing = M.schema_ready(db)
    if not ready then
        db:release()
        return nil, "migrations have not run: " .. tostring(missing)
    end
    purge_intents(db)
    sweep(db, opts)
    local rows, qerr = read_rows(db)
    db:release()
    if not rows then
        return nil, "cannot read the pages: " .. tostring(qerr)
    end

    -- The pass reads the registry, plans and applies on one snapshot; a conflict repeats all three.
    local plan
    local _, aerr = generator.transact(function(snap)
        local world, werr = read_world(snap)
        if not world then
            return nil, { code = "internal", message = werr }
        end
        plan = M.plan({ rows = rows, owned = world.owned, taken = world.taken, foreign = world.foreign })
        return plan.ops, true
    end)
    if not plan or aerr then
        logger:warn("dashboards: reconcile: registry write failed", { error = tostring(aerr.message) })
        return nil, "registry write failed: " .. tostring(aerr.message)
    end

    local _, perr = write_pending(rows, plan.pending)
    if perr then
        logger:warn("dashboards: reconcile: pending state not stored", { error = tostring(perr) })
        return nil, "cannot store the pending state: " .. tostring(perr), plan.counts
    end

    local c = plan.counts
    if c.created + c.updated + c.removed + c.pending > 0 then
        logger:info("dashboards: reconciled", {
            created = c.created, updated = c.updated, removed = c.removed,
            unchanged = c.unchanged, pending = c.pending,
        })
    end
    return c
end

-- ── a publication ─────────────────────────────────────────────────────

-- fields: more members of the refusal, such as current_revision.
local function fail(code, message, fields)
    local err = { code = code, message = message }
    for k, v in pairs(fields or {}) do
        err[k] = v
    end
    return nil, err
end

local function consume(db, token)
    local _, err = db:execute("DELETE FROM dash_page_intents WHERE token = ?", { token })
    if err then
        logger:warn("dashboards: intent not removed", { error = tostring(err) })
    end
end

-- Writes the entry of a page that is being published, on one registry snapshot, after the route
-- check against the registry and the stored pages. Entries of the module that have no stored page do
-- not block: they leave in the same change. others: { { page_id, route }, ... } the other stored pages.
-- dry: run every check and write nothing (a staged page is checked, and gets its entry at the commit).
-- Returns entry_id, or nil, { code, message }.
local function place(spec, others, dry)
    local has_row = {}
    for _, row in ipairs(others) do
        has_row[row.page_id] = true
    end
    local entry = generator.build_entry(spec)
    return generator.transact(function(snap)
        local world, werr = read_world(snap)
        if not world then
            return nil, { code = "internal", message = werr }
        end
        if world.taken[spec.id] then
            return nil, { code = "duplicate_route", message = "the entry id of this page is used by another module" }
        end
        for _, f in ipairs(world.foreign) do
            if routes.overlap(spec.route, f.mount) then
                return nil, { code = "duplicate_route", message = "route '" .. spec.route .. "' collides with an existing page" }
            end
        end
        for pid, e in pairs(world.owned) do
            local claim = routes.claim(e)
            if pid ~= spec.id and has_row[pid] and type(claim) == "string" and routes.overlap(spec.route, claim) then
                return nil, { code = "duplicate_route", message = "route '" .. spec.route .. "' collides with an existing page" }
            end
        end
        for _, row in ipairs(others) do
            if routes.overlap(spec.route, row.route) then
                return nil, { code = "duplicate_route", message = "route '" .. spec.route .. "' is used by another stored page" }
            end
        end
        local ops = {}
        if dry then
            return ops, entry.id
        end
        for pid, e in pairs(world.owned) do
            if pid ~= spec.id and not has_row[pid] then
                table.insert(ops, { kind = "delete", id = e.id })
            end
        end
        table.insert(ops, { kind = "put", entry = entry })
        return ops, entry.id
    end)
end

-- The codes that are not the final answer of a request: the service failed, or the publication is gone. The
-- key of such a request is released by the publisher, so a retry may run again.
local NOT_FINAL = { internal = true, invalid_intent = true, commit_failed = true, unavailable = true }

-- The final answer of a refused publication goes to its key row (interfaces.md a.4, rule 7), unless the
-- refusal is not final or the publication has no key (a staged page). db is a handle.
local function answer_key(db, intent, code, message, fields)
    if NOT_FINAL[code] or type(intent.idem_key) ~= "string" or intent.idem_key == "" then
        return
    end
    local body = { error = { code = code, message = message, current_revision = fields and fields.current_revision } }
    local _, err = publish_keys.finish(db, intent.idem_viewer or "", intent.idem_key, publish_keys.status_for(code), body)
    if err then
        logger:warn("dashboards: the answer of a refusal was not stored", { code = code, error = tostring(err) })
    end
end

local INTENT_SQL = [[
    SELECT author, published_at, tile_versions, spec, created_at, base_revision, idem_viewer, idem_key, extra, build_id
    FROM dash_page_intents WHERE token = ? AND page_id = ?
]]

-- The live intent of (page_id, token). Returns the row, or nil, { code, message }. The handle stays open.
local function read_intent(db, page_id, token)
    local intents, qerr = db:query(INTENT_SQL, { token, page_id })
    if qerr then
        return fail("internal", "cannot read the publication")
    end
    local intent = intents and intents[1]
    if not intent or clock.now() - (tonumber(intent.created_at) or 0) > M.INTENT_TTL then
        return fail("invalid_intent", "unknown publication")
    end
    return intent
end

-- The spec of an intent when it is a page spec that the service may store, else nil.
local function intent_spec(intent, page_id)
    local spec = json.decode(intent.spec)
    local valid = type(spec) == "table" and spec.id == page_id and type(spec.title) == "string"
        and routes.validate_route(spec.route)
    if not valid then
        return nil
    end
    return spec
end

-- Applies the publication that the engine stored: the intent of (page_id, token). The token is
-- single-use; an unknown, used, expired or foreign token changes nothing. In one database
-- transaction the revision is checked against the stored page, the page row is written, the publish counter
-- moves, the final answer of the publication's key is stored and the intent is consumed, and the
-- entry is written to the registry before the commit. When the commit fails, the registry holds
-- an entry the stored pages do not know, and a pass puts it right at once.
--
-- The revision check (interfaces.md a.3) decides on the stored row with published = 1: a page that exists
-- needs base_revision equal to its revision; a page that does not exist takes none or 0. A staged row is
-- not a page for this rule, but it holds its id and route. create_only skips the check: the page must not
-- exist. A refusal writes nothing.
-- Returns { entry_id, revision }, or nil, { code, message, current_revision? }.
function M.apply_intent(page_id, token, opts)
    local create_only = type(opts) == "table" and opts.create_only == true
    if type(page_id) ~= "string" or type(token) ~= "string" or token == "" or #token > 100
        or not spec_lib.is_page_id(page_id) then
        return fail("invalid_intent", "unknown publication")
    end
    local db, derr = M.open()
    if not db then
        return fail("internal", "database unavailable")
    end
    local intent, ierr = read_intent(db, page_id, token)
    if not intent then
        db:release()
        return nil, ierr
    end
    if intent.build_id ~= nil then
        db:release()
        return fail("invalid_intent", "A build publication requires commit_build with its build token")
    end

    local spec = intent_spec(intent, page_id)
    if not spec then
        consume(db, token)
        answer_key(db, intent, "invalid_spec", "the page spec is not valid")
        db:release()
        return fail("invalid_spec", "the page spec is not valid")
    end
    -- The page service processes this check and the commit before it answers the next request.
    local run_id = type(intent.idem_key) == "string" and intent.idem_key:match("^polish/([%w%-]+)/")
    if run_id then
        local run, err = dataflow_repo.get(run_id)
        local decision = run and run.metadata and run.metadata.polish_continuation
        local stopped = run and (run.status == "cancelled" or (decision and decision.state == "stopping"))
        if err or not run or stopped then
            local code = stopped and "run_stopped" or "internal"
            local message = stopped and "The polish run was stopped. Nothing was published." or "Cannot read the polish run"
            consume(db, token)
            answer_key(db, intent, code, message)
            db:release()
            return fail(code, message)
        end
    end

    local base = tonumber(intent.base_revision)

    local tx, terr = db:begin()
    if terr then
        db:release()
        return fail("internal", "Cannot start a transaction")
    end
    local function abort(code, message, fields)
        tx:rollback()
        consume(db, token)
        answer_key(db, intent, code, message, fields)
        db:release()
        return fail(code, message, fields)
    end

    -- Two services on one database take turns on a page; on SQLite this takes the write lock at once.
    local locked, lockerr = database.lock(tx, "dash_pages", page_id)
    if not locked then
        logger:warn("dashboards: page not locked", { page = page_id, error = tostring(lockerr) })
        return abort("internal", "Cannot lock the page")
    end

    local own, perr_own = tx:query("SELECT revision, published, build_id, created_by FROM dash_pages WHERE page_id = ?", { page_id })
    if perr_own or not own then
        return abort("internal", "Cannot read the stored page")
    end
    -- A title is unique for each owner. The owner's publications take turns here, so two of them with one title
    -- cannot both pass the check. The owner of a stored page is the person who made it, not the person who edits
    -- it. A page without an owner blocks no title.
    local owner = intent.author
    if own[1] then
        owner = own[1].created_by
    end
    if type(owner) ~= "string" or owner == "" then
        owner = nil
    end
    if owner then
        local held, herr = database.lock(tx, "dash_pages", "title|" .. owner)
        if not held then
            logger:warn("dashboards: titles not locked", { error = tostring(herr) })
            return abort("internal", "Cannot lock the titles of the owner")
        end
    end

    local others, oerr = tx:query("SELECT page_id, route, title, published, build_id, created_by FROM dash_pages WHERE page_id <> ?", { page_id })
    if oerr or not others then
        return abort("internal", "Cannot read the stored pages")
    end
    local stored, staged_here
    if own[1] then
        if tonumber(own[1].published) == 1 then
            stored = tonumber(own[1].revision) or 0
        else
            -- A row that is not published and has no build is a page that was stored and taken down (RC1): it does
            -- not exist for the rule, and a publication overwrites it. A staged row holds its id for its build.
            staged_here = own[1].build_id ~= nil
        end
    end

    if not create_only then
        if stored ~= nil then
            if base == nil then
                return abort("base_revision_required", "A page that exists needs base_revision, the revision that you read")
            end
            if base ~= stored then
                return abort("revision_conflict", "The page has revision " .. stored .. ", and the change is based on " .. base,
                    { current_revision = stored })
            end
        elseif base ~= nil and base ~= 0 then
            return abort("revision_conflict", "The page does not exist, and the change is based on revision " .. base,
                { current_revision = 0 })
        end
        -- A staged row holds the id, route and title of its build.
        if staged_here then
            return abort("page_exists", "A build in progress holds this page")
        end
        for _, row in ipairs(others) do
            if tonumber(row.published) == 0 and row.build_id ~= nil then
                if owner and row.created_by == owner and staging.title_key(spec.title) == staging.title_key(row.title) then
                    return abort("page_exists", "A build in progress holds this title")
                end
                if routes.overlap(spec.route, row.route) then
                    return abort("page_exists", "A build in progress holds this route")
                end
            end
        end
    end

    local last, lerr = tx:query([[
        SELECT MAX(revision) AS revision FROM (
            SELECT revision FROM dash_page_revisions WHERE page_id = ?
            UNION ALL
            SELECT revision FROM dash_pages WHERE page_id = ?
        ) AS counters
    ]], { page_id, page_id })
    if lerr or not last then
        return abort("internal", "Cannot read the publish counter")
    end
    local revision = (tonumber(last[1] and last[1].revision) or 0) + 1
    local author = intent.author or sql.as.null()
    -- One value for each creation of a page. An edit never changes it (it is not in the update list).
    local creation_id, cid_err = uuid.v4()
    if cid_err or type(creation_id) ~= "string" then
        return abort("internal", "Cannot make a creation id")
    end

    -- Create only (the agent build): the page must not exist yet, by id, by title or by route. The check
    -- and the insert run in this one transaction, and the insert has no upsert, so two builds that race
    -- for one page cannot both succeed: the second gets page_exists and replaces nothing.
    local xerr
    if create_only then
        -- Titles are compared in Lua with the ASCII-only fold of RC1 (SQLite's lower()), so both drivers
        -- give one answer; PostgreSQL's lower() follows the database locale.
        local titles, kerr = tx:query("SELECT page_id, title, created_by FROM dash_pages")
        if kerr or not titles then
            return abort("internal", "Cannot read the stored pages")
        end
        local wanted = staging.title_key(spec.title)
        for _, row in ipairs(titles) do
            if row.page_id == page_id or (owner and row.created_by == owner and staging.title_key(row.title) == wanted) then
                return abort("page_exists", "A page with this id or title already exists")
            end
        end
        local _, insert_err = tx:execute([[
            INSERT INTO dash_pages (page_id, route, title, spec, revision, published, entry_id, author, created_by, creation_id, published_at, tile_versions, pending_reason)
            VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, NULL)
        ]], { page_id, spec.route, spec.title, intent.spec, revision, spec_lib.entry_id(page_id),
            author, author, creation_id, intent.published_at, intent.tile_versions or "{}" })
        xerr = insert_err
        if xerr then
            if database.is_unique_violation(xerr) then
                return abort("page_exists", "A page with this id or route already exists")
            end
            return abort("internal", "Cannot store the page")
        end
    else
        -- The first publication of a page and a new publication alike clear the pending state.
        local _, uerr = tx:execute([[
            INSERT INTO dash_pages (page_id, route, title, spec, revision, published, entry_id, author, created_by, creation_id, published_at, tile_versions, pending_reason)
            VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, NULL)
            ON CONFLICT(page_id) DO UPDATE SET
                route = excluded.route,
                title = excluded.title,
                spec = excluded.spec,
                revision = excluded.revision,
                published = 1,
                entry_id = excluded.entry_id,
                author = excluded.author,
                published_at = excluded.published_at,
                tile_versions = excluded.tile_versions,
                pending_reason = NULL,
                updated_at = ?
        ]], { page_id, spec.route, spec.title, intent.spec, revision, spec_lib.entry_id(page_id),
            author, author, creation_id, intent.published_at, intent.tile_versions or "{}", clock.now() })
        xerr = uerr
        if xerr then
            if database.is_unique_violation(xerr) then
                return abort("duplicate_route", "Another stored page uses this route")
            end
            return abort("internal", "Cannot store the page")
        end
    end
    local _, cerr = tx:execute([[
        INSERT INTO dash_page_revisions (page_id, revision) VALUES (?, ?)
        ON CONFLICT(page_id) DO UPDATE SET revision = excluded.revision
    ]], { page_id, revision })
    if cerr then
        return abort("internal", "Cannot store the publish counter")
    end
    local _, ierr2 = tx:execute("DELETE FROM dash_page_intents WHERE token = ?", { token })
    if ierr2 then
        return abort("internal", "Cannot consume the publication")
    end

    -- The final answer of the key is part of this transaction: a publication that commits after the
    -- publisher gave up still has its answer, and one that rolls back has none.
    local entry_id = spec_lib.entry_id(page_id)
    if type(intent.idem_key) == "string" and intent.idem_key ~= "" then
        local extra = type(intent.extra) == "string" and json.decode(intent.extra) or nil
        extra = type(extra) == "table" and extra or {}
        local answer = {
            id = page_id, route = spec.route, entry_id = entry_id, revision = revision,
            unavailable = extra.unavailable, warnings = extra.warnings,
        }
        local kept, kerr = publish_keys.finish(tx, intent.idem_viewer or "", intent.idem_key, 200, answer)
        if not kept then
            return abort("internal", "Cannot store the answer of the key: " .. tostring(kerr))
        end
    end

    local placed, perr = place(spec, others)
    if not placed then
        if perr.code == "internal" then
            logger:warn("dashboards: page entry not written", { page = page_id, error = tostring(perr.message) })
            return abort("internal", "Cannot publish the page entry")
        end
        if create_only and perr.code == "duplicate_route" then
            return abort("page_exists", perr.message)
        end
        return abort(perr.code, perr.message)
    end

    -- Test hook: hold the window between the registry write and the commit open, so a test can look at
    -- the registry while a publication is half way. Never set outside the harness.
    local delay = hooks.number("apply_delay_ms")
    if delay then
        time.sleep(tostring(math.floor(delay)) .. "ms")
    end

    local _, commit_err = tx:commit()
    if commit_err then
        -- A commit that fails can leave the transaction open: end it before the handle goes back.
        tx:rollback()
        db:release()
        logger:warn("dashboards: page row not committed", { page = page_id, error = tostring(commit_err) })
        M.run()
        return fail("commit_failed", "Cannot commit the page")
    end
    db:release()
    read_memory.drop(page_id)
    return { entry_id = placed, revision = revision }
end

-- ── a build: stage, commit, abort ─────────────────────────────────────

-- Stages the page of an intent for a build (interfaces.md b.4, op stage). In one transaction: the build is
-- staging and holds this token, the intent was written by the build's user, the page id and title are free
-- and the route is free in the registry and in the stored pages (staged ones too). The page row is written
-- with published = 0; no entry is written. Returns { page_id, route }, or nil, { code, message }.
function M.stage_intent(page_id, token, build_id, build_token)
    if type(page_id) ~= "string" or type(token) ~= "string" or token == "" or #token > 100
        or not spec_lib.is_page_id(page_id) or type(build_id) ~= "string" then
        return fail("invalid_intent", "unknown publication")
    end
    local db, derr = M.open()
    if not db then
        return fail("internal", "database unavailable")
    end
    local intent, ierr = read_intent(db, page_id, token)
    -- A publication that was not written for this build cannot be staged into it.
    if not intent or intent.build_id ~= build_id then
        db:release()
        return nil, ierr or { code = "invalid_intent", message = "unknown publication" }
    end
    local spec = intent_spec(intent, page_id)
    if not spec then
        consume(db, token)
        db:release()
        return fail("invalid_spec", "the page spec is not valid")
    end

    local tx, terr = db:begin()
    if terr then
        db:release()
        return fail("internal", "Cannot start a transaction")
    end
    local function abort(code, message)
        tx:rollback()
        consume(db, token)
        db:release()
        return fail(code, message)
    end
    local locked, lockerr = database.lock(tx, "dash_builds", build_id)
    if not locked then
        logger:warn("dashboards: build not locked", { build = build_id, error = tostring(lockerr) })
        return abort("internal", "Cannot lock the build")
    end
    local others, oerr = tx:query("SELECT page_id, route FROM dash_pages WHERE page_id <> ?", { page_id })
    if oerr or not others then
        return abort("internal", "Cannot read the stored pages")
    end
    local staged, serr = staging.insert_page(tx, build_id, build_token, page_id, {
        author = intent.author, published_at = intent.published_at, tile_versions = intent.tile_versions,
        spec = intent.spec, extra = intent.extra, entry_id = spec_lib.entry_id(page_id),
    }, spec)
    if not staged then
        return abort(serr.code, serr.message)
    end
    -- The registry check of a publication, read only: the entry is written at the commit.
    local placed, perr = place(spec, others, true)
    if not placed then
        if perr.code == "duplicate_route" then
            return abort("page_exists", perr.message)
        end
        return abort(perr.code, perr.message)
    end
    local _, cerr = tx:execute("DELETE FROM dash_page_intents WHERE token = ?", { token })
    if cerr then
        return abort("internal", "Cannot consume the publication")
    end
    -- Test hook: delay a real in-flight stage before its transaction commits.
    -- Only the harness declares the hooks entry. The service handles abort after this stage.
    local delay = hooks.number("stage_delay_ms")
    if delay then
        time.sleep(tostring(math.floor(delay)) .. "ms")
    end
    local _, commit_err = tx:commit()
    if commit_err then
        tx:rollback()
        db:release()
        logger:warn("dashboards: staged page not committed", { page = page_id, error = tostring(commit_err) })
        return fail("commit_failed", "Cannot stage the page")
    end
    db:release()
    return { page_id = page_id, route = spec.route }
end

-- The commit point of a build (op commit_build): one transaction makes every staged page live. The caller
-- runs a full pass after it, so the registry entries follow under the repair rules of RC1.
-- Returns { pages = { ... } }, or nil, { code, message }.
function M.commit_build(build_id, build_token)
    if type(build_id) ~= "string" then
        return fail("unknown_build", "No such build is being staged")
    end
    local db, derr = M.open()
    if not db then
        return fail("internal", "database unavailable")
    end
    local result, err = staging.commit(db, build_id, build_token)
    db:release()
    if not result then
        return nil, err
    end
    return result
end

-- Removes the staged pages of a build that has not committed (op abort_build). Returns the count removed, or
-- nil, { code, message }.
function M.abort_build(build_id, build_token)
    if type(build_id) ~= "string" then
        return fail("unknown_build", "No such build is being staged")
    end
    local db, derr = M.open()
    if not db then
        return fail("internal", "database unavailable")
    end
    local removed, err = staging.abort(db, build_id, build_token)
    db:release()
    if removed == nil then
        return nil, err
    end
    return removed
end

return M
