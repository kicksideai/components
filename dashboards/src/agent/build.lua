-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The build of the BuildDashboard tool (discovery contract section 4, RC1-01). It runs as the user
-- the agent works for and gives all or nothing:
--   1. plan.compile checks the whole request against the catalogue and builds every page's spec
--      (rows included);
--   2. every spec is checked again as the engine checks a publication, without publishing it;
--   3. a page whose title or route another page (stored, in the registry, or in the same request)
--      already uses is refused with page_exists: a build never replaces a page;
--   4. pages are staged, then committed together. A failure before commit aborts the staged build.
-- It returns the answer of the tool: { ok = true, pages = [...] } or { ok = false, errors = [...] }
-- where each error is { page, tile, field, code, message }.
local json = require("json")
local registry = require("registry")
local logger = require("logger")
local access = require("access")
local database = require("database")
local plan_lib = require("plan")
local spec_lib = require("spec")
local routes = require("routes")
local publish_lib = require("publish")
local check_layout = require("check_layout")
local check_tiles = require("check_tiles")
local page_store = require("page_store")
local staging = require("staging")
local uuid = require("uuid")
local css_check = require("css_check")
local claims = require("claims")
local static_text = require("static_text")
local preview = require("preview")
local args_lib = require("args")
local point_args = require("point_args")
local env = require("env")
local time = require("time")
local security = require("security")

local M = {}

local HINT = "Fix every error and call BuildDashboard again with the whole request."
-- The rule for places that stay too small. A user expects a page, so a small place does not keep it back.
M.AFTER_TWO_TRIES = "When two repair tries leave only too_small entries or warnings, publish with accept_small_slots: true and name them in your answer."
local SMALL_HINT = "Make each place that is too small larger and call BuildDashboard again with the whole request. " .. M.AFTER_TWO_TRIES
local EXISTS_HINT = "A page with this title or route already exists, and a build never replaces a page. "
    .. "Do not retry with the same title: ask the user for another title, or whether to leave that page as it is."
local OWN_PAGE_HINT = "The user already has a page with this title. It is the page in `page_id`, at `url`. "
    .. "To change it, call ChangeDashboardPage with this page_id. A build never replaces a page, so do not build it again. Or ask the user for another title."

local function trim(text)
    local s = tostring(text or ""):gsub("^%s+", "")
    s = s:gsub("%s+$", "")
    return s
end

-- ── links ───────────────────────────────────────────────────────────────

