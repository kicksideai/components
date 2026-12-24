-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reads one point of a published page (data point contract sections 3 to 5, 9).
-- Finds the point in the stored page, checks access, validates args, calls the
-- declared function as the caller, checks the output shape and returns the
-- result envelope. Used by the HTTP handler (read_point.lua) and callable in
-- process: it runs under the security context of the caller, so a caller must
-- have the viewer's identity.
-- Owner: WP2 (RC1).
--
--   read(page_id, point_name, args, opts) -> http_status, body, info
--
-- args: a table of string keys (the decoded `args` of the request), or nil.
-- opts: { operation = <token of a slow result>, args_error = <reason>, version_only = <true>, params = <params> }.
--   params: the `params` of the request (data point contract section 4.1): the text of the params object
--   (the HTTP handler gives it), or the value that params.parse returned for it (a caller that parses once
--   and reads several times gives that). The read parses the text with the parameters of the page, after
--   the checks of the page and the point, so a refused viewer never learns that the text was wrong.
--   operation: the token an earlier `computing` answer carried. The read then follows
--   that run and starts no new one (section 4.4).
--   args_error: the caller could not decode the arguments. The read still checks
--   the page and the access first, then answers invalid_args.
--   version_only: the tile asks for the version of a point that declares `live.version` (live contract
--   section 12). The read does every check up to the arguments, with a read limit of its own, calls the
--   version function as the caller and answers { point, state = "version", version }. The point's own
--   function does not run. The version is a string, a number, or false ("no version for these arguments").
-- body is the result envelope, or { error = { code, message } } for 404 and 500.
-- Internal info carries the publish revision, the read notice keys, or a page access refusal.
-- Slow results (operations) and subscriptions bind to it: a new publication changes it.
-- The runtime's JSON encoder cannot write null inside an object, so keys with no
-- value are left out; empty cells inside frame rows are the marker frame.null, which
-- frame.encode writes as JSON null.
local json = require("json")
local security = require("security")
local access = require("access")
local database = require("database")
local read_memory = require("read_memory")
local entries = require("entries")
local funcs = require("funcs")
local module_call = require("module_call")
local time = require("time")
local logger = require("logger")
local clock = require("clock")
local spec_lib = require("spec")
local check_points = require("check_points")
local check_tiles = require("check_tiles")
local mapper_call = require("mapper_call")
local live_compile = require("live_compile")
local live_topic = require("live_topic")
local shape = require("shape")
local point_args = require("point_args")
local params_lib = require("params")
local frame = require("frame")
local operations = require("operations")
local point_meta = require("point_meta")
local kept_results = require("kept_results")

local M = {}

local OK, BAD_REQUEST, FORBIDDEN, NOT_FOUND, TOO_MANY, INTERNAL_ERROR = 200, 400, 403, 404, 429, 500

-- The read limit of one viewer on one page (RC1 decision G): a token bucket that refills at
-- READ_RATE tokens per second up to READ_BURST. A tile with change notices reads twice when the page
-- loads (the plain read, then the read of its subscribe), so a page of 30 tiles, the most a page can
-- have, needs 60 reads at once. Only a sustained flood is refused.
M.READ_RATE = read_memory.READ_RATE
M.READ_BURST = read_memory.READ_BURST
-- The most bytes of the `args` of a request (the HTTP handler refuses more).
M.MAX_ARGS_BYTES = 8192
-- How long a point may take when its declaration sets no deadline_ms.
M.DEFAULT_DEADLINE_MS = 10000
-- The most time a read gives the version function that takes the baseline of a tile's poll (live contract section 12).
M.BASELINE_DEADLINE_MS = 3000

local MESSAGES = {
    denied = "You may not view this page",
    -- The same code when the viewer may see the page but its data source refuses the viewer.
    source_denied = "You may not read the data of this tile",
    invalid_args = "The arguments are not valid for this data point",
    format_mismatch = "The data does not match the declared format",
    invalid_options = "A value for this tile is not valid",
    source_error = "The data source failed",
    mapping_failed = "The data could not be mapped",
    undeclared = "This data point is not available",
    timeout = "The data point took too long",
    expired = "The slow result is no longer available",
    rate_limited = "Too many reads; try again in a moment",
    bad_version = "The version function did not return a string or a number",
}

local function empty_object()
    return table.create(0, 1)
end

