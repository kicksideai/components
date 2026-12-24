-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Staged pages and builds (RC2-03, interfaces.md section b).
--
-- A staged page is a row of dash_pages with published = 0 and a build_id. Every path that serves a page
-- reads published = 1 only, so a staged page has no route, no navigation entry, no props, no reads, no
-- actions and no subscriptions, and the reconcile pass neither shows nor repairs it. A build is a row of
-- dash_builds with a token that the engine made. The commit makes every staged page of the build live in
-- one database transaction. This library runs inside the page service (reconcile.lua, restore.lua), except
-- begin and request_hash, which the engine calls as the caller (publish.begin_build).
--
--   staging.STAGE_TTL                       seconds a staged page may wait before a timer pass removes it (600)
--   staging.valid_build_id(id)              16 to 64 characters of [A-Za-z0-9_-]
--   staging.request_hash(request)           SHA-256 hex of the canonical text of the encoded request without build_id
--   staging.begin(db, viewer, build_id, request_hash, page_count)
--                                           -> { state = "new", build_token } | { state = "committed", result }
--                                              | nil, { code, message }   (idempotency_conflict, build_in_progress)
--   staging.insert_page(tx, build_id, build_token, page_id, intent)
--                                           insert the dash_pages row with published = 0; checks token and user
--   staging.commit(db, build_id, build_token)  one transaction: every staged row of the build goes live
--                                           -> { pages = { { id, route, entry_id, revision, unavailable?, warnings? } } }
--                                              | nil, { code, message }
--   staging.abort(db, build_id, build_token) -> number of staged rows removed | nil, { code, message }
--   staging.sweep(db, now, opts)            remove staged rows of builds that did not commit; opts.startup = true removes all that began before the server started.
--                                           A committed build record is never removed.
local json = require("json")
local sql = require("sql")
local uuid = require("uuid")
local database = require("database")
local read_memory = require("read_memory")
local clock = require("clock")
local publish_keys = require("publish_keys")

local M = {}

M.STAGE_TTL = 600

local function fail(code, message)
    return nil, { code = code, message = message }
end

-- The key that two titles are compared by: without outer spaces, with each run of spaces as one space, and
-- without the case of the letters A to Z (the ASCII fold, so that both drivers give one answer).
function M.title_key(title)
    local text = tostring(title or ""):gsub("%s+", " "):gsub("^ ", ""):gsub(" $", "")
    return database.fold(text)
end

function M.valid_build_id(id)
    return type(id) == "string" and #id >= 16 and #id <= 64 and id:match("^[A-Za-z0-9_-]+$") ~= nil
end

-- request is the encoded request (JSON text) or the table that holds it.
function M.request_hash(request)
    local text = request
    if type(request) == "table" then
        local encoded, eerr = json.encode(request)
        if eerr or type(encoded) ~= "string" then
            return fail("bad_request", "Cannot encode the build request")
        end
        text = encoded
    end
    local canonical, err = publish_keys.canonical(text, { "build_id", "check_only", "widths", "accept_small_slots" })
    if not canonical then
        return nil, err
    end
    return publish_keys.hash_text(canonical)
end

local function decode_result(text)
    local result = json.decode(text or "")
    return type(result) == "table" and result or {}
end