-- The literal start of a mount route: "/home/:part(.*)*" gives "/home".
local function mount_prefix(mount_route)
    local parts = {}
    for segment in tostring(mount_route):gmatch("[^/]+") do
        if segment:sub(1, 1) == ":" or segment:find("[%*%(]") then
            break
        end
        parts[#parts + 1] = segment
    end
    return "/" .. table.concat(parts, "/")
end

-- The address of the app as the outside world sees it, from the environment variable that the setting
-- `public_origin_env` names. Only a value that starts with http:// or https:// counts. The slashes at its end
-- are cut off. An empty setting, an unset variable, a variable that the user may not read and every other
-- value give "", and the link stays a path.
local function public_origin()
    local config = registry.get("kickside.dashboards:page_link_config")
    local name = config and config.meta and config.meta.public_origin_env
    if type(name) ~= "string" or name == "" then
        return ""
    end
    local value, err = env.get(name)
    if err or type(value) ~= "string" then
        return ""
    end
    value = trim(value)
    if not value:match("^https?://[^/%s]") or value:find("[%c%s]") then
        return ""
    end
    return (value:gsub("/+$", ""))
end

-- The link without the address of the app.
function M.page_path(route)
    local config = registry.get("kickside.dashboards:page_link_config")
    local base = config and config.meta and config.meta.page_link_base
    if type(base) == "string" and base:sub(1, 1) == "/" and base:sub(-1) ~= "/"
        and not base:find("//", 1, true) and not base:find(":", 1, true) and not base:find("%c") then
        return base .. route
    end
    if not routes.page_routes_enabled() then
        return route
    end
    local pages, err = registry.find({ ["meta.type"] = "view.page" })
    if err then
        return route
    end
    local outlets = {}
    for _, entry in ipairs(pages or {}) do
        local meta = entry.meta or {}
        if meta.page_outlet == true and type(meta.mountRoute) == "string" then
            outlets[#outlets + 1] = mount_prefix(meta.mountRoute)
        end
    end
    if #outlets ~= 1 or outlets[1] == "/" then
        return route
    end
    return outlets[1] .. route
end

-- Where a link to a published page points. A valid host base takes precedence. The outlet lookup applies when
-- core routes are enabled. An app may show pages inside a shell page instead of on their own: the shell's
-- view.page declares meta.page_outlet = true and shows any listed page at its own mount prefix plus the page's
-- route (the template's frontend/packages/app-nav does this). The link then opens the page inside the shell
-- and keeps the app's nav. Without exactly one outlet, the link is the page's own route, which the Web Host
-- opens on its own. When the setting `public_origin_env` gives an address, the link is complete.
function M.page_link(route)
    return public_origin() .. M.page_path(route)
end

-- ── errors ──────────────────────────────────────────────────────────────

local function error_of(page, code, message, tile, field)
    return { page = page, tile = tile, field = field, code = code, message = message }
end

-- Does the engine message come from the checks of the layout? They start with the layout (and the tree)
-- or the breakpoint that they are about.
local function layout_message(message)
    return message:find("^layout") ~= nil or message:find("^breakpoint '") ~= nil
        or message:find("^bad breakpoint") ~= nil or message:find("^too many breakpoints") ~= nil
end

-- Finds the tile and the field that an engine message is about. The engine words its refusals with
-- "tile 'id'" and "data point 'name'" (a page-local data name, which one tile owns). A refusal of a
-- layout names a tile as "tile 'id'" (a tile with no place) or "panel 'id'" (a panel in a tree).
local function locate(message, owners)
    -- A refusal of a layout names its tile in the engine's own wording, and the id may have any shape
    -- (it is the text that the agent wrote in a panel), so it is read from the message and not matched
    -- against the form of a tile id.
    if layout_message(message) then
        local tile = message:match("panel '(.*)' is not a tile") or message:match("panel '(.*)' appears twice")
            or message:match(" of panel '(.*)' must be") or message:match("panel '(.*)' needs a size") or message:match("does not place tile '(.*)'$")
        return tile, "layout"
    end
    local tile = message:match("tile '([a-z][a-z0-9_]*)'")
    if not tile then
        local data = message:match("data point '([a-z][a-z0-9_]*)'")
        if data and owners[data] then
            tile = owners[data]
        end
    end
    local field
    local input = message:match("input '([a-z][a-z0-9_]*)'")
    if message:find(": surface must be", 1, true) then
        field = "surface"
    elseif message:find(": name must match", 1, true) or message:find("^name must match")
        or message:find(" have the same name '", 1, true) then
        field = "name"
    elseif input then
        field = "data." .. input
    elseif message:find("options", 1, true) then
        field = "options"
    elseif message:find("state_display", 1, true) then
        field = "state_display"
    elseif message:match("[Ff]ield '") or message:find("slot '", 1, true) then
        field = "fields"
    elseif message:find("mapper", 1, true) then
        field = "mapper"
    end
    return tile, field
end

-- The tile and the input that read one data entry: the given tile, or the first by name.
local function owner_of(spec, entry, wanted)
    local tiles = type(spec) == "table" and type(spec.tiles) == "table" and spec.tiles or {}
    local found, found_input
    for id, tile in pairs(tiles) do
        for input, key in pairs(type(tile.data) == "table" and tile.data or {}) do
            if key == entry and (wanted == nil or id == wanted) and (found == nil or id < found or (id == found and input < found_input)) then
                found, found_input = id, input
            end
        end
    end
    return found, found_input
end

-- `spec` is the page spec that was checked. A header control has no place in a tree: the engine does not
-- know it as a tile, so a tree that names one gets the engine's "is not a tile", and the answer says why.
local function engine_error(page, err, owners, spec)
    local message = tostring(err.message)
    local tile, field = locate(message, owners)
    -- A refusal of a parameter inside a stored query names the data entry. The answer names the tile and its input.
    local entry = message:match("^data point '([a-z][a-z0-9_]*)': ")
    if entry and (message:find(" the query", 1, true) or message:find(" at query.", 1, true)) then
        local owner, input = owner_of(spec, entry, tile)
        tile = tile or owner
        field = input and ("data." .. input .. ".args.query") or field
    end
    if field == "layout" and tile and message:find("panel '" .. tile .. "' is not a tile", 1, true)
        and type(spec) == "table" and type(spec.tiles) == "table" and spec.tiles[tile] ~= nil then
        message = message .. ": '" .. tile .. "' is a header control, and a header control has no place in a layout. Leave it out of every tree"
    end
    local code = err.code
    if code == "duplicate_route" then
        code = "page_exists"
    elseif code == "build_forbidden" then
        code = "denied"
    end
    local result = error_of(page, code, message, tile, err.field or field)
    result.findings = err.findings
    result.more_findings = err.more_findings
    return result
end

-- ── what exists already ─────────────────────────────────────────────────

local function stored_pages()
    local db, derr = database.get()
    if derr then
        return nil, "the database is not available"
    end
    local rows, qerr = db:query("SELECT page_id, title, route, created_by, published FROM dash_pages", {})
    db:release()
    if qerr then
        return nil, "the stored pages cannot be read"
    end
    return rows or {}
end

-- The id of the user who builds. A page that has no owner (an old page) blocks no title.
local function owner_id()
    local actor = security.actor()
    local id = actor and actor:id()
    return type(id) == "string" and id ~= "" and id or nil
end
M.owner_id = owner_id

local function owned_by(row, owner)
    return owner ~= nil and row.created_by == owner
end

-- The page of this owner that has this title, compared as a build compares titles (without letter case and
-- outer spaces), or nil. The page `except` is not "another page". Titles of other owners are never read
-- into the answer. Returns nil plus a text when the stored pages cannot be read.
function M.title_owner(title, except, owner)
    local stored, serr = stored_pages()
    if not stored then
        return nil, serr
    end
    local wanted = staging.title_key(title)
    for _, row in ipairs(stored) do
        if row.page_id ~= except and owned_by(row, owner) and staging.title_key(row.title) == wanted then
            return row.page_id
        end
    end
    return nil
end

local function exists_message(spec, why)
    return "A page with the title '" .. spec.title .. "' or the route " .. spec.route .. " cannot be built: " .. why
        .. ". A build never replaces a page."
end

-- A page_exists error for the page `row` of the caller: it names the page, so that the caller changes it.
-- The page must be live and the caller must be allowed to view it.
local function own_page_fields(err, row, owner)
    if row and owned_by(row, owner) and tonumber(row.published) == 1 and access.can("view", row.page_id) then
        local url = M.page_link(row.route)
        err.page_id, err.url = row.page_id, url
        err.link = "[" .. tostring(row.title) .. "](" .. url .. ")"
    end
    return err
end

-- Gives every page its id and its route: the readable part of the title and a code of the owner, the build and the
-- title. A code that a stored page or an earlier page of the request holds is made again with the next counter.
local function assign_identity(pages, owner, build_id, stored)
    local ids, route_list = {}, {}
    for _, row in ipairs(stored) do
        ids[row.page_id] = true
        route_list[#route_list + 1] = row.route
    end
    for _, page in ipairs(pages) do
        local id, route
        for counter = 0, plan_lib.CODE_RETRIES do
            id, route = plan_lib.page_identity(page.title, owner, build_id, counter)
            local free = not ids[id]
            for _, other in ipairs(route_list) do
                if free and routes.overlap(route, other) then
                    free = false
                end
            end
            if free then
                break
            end
        end
        page.spec.id, page.spec.route = id, route
        ids[id] = true
        route_list[#route_list + 1] = route
    end
end

-- Checks every page of the request against the stored pages, the registry's routes and each other. A title is
-- unique for each owner: the page of another user with the same title is no reason to refuse.
-- Returns a list of errors (empty when no page is taken).
local function check_taken(pages, owner)
    local errors = {}
    local stored, serr = stored_pages()
    if not stored then
        return { error_of(nil, "internal", tostring(serr)) }
    end
    for i, page in ipairs(pages) do
        local spec = page.spec
        local title = staging.title_key(spec.title)
        local why, own
        for _, row in ipairs(stored) do
            if owned_by(row, owner) and staging.title_key(row.title) == title then
                own = row
                why = access.can("view", row.page_id) and ("the page " .. row.page_id .. " has this title")
                    or "another page has this title"
                break
            end
        end
        if not why then
            for _, row in ipairs(stored) do
                local reason
                if row.page_id == spec.id then
                    reason = " already exists"
                elseif routes.overlap(spec.route, row.route) then
                    reason = " uses this route"
                end
                if reason then
                    -- The stored page is named only to a caller who may view it (access-host). Any other caller
                    -- learns that some page holds the route or id, and nothing else.
                    if access.can("view", row.page_id) then
                        why = "the page " .. row.page_id .. reason
                    else
                        why = "another page" .. reason
                    end
                    break
                end
            end
        end
        if not why then
            local ok = routes.check_route_free(spec.route, nil, nil, {})
            if not ok then
                why = "another page uses this route"
            end
        end
        if not why then
            for j = 1, i - 1 do
                local other = pages[j].spec
                if other.id == spec.id or staging.title_key(other.title) == title or routes.overlap(spec.route, other.route) then
                    why = "another page of this request has the same title or route"
                    break
                end
            end
        end
        if why then
            local err = error_of(page.title, "page_exists", exists_message(spec, why), nil, "title")
            errors[#errors + 1] = own_page_fields(err, own, owner)
        end
    end
    return errors
end

-- ── the build ───────────────────────────────────────────────────────────

local function failure(errors)
    local hint = HINT
    for _, e in ipairs(errors) do
        if e.code == "build_forbidden" then
            e.code, e.message = "denied", "The build operation was refused."
        end
        if e.code == "page_exists" then
            hint = e.page_id and OWN_PAGE_HINT or EXISTS_HINT
            break
        end
        if e.code == "slot_too_small" then
            hint = SMALL_HINT
        elseif e.code == "repeated_text" then
            hint = "Remove the repeated sentence from one of the named tiles and call BuildDashboard again."
        end
    end
    return { ok = false, errors = errors, hint = hint }
end

-- Runs the checks that the engine runs on a publication, on a copy of the spec, and stores nothing:
-- the size rule of the publication (the same function), then the validation of the spec. Returns the
-- validated spec (with the layout that the engine derived from rows), or nil plus the error of the page.
function M.validated(page, keep_frame, checked_layout)
    local raw, jerr = json.encode(page.spec)
    if jerr or type(raw) ~= "string" then
        return nil, error_of(page.title, "invalid_spec", "the page could not be encoded")
    end
    local sized, serr = publish_lib.check_size(raw)
    if not sized then
        return nil, error_of(page.title, serr.code, "the page spec is too large to publish (" .. #raw .. " bytes, at most "
            .. publish_lib.MAX_BODY .. ")")
    end
    local copy = json.decode(raw)
    local ok, err = spec_lib.validate(copy, keep_frame, checked_layout)
    if not ok then
        return nil, engine_error(page.title, err, page.data_owner, page.spec)
    end
    return ok
end

-- The first read of a page: one read of each data entry that a text, table or figure tile shows as its input
-- `main`, as the caller. The reads run side by side. All of them, also those of several pages of one request,
-- share one time limit (M.READ_LIMIT_MS). A read that is not done then is a warning and the page goes on.
-- include_figures adds the points of every tile that shows numbers.
--
-- The other inputs of a tile, such as the trend of a KPI, are read for their faults only.
-- Returns samples, faults. `samples` holds the frame of each `main` key that was read. `faults` lists what a read
-- gave back instead of data, one item for each tile that shows the key:
--   { tile, field = "data.<input>", point, code, message, severity = "error" | "warning" }
-- A source that refused a wrong query gives invalid_query with its sentence (source_sentence.lua). This and a mapping
-- or a format that does not fit (format_mismatch, invalid_args, mapping_failed) are errors: the page
-- would show the same fault. A refusal (denied), a failing source (source_error), a source that still computes
-- and a read that ran out of time are warnings. A filter that has no default is not read, and it is no fault.
-- A read that gave only a part of the rows keeps its sample. Its warnings (row_cap, group_cap) are warnings here too. When
-- the mapper declares that it needs all rows, the numbers are wrong: partial_rows, an error for a mapper that the page
-- chose, because the page can ask for fewer rows, and a warning for a mapper that the point declares.
M.READ_LIMIT_MS = 10000
local READ_ERRORS = { format_mismatch = true, invalid_args = true, mapping_failed = true, invalid_query = true }

local function now_ms()
    return time.now():unix_nano() / 1e6
end

-- A time limit for the reads of one request. Pass it to every content_samples call of the request.
function M.read_budget()
    return { ends_at = now_ms() + M.READ_LIMIT_MS }
end

local function fault_of(env, point)
    local state = env and env.state
    local failure = env and env.error
    if state == "failed" and type(failure) == "table" then
        local code = failure.reason == "invalid_query" and failure.reason or type(failure.code) == "string" and failure.code or "source_error"
        return { code = code, message = tostring(failure.message or code), point = point,
            data_field = failure.field, severity = READ_ERRORS[code] and "error" or "warning" }
    elseif state == "denied" then
        return { code = "denied", message = "You may not read this data point.", point = point, severity = "warning" }
    elseif state == "computing" then
        return { code = "computing", message = "The source still computes this data, so it could not be checked.", point = point, severity = "warning" }
    end
    return nil
end

-- The most warnings of one source answer that a tile passes on.
local SOURCE_WARNINGS = 3

-- What an answer with data says about itself: a list of faults, empty for a complete answer without warnings.
local function notes_of_source(env, point, data_point)
    local out, told = {}, {}
    for i = 1, math.min(SOURCE_WARNINGS, #(env.warnings or {})) do
        local warning = env.warnings[i]
        told[#told + 1] = warning.message
        out[#out + 1] = { code = warning.code, message = warning.message, point = point, severity = "warning" }
    end
    if env.completeness ~= "partial" then return out end
    local own = data_point.mapper and data_point.mapper.ref
    local decl = not own and registry.get(point) or nil
    local mapper = own or (decl and decl.meta and decl.meta.mapper)
    local entry = type(mapper) == "string" and registry.get(mapper) or nil
    if entry and entry.meta and entry.meta.needs_all_rows == true then
        return { { code = "partial_rows", point = point, severity = own and "error" or "warning",
            message = "The source gave only a part of its rows" .. (#told > 0 and " (" .. table.concat(told, " ") .. ")" or "")
                .. ", and the mapper needs all of them, so the numbers are wrong. "
                .. "Group and sum in the query of the source, or filter to fewer rows." } }
    end
    if #out == 0 then
        out[1] = { code = "partial_data", message = "The source gave only a part of its data.", point = point, severity = "warning" }
    end
    return out
end

function M.content_samples(spec, include_tables, include_figures, budget)
    local samples, tiles_of, order, kept = {}, {}, {}, {}
    local ids = {}
    for id in pairs(spec.tiles) do ids[#ids + 1] = id end
    table.sort(ids)
    for _, id in ipairs(ids) do
        local tile = spec.tiles[id]
        local read = tile.type == "text" or (include_tables and tile.type == "table") or include_figures
        local inputs = {}
        for input in pairs(read and tile.data or {}) do inputs[#inputs + 1] = input end
        table.sort(inputs)
        for _, input in ipairs(inputs) do
            local key = tile.data[input]
            local point = key and spec.data[key]
            if point and point.ref ~= "kickside.dashboards.agent:note" then
                if not tiles_of[key] then
                    tiles_of[key] = {}
                    order[#order + 1] = key
                end
                tiles_of[key][#tiles_of[key] + 1] = { id = id, input = input }
                -- The component of an artifact draws its record, so no check of texts or heights uses it.
                kept[key] = kept[key] or (input == "main" and tile.type ~= "artifact")
            end
        end
    end
    local jobs, faults = {}, {}
    local function add_fault(key, fault)
        for _, use in ipairs(tiles_of[key]) do
            local item = {}
            for k, v in pairs(fault) do item[k] = v end
            item.tile = use.id
            item.field = "data." .. use.input
            faults[#faults + 1] = item
        end
    end
    for _, key in ipairs(order) do
        local point = spec.data[key]
        -- The arguments of a viewer who has chosen nothing: defaults in whole and inner markers, and the
        -- list items of empty inner markers removed. With an inner marker the checks of a page read apply,
        -- so the source gets no query that a read would refuse.
        -- A default that is an empty text goes on as the board sends it: a whole argument gets the empty
        -- text, and an inner marker is empty.
        local request = { params = { present = true, values = {}, empty = {} } }
        for name, param in pairs(spec.params or {}) do
            if type(param) == "table" and param.default == "" then
                request.params.values[name], request.params.empty[name] = "", true
            end
        end
        local inner = args_lib.markers(point.args)
        local resolved = args_lib.resolve(point.args, spec.params, request)
        if not inner or #inner > 0 then
            local decl = resolved and registry.get(point.ref)
            local refused
            if decl then
                resolved, refused = point_args.resolve(point, decl.meta or {}, spec.params, request)
            end
            if refused then
                -- Each read of the page would refuse these arguments, for example a query that the source does not take.
                add_fault(key, { code = refused.code, point = point.ref, data_field = refused.field,
                    message = "The source does not accept the arguments of this tile.",
                    severity = READ_ERRORS[refused.code] and "error" or "warning" })
            end
            if not decl or not resolved or resolved.no_rows then
                -- The tile shows no rows, so the source is not called. The sample is a frame without fields
                -- and rows: the text checks find nothing in it, and a table keeps the size of its tile type,
                -- because only a sample with fields gives a height (claims.table_height). No sample would let
                -- a text check use the example of the point, which is data that nobody saw.
                samples[key] = kept[key] and { schema = claims.FRAME, rows = {} } or nil
                resolved = nil
            end
        end
        if resolved then
            jobs[#jobs + 1] = { key = key, input = { point = point.ref, args = resolved.args, mapper = point.mapper, output = point.output } }
        end
    end

    if #jobs == 0 then
        return samples, faults
    end
    -- The reads start together. Each runs in a coroutine of this process, so it reads as the caller. When the
    -- limit of the request is used up already (an earlier page took it), no read starts.
    budget = budget or M.read_budget()
    local limit = math.max(0, math.floor(budget.ends_at - now_ms()))
    local done = channel.new(#jobs + 1)
    local answers, waiting = {}, 0
    if limit > 0 then
        waiting = #jobs
        for _, job in ipairs(jobs) do
            coroutine.spawn(function()
                local ok, data, env = pcall(preview.sample, job.input)
                done:send({ key = job.key, ok = ok, data = ok and data or nil, env = ok and env or nil })
            end)
        end
    end
    local timer = time.after(tostring(math.max(limit, 1)) .. "ms")
    while waiting > 0 do
        local picked = channel.select({ done:case_receive(), timer:case_receive() })
        if picked.channel == timer then
            break
        end
        local answer = picked.value
        answers[answer.key] = answer
        waiting = waiting - 1
    end

    for _, job in ipairs(jobs) do
        local answer = answers[job.key]
        local point = job.input.point
        local fault
        if not answer then
            fault = { code = "timeout", message = "The source did not answer within " .. math.floor(M.READ_LIMIT_MS / 1000)
                .. " seconds, so its data could not be checked.", point = point, severity = "warning" }
        elseif not answer.ok then
            fault = { code = "source_error", message = "The data could not be read.", point = point, severity = "warning" }
        else
            samples[job.key] = kept[job.key] and answer.data or nil
            fault = fault_of(answer.env, point)
            if not fault and answer.env then
                for _, note in ipairs(notes_of_source(answer.env, point, spec.data[job.key])) do add_fault(job.key, note) end
            end
        end
        if fault then
            add_fault(job.key, fault)
        end
    end
    return samples, faults
end

local function sentences(text)
    if type(text) ~= "string" then return {} end
    local out = {}
    local function add(sentence)
        sentence = trim((sentence:gsub("%s+", " ")))
        if sentence:find("%S") then out[#out + 1] = sentence end
    end
    -- A decimal or a dot inside a word does not end a sentence.
    local start = 1
    for stop in text:gmatch("[.!?]+()%s+") do
        add(text:sub(start, stop - 1))
        start = stop
    end
    add(text:sub(start))
    return out
end

function M.repeated_text(spec, previews)
    local ids, notes = {}, {}
    for id in pairs(spec.tiles) do ids[#ids + 1] = id end
    table.sort(ids)
    local function repeated(tile, other, sentence)
        local err = error_of(spec.title, "repeated_text", ("Tiles '%s' and '%s' repeat: %s"):format(tile, other, sentence), tile)
        err.other_tile, err.sentence = other, sentence
        return err
    end
    for _, id in ipairs(ids) do
        local tile = spec.tiles[id]
        if tile.type == "text" then
            for _, sentence in ipairs(sentences(claims.sample(tile, spec.data, "text", previews))) do
                local key = sentence:lower()
                if notes[key] and notes[key] ~= id then return repeated(id, notes[key], sentence) end
                notes[key] = id
            end
        end
    end
    for _, id in ipairs(ids) do
        local tile = spec.tiles[id]
        local options = tile.options or {}
        local caption = options.caption or (tile.type == "table" and options.label)
        for _, sentence in ipairs(sentences(caption)) do
            local other = notes[sentence:lower()]
            if other and other ~= id then return repeated(other, id, sentence) end
        end
    end
end

-- Gives the panels of a checked page the heights that their content needs. Returns the spec, or nil plus an error.
function M.sized(page, spec, previews)
    page.width_notes = check_layout.fit_widths(spec)
    page.raised_panels, page.lowered_panels = check_layout.size_build(spec, previews)
    if page.width_notes or page.raised_panels or page.lowered_panels then return M.validated(page, nil, spec.layout) end
    return spec
end

-- The errors of a page for the reads that cannot work, and the warnings for the others. `counts(fault)` is
-- optional: a fault of the severity error that it refuses is a warning.
local function read_findings(page, faults, counts)
    local errors, warnings = {}, {}
    for _, fault in ipairs(faults) do
        if fault.severity == "error" and (counts == nil or counts(fault)) then
            local message = fault.message
            if fault.data_field then
                message = message .. " (field '" .. tostring(fault.data_field) .. "')"
            end
            errors[#errors + 1] = error_of(page.title, fault.code, "Tile '" .. fault.tile .. "' cannot show its data: " .. message,
                fault.tile, fault.field)
        else
            warnings[#warnings + 1] = { code = fault.code, tile = fault.tile, field = fault.field, point = fault.point,
                message = fault.message }
        end
    end
    return errors, warnings
end
M.read_findings = read_findings

-- Returns the checked spec, or nil plus one error, or nil, nil plus a list of errors (the reads that fail).
local function checked_build(page, budget)
    local spec, err = M.validated(page)
    if not spec then return nil, err end
    local previews, faults = M.content_samples(spec, true, true, budget)
    local read_errors, read_warnings = read_findings(page, faults)
    if #read_errors > 0 then return nil, nil, read_errors end
    page.read_warnings = #read_warnings > 0 and read_warnings or nil
    err = M.repeated_text(spec, previews)
    if err then return nil, err end
    page.previews = previews
    return M.sized(page, spec, previews)
end

function M.check_engine(page)
    local _, err = M.validated(page)
    return err
end

-- ── the check of a candidate page (CheckRequest, CheckResult) ──────────────

M.MIN_WIDTH = 364
M.MAX_WIDTH = 3840
M.MAX_WIDTHS = 8

local function widths_error(message)
    return error_of(nil, "invalid_widths", message, nil, "widths")
end

-- The board widths of a check: the default widths, or the whole numbers that the caller gave.
-- Returns the list, or nil plus an error on the field `widths`.
function M.read_widths(value)
    if value == nil then
        local out = {}
        for i, width in ipairs(check_layout.DEFAULT_WIDTHS) do
            out[i] = width
        end
        return out
    end
    if type(value) ~= "table" then
        return nil, widths_error("widths must be a list of whole numbers")
    end
    local count = 0
    for _ in pairs(value) do
        count = count + 1
    end
    if count == 0 or count ~= #value then
        return nil, widths_error("widths must be a list of 1 to " .. M.MAX_WIDTHS .. " whole numbers")
    end
    if count > M.MAX_WIDTHS then
        return nil, widths_error("widths takes at most " .. M.MAX_WIDTHS .. " values, got " .. count)
    end
    local out = {}
    for i, width in ipairs(value) do
        if type(width) ~= "number" or width ~= math.floor(width) then
            return nil, widths_error("widths[" .. i .. "] must be a whole number")
        end
        if width < M.MIN_WIDTH or width > M.MAX_WIDTH then
            return nil, widths_error("widths[" .. i .. "] must be from " .. M.MIN_WIDTH .. " to " .. M.MAX_WIDTH .. " px, got " .. width)
        end
        out[i] = width
    end
    return out
end

-- The answer to the question "is accept_small_slots a boolean". Returns nil, or an error on that field.
function M.accept_error(value)
    if value ~= nil and type(value) ~= "boolean" then
        return error_of(nil, "invalid_request", "accept_small_slots must be true or false", nil, "accept_small_slots")
    end
    return nil
end

-- The answer to the question "is check_only a boolean". Returns nil, or an error on the field `check_only`.
function M.check_only_error(value)
    if value ~= nil and type(value) ~= "boolean" then
        return error_of(nil, "invalid_request", "check_only must be true or false", nil, "check_only")
    end
    return nil
end

local function slot_key(slot, width, layout, fitted)
    return table.concat({ slot.tile, slot.axis, width or slot.board_width, layout or slot.layout,
        fitted and "" or slot.slot_px }, "|")
end

local CLAIM_OPTIONS = {
    kpi = { "size", "hero_size", "label", "eyebrow", "caption", "claim", "baseline_label", "prefix", "unit", "details" },
    stats = { "size", "columns", "items" },
    chart = { "size", "kind" },
    ["chart.echarts"] = { "size", "kind" },
}

local function same_claim_inputs(tile, prior)
    if not prior or tile.type ~= prior.type then return false end
    local options, old_options = tile.options or {}, prior.options or {}
    for _, key in ipairs(CLAIM_OPTIONS[tile.type] or { "size" }) do
        if not check_tiles.deep_equal(options[key], old_options[key]) then return false end
    end
    local fields, old_fields = tile.fields or {}, prior.fields or {}
    return tile.type ~= "kpi" or (fields.previous ~= nil) == (old_fields.previous ~= nil)
end

local function mark_slots(list, old, context, same_inputs, width, layout, fitted)
    for _, slot in ipairs(list) do
        local prior = old[slot_key(slot, width, layout, fitted)]
        -- A fit changes only the layout. An inherited slot can stay small if it did not shrink.
        if fitted then
            slot.existing = prior ~= nil and slot.slot_px >= prior.slot_px
        else
            -- Existing: the same small slot as before with the same inputs, or an edit that made it no worse
            -- (content needs no more room and the slot is no smaller), such as renaming a tile on an older page.
            slot.existing = prior ~= nil and check_tiles.deep_equal(context[slot], context[prior]) and (
                (same_inputs[slot.tile] == true and slot.min_px == prior.min_px)
                or (type(slot.min_px) == "number" and type(prior.min_px) == "number" and slot.min_px <= prior.min_px
                    and (type(slot.slot_px) ~= "number" or type(prior.slot_px) ~= "number" or slot.slot_px >= prior.slot_px)))
        end
    end
end

-- Measure the candidate and, for changes, the stored revision at the same widths.
function M.static_figure_message(item)
    return ('The %s%s holds the typed figure %s: "%s". It stays the same when the data changes.'):format(
        item.place, item.tile and (" of " .. item.tile) or " of the page", item.figure, item.text)
end

function M.internal_word_message(item)
    return ('The %s%s names the inside of the system ("%s"): "%s".'):format(
        item.place, item.tile and (" of " .. item.tile) or " of the page", item.word, item.text)
end

M.INTERNAL_WORD_FIX = "Name the subject in the words of the reader. Say in the notes where the numbers come from, in plain words. "
    .. "If the user wrote this word for this tile, quote the words of the user in design_check.user_words."

function M.raw_name_message(item)
    if item.month then
        return ('The axis of %s shows months as bare numbers ("01"). Give the axis a text such as "2026-01": the chart shows it as "Jan 2026".'):format(item.tile)
    end
    return ('The %s of %s shows the raw name "%s". Give it a label that a reader understands.'):format(item.place, item.tile, item.text)
end

-- The faults of the content, and the tables that leave most of a wide row empty.
local WIDE_BOARD = 1160
function M.content_faults(spec, previews)
    local out = static_text.content_faults(spec, previews)
    local list = check_layout.at_widths(spec, { WIDE_BOARD }, { previews = previews })
    for _, item in ipairs(list and static_text.sparse_tables(spec, previews, list[1].slots, WIDE_BOARD) or {}) do out[#out + 1] = item end
    for _, item in ipairs(check_layout.stretched_strips(spec, WIDE_BOARD, { previews = previews })) do
        out[#out + 1] = { tile = item.tile, code = "stretched_strip", place = "layout",
            message = ("The strip %s stands in a row with %s that is %d px higher, so most of its card is empty."):format(item.tile, item.by, item.gap_px),
            fix = 'Set options.layout = "list" on the strip: one row for each item, as in a table.' }
    end
    return out
end

-- The findings about texts, numbers and columns, apart from the slots. previews holds the current data of the points.
local function text_warnings(spec, previews, opts)
    local warnings = {}
    warnings[#warnings + 1] = check_layout.stacked_desktop(spec, opts)
    for _, warning in ipairs(check_layout.wide_figures(spec, previews)) do warnings[#warnings + 1] = warning end
    for _, warning in ipairs(check_tiles.unused_tones(spec)) do warnings[#warnings + 1] = warning end
    for _, item in ipairs(static_text.find(spec, previews)) do
        warnings[#warnings + 1] = { code = "static_figure", tile = item.tile, field = item.place, message = M.static_figure_message(item) }
    end
    for _, item in ipairs(static_text.internal_words(spec)) do
        warnings[#warnings + 1] = { code = "internal_word", tile = item.tile, field = item.place,
            message = M.internal_word_message(item) .. " " .. M.INTERNAL_WORD_FIX }
    end
    for _, item in ipairs(static_text.raw_names(spec, previews)) do
        warnings[#warnings + 1] = { code = "raw_name", tile = item.tile, field = item.place, message = M.raw_name_message(item) }
    end
    for _, item in ipairs(M.content_faults(spec, previews)) do
        warnings[#warnings + 1] = { code = item.code, tile = item.tile, field = item.place, message = item.message .. " " .. item.fix }
    end
    return warnings
end

-- text_previews: the current data for a change. Its slots keep the size claims without data, as before.
function M.measure(spec, widths, previews, previous, fitted, text_previews)
    local context = {}
    local opts = { warning_context = previous and context or nil, previews = previews }
    local list, merr = check_layout.at_widths(spec, widths, opts)
    if not list then
        return nil, error_of(nil, merr.code or "invalid_spec", tostring(merr.message), merr.tile, merr.code == "invalid_widths" and "widths" or "layout")
    end
    local warnings = check_layout.warnings(spec, opts)
    local old_warnings, old_slots, same_inputs = {}, {}, {}
    if previous then
        for id, tile in pairs(spec.tiles) do
            same_inputs[id] = same_claim_inputs(tile, previous.tiles[id])
        end
        for _, warning in ipairs(check_layout.warnings(previous, opts)) do
            old_warnings[slot_key(warning, nil, nil, fitted)] = warning
        end
        for _, entry in ipairs(check_layout.at_widths(previous, widths, opts) or {}) do
            for _, slot in ipairs(entry.too_small) do
                old_slots[slot_key(slot, entry.board_width, entry.layout, fitted)] = slot
            end
        end
    end
    local unavailable = check_tiles.unavailable(spec)
    mark_slots(warnings, old_warnings, context, same_inputs, nil, nil, fitted)
    for _, entry in ipairs(list) do
        mark_slots(entry.too_small, old_slots, context, same_inputs, entry.board_width, entry.layout, fitted)
    end
    local known = {}
    for _, warning in ipairs(previous and text_warnings(previous, text_previews or previews, opts) or {}) do
        known[table.concat({ warning.code, warning.tile or "", warning.layout or "", warning.message or "" }, "|")] = true
    end
    for _, warning in ipairs(text_warnings(spec, text_previews or previews, opts)) do
        if known[table.concat({ warning.code, warning.tile or "", warning.layout or "", warning.message or "" }, "|")] then warning.existing = true end
        warnings[#warnings + 1] = warning
    end
    return {
        saved = false,
        visual = "not_verified",
        widths = list,
        warnings = warnings,
        unavailable = type(unavailable) == "table" and unavailable or {},
    }
end

function M.slot_errors(page, block, polish)
    local errors = {}
    for _, entry in ipairs(block.widths) do
        for _, small in ipairs(entry.too_small) do
            if not small.existing then
                local err = error_of(page, "slot_too_small",
                    "Tile '" .. tostring(small.tile) .. "' is too small at a board width of " .. entry.board_width .. " px: its " .. small.axis
                        .. " is " .. small.slot_px .. " px and the tile needs " .. small.min_px .. " px. Make its place larger. "
                        .. (polish and "" or "After two repair tries, publish it as it is with accept_small_slots: true."), small.tile, "layout")
                err.board_width, err.axis, err.slot_px, err.min_px, err.layout = entry.board_width, small.axis, small.slot_px, small.min_px, entry.layout
                err.existing = false
                errors[#errors + 1] = err
            end
        end
    end
    return errors
end

-- Keep engine warnings and add the inherited findings from the checked widths.
function M.publish_warnings(result, block)
    local warnings, seen = {}, {}
    local known = {}
    for _, warning in ipairs(block.warnings) do
        if warning.code == "slot_too_small" then known[slot_key(warning)] = warning.existing end
    end
    for _, warning in ipairs(result or {}) do
        if warning.code == "slot_too_small" then
            local key = slot_key(warning)
            warning.existing = known[key] == true
            seen[key] = true
        end
        warnings[#warnings + 1] = warning
    end
    for _, entry in ipairs(block.widths) do
        for _, slot in ipairs(entry.too_small or {}) do
            local key = slot_key(slot, entry.board_width, entry.layout)
            if slot.existing and not seen[key] then
                warnings[#warnings + 1] = { code = "slot_too_small", tile = slot.tile, axis = slot.axis,
                    layout = entry.layout, board_width = entry.board_width, slot_px = slot.slot_px,
                    min_px = slot.min_px, existing = true }
                seen[key] = true
            end
        end
    end
    return #warnings > 0 and warnings or nil
end

-- The check of a request: compile, validate and measure every page, and write nothing. No build is reserved, no
-- page is staged, and the answer has no link, no route and no page id. `request.confirmed` is not asked for,
-- because nothing is published.
-- `versions` is the tile versions that a stored page was published with (a replay); a fresh build has none and uses
-- the installed claims.
local function add_css_warnings(entry, warnings, spec, own, versions)
    if not spec or not spec.style or not spec.style.css or spec.style.css == "" then return end
    if not access.can("view", spec.id) and not (own and access.hides() and access.can("create", spec.id)) then
        return
    end
    local found = css_check.unknown_names(spec, claims.declared_parts(spec, nil, versions))
    if #found == 0 then return end
    entry.css_warnings = found
    for _, warning in ipairs(found) do warnings[#warnings + 1] = warning end
end

-- What the engine changed in the widths of the layout, and its advice for the strip.
local function notes_of(page)
    local notes = {}
    for _, note in ipairs(page.width_notes or {}) do notes[#notes + 1] = note end
    notes[#notes + 1] = page.strip_suggestion
    return #notes > 0 and notes or nil
end

-- One sentence that names the tiles of the read warnings, or nil without any. A warning can also be a remark of the source
-- about complete data.
function M.unread_tiles(reads)
    local ids, seen = {}, {}
    for _, warning in ipairs(reads or {}) do
        if not seen[warning.tile] then
            seen[warning.tile] = true
            ids[#ids + 1] = "'" .. tostring(warning.tile) .. "'"
        end
    end
    if #ids == 0 then return nil end
    return "these tiles have no data, only a part of it, or a remark of their source: " .. table.concat(ids, ", ") .. "."
end

-- What the agent does after a check. A clean page is published at once: another change costs a check and time. Small
-- places and warnings never keep a page from the user: after two repair tries the page is published with them. A polish
-- round (polish) repairs an existing page, so it adds no small place.
-- reads: the warnings of the reads, when there are any. A check with one of them is never called clean.
function M.next_step(blocks, tool, polish, reads)
    local tiles = M.unread_tiles(reads)
    local data = tiles and "First read the data entries in `warnings`: " .. tiles .. " Correct each query that you can correct, and name the other tiles in your answer. " or ""
    local open = false
    for _, block in ipairs(blocks) do
        for _, warning in ipairs(block.warnings or {}) do open = open or not warning.existing end
        for _, entry in ipairs(block.widths or {}) do
            for _, slot in ipairs(entry.too_small or {}) do open = open or not slot.existing end
        end
    end
    if not open then
        if data ~= "" then return data .. "The layout is clean. When nothing is left to correct, call " .. tool .. " without check_only to publish." end
        return "The check is clean. Publish now: call " .. tool .. " again without check_only and change nothing else."
    end
    return data .. "Fix each new too_small entry and each wide_figure, stacked_desktop, tones_unused, static_figure, internal_word, raw_name, one_record_table, unsorted_categories, repeated_names, measure_unnamed, claim_repeats, sparse_table, stretched_strip, mixed_surfaces and label_text warning, then call "
        .. tool .. " without check_only to publish." .. (polish and "" or " " .. M.AFTER_TWO_TRIES)
end

local function check_only(request, widths)
    local probe = {}
    for key, value in pairs(request) do probe[key] = value end
    probe.confirmed = true
    local compiled, errors = plan_lib.compile(probe)
    if not compiled then
        return failure(errors)
    end
    local owner = owner_id()
    local stored, serr = stored_pages()
    if not stored then
        return failure({ error_of(nil, "internal", tostring(serr)) })
    end
    assign_identity(compiled.pages, owner, request.build_id, stored)
    local failures, specs, blocks = {}, {}, {}
    local budget = M.read_budget()
    for i, page in ipairs(compiled.pages) do
        local spec, err, errs = checked_build(page, budget)
        if spec then
            specs[i] = spec
        else
            for _, item in ipairs(errs or { err }) do failures[#failures + 1] = item end
        end
    end
    if #failures > 0 then
        return failure(failures)
    end
    local taken = check_taken(compiled.pages, owner)
    if #taken > 0 then
        return failure(taken)
    end
    local pages, warnings, reads = {}, {}, {}
    for i, page in ipairs(compiled.pages) do
        for _, warning in ipairs(page.read_warnings or {}) do reads[#reads + 1] = warning end
        local block, merr = M.measure(specs[i], widths, page.previews)
        if not block then
            merr.page = page.title
            return failure({ merr })
        end
        blocks[i] = block
        local count = 0
        for _ in pairs(specs[i].tiles) do
            count = count + 1
        end
        local entry = { title = specs[i].title, tiles = count, check = block, moved = page.moved,
            warnings = page.read_warnings,
            raised_panels = page.raised_panels, lowered_panels = page.lowered_panels,
            notes = notes_of(page),
            composition_suggestion = page.composition_suggestion,
            composition_suggestion_severity = page.composition_suggestion and "hint" or nil }
        add_css_warnings(entry, warnings, specs[i], true)
        pages[#pages + 1] = entry
    end
    return {
        ok = true,
        check_only = true,
        css_warnings = #warnings > 0 and warnings or nil,
        pages = pages,
        reply = "This was a check. Nothing was saved and no page exists yet. " .. M.next_step(blocks, "BuildDashboard", nil, reads),
    }
end

-- The error of a page that this build cannot create because it exists: at the check, or at the moment
-- the page service applied it (another build was faster).
local function exists_error(page, owner)
    local err = error_of(page.title, "page_exists", exists_message(page.spec, "it was taken while this request was being built"), nil, "title")
    -- The page of the caller that holds the title, when there is one, so that the caller can change it.
    local stored = stored_pages()
    local wanted = staging.title_key(page.spec.title)
    for _, row in ipairs(stored or {}) do
        if owned_by(row, owner) and staging.title_key(row.title) == wanted then
            return own_page_fields(err, row, owner)
        end
    end
    return err
end

-- Does a build with this id exist, in any state? A read: it reserves nothing.
local function build_exists(build_id)
    local db, derr = database.get()
    if derr then
        return nil, "the database is not available"
    end
    local rows, qerr = db:query("SELECT build_id FROM dash_builds WHERE build_id = ?", { build_id })
    db:release()
    if qerr then
        return nil, "the build cannot be read"
    end
    return rows ~= nil and rows[1] ~= nil
end

-- The prepare step of a publish: compile, validate, check what exists, and measure the default widths of every
-- page, without a write. Returns { compiled, specs, blocks }, or nil plus the errors to give back. A slot that is too
-- small refuses the whole request, unless it sends accept_small_slots.
local function prepare(request, owner, build_id)
    local compiled, errors = plan_lib.compile(request)
    if not compiled then
        logger:info("dashboards: plan refused", { errors = #errors })
        return nil, errors
    end
    local stored, serr = stored_pages()
    if not stored then
        return nil, { error_of(nil, "internal", tostring(serr)) }
    end
    assign_identity(compiled.pages, owner, build_id, stored)
    local failures, specs = {}, {}
    local budget = M.read_budget()
    for i, page in ipairs(compiled.pages) do
        local spec, err, errs = checked_build(page, budget)
        if spec then
            specs[i] = spec
        else
            for _, item in ipairs(errs or { err }) do failures[#failures + 1] = item end
        end
    end
    if #failures > 0 then
        logger:info("dashboards: plan refused by the engine checks", { errors = #failures })
        return nil, failures
    end
    local taken = check_taken(compiled.pages, owner)
    if #taken > 0 then
        logger:info("dashboards: plan refused, a page exists", { errors = #taken })
        return nil, taken
    end
    local blocks, small = {}, {}
    for i, page in ipairs(compiled.pages) do
        local block, merr = M.measure(specs[i], nil, page.previews)
        if not block then
            merr.page = page.title
            return nil, { merr }
        end
        blocks[i] = block
        for _, err in ipairs(M.slot_errors(page.title, block)) do
            small[#small + 1] = err
        end
    end
    if #small > 0 and request.accept_small_slots ~= true then
        logger:info("dashboards: plan refused, a slot is too small", { errors = #small })
        return nil, small
    end
    return { compiled = compiled, specs = specs, blocks = blocks }
end

-- The check block of a page that a replay returns, computed again from the stored page at the default
-- widths. A caller who may not view the page now gets only the widths. A page that is gone, or that cannot be
-- measured, gets an explicit block with the reason in `error`.
local function replay_check(page_id, revision)
    local widths = {}
    for i, width in ipairs(check_layout.DEFAULT_WIDTHS) do
        widths[i] = { board_width = width }
    end
    local block = { saved = true, visual = "not_verified", widths = widths, warnings = {}, unavailable = {} }
    if not access.can("view", page_id) then
        return block
    end
    local stored = page_store.get(page_id)
    if not stored then
        block.error = { code = "not_found", message = "The stored page cannot be read now, so its slots were not measured." }
        return block
    end
    local measured, merr = M.measure(stored.spec, nil)
    if not measured then
        block.error = { code = merr.code or "invalid_spec", message = "The stored page could not be measured." }
        return block
    end
    measured.saved = true
    if stored.revision ~= revision then return measured, nil end
    return measured, stored.spec, check_tiles.stored_versions(page_id)
end

-- The id of a page of a build that is committed already, found again from its title: the ids that this owner,
-- build and title give for each counter, then the id of version 0.0.13 and older, which came from the title
-- alone. The first of them that the build's result holds is the page. When none of them does, the first
-- id is returned and the caller finds no page for it.
function M.replayed_id(title, owner, build_id, ids)
    for counter = 0, plan_lib.CODE_RETRIES do
        local id = plan_lib.page_identity(title, owner, build_id, counter)
        if ids[id] then
            return id
        end
    end
    local legacy = plan_lib.legacy_page_id(title)
    if ids[legacy] then
        return legacy
    end
    return (plan_lib.page_identity(title, owner, build_id, 0))
end

-- build(request, opts) -> the answer of the tool. The caller holds dashboards.publish. opts is for the
-- tests can observe or refuse a stage, or simulate a lost commit reply.
function M.run(request, opts)
    opts = type(opts) == "table" and opts or {}
    if type(request) == "table" then
        local cerr = M.check_only_error(request.check_only)
        if cerr then
            return failure({ cerr })
        end
        local aerr = M.accept_error(request.accept_small_slots)
        if aerr then
            return failure({ aerr })
        end
        -- A bad widths list is refused before anything is reserved, with or without check_only.
        local widths, werr = M.read_widths(request.widths)
        if not widths then
            return failure({ werr })
        end
        if request.check_only == true then
            return check_only(request, widths)
        end
    end
    local publish_fn = opts.publish or publish_lib.publish
    local source_pages, one_page, perrs = plan_lib.pages_of(request)
    if not source_pages then
        return failure(perrs)
    end
    local build_id = request.build_id or ("bld_" .. uuid.v4())
    local owner = owner_id()
    local hash, herr = staging.request_hash(request)
    if not hash then
        return failure({ herr })
    end
    -- A new build is prepared and measured before anything is reserved: a refusal writes nothing. A build that
    -- exists (a retry, or another request with this id) goes to begin_build, which answers as before; a
    -- committed one never compiles again.
    local prepared
    local exists, xerr = build_exists(build_id)
    if exists == nil then
        local out = failure({ error_of(nil, "internal", tostring(xerr)) })
        out.build_id = build_id
        return out
    end
    if not exists then
        local perrs2
        prepared, perrs2 = prepare(request, owner, build_id)
        if not prepared then
            local out = failure(perrs2)
            out.build_id = build_id
            return out
        end
    end
    local begun, berr = (opts.begin_build or publish_lib.begin_build)(build_id, hash, #source_pages)
    if not begun then
        local out = failure({ berr })
        out.build_id = build_id
        return out
    end
    local function abort(errors)
        local ran, removed, aerr = pcall(publish_lib.abort_build, build_id, begun.build_token)
        if not ran or not removed then
            errors[#errors + 1] = { code = ran and aerr and aerr.code or "internal", message = "Staged build cleanup failed. Retry with the same build_id." }
        end
        local out = failure(errors)
        out.build_id = build_id
        return out
    end
    local ran, answer = pcall(function()
        -- A committed retry uses the saved result even if the catalogue changed afterwards.
        local compiled, blocks, specs
        if begun.state == "committed" then
            compiled = { pages = {}, one_page = one_page }
            local stored_ids = {}
            for _, item in ipairs(begun.result and begun.result.pages or {}) do
                stored_ids[item.id] = true
            end
            for _, page in ipairs(source_pages) do
                local id = M.replayed_id(page.title, owner, build_id, stored_ids)
                stored_ids[id] = nil
                compiled.pages[#compiled.pages + 1] = { spec = { id = id, title = trim(page.title), tiles = page.tiles or {} } }
            end
        else
            local ready = prepared
            if not ready then
                -- The build row was gone between the lookup and the reservation: prepare now.
                local perrs3
                ready, perrs3 = prepare(request, owner, build_id)
                if not ready then
                    return abort(perrs3)
                end
            end
            compiled, blocks, specs = ready.compiled, ready.blocks, ready.specs
        end

        -- The service stages pages without exposing them. A refusal aborts every staged page.
        for i, page in ipairs(begun.state == "committed" and {} or compiled.pages) do
            local checked = specs[i]
            local result, err = publish_fn(json.encode(page.spec), {
                build_id = build_id, build_token = begun.build_token, checked_layout = checked.layout,
                layout_previews = page.previews,
            })
            if result and result.state == "applying" then
                return abort({ error_of(page.title, "timeout",
                    "The page publication is still applying after the timeout. The staged build will be aborted.") })
            end
            if not result then
                logger:info("dashboards: publish refused", { page = page.spec.id, code = err.code, message = err.message })
                local refused = (err.code == "page_exists" or err.code == "duplicate_route") and exists_error(page, owner)
                    or engine_error(page.title, err, page.data_owner, page.spec)
                return abort({ refused })
            end
        end

        local committed, cerr
        if begun.state == "committed" then
            committed = begun.result
        else
            committed, cerr = (opts.commit_build or publish_lib.commit_build)(build_id, begun.build_token)
        end
        if not committed then
            if cerr.code == "timeout" then
                local out = failure({ cerr })
                out.build_id = build_id
                out.hint = "Call BuildDashboard again with the same request and build_id to recover the committed result."
                return out
            end
            return abort({ cerr })
        end
        local published = {}
        local by_id = {}
        for _, item in ipairs(committed.pages) do by_id[item.id] = item end
        -- A replay for a caller who may not view a page now names no id, route or link of the stored page. It
        -- gives the title that the request itself carried and the widths of the check, with no tile id or size
        -- (access-host).
        local hidden = {}
        for i, page in ipairs(compiled.pages) do
            local result = page.spec.id and by_id[page.spec.id]
            if not result then
                -- The stored result holds no page for this title. Nothing is guessed from the position in the list.
                return abort({ error_of(page.title, "internal", "The stored result of this build does not match the request.") })
            end
            if begun.state == "committed" and not access.can("view", result.id) then
                hidden[#hidden + 1] = { title = page.spec.title, check = (replay_check(result.id, result.revision)), replayed = true }
            else
                published[#published + 1] = { page = page, result = result, index = i }
            end
        end
        local pages, links, warnings, reads = {}, {}, {}, {}
        for _, item in ipairs(published) do
            local spec, result = item.page.spec, item.result
            local url = M.page_link(result.route)
            local block, warning_spec, warning_versions
            if begun.state == "committed" then
                -- A replay measures the stored page again at the default widths. Its warnings use the tile
                -- versions that it was published with, so that a newer installed version does not change them.
                block, warning_spec, warning_versions = replay_check(result.id, result.revision)
            else
                warning_spec = specs[item.index]
                block = blocks[item.index]
                block.saved = true
            end
            local count = 0
            for _ in pairs(spec.tiles) do
                count = count + 1
            end
            local entry = {
                page_id = result.id,
                title = spec.title,
                route = result.route,
                inspect_routes = M.inspect_routes(result.route),
                url = url,
                link = "[" .. spec.title .. "](" .. url .. ")",
                revision = result.revision,
                tiles = count,
                warnings = M.publish_warnings(result.warnings, block),
                moved = item.page.moved,
                raised_panels = item.page.raised_panels, lowered_panels = item.page.lowered_panels,
                check = block,
            }
            if item.page.read_warnings then
                entry.warnings = entry.warnings or {}
                for _, warning in ipairs(item.page.read_warnings) do
                    entry.warnings[#entry.warnings + 1] = warning
                    reads[#reads + 1] = warning
                end
            end
            add_css_warnings(entry, warnings, warning_spec, begun.state ~= "committed", warning_versions)
            entry.notes = notes_of(item.page)
            if begun.state == "committed" then
                entry.notes = entry.notes or {}
                entry.notes[#entry.notes + 1] = "This is the stored result of the first call. The data was not read again, so warnings about the data are not repeated here."
            end
            if type(result.unavailable) == "table" and #result.unavailable > 0 then
                local notes = entry.notes or {}
                for _, u in ipairs(result.unavailable) do
                    notes[#notes + 1] = tostring(u.reason or u.check or "a check could not be proved before data exists")
                end
                entry.notes = notes
            end
            pages[#pages + 1] = entry
            links[#links + 1] = entry.link
            logger:info("dashboards: page built", { page = result.id, route = result.route, url = url, tiles = count, revision = result.revision })
        end
        for _, entry in ipairs(hidden) do
            pages[#pages + 1] = entry
        end

        local answer = {
            ok = true,
            build_id = build_id,
            replayed = begun.state == "committed" or nil,
            -- Said plainly, so that a model does not look for more to do: the pages are live as they are.
            published = true,
            status = "published: every page below is live",
            pages = pages,
            css_warnings = #warnings > 0 and warnings or nil,
            -- The warnings of the host hook for published pages (access-host). A replay runs no hook.
            warnings = begun.state ~= "committed" and committed.warnings or nil,
            links = links,
            reply = "The pages are published and open now. "
                .. (M.unread_tiles(reads) and "Read the data entries in `warnings`: " .. M.unread_tiles(reads)
                    .. " Correct each query that you can correct with ChangeDashboardPage, and name the other tiles in your answer. " or "")
                .. "Follow the screenshot step for each published revision. Without a current image, say \"Visual appearance not verified\". "
                .. "Summarize each page, give its link exactly as in `links` on its own line, and report the widths checked from `check`. Start the four review lines with Main number:, Comparisons:, Evidence:, and Phone order:. "
                .. "Report any panel height increases listed in raised_panels. "
                .. "Mention a limit only when it matters (for example, the data covers only what this app recorded).",
        }
        if compiled.one_page and pages[1] then
            -- The answer of version 0.0.1, for a request of one page.
            local first = pages[1]
            answer.page_id, answer.title, answer.route, answer.url = first.page_id, first.title, first.route, first.url
            answer.revision, answer.tiles, answer.link = first.revision, first.tiles, first.link
            answer.check = first.check
            answer.raised_panels, answer.lowered_panels = first.raised_panels, first.lowered_panels
            answer.inspect_routes = first.inspect_routes
        end
        return answer
    end)
    if not ran then
        logger:error("dashboards: the build failed with an error", { error = tostring(answer) })
        return abort({ error_of(nil, "internal", "The build failed. Retry with the same request and build_id.") })
    end
    return answer
end

function M.inspect_routes(route)
    if not route then
        return nil
    end
    local base = routes.page_routes_enabled() and route or M.page_link(route)
    local links = {}
    for _, width in ipairs(check_layout.DEFAULT_WIDTHS) do
        links[#links + 1] = base .. "/~inspect-" .. width
    end
    return links
end

return M
