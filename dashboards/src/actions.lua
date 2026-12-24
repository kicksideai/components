-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs one action of a published page (data point contract section 6, RC1-11).
-- The HTTP handler (run_action.lua) calls perform(); other code in the engine and the
-- tests call it in process, under the security context of the caller.
-- Owner: WP2 (RC1).
--
--   perform(page_id, action, body) -> http_status, envelope
--
-- body: the request body as JSON text, or as a table.
--
-- Order of checks, each before the next:
--   1. the page entry and the stored page exist, and the page declares the action   404
--   2. the viewer may see the page                                                   403 denied
--   3. the declaration exists with type kickside.dashboards.action and an args_schema   400 undeclared
--   4. the viewer has the action's permission                                        403 <permission action>
--   5. the idempotency key is present and sane, the body is well formed              400 invalid_args
--   5a. the tile (section 6.1): an action with tile_context needs one; the tile is on
--      the page, maps this action and has an installed version; params are valid;
--      each input of the tile resolves                                               400 invalid_args
--   6. only tile_args fields come from the request; server-bound args win;
--      the merged args pass args_schema                                              400 invalid_args
--   7. the log row is stored before the action runs (unique viewer + key), unless the user
--      already ran 30 calls of this action in the last minute                        429 rate_limited
--        same key, same hash, finished   -> the stored result (replayed)
--        same key, other hash            -> 409 idempotency_conflict
--        same key, still running         -> computing with the first call's token; for a slow
--                                           action the call looks at the work and runs nothing new
--   8. the declared function runs as the viewer; the end state and result are stored.
--
-- The function's error text never reaches the viewer. Only a code of the form
-- ^[a-z][a-z0-9_]{1,40}$ from the function's error details passes (for example self_target).
-- The runtime's JSON encoder cannot write null inside an object, so keys with no value
-- are left out.
local json = require("json")
local security = require("security")
local access = require("access")
local database = require("database")
local funcs = require("funcs")
local logger = require("logger")
local spec_lib = require("spec")
local check_points = require("check_points")
local check_tiles = require("check_tiles")
local claims = require("claims")
local clock = require("clock")
local shape = require("shape")
local args_lib = require("args")
local params_lib = require("params")
local point_args = require("point_args")
local log = require("action_log")
local operations = require("operations")
local entries = require("entries")
local publish_keys = require("publish_keys")

local M = {}

local OK, BAD_REQUEST, FORBIDDEN, NOT_FOUND, CONFLICT, TOO_MANY, INTERNAL_ERROR = 200, 400, 403, 404, 409, 429, 500

local MAX_BODY_BYTES = 16384
local KEY_MIN, KEY_MAX = 8, 128

local MESSAGES = {
    denied = "You may not run this action",
    invalid_args = "The arguments are not valid for this action",
    undeclared = "This action is not available",
    idempotency_conflict = "This key was already used for a different call",
    format_mismatch = "The action returned a result that does not match its declaration",
    action_failed = "The action did not complete",
    unknown_outcome = "The outcome of this call is not known",
    log_failed = "The action ran, but its result could not be stored",
    internal = "The action could not be started",
    rate_limited = "Too many calls of this action; try again in a moment",
    timeout = "The action took too long",
}

local function obj(t)
    if t == nil or next(t) == nil then
        return table.create(0, 1)
    end
    return t
end

local function now_iso()
    return clock.iso(clock.now())
end

local function plain_error(code, message)
    return { error = { code = code, message = message } }
end

-- Envelope for a state that carries an error.
local function error_envelope(action, state, code, field, message)
    local err = { code = code, message = message or MESSAGES[code] or MESSAGES.action_failed }
    if field ~= nil then
        err.field = field
    end
    return { action = action, state = state, computed_at = now_iso(), error = err }
end

-- The code of an error the function returned, if it is safe to show; else action_failed.
local function error_code(err: any)
    local code
    if type(err) == "userdata" then
        local ok, details = pcall(function()
            return err:details()
        end)
        if ok and type(details) == "table" then
            code = details.code
        end
    elseif type(err) == "table" then
        code = rawget(err, "code")
    end
    if type(code) == "string" and code:match("^[a-z][a-z0-9_]*$") and #code >= 2 and #code <= 41 then
        return code
    end
    return "action_failed"
