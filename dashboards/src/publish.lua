-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Publishes one page spec (contracts section 3, POST /api/v1/dashboards/pages).
-- Shared by the HTTP handler and by callers that publish from Lua, such as
-- a scripted actor that builds pages. publish(raw, opts) takes the request body as JSON text.
-- It returns a table, or nil plus { status, code, message, current_revision? }:
--   { id, route, entry_id, revision, unavailable?, warnings? }   applied now (200)
--   the stored table plus replayed = true                          a retry of a finished publish (200)
--   { state = "applying", idempotency_key }                        still applying, or the page service timed out (202)
--   { id, route, staged = true, build_id, unavailable?, warnings? } staged for a build (opts.build_id)
-- A refused spec leaves the database and the registry unchanged.
--
-- The caller needs the right that the page access binding gives (access-host; the default binding checks
-- dashboards.publish), which is checked first, and the spec is validated as the
-- caller. Then the validated spec goes into the database as an intent row with a single-use token, and
-- the page service (broker.lua, restore.lua) is asked to apply that page and token. The service reads
-- the row, checks the revision and the route against the registry and the stored pages on one registry
-- snapshot, writes the entry under the module's own identity and stores the page row, so the caller needs no
-- registry.apply right, only the right to send to the service. A message to the service carries no
-- spec: it can only ask for what this function already checked and stored.
--
-- The request may carry two envelope fields that are not part of the page: base_revision (RC2-01, checked by
-- the service in the transaction that writes the page) and idempotency_key (RC2-02, also the header
-- Idempotency-Key, passed as opts.idempotency_key). Every publish has a key; one that the caller did not give is
-- made here, so a publish that the service commits after the 10 s timeout still has its answer.
local json = require("json")
local security = require("security")
local sql = require("sql")
local uuid = require("uuid")
local database = require("database")
local clock = require("clock")
local spec_lib = require("spec")
local check_tiles = require("check_tiles")
local check_layout = require("check_layout")
local broker = require("broker")
local publish_keys = require("publish_keys")
local staging = require("staging")
local access = require("access")
local logger = require("logger")

local MAX_BODY = 262144
-- base_revision is a whole number that a Lua number holds exactly.
local MAX_REVISION = 9007199254740991

local function fail(status, code, message, current_revision, findings, more_findings)
    return nil, { status = status, code = code, message = message, current_revision = current_revision,
        findings = findings, more_findings = more_findings }
end

-- Codes that the page service gives for a request that it refuses, and that stay refused when the request is
-- repeated: the answer is the final answer of the key. Any other code is a failure of the service.
local REFUSED = {
    duplicate_route = true, invalid_route = true, reserved_route = true, invalid_spec = true, page_exists = true,
    base_revision_required = true, revision_conflict = true, run_stopped = true,
    -- the codes of a build
    build_forbidden = true, build_incomplete = true, unknown_build = true,
}

-- The warning of a hook of published pages, in the shape of the other warnings of an answer. pages is a list
-- of { page_id, revision }: the committed revision of each page.
local function hook_warnings(pages)
    local texts = access.published(pages)
    if #texts == 0 then return nil end
    local out = {}
    for i, text in ipairs(texts) do
        out[i] = { code = "publish_hook", message = text }
    end
    return out
end