-- Starts the build, or finds it again. The token is made here and never chosen by the caller. A build that
-- is committed gives back its stored result and no token; a build that is still staging gives neither.
function M.begin(db, viewer, build_id, request_hash, page_count)
    if not M.valid_build_id(build_id) then
        return fail("bad_request", "build_id must be 16 to 64 characters of letters, digits, _ and -")
    end
    if type(page_count) ~= "number" or page_count < 1 or page_count % 1 ~= 0 or page_count > 100 then
        return fail("bad_request", "a build has 1 to 100 pages")
    end
    local token, terr = uuid.v4()
    if terr or type(token) ~= "string" then
        return fail("internal", "Cannot make a build token")
    end
    local res, ierr = db:execute([[
        INSERT INTO dash_builds (build_id, viewer, token, request_hash, page_count, state, created_at)
        VALUES (?, ?, ?, ?, ?, 'staging', ?)
        ON CONFLICT DO NOTHING
    ]], { build_id, viewer, token, request_hash, page_count, clock.now() })
    if ierr then
        return fail("internal", "Cannot store the build")
    end
    if res and res.rows_affected == 1 then
        return { state = "new", build_token = token }
    end
    local rows, qerr = db:query("SELECT viewer, request_hash, state, result FROM dash_builds WHERE build_id = ?", { build_id })
    if qerr or not rows or not rows[1] then
        return fail("internal", "Cannot read the build")
    end
    local row = rows[1]
    -- Another user or another request gets the same answer, so it does not tell whether the id exists.
    if row.viewer ~= viewer or row.request_hash ~= request_hash then
        return fail("idempotency_conflict", "The build id was used with another request")
    end
    if row.state == "committed" then
        return { state = "committed", result = decode_result(row.result) }
    end
    return fail("build_in_progress", "The build is still being staged")
end

-- The next publish counter of a page: one above the counter row and the stored row.
local function next_revision(tx, page_id)
    local last, err = tx:query([[
        SELECT MAX(revision) AS revision FROM (
            SELECT revision FROM dash_page_revisions WHERE page_id = ?
            UNION ALL
            SELECT revision FROM dash_pages WHERE page_id = ?
        ) AS counters
    ]], { page_id, page_id })
    if err or not last then
        return nil
    end
    return (tonumber(last[1] and last[1].revision) or 0) + 1
end

-- The build row when it is staging and the token is right. Returns the row, or nil, { code, message }.
local function open_build(tx, build_id, build_token)
    local rows, err = tx:query("SELECT viewer, token, page_count, state FROM dash_builds WHERE build_id = ?", { build_id })
    if err or not rows then
        return fail("internal", "Cannot read the build")
    end
    local row = rows[1]
    if not row or row.state ~= "staging" then
        return fail("unknown_build", "No such build is being staged")
    end
    if type(build_token) ~= "string" or build_token == "" or row.token ~= build_token then
        return fail("build_forbidden", "The build token is not valid")
    end
    return row
end

-- Inserts the staged row of a page. tx is a transaction of the page service; intent is the intent row
-- { author, published_at, tile_versions, spec (text), extra (text) } and spec_data the decoded spec.
-- Checks, in the transaction: the build is staging and has this token; the intent was written by the user
-- who began the build; the build has room; the page id and title are free. The route is checked by the
-- caller against the registry and the stored pages (staged ones included). Returns true, or nil, { code, message }.
function M.insert_page(tx, build_id, build_token, page_id, intent, spec_data)
    local build, berr = open_build(tx, build_id, build_token)
    if not build then
        return nil, berr
    end
    if (intent.author or "") ~= build.viewer then
        return fail("build_forbidden", "The publication was not written by the user who began the build")
    end
    local counted, cerr = tx:query("SELECT COUNT(*) AS n FROM dash_pages WHERE build_id = ? AND published = 0", { build_id })
    if cerr or not counted then
        return fail("internal", "Cannot count the staged pages")
    end
    if (tonumber(counted[1] and counted[1].n) or 0) >= (tonumber(build.page_count) or 0) then
        return fail("build_incomplete", "The build already holds the number of pages that it declared")
    end
    -- A title is unique for each owner. The owner's builds take turns here, so two builds with one title cannot
    -- both pass the check. A page without an owner blocks no title.
    -- Titles are compared in Lua with the ASCII fold, so both drivers give one answer (as create_only does).
    local owner = type(intent.author) == "string" and intent.author ~= "" and intent.author or nil
    if owner then
        local held, herr = database.lock(tx, "dash_pages", "title|" .. owner)
        if not held then
            return fail("internal", "Cannot lock the titles of the owner: " .. tostring(herr))
        end
    end
    local stored, kerr = tx:query("SELECT page_id, title, created_by FROM dash_pages")
    if kerr or not stored then
        return fail("internal", "Cannot read the stored pages")
    end
    local wanted = M.title_key(spec_data.title)
    for _, row in ipairs(stored) do
        if row.page_id == page_id or (owner and row.created_by == owner and M.title_key(row.title) == wanted) then
            return fail("page_exists", "A page with this id or title already exists")
        end
    end
    local author = intent.author or sql.as.null()
    local creation_id, cid_err = uuid.v4()
    if cid_err or type(creation_id) ~= "string" then
        return fail("internal", "Cannot make a creation id")
    end
    local res, ierr = tx:execute([[
        INSERT INTO dash_pages (page_id, route, title, spec, revision, published, entry_id, author, created_by, creation_id, published_at,
            tile_versions, pending_reason, build_id, staged_at, staged_extra)
        VALUES (?, ?, ?, ?, 0, 0, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?)
        ON CONFLICT DO NOTHING
    ]], { page_id, spec_data.route, spec_data.title, intent.spec, intent.entry_id, author, author, creation_id, intent.published_at,
        intent.tile_versions or "{}", build_id, clock.now(), intent.extra or sql.as.null() })
    if ierr then
        return fail("internal", "Cannot stage the page")
    end
    if not res or res.rows_affected ~= 1 then
        return fail("page_exists", "A page with this id or route already exists")
    end
    return true