end

-- Runs fn(db) with a database handle that is released straight after, so no handle
-- stays open while the declared function runs.
local function with_db(fn)
    local db, derr = database.get()
    if derr then
        return nil, derr
    end
    local a, b = fn(db)
    db:release()
    return a, b
end

-- Merges the request args into the action's args (contracts section 3).
--   * a key the page binds to a constant: the page's value always wins; a request value is replaced
--   * a key the page binds to a $param: the request supplies the value (the page owns the slot)
--   * a key in tile_args: the request supplies the value
--   * any other key: refused, returns nil, key
local function merge_args(page_args, tile_args, requested)
    local constants, bound, problem = args_lib.classify(page_args)
    if not constants then
        return nil, nil, problem
    end
    local allowed = {}
    for _, name in ipairs(tile_args or {}) do
        allowed[name] = true
    end
    local merged = {}
    for key, value in pairs(requested) do
        if constants[key] ~= nil then
            -- replaced below
        elseif bound[key] or allowed[key] then
            merged[key] = value
        else
            return nil, key
        end
    end
    for key, value in pairs(constants) do
        merged[key] = value
    end
    return merged
end

-- Reads the JSON body. Returns the table and the text of the body, or nil plus a reason. The text is what
-- params.parse_member needs: a decoded body has lost each null.
local function read_body(raw)
    if type(raw) == "table" then
        local text, err = json.encode(raw)
        if err or type(text) ~= "string" then
            return nil, "the body cannot be encoded"
        end
        raw = text
    end
    if type(raw) ~= "string" or raw == "" then
        return nil, "the body is empty"
    end
    if #raw > MAX_BODY_BYTES then
        return nil, "the body is too large"
    end
    local body, err = json.decode(raw)
    if err or type(body) ~= "table" then
        return nil, "the body is not a JSON object"
    end
    return body, raw
end

