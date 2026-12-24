-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The stored rows of polish (dash_polish_runs) and the choice of a person (dash_polish_choices).
--
-- One row stands for a run and all its continuations. The dataflow owns the work of the run. The row owns what the
-- dataflow does not know: the browser in use, the lease, the hidden overlay and the trigger. Its state is a copy for the
-- search, and current() corrects the copy from the dataflow when a run ended without writing it (a crash).
--
--   records.insert(fields)            -> id | nil, err
--   records.reserve(fields, serves)   -> id | nil, the row of the page that serves already | nil, nil, err
--   records.take(row, blocks)         -> id | nil, the row that blocks | nil, nil, err   the row is `starting` again
--   records.update(id, changes, only) -> boolean        true when the row was written; version grows
--   records.remove(id)
--   records.get(id), records.by_run(run_id)  -> row | nil
--   records.current(user_id, page_id) -> the active row (first the one that uses the open page), else the newest row | nil, err
--   records.newest(user_id, page_id)  -> the newest row | nil, err
--   records.active(user_id, page_id)  -> the active rows, newest first | nil, err
--   records.refresh(row)              -> the row, corrected from the dataflow
--   records.view(row)                 -> what the page may know of its run
--   records.automatic_runs(user_id)   -> the active automatic runs of the person, on all pages | nil, err
--   records.automatic(user_id)        -> boolean   may automatic polish use the open page of this person
--   records.choose(user_id, on)       -> boolean
-- The cleanup (retention.lua) deletes ended rows after 90 days.
local uuid = require("uuid")
local sql = require("sql")
local clock = require("clock")
local database = require("database")
local dataflow_repo = require("dataflow_repo")
local logger = require("logger")

local M = {}

-- A row that is reserved or stopping this long belongs to a call that died.
M.STALE = 60
-- A stop restores the best version within this time. After it the overlay does not wait any longer.
M.STOPPING_SHOWN = 5
-- A round writes the row when it starts. A row that nobody wrote for this long belongs to a run that may be dead, for
-- example after a crash of the app, so its overlay closes. A normal round takes less.
M.RUNNING_SHOWN = 15 * 60
-- A run waits this long for a page, from the end of its last round or from its start.
M.WAITS = 24 * 60 * 60

local COLUMNS = {
    "id", "first_run_id", "run_id", "user_id", "page_id", "creation_id", "trigger_kind", "first_version", "state", "reason",
    "round", "max_rounds", "base_revision", "last_revision", "browser", "browser_name", "browser_reason", "lease_id",
    "overlay_hidden", "version", "active_seconds", "round_started_at", "active_at", "started_at", "updated_at",
    "browser_message", "lease_count",
}
local NUMBERS = {
    first_version = true, round = true, max_rounds = true, base_revision = true, last_revision = true, overlay_hidden = true,
    version = true, active_seconds = true, round_started_at = true, active_at = true, started_at = true, updated_at = true,
    lease_count = true,
}
local CHANGES = {}
for _, name in ipairs(COLUMNS) do CHANGES[name] = true end
for _, name in ipairs({ "id", "user_id", "page_id", "trigger_kind", "version", "started_at", "updated_at" }) do CHANGES[name] = nil end

-- Clears a column in update(): a nil in a Lua table is no entry at all.
M.NONE = {}

local ACTIVE = { starting = true, running = true, stopping = true, waiting = true }
local SELECT = "SELECT " .. table.concat(COLUMNS, ", ") .. " FROM dash_polish_runs "

local function with_db(what, use): (any, any)
    local db, err = database.get()
    if not db then
        logger:warn("dashboards: cannot " .. what, { error = tostring(err) })
        return nil, "Database unavailable"
    end
    local ok, result, failure = pcall(use, db)
    db:release()
    if not ok or failure then
        logger:warn("dashboards: cannot " .. what, { error = tostring(ok and failure or result) })
        return nil, "Database error"
    end
    return result
end

local function clean(row: any): any
    if not row then return nil end
    local out = {}
    for _, name in ipairs(COLUMNS) do
        local value = row[name]
        if NUMBERS[name] then
            out[name] = tonumber(value)
        elseif type(value) == "string" and value ~= "" then
            out[name] = value
        end
    end
    return out
end

function M.is_active(row: any)
    return row ~= nil and ACTIVE[row.state] == true
end