end

-- The commit point: one transaction that makes every staged page of the build live. The registry entries
-- follow in the page service's next pass, under RC1's repair rules. A build that is committed already answers
-- its stored result when the token matches.
function M.commit(db, build_id, build_token)
    local tx, terr = db:begin()
    if terr or not tx then
        return fail("internal", "Cannot start a transaction")
    end
    local function abort(code, message)
        tx:rollback()
        return fail(code, message)
    end
    local locked, lerr = database.lock(tx, "dash_builds", build_id)
    if not locked then
        return abort("internal", "Cannot lock the build: " .. tostring(lerr))
    end
    local rows, qerr = tx:query("SELECT token, page_count, state, result FROM dash_builds WHERE build_id = ?", { build_id })
    if qerr or not rows then
        return abort("internal", "Cannot read the build")
    end
    local build = rows[1]
    if not build then
        return abort("unknown_build", "No such build is being staged")
    end
    if type(build_token) ~= "string" or build_token == "" or build.token ~= build_token then
        return abort("build_forbidden", "The build token is not valid")
    end
    if build.state == "committed" then
        tx:rollback()
        return decode_result(build.result)
    end
    local staged, serr = tx:query([[
        SELECT page_id, route, entry_id, staged_extra FROM dash_pages
        WHERE build_id = ? AND published = 0 ORDER BY page_id
    ]], { build_id })
    if serr or not staged then
        return abort("internal", "Cannot read the staged pages")
    end
    if #staged ~= (tonumber(build.page_count) or -1) then
        return abort("build_incomplete", "The build staged " .. #staged .. " pages, and it declared " .. tostring(build.page_count))
    end
    local now = clock.now()
    local pages = {}
    for _, row in ipairs(staged) do
        local revision = next_revision(tx, row.page_id)
        if not revision then
            return abort("internal", "Cannot read the publish counter")
        end
        local _, uerr = tx:execute([[
            UPDATE dash_pages SET published = 1, revision = ?, staged_at = NULL, staged_extra = NULL, pending_reason = NULL, updated_at = ?
            WHERE page_id = ? AND build_id = ? AND published = 0
        ]], { revision, now, row.page_id, build_id })
        if uerr then
            return abort("internal", "Cannot publish the staged page")
        end
        local _, cerr = tx:execute([[
            INSERT INTO dash_page_revisions (page_id, revision) VALUES (?, ?)
            ON CONFLICT(page_id) DO UPDATE SET revision = excluded.revision
        ]], { row.page_id, revision })
        if cerr then
            return abort("internal", "Cannot store the publish counter")
        end
        local extra = decode_result(row.staged_extra)
        table.insert(pages, {
            id = row.page_id, route = row.route, entry_id = row.entry_id, revision = revision,
            unavailable = extra.unavailable, warnings = extra.warnings,
        })
    end
    local result = { pages = pages }
    local text, eerr = json.encode(result)
    if eerr or type(text) ~= "string" then
        return abort("internal", "Cannot encode the build result")
    end
    local _, berr = tx:execute(
        "UPDATE dash_builds SET state = 'committed', result = ?, committed_at = ? WHERE build_id = ? AND state = 'staging'",
        { text, now, build_id })
    if berr then
        return abort("internal", "Cannot record the commit")
    end
    local _, commit_err = tx:commit()
    if commit_err then
        tx:rollback()
        return fail("commit_failed", "Cannot commit the build")
    end
    for _, page in ipairs(pages) do read_memory.drop(page.id) end
    return result
end

-- Removes the staged pages of a build that has not committed, and its record, so the build id is free again.
-- A committed build is not touched. Returns the number of staged pages removed, or nil, { code, message }.
function M.abort(db, build_id, build_token)
    local rows, qerr = db:query("SELECT token, state FROM dash_builds WHERE build_id = ?", { build_id })
    if qerr or not rows then
        return fail("internal", "Cannot read the build")
    end
    local build = rows[1]
    if not build then
        return fail("unknown_build", "No such build is being staged")
    end
    if type(build_token) ~= "string" or build_token == "" or build.token ~= build_token then
        return fail("build_forbidden", "The build token is not valid")
    end
    if build.state ~= "staging" then
        return 0
    end
    local removed, derr = db:execute("DELETE FROM dash_pages WHERE build_id = ? AND published = 0", { build_id })
    if derr then
        return fail("internal", "Cannot remove the staged pages")
    end
    local _, berr = db:execute("DELETE FROM dash_builds WHERE build_id = ? AND state = 'staging'", { build_id })
    if berr then
        return fail("internal", "Cannot remove the build")
    end
    return removed and removed.rows_affected or 0
end

-- The unix second in which this server started: os.clock counts from the start of the runtime.
function M.server_start()
    return math.floor(os.time() - os.clock())
end

-- Removes the staged pages of builds that did not commit, and the records of those builds.
--   opts.startup = true   the first pass after a start: also what began before this server started, because its caller is
--                         gone. A build that began after the start is alive: the server answers before this pass runs.
--                         opts.started_at replaces the start of the server.
--   otherwise             what is older than STAGE_TTL goes.
-- A committed build record is never removed. Returns { pages, builds }, or nil, text.
function M.sweep(db, now, opts)
    local cutoff = (now or clock.now()) - M.STAGE_TTL
    if type(opts) == "table" and opts.startup == true then
        cutoff = math.max(cutoff, (opts.started_at or M.server_start()) - 1)
    end
    local first, second, builds, err
    first, err = db:execute(
        "DELETE FROM dash_pages WHERE published = 0 AND build_id IN (SELECT build_id FROM dash_builds WHERE state = 'staging' AND created_at <= ?)",
        { cutoff })
    if err then
        return nil, tostring(err)
    end
    second, err = db:execute(
        "DELETE FROM dash_pages WHERE published = 0 AND build_id IS NOT NULL AND staged_at <= ?", { cutoff })
    if err then
        return nil, tostring(err)
    end
    builds, err = db:execute("DELETE FROM dash_builds WHERE state = 'staging' AND created_at <= ?", { cutoff })
    if err then
        return nil, tostring(err)
    end
    return {
        pages = (first and first.rows_affected or 0) + (second and second.rows_affected or 0),
        builds = builds and builds.rows_affected or 0,
    }
end

return M