-- The facts of the tile that called the action (contract section 6.1). The tile must be on the page, have an
-- installed version, and map this action, defaults included. Each input of the tile gets its arguments from the
-- same steps as a read. Nothing is read from a source.
-- Returns { context, hashed }, where `hashed` is what the hash of the call holds (action_log.args_hash), or
-- { status, body } for a refusal.
local function tile_facts(id, action, row, spec, tile_id, raw)
    local function refused(field, reason)
        logger:info("dashboards: action tile refused", { page = id, action = action, field = field, reason = reason })
        return { status = BAD_REQUEST, body = error_envelope(action, "failed", "invalid_args", field) }
    end
    -- A tile that is not a text is no key of the map, so the lookup refuses it too.
    local tile = type(spec.tiles) == "table" and spec.tiles[tile_id] or nil
    if type(tile) ~= "table" then
        return refused("tile", "the tile is not on the page")
    end
    local versions = type(row.tile_versions) == "string" and json.decode(row.tile_versions) or nil
    local resolved = check_tiles.resolve(claims.scan(), tile, type(versions) == "table" and versions or {}, tile_id)
    if not resolved then
        return refused("tile", "the version of the tile is not installed")
    end
    local mapped = false
    for _, page_action in pairs(check_tiles.tile_actions(spec, tile, resolved.descriptor)) do
        mapped = mapped or page_action == action
    end
    if not mapped then
        return refused("tile", "the tile does not map this action")
    end

    local parsed, perr = params_lib.parse_member(raw, spec.params)
    if not parsed then
        return refused(perr.field, "params refused")
    end
    -- Without params, every parameter has its default (the same as `params: {}`).
    if not parsed.present then
        parsed = { present = true, values = {}, empty = {} }
    end

    local data_map = check_tiles.tile_data(spec, tile, resolved.descriptor)
    local inputs = {}
    for input in pairs(data_map) do
        inputs[#inputs + 1] = input
    end
    -- An input that the tile must have and that the page does not give is refused below as undeclared.
    for input, rule in pairs(resolved.descriptor.inputs or {}) do
        if data_map[input] == nil and claims.needs_data(rule) then
            inputs[#inputs + 1] = input
        end
    end
    table.sort(inputs)
    local data = {}
    for _, input in ipairs(inputs) do
        local field = "data." .. input
        local point_name = data_map[input]
        local page_point = point_name ~= nil and type(spec.data) == "table" and spec.data[point_name] or nil
        local decl = type(page_point) == "table" and check_points.point_decl(page_point.ref) or nil
        -- A read refuses a declaration with neither a function nor a source, so the context refuses it too.
        if not decl or not ((type(decl.meta.func) == "string" and decl.meta.func ~= "") or decl.meta.source ~= nil) then
            logger:warn("dashboards: action tile input has no declaration", { page = id, action = action, input = input })
            return { status = BAD_REQUEST, body = error_envelope(action, "failed", "undeclared", field, "This data point is not available") }
        end
        local point, fail = point_args.resolve(page_point, decl.meta, spec.params, { args = {}, params = parsed })
        if not point then
            point_args.report(fail, { page = id, action = action, input = input })
            if fail.code == "page_broken" then
                return { status = INTERNAL_ERROR, body = error_envelope(action, "failed", "page_broken", field, "The page has an argument that cannot be bound safely") }
            elseif fail.code == "source_error" then
                return { status = INTERNAL_ERROR, body = error_envelope(action, "failed", "internal") }
            end
            local message = fail.code == "undeclared" and "This data point is not available" or nil
            return { status = BAD_REQUEST, body = error_envelope(action, "failed", fail.code, field, message) }
        end
        data[input] = { ref = page_point.ref, args = point.args, no_rows = point.no_rows }
    end

    local values = {}
    local names = {}
    for name in pairs(spec.params or {}) do
        names[#names + 1] = name
    end
    table.sort(names)
    for _, name in ipairs(names) do
        local value = args_lib.value_of(parsed, spec.params[name], name)
        -- Publication does not check the default of a parameter that no query uses, so it can be a table.
        if type(value) == "table" then
            value = { default = publish_keys.canonical(json.encode(value)) }
        end
        values[#values + 1] = { name, value }
    end
    local context = { page_id = id, revision = row.revision, tile_id = tile_id, data = obj(data) }
    return { context = context, hashed = { id = tile_id, params = values, data = data } }
end

-- The envelope of a finished row: the stored result, or the stored error. The stored
-- result is converted to result_schema again, because decoding loses the difference
-- between an empty object and an empty list.
local function stored_envelope(action, row, result_schema)
    local data = {}
    if type(row.result) == "string" and row.result ~= "" then
        local decoded = json.decode(row.result)
        if type(decoded) == "table" then
            data = decoded
        end
    end
    if row.state == log.STATE_DONE then
        return { action = action, state = "done", result = obj(shape.conform(result_schema, data)), computed_at = now_iso(), replayed = true }
    end
    local code = type(data.error) == "table" and data.error.code or "action_failed"
    local env = error_envelope(action, "failed", code)
    env.replayed = true
    return env
end

local function computing_envelope(action, token, retry_after_ms)
    return {
        action = action,
        state = "computing",
        operation = token,
        retry_after_ms = retry_after_ms or operations.DEFAULT_RETRY_MS,
        computed_at = now_iso(),
    }
end

function M.perform(id, action, raw_body)
    if not spec_lib.is_page_id(id) or type(action) ~= "string" or action == "" or #action > 41 then
        return NOT_FOUND, plain_error("not_found", "Unknown page or action")
    end

    -- A host binding answers a caller who cannot view the page as for a missing page.
    if access.hides() and not access.can("view", id) then
        return NOT_FOUND, plain_error("not_found", "Unknown page or action")
    end

    -- 1. A stored page without its registry entry (after a restart) is not served.
    local entry_id = spec_lib.entry_id(id)
    local found, lookup = entries.get(entry_id)
    if not found then
        if lookup == "denied" then
            return FORBIDDEN, error_envelope(action, "denied", "denied")
        end
        return NOT_FOUND, plain_error("not_found", "Unknown page or action")
    end

    -- 2. The viewer must be able to see the page.
    local actor = security.actor()
    local viewer_id = actor and actor:id() or ""
    if viewer_id == "" then
        return FORBIDDEN, error_envelope(action, "denied", "denied")
    end
    -- The page access binding decides (access-host); the tile action permission at step 4 stays a second check.
    if not access.can("view", id) then
        if access.hides() then
            return NOT_FOUND, plain_error("not_found", "Unknown page or action")
        end
        return FORBIDDEN, error_envelope(action, "denied", "denied")
    end

    local row, qerr = with_db(function(db)
        local rows, err = db:query("SELECT spec, revision, tile_versions FROM dash_pages WHERE page_id = ? AND published = 1", { id })
        if err then
            return nil, err
        end
        return rows and rows[1] or false
    end)
    if row == nil then
        logger:error("dashboards: cannot read the page", { page = id, error = tostring(qerr) })
        return INTERNAL_ERROR, plain_error("internal", "Cannot read the page")
    end
    if row == false then
        return NOT_FOUND, plain_error("not_found", "Unknown page or action")
    end
    local spec, jerr = json.decode(row.spec)
    if jerr or type(spec) ~= "table" then
        return INTERNAL_ERROR, plain_error("internal", "Stored page is unreadable")
    end
    local page_action = type(spec.actions) == "table" and spec.actions[action] or nil
    if type(page_action) ~= "table" then
        return NOT_FOUND, plain_error("not_found", "Unknown page or action")
    end

    -- 3. The declaration is looked up now, not at publication.
    local decl = check_points.action_decl(page_action.ref)
    local meta = decl and decl.meta
    local permission = meta and meta.permission
    if not decl or type(meta.func) ~= "string" or meta.func == ""
        or type(permission) ~= "table" or type(permission.action) ~= "string" or type(permission.resource) ~= "string" then
        logger:warn("dashboards: action declaration is missing or not an action", { page = id, action = action })
        return BAD_REQUEST, error_envelope(action, "failed", "undeclared")
    end

    -- 4. The viewer needs the action's own permission. A shared page grants none.
    if not security.can(permission.action, permission.resource) then
        logger:info("dashboards: action denied", { page = id, action = action, permission = permission.action })
        return FORBIDDEN, error_envelope(action, "denied", permission.action, nil, MESSAGES.denied)
    end

    -- 5. Body and idempotency key.
    -- The second answer is the text of the body, or the reason when there is no body.
    local body, raw_text = read_body(raw_body)
    if not body then
        logger:info("dashboards: action body refused", { page = id, action = action, reason = raw_text })
        return BAD_REQUEST, error_envelope(action, "failed", "invalid_args")
    end
    local key = body.idempotency_key
    if type(key) ~= "string" or #key < KEY_MIN or #key > KEY_MAX or not key:match("^[A-Za-z0-9_.:%-]+$") then
        return BAD_REQUEST, error_envelope(action, "failed", "invalid_args", "idempotency_key")
    end
    local requested = body.args
    if requested == nil then
        requested = {}
    end
    if type(requested) ~= "table" then
        return BAD_REQUEST, error_envelope(action, "failed", "invalid_args", "args")
    end
    for k in pairs(requested) do
        if type(k) ~= "string" then
            return BAD_REQUEST, error_envelope(action, "failed", "invalid_args", "args")
        end
    end

    -- 5a. The facts of the tile (section 6.1). A call without `tile` has no context.
    local context, facts
    if body.tile == nil then
        if meta.tile_context == true then
            logger:info("dashboards: action needs its tile", { page = id, action = action })
            return BAD_REQUEST, error_envelope(action, "failed", "invalid_args", "tile")
        end
        if body.params ~= nil then
            logger:info("dashboards: action params without a tile", { page = id, action = action })
            return BAD_REQUEST, error_envelope(action, "failed", "invalid_args", "params")
        end
    else
        local built = tile_facts(id, action, row, spec, body.tile, raw_text)
        if built.status ~= nil then
            return built.status, built.body
        end
        context, facts = built.context, built.hashed
    end

    -- 6. Merge and validate.
    local merged, bad_key, problem = merge_args(page_action.args, meta.tile_args, requested)
    if problem == "mixed" then
        logger:error("dashboards: stored page mixes a constant with a $param in one arg", { page = id, action = action })
        return INTERNAL_ERROR, plain_error("page_broken", "The page has an argument that cannot be bound safely")
    end
    if not merged then
        logger:info("dashboards: action args refused", { page = id, action = action, reason = "field outside tile_args" })
        return BAD_REQUEST, error_envelope(action, "failed", "invalid_args", bad_key)
    end
    merged = obj(merged)
    if not log.within_depth(merged) then
        logger:info("dashboards: action args refused", { page = id, action = action, reason = "nested too deeply" })
        return BAD_REQUEST, error_envelope(action, "failed", "invalid_args", "args")
    end
    local valid, why = shape.validates(meta.args_schema, merged)
    if not valid then
        logger:info("dashboards: action args refused", { page = id, action = action, reason = "args_schema (" .. tostring(why) .. ")" })
        return BAD_REQUEST, error_envelope(action, "failed", "invalid_args")
    end

    -- 7. The log row, stored before the action runs.
    local result_schema = meta.result_schema or { type = "object" }
    local args_hash = log.args_hash(id, action, merged, facts)
    local now = clock.now()
    local token = operations.new_token()
    local outcome, ierr = with_db(function(db)
        return log.begin(db, {
            key = key,
            viewer_id = viewer_id,
            page_id = id,
            revision = row.revision,
            action = action,
            action_ref = decl.id,
            action_func = meta.func,
            args_hash = args_hash,
            args_redacted = log.redact(merged, meta.sensitive_fields),
            operation = token,
            now = now,
        })
    end)
    if outcome == nil then
        logger:error("dashboards: cannot store the action log row", { page = id, action = action, error = tostring(ierr) })
        return INTERNAL_ERROR, error_envelope(action, "failed", "internal")
    end
    if outcome == "limited" then
        logger:info("dashboards: action refused, call limit", { page = id, action = action })
        return TOO_MANY, error_envelope(action, "failed", "rate_limited")
    end

    -- The end of a call: the function's answer is stored and sent. operation is the token of
    -- the call in the log. binding: the token of a slow run, when this call looks at one.
    local function settle(op_token, result, ferr)
        if ferr ~= nil then
            -- The function's error text stays in the log and never reaches the viewer.
            logger:warn("dashboards: action function failed", { page = id, action = action, error = tostring(ferr) })
            local code = error_code(ferr)
            local _, serr = with_db(function(db)
                return log.finish(db, viewer_id, key, log.STATE_FAILED, { error = { code = code } }, clock.now())
            end)
            if serr then
                logger:error("dashboards: cannot store the action result", { page = id, action = action, error = tostring(serr) })
                return OK, error_envelope(action, "unknown", "log_failed")
            end
            return OK, error_envelope(action, "failed", code)
        end

        -- A function that started or checked long work answers `computing`.
        local slow, slow_err = operations.parse_computing(result)
        if slow == nil then
            logger:warn("dashboards: action gave a malformed slow result", { page = id, action = action, reason = slow_err })
            return settle(op_token, nil, "malformed slow result")
        end
        if slow then
            local _, berr2 = with_db(function(db)
                return log.set_binding(db, viewer_id, key, slow.operation, slow.retry_after_ms)
            end)
            if berr2 then
                logger:error("dashboards: cannot store the slow action", { page = id, action = action, error = tostring(berr2) })
                return OK, error_envelope(action, "unknown", "log_failed")
            end
            return OK, computing_envelope(action, op_token, slow.retry_after_ms)
        end

        -- The converted copy is what validates() checks, so that copy is stored and sent.
        local wire = type(result) == "table" and shape.conform(result_schema, result) or nil
        local ok = wire ~= nil and shape.validates(result_schema, wire)
        local state, stored, env
        if ok then
            state, stored = log.STATE_DONE, wire
            env = { action = action, state = "done", result = obj(wire), computed_at = now_iso() }
        else
            logger:warn("dashboards: action result does not match its result_schema", { page = id, action = action })
            state, stored = log.STATE_FAILED, { error = { code = "format_mismatch" } }
            env = error_envelope(action, "failed", "format_mismatch")
        end
        local _, serr = with_db(function(db)
            return log.finish(db, viewer_id, key, state, stored, clock.now())
        end)
        if serr then
            -- The row stays 'running', so a retry reports unknown and never runs the action twice.
            logger:error("dashboards: cannot store the action result", { page = id, action = action, error = tostring(serr) })
            return OK, error_envelope(action, "unknown", "log_failed")
        end
        return OK, env
    end

    if outcome == "exists" then
        local existing, ferr = with_db(function(db)
            return log.find(db, viewer_id, key)
        end)
        if not existing then
            logger:error("dashboards: cannot read the action log row", { page = id, action = action, error = tostring(ferr) })
            return INTERNAL_ERROR, error_envelope(action, "failed", "internal")
        end
        if existing.args_hash ~= args_hash then
            logger:info("dashboards: idempotency key reused with other values", { page = id, action = action })
            return CONFLICT, error_envelope(action, "failed", "idempotency_conflict")
        end
        -- The same values on another publication of the page, or on an alias that now names another
        -- declared action, are another call: neither the stored result nor the stored work is handed
        -- over, and no function runs. (A row from before action_ref was stored has none to compare.)
        if existing.revision ~= row.revision
            or (type(existing.action_ref) == "string" and existing.action_ref ~= decl.id)
            or (type(existing.action_func) == "string" and existing.action_func ~= meta.func) then
            logger:info("dashboards: idempotency key reused on another publication or action", { page = id, action = action })
            return CONFLICT, error_envelope(action, "failed", "idempotency_conflict")
        end
        if existing.state ~= log.STATE_RUNNING then
            if type(existing.result) ~= "string" then
                return OK, error_envelope(action, "unknown", "unknown_outcome")
            end
            return OK, stored_envelope(action, existing, result_schema)
        end

        -- Still running: the first call has not ended.
        local op_token = existing.operation
        if type(op_token) ~= "string" or op_token == "" then
            -- A row from before slow actions: no token to give.
            logger:warn("dashboards: action with no stored result is not run again", { page = id, action = action })
            return OK, error_envelope(action, "unknown", "unknown_outcome")
        end
        if now - (existing.created_at or now) >= log.RUN_TIMEOUT then
            if type(existing.binding_token) ~= "string" then
                -- The first call never reported an end: the action may or may not have happened,
                -- so it does not run again.
                logger:warn("dashboards: action with no stored result is not run again", { page = id, action = action })
                return OK, error_envelope(action, "unknown", "unknown_outcome")
            end
            with_db(function(db)
                return log.finish(db, viewer_id, key, log.STATE_FAILED, { error = { code = "timeout" } }, now)
            end)
            return OK, error_envelope(action, "failed", "timeout")
        end
        if type(existing.binding_token) ~= "string" then
            -- The first call is inside the function, or the work has no token: it runs nothing again.
            return OK, computing_envelope(action, op_token, existing.retry_after_ms)
        end
        -- A slow action: look at the work with the function's own token. It never starts new work.
        local result, rerr = funcs.new():call(meta.func, {
            args = merged,
            action_id = decl.id,
            idempotency_key = key,
            operation = existing.binding_token,
            context = context,
        })
        return settle(op_token, result, rerr)
    end

    -- 8. Run as the viewer.
    local result, ferr = funcs.new():call(meta.func, {
        args = merged,
        action_id = decl.id,
        idempotency_key = key,
        context = context,
    })
    return settle(token, result, ferr)
end


return M