local function obj(t)
    if t == nil or next(t) == nil then
        return empty_object()
    end
    return t
end

local function now_iso()
    return clock.iso(clock.now())
end

local function failure(status, code, message)
    return status, { error = { code = code, message = message } }
end

local function not_found()
    return failure(NOT_FOUND, "not_found", "Unknown page or data point")
end

-- Runs fn(db) with a database handle that is released straight after, so no handle
-- stays open while a declared function runs.
local function with_db(fn)
    local db, derr = database.get()
    if derr then
        return nil, derr
    end
    local a, b = fn(db)
    db:release()
    return a, b
end

-- Envelope for a state that carries an error. where: { tile, slot } of a tile
-- that could not take the data.
local function error_envelope(point, state, code, ctx, input, field, where)
    local err = { code = code, message = MESSAGES[code] }
    if input ~= nil then
        err.input = input
    end
    if field ~= nil then
        err.field = field
    end
    if where ~= nil then
        err.tile = where.tile
        err.slot = where.slot
    end
    local env = {
        point = point,
        state = state,
        computed_at = now_iso(),
        completeness = "complete",
        warnings = {},
        error = err,
    }
    if ctx then
        env.source_title = ctx.source_title
        env.args = ctx.args
    end
    return env
end

-- The answer to a refusal of point_args.resolve: the status and the envelope of a read.
local function point_refusal(point, meta, fail, info)
    if fail.code == "page_broken" then
        local s_, b_ = failure(INTERNAL_ERROR, "page_broken", "The page has an argument that cannot be bound safely")
        return s_, b_, info
    elseif fail.code == "source_error" then
        return OK, error_envelope(point, "failed", "source_error"), info
    end
    local ctx = fail.args and { source_title = meta.title, args = fail.args } or nil
    return BAD_REQUEST, error_envelope(point, "failed", fail.code, ctx, fail.input, fail.field), info
end

-- A data source refused the viewer. The code stays "denied" (403), and the message says that the
-- data is refused, because the viewer passed the page check.
local function source_denied(point)
    local env = error_envelope(point, "denied", "denied")
    env.error.message = MESSAGES.source_denied
    return env
end

-- A counter failure must never block a read.
local function over_limit(viewer, page_id, now)
    local refused = read_memory.take(viewer, page_id, now)
    if refused == nil then
        logger:warn("dashboards: read limit cannot be counted", { page = page_id })
    end
    return refused == true
end

M.over_limit = over_limit

-- Decodes the `args` text of a request: absent means {}. Returns a table of string keys, or nil plus
-- a reason. The HTTP handler calls it, so the size limit and the object check have one home.
function M.parse_args(raw)
    if raw == nil or raw == "" then
        return {}
    end
    if #raw > M.MAX_ARGS_BYTES then
        return nil, "args is too large"
    end
    local value, err = json.decode(raw)
    if err or type(value) ~= "table" then
        return nil, "args is not a JSON object"
    end
    for k in pairs(value) do
        if type(k) ~= "string" then
            return nil, "args is not a JSON object"
        end
    end
    return value
end

-- The data of an answer with no rows (data point contract section 4.1.2): a frame with the declared fields and an empty list of
-- rows, or an empty object for a record. Nil for any other output, which cannot give an empty answer.
local EMPTY_FRAMES = { scalar = true, series = true, category = true, table = true, options = true }

function M.empty_data(output)
    if type(output) ~= "table" then
        return nil
    end
    if output.shape == "record" then
        return table.create(0, 1)
    end
    if EMPTY_FRAMES[output.shape] and type(output.fields) == "table" and #output.fields > 0 then
        local fields = {}
        for i, f in ipairs(output.fields) do
            if type(f) ~= "table" then
                return nil
            end
            local field = {}
            for k, v in pairs(f) do
                field[k] = v
            end
            -- The output of a page may leave nullable out, and a frame must have it.
            if field.nullable == nil then
                field.nullable = false
            end
            fields[i] = field
        end
        return { schema = shape.FRAME, fields = fields, rows = {} }
    end
    return nil
end

