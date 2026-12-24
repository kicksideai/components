-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The routes of a dashboard page about the polish run of the calling person (see _index.yaml, polish_page_*).
--
-- Each answer is { run, automatic }: the run of this person on this page (records.view) or no member `run`, and `automatic`
-- as false when the person turned automatic polish off in the own browser. A run of another person gives the answer of no
-- run. A person without the view right gets the answer of a missing page.
local http = require("http")
local json = require("json")
local funcs = require("funcs")
local security = require("security")
local access = require("access")
local records = require("records")
local logic = require("logic")
local browsers = require("browsers")
local capture_client = require("capture_client")
local page_store = require("page_store")

local MAX_BODY = 1024

local function reply(status, body)
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)
    res:set_status(status)
    res:write_json(body)
end

local function refuse(status, code, message)
    reply(status, { error = { code = code, message = message } })
end

-- The calling person and the page, or nothing after a refusal was written.
local function caller()
    local actor = security.actor()
    local user_id = actor and actor:id()
    if type(user_id) ~= "string" or user_id == "" then
        refuse(401, "unauthenticated", "Sign in first")
        return
    end
    local page_id = http.request():param("id")
    if type(page_id) ~= "string" or not access.can("view", page_id) or not page_store.get(page_id) then
        refuse(404, "not_found", "Unknown page")
        return
    end
    return user_id, page_id
end

-- A page must not take a failed read for the end of its run.
local function unreadable()
    refuse(500, "internal", "The polish run could not be read")
end

local function answer(user_id, page_id)
    local row, err = records.current(user_id, page_id)
    if err then return unreadable() end
    reply(200, {
        run = records.view(row),
        automatic = logic.polish_mode() ~= "auto" or records.automatic(user_id),
    })
end

local function read()
    local user_id, page_id = caller()
    if user_id then answer(user_id, page_id) end
end

-- The JSON object of the request. An empty table for an empty body, and nil for a body that is no object or too long.
local function body_of()
    local raw = http.request():body()
    if raw == nil or raw == "" then return {} end
    local body = type(raw) == "string" and #raw <= MAX_BODY and raw:match("^%s*{") and json.decode(raw) or nil
    return type(body) == "table" and body or nil
end

-- The run that the request names, or nothing after a refusal was written. The first value tells which one it is.
local function named_run()
    local body = body_of()
    if body and (body.run == nil or type(body.run) == "string") then return true, body.run end
    refuse(400, "bad_request", "Give run as the id of a run, or send no body")
    return false
end

-- The active run of the person on the page. With an id in the request, only this run: the page can show an older one.
local function active(user_id, page_id, id)
    local row, err = records.current(user_id, page_id)
    if err then return nil, err end
    if records.is_active(row) and (id == nil or row.id == id) then return row end
    local named = id and records.get(id)
    if named and named.user_id == user_id and named.page_id == page_id and records.is_active(named) then return named end
end

local function show()
    local user_id, page_id = caller()
    if not user_id then return end
    local valid, id = named_run()
    if not valid then return end
    local row, err = active(user_id, page_id, id)
    if err then return unreadable() end
    if row and row.overlay_hidden ~= 1 and records.update(row.id, { overlay_hidden = 1 }) then
        capture_client.polish_changed(page_id)
    end
    answer(user_id, page_id)
end

-- Stops the run like the tool StopPolish. Returns false when the run goes on.
local function stop_run(row)
    if not row.run_id then return false end
    local result, err = funcs.new():call("kickside.dashboards.agent:stop_polish", { run_id = row.run_id })
    return err == nil and type(result) == "table" and (result.state ~= nil or not records.is_active(records.get(row.id)))
end

local function stop()
    local user_id, page_id = caller()
    if not user_id then return end
    local valid, id = named_run()
    if not valid then return end
    local row, err = active(user_id, page_id, id)
    if err then return unreadable() end
    if not row then return refuse(404, "not_found", "No polish run is active on this page") end
    if not stop_run(row) then return refuse(409, "cannot_stop", "The polish run could not be stopped") end
    answer(user_id, page_id)
end

local function automatic()
    local user_id, page_id = caller()
    if not user_id then return end
    local body = body_of()
    if not body or type(body.on) ~= "boolean" then
        return refuse(400, "bad_request", "Give on as true or false")
    end
    if not records.choose(user_id, body.on) then return refuse(500, "internal", "The choice could not be saved") end
    -- The choice is for the person, so each automatic run leaves this browser at once, also on another page. It gets no
    -- target for its next picture. The run of this page ends now with its best version so far. A run of another page goes on
    -- in the server browser of the host. Without one it has no browser left, so it ends too. When a stop fails, the run still
    -- cannot use this browser again, and the answer shows that it is active.
    capture_client.automatic(body.on)
    local rows, err
    if not body.on then rows, err = records.automatic_runs(user_id) end
    if err then return unreadable() end
    for _, row in ipairs(rows or {}) do
        if row.page_id ~= page_id then capture_client.polish_changed(row.page_id) end
    end
    local goes_on = browsers.has_server()
    for _, row in ipairs(rows or {}) do
        if row.page_id == page_id or not goes_on then stop_run(row) end
    end
    capture_client.polish_changed(page_id)
    answer(user_id, page_id)
end

return { read = read, show = show, stop = stop, automatic = automatic }