local function append(list, extra)
    if not extra then return list end
    local out = {}
    for _, item in ipairs(list or {}) do out[#out + 1] = item end
    for _, item in ipairs(extra) do out[#out + 1] = item end
    return out
end

-- Stores the intent of a publication. Returns nil, or { code, message }.
local function store_intent(row)
    local db, derr = database.get()
    if derr then
        return { code = "internal", message = "Database unavailable" }
    end
    local _, xerr = db:execute([[
        INSERT INTO dash_page_intents (token, page_id, spec, author, published_at, tile_versions, created_at,
            base_revision, idem_viewer, idem_key, extra, build_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ]], { row.token, row.page_id, row.spec, row.author, row.published_at, row.tile_versions, clock.now(),
        row.base_revision, row.idem_viewer, row.idem_key, row.extra, row.build_id })
    db:release()
    if xerr then
        logger:warn("dashboards: publication intent not stored", { page = row.page_id, error = tostring(xerr) })
        return { code = "internal", message = "Cannot store the publication" }
    end
    return nil
end

local function drop_intent(token)
    local db = database.get()
    if db then
        db:execute("DELETE FROM dash_page_intents WHERE token = ?", { token })
        db:release()
    end
end

-- The size rule of a request body: the publication and the agent's dry run use this one function.
-- Returns true, or nil plus { status, code, message }.
local function check_size(raw)
    if type(raw) == "string" and #raw > MAX_BODY then
        return fail(400, "invalid_spec", "Request body is too large")
    end
    return true
end

local function actor_id()
    local actor = security.actor()
    return actor and actor:id() or ""
end

-- The envelope of a request: base_revision and the key. Returns base_revision (or nil), key (or nil), or
-- nil, nil, { status, code, message }. header is the Idempotency-Key header.
local function read_envelope(body, header)
    local base = body.base_revision
    if base ~= nil and (type(base) ~= "number" or base < 0 or base % 1 ~= 0 or base > MAX_REVISION) then
        return nil, nil, select(2, fail(400, "bad_request", "base_revision must be a whole number of 0 or more"))
    end
    local body_key = body.idempotency_key
    if body_key ~= nil and not publish_keys.valid_key(body_key) then
        return nil, nil, select(2, fail(400, "bad_request",
            "idempotency_key must be 1 to 128 characters of letters, digits, . _ : ~ and -"))
    end
    if header ~= nil and not publish_keys.valid_key(header) then
        return nil, nil, select(2, fail(400, "bad_request",
            "Idempotency-Key must be 1 to 128 characters of letters, digits, . _ : ~ and -"))
    end
    if header ~= nil and body_key ~= nil and header ~= body_key then
        return nil, nil, select(2, fail(400, "bad_request", "Idempotency-Key and idempotency_key are not equal"))
    end
    return base, header or body_key
end

-- The answer for a key that finished: its stored body and status, as a result or a refusal.
local function replay(claim)
    local answer = claim.answer
    if type(answer.error) == "table" then
        local err = answer.error
        local _, refusal = fail(claim.status, err.code or "internal", err.message or "The publication was refused", err.current_revision,
            err.findings, err.more_findings)
        refusal.replayed = true
        return nil, refusal
    end
    answer.replayed = true
    return answer
end

-- A refusal that is final: the key keeps it as its answer. A key that the server
-- made has no retry to serve, so it goes.
local function finish_refusal(ctx, status, err)
    local db = database.get()
    if db then
        if ctx.server_made then
            publish_keys.delete(db, ctx.viewer, ctx.key)
        else
            publish_keys.finish(db, ctx.viewer, ctx.key, status, {
                error = { code = err.code, message = err.message, current_revision = err.current_revision,
                    findings = err.findings, more_findings = err.more_findings },
            })
        end
        db:release()
    end
    return fail(status, err.code, err.message, err.current_revision, err.findings, err.more_findings)
end

-- Releases the key of a request that failed for a reason that is not final, so a retry may run again.
local function release_key(ctx)
    local db = database.get()
    if db then
        publish_keys.release(db, ctx.viewer, ctx.key)
        db:release()
    end
end

local function drop_server_key(ctx)
    if ctx.server_made then
        local db = database.get()
        if db then
            publish_keys.delete(db, ctx.viewer, ctx.key)
            db:release()
        end
    end
end

-- The error of a refusal by the page service, as { status, code, message, current_revision }.
local function service_refusal(perr, page_id)
    if REFUSED[perr.code] then
        return fail(publish_keys.status_for(perr.code), perr.code, perr.message, perr.current_revision)
    end
    logger:warn("dashboards: publish: the page service failed", { page = page_id, code = perr.code, error = perr.message })
    return fail(500, "internal", "Cannot publish the page")
end

-- publish(raw, opts): see the header and interfaces.md a.2.
--   opts.create_only      the page must not exist; base_revision is ignored. The agent build in tests uses it.
--   opts.idempotency_key  the value of the Idempotency-Key header.
--   opts.build_id, opts.build_token  stage the page for a build; it is not made live.
--   opts.keep_frame      preserve the frame of a stored layout in an agent edit.
--   opts.checked_layout  the layout of a page with rows, with the panel heights that an agent build or edit measured.
--   opts.timeout          overrides broker.TIMEOUT for this call (a harness hook).
local function publish(raw, opts)
    opts = type(opts) == "table" and opts or {}
    local create_only = opts.create_only == true
    local build_id = opts.build_id
    -- The default binding gives one answer for every page, so it is asked first, as always. A host binding is
    -- asked for the page itself once its id is read from the body (below), before any state is read or written.
    if not access.hides() and not access.can("create") then
        return fail(403, "denied", "You may not publish dashboard pages")
    end

    if type(raw) ~= "string" or raw == "" then
        return fail(400, "invalid_spec", "Request body is required")
    end
    local sized, serr = check_size(raw)
    if not sized then
        return nil, serr
    end
    -- The request hash first: a body with a repeated member name is refused as bad_request before anything is
    -- decoded, hashed again or stored. A decoder keeps one value of the name and another reader the other, so
    -- the same text could mean two requests. Text that is not JSON is the refusal that it always was.
    local request_hash, herr = publish_keys.request_hash(raw)
    if not request_hash then
        local why = herr or { code = "invalid_spec", message = "Request body is not valid" }
        if why.code == "bad_request" then
            return fail(400, "bad_request", why.message)
        end
        return fail(400, "invalid_spec", "Body is not a JSON object")
    end
    local body, jerr = json.decode(raw)
    if jerr or type(body) ~= "table" then
        return fail(400, "invalid_spec", "Body is not a JSON object")
    end
    if body.publish ~= true then
        return fail(400, "invalid_spec", "publish must be true")
    end

    -- The envelope fields: base_revision and the key. They are not part of the page.
    local base_revision, key, eerr = read_envelope(body, opts.idempotency_key)
    if eerr then
        return nil, eerr
    end

    -- The access rules of a host binding (access-host). They run in the caller's request, before the key is
    -- claimed and before anything is stored.
    --   no page row:             the caller needs create, and the publication is create-only;
    --   a row, the caller may edit:  an edit must name the revision seen here. A create with a caller key
    --                            can still replay if the caller may create;
    --   a row, the caller may not edit: needs create, and the create-only transaction refuses it as page_exists.
    -- A page of a build is staged. It always needs the create right for its own id, with or without a row,
    -- because the row that this check sees may be gone when the build stages the page.
    -- The default binding gives create and edit alike (dashboards.publish), so the request keeps the rules
    -- that it always had.
    local host_revision
    if access.hides() then
        if not spec_lib.is_page_id(body.id) then
            if not access.can("create") then
                return fail(403, "denied", "You may not publish dashboard pages")
            end
        elseif build_id ~= nil then
            if not access.can("create", body.id) then
                return fail(403, "denied", "You may not publish dashboard pages")
            end
        else
            local row, rerr = access.snapshot(body.id)
            if rerr then
                return fail(500, "internal", "Cannot read the page")
            end
            if not row then
                if not access.can("create", body.id) then
                    return fail(403, "denied", "You may not publish dashboard pages")
                end
                create_only = true
            elseif not access.can("edit", body.id) then
                if not access.can("create", body.id) then
                    return fail(403, "denied", "You may not publish dashboard pages")
                end
                create_only = true
            elseif not create_only then
                if base_revision ~= nil and base_revision > 0 then
                    host_revision = row.revision
                elseif key ~= nil and access.can("create", body.id) then
                    create_only = true
                else
                    return fail(publish_keys.status_for("base_revision_required"), "base_revision_required",
                        "A page that exists needs base_revision, the revision that you read")
                end
            end
        end
    end
    body.base_revision = nil
    body.idempotency_key = nil

    local viewer = actor_id()
    local run_id = opts.dataflow_id
    local keep_receipt = key == nil and build_id == nil and base_revision and base_revision > 0
        and spec_lib.is_page_id(body.id) and type(run_id) == "string" and run_id:match("^[%w%-]+$") ~= nil
    local ctx = { viewer = viewer, key = key }
    if build_id == nil then
        -- Step 3 of interfaces.md a.4: the key belongs to this request, or answers for it.
        if key == nil then
            key = publish_keys.new_key()
            if not key then
                return fail(500, "internal", "Cannot make a key")
            end
            if keep_receipt then key = publish_keys.run_key_prefix(run_id) .. key end
            ctx.key, ctx.server_made = key, true
        end
        local db, derr = database.get()
        if derr then
            return fail(500, "internal", "Database unavailable")
        end
        local claim, cerr = publish_keys.claim(db, viewer, key, request_hash, { server_made = ctx.server_made })
        db:release()
        if not claim then
            if cerr.code == "idempotency_conflict" then
                return fail(409, cerr.code, cerr.message)
            end
            return fail(500, "internal", "Cannot use the idempotency key")
        end
        if claim.state == "applying" then
            return { state = "applying", idempotency_key = key }
        elseif claim.state == "done" then
            return replay(claim)
        end
    end

    if host_revision ~= nil and base_revision ~= host_revision then
        return finish_refusal(ctx, publish_keys.status_for("revision_conflict"), {
            code = "revision_conflict",
            message = "The page has revision " .. host_revision .. ", and the change is based on " .. base_revision,
            current_revision = host_revision,
        })
    end

    -- The shape of the route (invalid, reserved) is checked here, before anything else is asked.
    local spec, verr = spec_lib.validate(body, opts.keep_frame and base_revision and base_revision > 0,
        opts.checked_layout)
    if not spec then
        if build_id == nil then
            return finish_refusal(ctx, publish_keys.status_for(verr.code), verr)
        end
        return fail(400, verr.code, verr.message, nil, verr.findings, verr.more_findings)
    end

    -- Checks that cannot be proved before real data exists (tile contract section 4.3) do not stop the
    -- publish; the result lists them. check_tiles.unavailable(spec) comes with the tile checks.
    local unavailable
    if type(check_tiles.unavailable) == "function" then
        local list = check_tiles.unavailable(spec)
        if type(list) == "table" then
            unavailable = list
        end
    end
    -- A slot that is smaller than its tile's claim is a warning, not a refusal (RC2-09).
    local warnings = check_layout.warnings(spec, { previews = opts.layout_previews })
    if #warnings == 0 then
        warnings = nil
    end

    -- Store the validated spec, not the request body: validation adds a plugin
    -- tile's default points and actions to the page.
    local stored, eerr2 = json.encode(spec)
    if eerr2 or type(stored) ~= "string" then
        if build_id == nil then
            release_key(ctx)
        end
        return fail(500, "internal", "Cannot encode the page spec")
    end
    local extra = sql.as.null()
    if unavailable ~= nil or warnings ~= nil then
        local encoded = json.encode({ unavailable = unavailable, warnings = warnings })
        if type(encoded) == "string" then
            extra = encoded
        end
    end

    -- The columns of the page's provenance: who published it, when, and the
    -- version of each tile type it uses (an empty map is written as {}).
    local actor = security.actor()
    local author = actor and actor:id() or sql.as.null()
    local published_at = clock.iso(clock.now())
    local versions = check_tiles.versions(spec)
    local tile_versions = next(versions) == nil and "{}" or json.encode(versions)

    local token, terr = uuid.v4()
    if terr or type(token) ~= "string" then
        if build_id == nil then
            release_key(ctx)
        end
        return fail(500, "internal", "Cannot make a token")
    end

    local ierr = store_intent({
        token = token, page_id = spec.id, spec = stored, author = author, published_at = published_at,
        tile_versions = tile_versions, base_revision = base_revision or sql.as.null(),
        idem_viewer = build_id == nil and viewer or sql.as.null(), idem_key = build_id == nil and key or sql.as.null(),
        extra = extra, build_id = build_id or sql.as.null(),
    })
    if ierr then
        if build_id == nil then
            release_key(ctx)
        end
        return fail(500, ierr.code, ierr.message)
    end

    -- A page that belongs to a build is staged, not published (RC2-03).
    if build_id ~= nil then
        local _, perr = broker.call("stage", {
            page_id = spec.id, token = token, build_id = build_id, build_token = opts.build_token,
        }, opts.timeout)
        if perr then
            if perr.code == "timeout" then
                -- The service may still be staging. The build caller must abort it.
                return fail(504, "timeout", perr.message)
            end
            drop_intent(token)
            return service_refusal(perr, spec.id)
        end
        return { id = spec.id, route = spec.route, staged = true, build_id = build_id, unavailable = unavailable, warnings = warnings }
    end

    -- The page service applies the stored publication: the revision check, the route check, the entry, the page row.
    local applied, perr = broker.call("apply", { page_id = spec.id, token = token, create_only = create_only or nil }, opts.timeout)
    if not applied then
        -- The service may still be applying: it answers 202, and the key keeps the final answer. The intent
        -- stays, so a service that is only slow can still apply it.
        if perr.code == "timeout" then
            return { state = "applying", idempotency_key = key }
        end
        -- The service consumes the intent when it refuses; when it could not be reached, remove it here.
        drop_intent(token)
        if REFUSED[perr.code] then
            -- The service stored this refusal as the final answer of the key.
            drop_server_key(ctx)
        else
            release_key(ctx)
        end
        return service_refusal(perr, spec.id)
    end

    if not keep_receipt then drop_server_key(ctx) end
    -- The host hears about the committed page in this request, as the caller (access-host). A hook error is
    -- a warning, and the page stays published.
    warnings = append(warnings, hook_warnings({ { page_id = spec.id, revision = applied.revision } }))
    return {
        id = spec.id, route = spec.route, entry_id = applied.entry_id, revision = applied.revision,
        unavailable = unavailable, warnings = warnings,
    }
end

-- ── a build (interfaces.md b.4) ──────────────────────────────────────

local function build_refusal(err)
    return fail(publish_keys.status_for(err.code), err.code, err.message)
end

-- Starts a build, or finds it again. Runs as the caller: the actor that begins it is the only one that may
-- stage its pages. Returns { state = "new", build_token } | { state = "committed", result }, or nil, err.
local function begin_build(build_id, request_hash, page_count)
    if not access.can("create") then
        return fail(403, "denied", "You may not publish dashboard pages")
    end
    local db, derr = database.get()
    if derr then
        return fail(500, "internal", "Database unavailable")
    end
    local begun, err = staging.begin(db, actor_id(), build_id, request_hash, page_count)
    db:release()
    if not begun then
        return build_refusal(err)
    end
    return begun
end

-- The commit point: every staged page of the build goes live in one transaction. Returns { pages }, or nil, err.
-- A timeout answers nil, { code = "timeout" }: the build may have committed, and begin_build tells.
local function commit_build(build_id, build_token, opts)
    if not access.can("create") then
        return fail(403, "denied", "You may not publish dashboard pages")
    end
    local reply, err = broker.call("commit_build", { build_id = build_id, build_token = build_token }, type(opts) == "table" and opts.timeout or nil)
    if not reply then
        if err.code == "timeout" then
            return fail(504, "timeout", err.message)
        end
        return build_refusal(err)
    end
    -- The host hears about the committed pages in this request (access-host). The warnings of a hook error
    -- come back with the answer, and the pages stay published.
    local committed = {}
    for _, page in ipairs(reply.pages or {}) do committed[#committed + 1] = { page_id = page.id, revision = page.revision } end
    return { pages = reply.pages, warnings = hook_warnings(committed) }
end

-- Removes the staged pages of a build that has not committed. Returns { removed }, or nil, err.
local function abort_build(build_id, build_token, opts)
    if not access.can("create") then
        return fail(403, "denied", "You may not publish dashboard pages")
    end
    local reply, err = broker.call("abort_build", { build_id = build_id, build_token = build_token }, type(opts) == "table" and opts.timeout or nil)
    if not reply then
        if err.code == "timeout" then
            return fail(504, "timeout", err.message)
        end
        return build_refusal(err)
    end
    return { removed = reply.removed }
end

return {
    publish = publish, check_size = check_size, MAX_BODY = MAX_BODY,
    begin_build = begin_build, commit_build = commit_build, abort_build = abort_build,
}