-- Calls a declared function and stops waiting for it after ms milliseconds. When the deadline
-- passes, the call is cancelled and its result is dropped. The deadline bounds the wait: whether
-- the cancelled function stops running depends on the runtime (see the test "a read that outlasts
-- its deadline"). Returns the function's value, or nil plus an error.
local function call_with_deadline(executor, function_id, input, ms)
    local future, aerr = executor:async(function_id, input)
    if aerr ~= nil then
        return nil, aerr
    end
    local timer, terr = time.timer(ms .. "ms")
    if terr then
        future:cancel()
        return nil, terr
    end
    local timer_ch = timer:channel()
    local done_ch = future:channel()
    local picked = channel.select({ done_ch:case_receive(), timer_ch:case_receive() })
    if picked.channel ~= done_ch then
        local _, cerr = future:cancel()
        if cerr ~= nil then
            logger:warn("dashboards: a call past its deadline could not be cancelled", { id = function_id, error = tostring(cerr) })
        end
        return nil, "deadline exceeded: the call took longer than " .. ms .. " ms"
    end
    timer:stop()
    local payload, rerr = future:result()
    if rerr ~= nil then
        return nil, rerr
    end
    if payload == nil then
        return nil
    end
    local value, derr = payload:data()
    if derr ~= nil then
        return nil, derr
    end
    return value
end

-- The code of an error a function or a source returned: the code of an error table, or of the
-- details of an error value, or denied for an error of the kind PermissionDenied. Anything else is nil.
-- A function refuses the viewer with: return nil, errors.new({ kind = errors.PERMISSION_DENIED,
-- message = "...", details = { code = "denied" } }). A bare table is not an error to the runtime.
local function error_code(err: any)
    local code
    if type(err) == "userdata" then
        local ok, details = pcall(function()
            return err:details()
        end)
        if ok and type(details) == "table" then
            code = details.code
        end
        -- An error of the kind PermissionDenied refuses the viewer too.
        if code == nil then
            local kok, kind = pcall(function()
                return err:kind()
            end)
            if kok and type(kind) == "string" and string.lower(kind) == "permissiondenied" then
                code = "denied"
            end
        end
    elseif type(err) == "table" then
        code = rawget(err, "code")
    end
    if type(code) == "string" then
        return code
    end
    return nil
end

-- True when a function error is the end of its deadline.
local function is_timeout(err)
    local text = string.lower(tostring(err))
    return text:find("deadline", 1, true) ~= nil or text:find("timeout", 1, true) ~= nil
        or text:find("timed out", 1, true) ~= nil or text:find("context canceled", 1, true) ~= nil
end

local function deadline_of(meta)
    local d = meta.deadline_ms
    if type(d) == "number" and d > 0 then
        return math.floor(d)
    end
    return M.DEFAULT_DEADLINE_MS
end

local function valid_read(page_id, point)
    return spec_lib.is_page_id(page_id) and type(point) == "string" and point ~= "" and #point <= 41
end

local function limit_refused(viewer, page_id, opts, now)
    return over_limit(viewer, opts and opts.version_only and (page_id .. "#version") or page_id, now)
end

-- A boolean decision comes only from the fallback entry, never from request options.
local function read(page_id, point, requested, opts, executor, uncached, refused)
    opts = opts or {}
    if not valid_read(page_id, point) then
        return not_found()
    end

    -- A host binding decides before the registry is asked: the registry answers a page that exists and one that
    -- does not in different ways (403 or 404), and a refused viewer must see no difference (access-host).
    local hidden = access.hides()
    local page, qerr
    if hidden then page, qerr = read_memory.page(page_id) end
    if hidden and (not page or not access.can("view", page_id, { read_page = page })) then
        local status, body = not_found()
        return status, body, { page_refused = true }
    end

    -- A stored page without its registry entry (after a restart) is not served.
    local entry_id = spec_lib.entry_id(page_id)
    local found, lookup = entries.get(entry_id)
    if not found then
        if lookup == "denied" then
            return FORBIDDEN, error_envelope(point, "denied", "denied")
        end
        return not_found()
    end

    -- The page access binding decides (access-host). A host binding answers a refused viewer as for a
    -- missing page; the default binding keeps the 403 of a plain app.
    if not hidden and not access.can("view", page_id) then
        return FORBIDDEN, error_envelope(point, "denied", "denied"), { page_refused = true }
    end

    local actor = security.actor()
    local viewer = actor and actor:id() or ""
    local now = clock.now()

    if not hidden then page, qerr = read_memory.page(page_id) end
    if qerr then
        return failure(INTERNAL_ERROR, "internal", "Cannot read the page")
    end
    if not page then return not_found() end
    local info = { revision = page.revision }

    -- A version read has a limit of its own, so a page that polls many versions never uses up the reads of its tiles.
    if refused == nil then refused = limit_refused(viewer, page_id, opts, now) end
    if refused then
        logger:info("dashboards: read refused, rate limit", { page = page_id, point = point })
        return TOO_MANY, error_envelope(point, "failed", "rate_limited"), info
    end

    local spec, jerr = json.decode(page.spec)
    if jerr or type(spec) ~= "table" or type(spec.data) ~= "table" then
        local s_, b_ = failure(INTERNAL_ERROR, "internal", "Stored page is unreadable")
        return s_, b_, info
    end
    local page_point = spec.data[point]
    if type(page_point) ~= "table" then
        local s_, b_ = not_found()
        return s_, b_, info
    end

    -- The registry version is taken before the declaration, so a change between the two gives a
    -- key of the older version, which the next read misses.
    local registry_at_start = not uncached and kept_results.registry_version()

    -- The declaration is looked up now, not at publication. A point has either
    -- a function or a source (read through the mapper call), not neither.
    local decl = check_points.point_decl(page_point.ref)
    local meta = decl and decl.meta
    local has_func = meta ~= nil and type(meta.func) == "string" and meta.func ~= ""
    local has_source = meta ~= nil and not has_func and meta.source ~= nil
    if not decl or not (has_func or has_source) then
        logger:warn("dashboards: point declaration is missing or not a point", { page = page_id, point = point })
        return BAD_REQUEST, error_envelope(point, "failed", "undeclared"), info
    end

    if requested == nil then
        requested = {}
        if opts.args_error then
            logger:info("dashboards: args refused", { page = page_id, point = point, reason = opts.args_error })
            return BAD_REQUEST, error_envelope(point, "failed", "invalid_args"), info
        end
    end
    -- The params of the request are parsed once, here. Every later step and every other path of this read
    -- takes this value and never reads the request again.
    local request = opts.params
    if type(request) == "string" then
        local parsed, perr = params_lib.parse(request, spec.params)
        request = parsed or { present = true, values = {}, empty = {}, error = perr }
    end
    if type(request) == "table" and request.error then
        local field = type(request.error) == "table" and request.error.field or "params"
        logger:info("dashboards: params refused", { page = page_id, point = point, field = field })
        return BAD_REQUEST, error_envelope(point, "failed", "invalid_args", nil, "main", field), info
    end
    local resolved, fail = point_args.resolve(page_point, meta, spec.params, { args = requested, params = request })
    if not resolved then
        point_args.report(fail, { page = page_id, point = point })
        return point_refusal(point, meta, fail, info)
    end
    local params_text = type(request) == "table" and request.present ~= false and request.text or nil
    -- The live settings of this read carry the params of the request into the subscription address.
    local live_opts = { stream = opts.stream, params = params_text }

    -- An open point has no output of its own: each page sets it on its data entry (mapper contract 4.2).
    local output = meta.mapping == "open" and page_point.output or meta.output

    -- An empty value of a marker with when_empty: the source, its version function and the mapper stay
    -- uncalled, and the answer comes from the declared output (section 4.1.2).
    if resolved.no_rows then
        local data = M.empty_data(output)
        if data == nil then
            logger:error("dashboards: no_rows needs an output with fields or a record", { page = page_id, point = point })
            local s_, b_ = failure(INTERNAL_ERROR, "page_broken", "The page has an argument that cannot be bound safely")
            return s_, b_, info
        end
        if opts.version_only then
            return OK, { point = point, state = "version", version = false, computed_at = now_iso() }, info
        end
        local state = shape.check(output, data)
        -- An empty record has no members, so the tile rules about its members do not apply.
        local tile_ok = state and (output.shape == "record" or check_tiles.check_read(spec, point, data, nil, true))
        if not tile_ok then
            logger:warn("dashboards: the empty answer does not fit the output or a tile", { page = page_id, point = point })
            return OK, error_envelope(point, "failed", "format_mismatch", nil, "main", "data"), info
        end
        local env = {
            point = point,
            state = state,
            data = obj(shape.wire_data(output, data)),
            source_title = meta.title,
            computed_at = now_iso(),
            completeness = "complete",
            warnings = {},
        }
        -- No source was read, so the answer is never a live read.
        point_meta.apply_result(env, nil, false)
        local declared = live_compile.for_input(page_id, point, decl, {}, live_opts)
        if declared then
            declared.version = nil
            env.live = next(declared) ~= nil and obj(declared) or nil
        end
        return OK, env, info
    end

    local ctx = { source_title = meta.title, args = resolved.args }

    -- Calls the version function as the caller. Returns the version (a string, a number or false) or nil plus
    -- an error and the code a version read answers it with.
    local function ask_version(version_id, limit_ms)
        local value, verr = call_with_deadline(executor, version_id, { point_id = decl.id, args = ctx.args }, limit_ms or deadline_of(meta))
        if verr ~= nil then
            return nil, verr, (type(verr) ~= "table" and is_timeout(verr)) and "timeout" or "source_error"
        end
        -- false means "this point has no version": the tile stops asking until its next full read.
        if value ~= false and not point_meta.is_version(value) then
            return nil, "not a version", "bad_version"
        end
        return value
    end

    local bind = {
        viewer = viewer,
        page_id = page_id,
        revision = info.revision,
        point = point,
        args_hash = operations.args_hash(page_id, point, ctx.args),
    }

    -- A refusal of the viewer drops the viewer's last good result for this point and these arguments, so
    -- a later `computing` answer cannot show it, and the runs, so their tokens no longer give
    -- the rows (data point contract section 4.4).
    local function drop_last_good()
        local _, err = with_db(function(db)
            local _, derr = operations.drop_runs(db, bind)
            local _, lerr = operations.drop_last_good(db, bind)
            return nil, derr or lerr
        end)
        if err then
            logger:warn("dashboards: cannot drop last good result", { page = page_id, point = point, error = tostring(err) })
        end
    end

    local baseline_id = live_topic.version_of(meta)
    local registry_version = baseline_id and registry_at_start
    local function drop_kept()
        if not registry_version then return end
        kept_results.drop(kept_results.key(bind, ctx.args, decl.id, registry_version, false))
    end

    -- A version read stops here: it calls the version function as the caller and never the point's function.
    if opts.version_only then
        local version_id = baseline_id
        if not version_id then
            return BAD_REQUEST, error_envelope(point, "failed", "undeclared", ctx), info
        end
        local value, verr, vcode = ask_version(version_id)
        if value == nil then
            if error_code(verr) == "denied" then
                drop_last_good()
                drop_kept()
                logger:info("dashboards: version function refused the viewer", { page = page_id, point = point })
                return FORBIDDEN, error_envelope(point, "denied", "denied"), info
            end
            logger:warn("dashboards: version function failed", { page = page_id, point = point, version = version_id, code = vcode, error = tostring(verr) })
            return OK, error_envelope(point, "failed", vcode, ctx), info
        end
        return OK, { point = point, state = "version", version = value, computed_at = now_iso(), args = ctx.args }, info
    end

    -- A normal read of a point with a version function takes the version BEFORE the data and hands it to the tile
    -- as the baseline of its poll: any change after that shows at the next poll, so the tile never keeps data that is
    -- older than its baseline. A failed version call leaves no baseline. A refusal stops the read.
    local baseline, version_at
    local started_at = baseline_id and time.now():unix_nano()
    if baseline_id then
        local value, verr, vcode = ask_version(baseline_id, math.min(deadline_of(meta), M.BASELINE_DEADLINE_MS))
        if value ~= nil then
            baseline = value
            version_at = clock.now()
        elseif error_code(verr) == "denied" then
            drop_last_good()
            drop_kept()
            logger:info("dashboards: version function refused the viewer before a read", { page = page_id, point = point })
            return FORBIDDEN, source_denied(point), info
        else
            logger:info("dashboards: no baseline version for a read", { page = page_id, point = point, code = vcode, error = tostring(verr) })
        end
    end

    -- The live settings of this read: the declared settings, changed by the read's change mode
    -- (real-time contract section 8).
    local function live_of(pmeta, stale)
        local declared = live_compile.for_input(page_id, point, decl, ctx.args, live_opts)
        local changes = pmeta and pmeta.changes
        local keys = changes and changes.notices
        local notice_url
        -- The result that ends a slow run offers no subscription: the read of a subscribe has no token, so it
        -- would start the next run, whose result would subscribe again. The tile keeps its version poll.
        if not stale and opts.operation == nil and keys and #keys > 0 then
            -- Called only when the read's mode would be version. The keys go to the subscription
            -- endpoints only when change notices are on and every reader declares its notices.
            notice_url = function()
                local readers = {}
                for i, key in ipairs(keys) do
                    readers[i] = key.reader
                end
                local result = funcs.new():call("kickside.dashboards:data_lookup", { notice_readers = readers })
                if type(result) ~= "table" or result.enabled ~= true or type(result.notices) ~= "table" then
                    return nil
                end
                for _, reader in ipairs(readers) do
                    if result.notices[reader] ~= true then
                        return nil
                    end
                end
                info.keys = keys
                return live_compile.subscribe_url(page_id, point, opts.stream == false, params_text)
            end
        end
        local live = live_compile.for_read(declared, {
            baseline = baseline,
            changes = changes,
            notice_url = notice_url,
            version = pmeta and pmeta.version,
            poll_ms = pmeta and pmeta.changes and not (declared and declared.version) and live_compile.poll_ms() or nil,
        })
        return live and obj(live)
    end

    local function data_meta(env, pmeta, computed_at, stale)
        env.computed_at = clock.iso(computed_at)
        point_meta.apply_result(env, pmeta, meta.live_read)
        env.live = live_of(pmeta, stale)
    end

    -- Builds the envelope of data that came out of the function: the output check, the check
    -- of every tile that reads the point, then ready or empty. pmeta: the validated $meta of the
    -- result, kept with it as the last good result.
    local function conclude(data, pmeta, computed_at, keep)
        local state, serr = shape.check(output, data)
        if not state then
            logger:warn("dashboards: format mismatch", { page = page_id, point = point, field = serr.field })
            return OK, error_envelope(point, "failed", "format_mismatch", ctx, "main", serr.field)
        end

        -- Every tile that reads this point must be able to take the data.
        local tile_ok, terr = check_tiles.check_read(spec, point, data)
        if not tile_ok then
            terr = type(terr) == "table" and terr or {}
            logger:warn("dashboards: tile cannot take the data", { page = page_id, point = point, tile = terr.tile, field = terr.field })
            return OK, error_envelope(point, "failed", terr.code == "invalid_options" and "invalid_options" or "format_mismatch", ctx, terr.input, terr.field, terr)
        end

        local env = {
            point = point,
            state = state,
            data = obj(shape.wire_data(output, data)),
            source_title = meta.title,
            args = ctx.args,
            completeness = "complete",
            warnings = {},
        }
        -- Data the JSON writer cannot carry is a format problem, not an empty answer.
        local _, eerr = frame.encode(env.data)
        if eerr then
            logger:warn("dashboards: data cannot be encoded", { page = page_id, point = point, error = tostring(eerr) })
            return OK, error_envelope(point, "failed", "format_mismatch", ctx, "main", "data")
        end
        data_meta(env, pmeta, computed_at)
        -- Keep it as the last good result, for a later `computing` answer.
        if keep ~= false then
            local _, kerr = with_db(function(db)
                return operations.save_last_good(db, bind, point_meta.wrap(data, pmeta), computed_at)
            end)
            if kerr then
                logger:warn("dashboards: last good result not kept", { page = page_id, point = point, error = tostring(kerr) })
            end
        end
        return OK, env
    end

    -- The envelope of a `computing` answer. It carries the last good result, marked stale,
    -- when this viewer has a kept one on this point.
    local function computing_envelope(token, retry_after_ms)
        local env = {
            point = point,
            state = "computing",
            operation = token,
            retry_after_ms = retry_after_ms,
            computed_at = now_iso(),
            source_title = meta.title,
            args = ctx.args,
            completeness = "complete",
            warnings = {},
        }
        local stored, saved_at = with_db(function(db)
            return operations.last_good(db, bind, now)
        end)
        local last, last_meta = point_meta.unwrap(stored, "data")
        if saved_at and type(last) == "table" and shape.check(output, last) then
            env.data = obj(shape.wire_data(output, last))
            env.stale = true
            data_meta(env, last_meta, saved_at, true)
        else
            env.live = live_of()
        end
        return env
    end

    -- ── following a slow result ──────────────────────────────────────
    local follow
    if opts.operation ~= nil then
        local row, ferr = with_db(function(db)
            operations.purge(db, now)
            return operations.find(db, opts.operation)
        end)
        if ferr then
            logger:error("dashboards: cannot read the operation", { page = page_id, point = point, error = tostring(ferr) })
            return INTERNAL_ERROR, error_envelope(point, "failed", "source_error", ctx), info
        end
        -- An unknown or expired token, or a token that belongs to another viewer, page,
        -- publication, point or argument values, gets one and the same answer.
        if not row or not operations.bound(row, bind) or (row.state ~= operations.RUNNING and now >= row.expires_at) then
            return OK, error_envelope(point, "failed", "expired", ctx), info
        end
        if row.state == operations.DONE then
            local done, done_meta = point_meta.unwrap(operations.result(row), "data")
            -- The kept meta holds the version of the rows. The version of this read is newer than they are.
            if baseline ~= false then
                baseline = nil
            end
            local status, env = conclude(done, done_meta, tonumber(row.finished_at), false)
            return status, env, info
        elseif row.state == operations.FAILED then
            local stored = operations.result(row)
            local err = type(stored) == "table" and type(stored.error) == "table" and stored.error or {}
            if err.code == "denied" then
                drop_kept()
                return FORBIDDEN, source_denied(point), info
            end
            return OK, error_envelope(point, "failed", err.code or "source_error", ctx, err.input, err.field), info
        elseif row.state == operations.TIMED_OUT then
            return OK, error_envelope(point, "failed", "timeout", ctx), info
        end
        -- running
        if now >= row.expires_at then
            with_db(function(db)
                return operations.finish(db, row.token, operations.TIMED_OUT, nil, now)
            end)
            return OK, error_envelope(point, "failed", "timeout", ctx), info
        end
        follow = row
    end

    local claim
    if registry_version and opts.operation == nil and point_meta.is_version(baseline) then
        local key, private = kept_results.key(bind, ctx.args, decl.id, registry_version, kept_results.shared(meta, ctx.args))
        if key then
            local hit
            hit, claim = kept_results.begin(key, private, baseline, deadline_of(meta), call_with_deadline)
            if hit then
                local status, env = conclude(hit.data, hit.meta, hit.computed_at, false)
                if env.data_as_of_basis == "fetched" then
                    env.data_as_of = clock.iso(version_at)
                end
                return status, env, info
            end
        end
    end

    -- ── the call ─────────────────────────────────────────────────────
    local data, call_err, pmeta
    local call_operation = follow and follow.binding_token or nil
    if has_func then
        -- The call runs under the caller's own identity and access, and stops at the deadline.
        data, call_err = call_with_deadline(executor, meta.func, {
            args = ctx.args,
            point_id = decl.id,
            point_meta = meta,
            operation = call_operation,
        }, deadline_of(meta))
    else
        -- The source and the mapper run as a function, so they stop at the same deadline.
        local reply, rerr = call_with_deadline(executor, "kickside.dashboards:resolve_point", {
            decl = decl,
            page_entry = page_point,
            args = ctx.args,
            context = {
                page_id = page_id,
                point = point,
                point_id = decl.id,
                operation = call_operation,
                spec = spec,
            },
        }, deadline_of(meta))
        if rerr ~= nil then
            call_err = rerr
        elseif type(reply) == "table" then
            data, call_err = reply.data, reply.err
            pmeta = type(reply.info) == "table" and reply.info.meta or nil
        end
    end

    -- How a failed call ends: with a code the viewer sees. The error text stays in the log.
    local function failed_call(call_err: any)
        kept_results.finish(claim)
        local code = "source_error"
        -- A refusal returns 403 with the fixed denial message and drops the kept result.
        if error_code(call_err) == "denied" then
            code = "denied"
            drop_last_good()
            drop_kept()
            logger:info("dashboards: point refused the viewer", { page = page_id, point = point })
        elseif type(call_err) ~= "table" and is_timeout(call_err) then
            code = "timeout"
            logger:warn("dashboards: point timed out", { page = page_id, point = point })
        elseif has_func then
            logger:warn("dashboards: point function failed", { page = page_id, point = point,
                error = tostring(type(call_err) == "table" and call_err.message or call_err) })
        else
            code = type(call_err) == "table" and type(call_err.code) == "string" and call_err.code or "mapping_failed"
            logger:warn("dashboards: point mapping failed", { page = page_id, point = point,
                error = tostring(type(call_err) == "table" and call_err.message or call_err) })
        end
        -- A format_mismatch of a mapper names the field that does not fit (a field name, never the error text).
        local input, field
        if code == "format_mismatch" and type(call_err) == "table" and type(call_err.field) == "string"
            and call_err.field ~= "" and #call_err.field <= 200 then
            input, field = "main", call_err.field
        end
        if follow then
            with_db(function(db)
                return operations.finish(db, follow.token, code == "timeout" and operations.TIMED_OUT or operations.FAILED,
                    { error = { code = code, input = input, field = field } }, now)
            end)
        end
        if code == "denied" then
            return FORBIDDEN, source_denied(point), info
        end
        return OK, error_envelope(point, "failed", code, ctx, input, field), info
    end

    if call_err ~= nil then
        return failed_call(call_err)
    end

    -- A function that started or checked long work answers `computing`.
    local slow, slow_err = operations.parse_computing(data)
    if slow == nil then
        return failed_call(slow_err)
    end
    if not slow and has_func then
        local inner, merr
        inner, pmeta, merr = point_meta.unwrap(data, "data")
        if merr ~= nil then
            return failed_call({ code = "source_error", message = "the function returned an invalid $meta envelope: " .. merr })
        end
        data = inner
    end
    if slow then
        kept_results.finish(claim)
        if follow then
            return OK, computing_envelope(follow.token, slow.retry_after_ms), info
        end
        local token, cerr = with_db(function(db)
            operations.purge(db, now)
            return operations.create(db, {
                viewer = viewer,
                page_id = page_id,
                revision = info.revision,
                point = point,
                args_hash = bind.args_hash,
                binding_token = slow.operation,
                version = point_meta.is_version(baseline) and baseline or nil,
                now = now,
            })
        end)
        if not token then
            logger:error("dashboards: cannot store the slow result", { page = page_id, point = point, error = tostring(cerr) })
            return OK, error_envelope(point, "failed", "source_error", ctx), info
        end
        return OK, computing_envelope(token, slow.retry_after_ms), info
    end

    -- The rows of a run are as old as its start, so they carry the version of the start. The version that this read
    -- took may be newer, and the tile's poll would then see no difference. When the version of the start is unknown,
    -- the result names none.
    if follow and baseline ~= false then
        baseline = nil
        local started_version = operations.started_version(follow)
        if started_version ~= nil and not (pmeta and pmeta.version ~= nil) then
            pmeta = pmeta or point_meta.validate({})
            pmeta.version = started_version
        end
    end

    local computed_at = clock.now()
    local status, env = conclude(data, pmeta, computed_at)
    if claim and (env.state == "ready" or env.state == "empty") then
        kept_results.finish(claim, {
            version = pmeta and pmeta.version or baseline,
            data = data,
            meta = pmeta,
            computed_at = computed_at,
            started_at = started_at,
        })
    else
        kept_results.finish(claim)
    end
    if follow then
        -- The run ended on this read: keep its end for the repeated reads of the token.
        with_db(function(db)
            if env.state == "ready" or env.state == "empty" then
                return operations.finish(db, follow.token, operations.DONE, point_meta.wrap(data, pmeta), computed_at)
            end
            local err = env.error or {}
            return operations.finish(db, follow.token, operations.FAILED,
                { error = { code = err.code, input = err.input, field = err.field } }, now)
        end)
    end
    return status, env, info
end

function M.uncached(page_id, point, requested, opts, refused)
    local executor, err = module_call.executor()
    if executor then return read(page_id, point, requested, opts, executor, true, refused) end
    logger:warn("dashboards: uncached read scope unavailable", { error = tostring(err) })
    return OK, error_envelope(point, "failed", "source_error")
end

function M.read(page_id, point, requested, opts)
    local executor, err = module_call.executor()
    if executor then return read(page_id, point, requested, opts, executor, false) end
    logger:warn("dashboards: using uncached read", { error = tostring(err) })
    if not valid_read(page_id, point) then return not_found() end
    -- The fallback cannot call the counter. Apply its decision after the usual access and page checks.
    local actor = security.actor()
    local refused = limit_refused(actor and actor:id() or "", page_id, opts, clock.now())
    local reply, call_err = funcs.new():call("kickside.dashboards:read_uncached", {
        refused = refused,
        page_id = page_id, point = point, args = requested, opts = opts,
    })
    if not call_err and type(reply) == "table" then return reply.status, reply.body, reply.info end
    return OK, error_envelope(point, "failed", "source_error")
end

return M