-- The id, the statement and the values of a new row.
local function insertion(fields)
    local id = uuid.v7()
    local now = clock.now()
    local row = {}
    for key, value in pairs(fields) do row[key] = value end
    row.id, row.version, row.started_at, row.updated_at = id, 1, now, now
    row.active_at = row.active_at or now
    row.last_revision = row.last_revision or row.base_revision
    local names, marks, values = {}, {}, {}
    for _, name in ipairs(COLUMNS) do
        if row[name] ~= nil then
            names[#names + 1], marks[#marks + 1], values[#values + 1] = name, "?", row[name]
        end
    end
    return id, ("INSERT INTO dash_polish_runs (%s) VALUES (%s)"):format(table.concat(names, ", "), table.concat(marks, ", ")), values
end

function M.insert(fields)
    local id, statement, values = insertion(fields)
    return with_db("store a polish run", function(db)
        local _, err = db:execute(statement, values)
        return id, err
    end)
end

-- The rows of a page that a start looks at.
local PAGE_ROWS = 50

-- Runs the statement, unless stops(row) is true for a row of the same person and page. Of two calls at the same time, the
-- second one waits for the first and finds its row.
local function unless(fields, stops, id, statement, values): (any, any, any)
    local found
    local stored, failure = with_db("reserve a polish run", function(db)
        local tx, begin_err = db:begin()
        if not tx then return nil, begin_err or "no transaction" end
        local ok, done, err = pcall(function()
            local locked, lock_err = database.lock(tx, "dash_polish_runs", fields.user_id .. "|" .. fields.page_id)
            if not locked then return nil, lock_err end
            local rows, read_err = tx:query(SELECT .. [[WHERE user_id = ? AND page_id = ?
                ORDER BY CASE WHEN state IN ('starting', 'running', 'stopping', 'waiting') THEN 0 ELSE 1 END, started_at DESC, id DESC
                LIMIT ]] .. PAGE_ROWS, { fields.user_id, fields.page_id })
            if not rows then return nil, read_err or "no rows" end
            for _, raw in ipairs(rows) do
                local row = clean(raw)
                if stops(row) then
                    found = row
                    return true
                end
            end
            local _, write_err = tx:execute(statement, values)
            if write_err then return nil, write_err end
            local _, commit_err = tx:commit()
            if commit_err then return nil, commit_err end
            return true
        end)
        if not ok or not done or found then tx:rollback() end
        if not ok then return nil, done end
        return done, err
    end)
    if not stored then return nil, nil, failure or "Database error" end
    if found then return nil, found end
    return id
end

-- Stores the row of a new run, unless serves(row) is true for a row of the same person and page.
function M.reserve(fields, serves)
    return unless(fields, serves, insertion(fields))
end

-- Takes the row of a paused or waiting run for its continuation, unless blocks(row) is true for another row of the same
-- person and page.
function M.take(row: any, blocks)
    return unless(row, function(other) return other.id ~= row.id and blocks(other) end, row.id,
        "UPDATE dash_polish_runs SET state = 'starting', reason = NULL, version = version + 1, updated_at = ? WHERE id = ?",
        { clock.now(), row.id })
end

local function one(what, where, params): any
    return with_db(what, function(db)
        local rows, err = db:query(SELECT .. where, params)
        return rows and clean(rows[1]), err
    end)
end

local function many(what, where, params): (any, any)
    return with_db(what, function(db)
        local rows, err = db:query(SELECT .. where, params)
        local out = {}
        for i, row in ipairs(rows or {}) do out[i] = clean(row) end
        return out, err
    end)
end

function M.get(id): any
    if type(id) ~= "string" then return nil end
    return (one("read a polish run", "WHERE id = ?", { id }))
end

function M.by_run(run_id): any
    if type(run_id) ~= "string" then return nil end
    return (one("read a polish run", "WHERE run_id = ?", { run_id }))
end

-- Writes the changes. `only` names columns with the values that the row must still have, so that of two callers one wins.
-- Returns true when the row was written.
function M.update(id, changes, only)
    if type(id) ~= "string" then return false end
    local sets, values = { "version = version + 1", "updated_at = ?" }, { clock.now() }
    for name, value in pairs(changes) do
        assert(CHANGES[name], "not a column that can change: " .. tostring(name))
        sets[#sets + 1] = name .. " = ?"
        values[#values + 1] = value == M.NONE and sql.as.null() or value
    end
    local where = { "id = ?" }
    values[#values + 1] = id
    for name, value in pairs(only or {}) do
        assert(CHANGES[name], "not a column that can be compared: " .. tostring(name))
        where[#where + 1] = name .. " = ?"
        values[#values + 1] = value
    end
    return with_db("write a polish run", function(db)
        local result, err = db:execute(("UPDATE dash_polish_runs SET %s WHERE %s")
            :format(table.concat(sets, ", "), table.concat(where, " AND ")), values)
        return result ~= nil and result.rows_affected == 1, err
    end) == true
end

function M.remove(id)
    with_db("delete a polish run", function(db)
        local _, err = db:execute("DELETE FROM dash_polish_runs WHERE id = ?", { id })
        return true, err
    end)
end

local ENDED = { failed = "failed", cancelled = "stopped", terminated = "stopped", completed = "done" }

-- The end state that the dataflow tells, or nil while it works or when it cannot be read.
local function ended_state(row: any)
    if not row.run_id then return nil end
    local workflow, err = dataflow_repo.get_by_user(row.run_id, row.user_id)
    if not workflow then return tostring(err):find("not found", 1, true) and "failed" or nil end
    local state = ENDED[workflow.status]
    return state == "done" and row.state == "stopping" and "stopped" or state
end

M.ended_state = ended_state

-- The dataflow wins: a row that says running while its dataflow has ended gets the end state.
local function corrected(row: any): any
    local id, now = row.id, clock.now()
    local ended, reason
    if row.state == "starting" then
        if now - row.updated_at > M.STALE then ended, reason = "failed", "start" end
    elseif row.state == "waiting" then
        if now - row.active_at >= M.WAITS then ended = "expired" end
    elseif row.state == "running" or (row.state == "stopping" and now - row.updated_at > M.STALE) then
        ended = ended_state(row)
    end
    if ended and M.update(id, { state = ended, reason = reason or M.NONE, browser = M.NONE, round_started_at = M.NONE },
        { state = row.state, run_id = row.run_id }) then
        return M.get(id)
    end
    return row
end

M.refresh = corrected

-- False when nobody wrote the row for so long that its overlay must not wait any longer.
local function is_fresh(row: any)
    local age = clock.now() - row.updated_at
    return (row.state == "running" and age <= M.RUNNING_SHOWN) or (row.state == "stopping" and age <= M.STOPPING_SHOWN)
end

function M.active(user_id, page_id): (any, any)
    local rows, err = many("read the active polish runs of a page", [[
        WHERE user_id = ? AND page_id = ? AND state IN ('starting', 'running', 'stopping', 'waiting')
        ORDER BY started_at DESC, id DESC
    ]], { user_id, page_id })
    if not rows then return nil, err end
    -- Correct each row first, so that a run that died cannot hide one that works.
    local active = {}
    for _, found in ipairs(rows) do
        local row = corrected(found)
        if M.is_active(row) then active[#active + 1] = row end
    end
    return active
end

function M.newest(user_id, page_id): (any, any)
    local row, err = one("read the last polish run of a page",
        "WHERE user_id = ? AND page_id = ? ORDER BY started_at DESC, id DESC LIMIT 1", { user_id, page_id })
    return row and corrected(row), err
end

-- True when a version of the page has had no change by a person or an agent since its first build. A version from polish does
-- not count: then the last version of an earlier run is the version that this run starts from.
function M.is_first_version(page_id, revision)
    if revision == 1 then return true end
    return one("read the polish runs of a page", "WHERE page_id = ? AND first_version = 1 AND last_revision = ? LIMIT 1",
        { page_id, revision }) ~= nil
end

function M.current(user_id, page_id): (any, any)
    if type(user_id) ~= "string" or type(page_id) ~= "string" then return nil end
    local rows, err = M.active(user_id, page_id)
    if not rows then return nil, err end
    for _, row in ipairs(rows) do
        if row.browser == "user" and is_fresh(row) then return row end
    end
    return rows[1] or M.newest(user_id, page_id)
end

function M.automatic_runs(user_id)
    return many("read the automatic polish runs of a person", [[
        WHERE user_id = ? AND trigger_kind = 'automatic' AND state IN ('starting', 'running', 'stopping', 'waiting')
    ]], { user_id })
end

-- The page shows the overlay only while the run works in the page of this person.
function M.view(row: any)
    if not row then return nil end
    local seconds = (row.active_seconds or 0)
    if row.round_started_at then seconds = seconds + math.max(0, clock.now() - row.round_started_at) end
    local working = row.state == "running" or row.state == "stopping"
    return {
        id = row.id, state = row.state, trigger = row.trigger_kind,
        overlay = is_fresh(row) and row.browser == "user" and row.overlay_hidden ~= 1
            and (row.trigger_kind ~= "automatic" or M.automatic(row.user_id)),
        active = working or row.state == "starting",
        round = row.round, max_rounds = row.max_rounds, minutes = math.floor(seconds / 60),
    }
end

function M.automatic(user_id)
    local value = with_db("read the choice about automatic polish", function(db)
        local rows, err = db:query("SELECT automatic FROM dash_polish_choices WHERE user_id = ?", { user_id })
        return rows and rows[1] and tonumber(rows[1].automatic) or 1, err
    end)
    -- When the choice cannot be read, the page of the person is left alone.
    return value == 1
end

function M.choose(user_id, on)
    local now, value = clock.now(), on and 1 or 0
    return with_db("store the choice about automatic polish", function(db)
        local _, err = db:execute([[
            INSERT INTO dash_polish_choices (user_id, automatic, updated_at) VALUES (?, ?, ?)
            ON CONFLICT (user_id) DO UPDATE SET automatic = excluded.automatic, updated_at = excluded.updated_at
        ]], { user_id, value, now })
        return true, err
    end) == true
end

return M
