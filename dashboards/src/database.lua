-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The database seam of the module (RC2-05). Opens the database that the host bound to the target_db
-- requirement, and hides the two drivers (SQLite and PostgreSQL) behind one way to write SQL.
--
-- Every file of the module opens its database through this library and writes SQL once:
--
--   * placeholders are `?`. The handle converts them to `$1, $2, ...` for PostgreSQL. A `?` inside a
--     string literal ('...'), a quoted identifier ("..."), or a comment stays as it is. A literal
--     question mark that is not inside one of these cannot be written; pass it as a parameter.
--   * `database.columns(db, table)` answers the columns of a table, for both drivers.
--   * `database.is_unique_violation(err)` tells a duplicate key from any other error, for both drivers.
--   * `database.driver(db)` names the driver. Only the migrations and this library branch on it: other
--     code writes SQL that both drivers accept (see AGENTS.md, "SQL that runs on both drivers").
--
-- The requirement writes the resource id into meta.db_id of kickside.dashboards:db_config; this module
-- reads it on each call.
local registry = require("registry")
local sql = require("sql")

local M = {}

-- A handle has query, execute, begin and release; a transaction has query, execute, commit and rollback.
-- An open returns (any, any), not (Handle?, string?): the linter then accepts
-- `local db, err = database.get(); if err then return end; db:query(...)`.

local CONFIG_ID = "kickside.dashboards:db_config"

M.SQLITE = "sqlite"
M.POSTGRES = "postgres"

-- Returns the database resource id, or nil, err.
function M.id()
    local entry = registry.get(CONFIG_ID)
    local id = entry and entry.meta and entry.meta.db_id
    if type(id) ~= "string" or id == "" then
        return nil, "dashboards database is not configured (requirement kickside.dashboards:target_db)"
    end
    return id
end

-- ── placeholders ─────────────────────────────────────────────────────

-- Index of the first character after the quoted text that opens at position i (a quote character
-- doubled inside the text is an escaped quote). An unterminated quote runs to the end of the text.
local function skip_quoted(text, i, quote)
    local j = i + 1
    while true do
        local k = text:find(quote, j, true)
        if not k then
            return #text + 1
        end
        if text:sub(k + 1, k + 1) == quote then
            j = k + 2
        else
            return k + 1
        end
    end
end

-- Returns the text with every `?` that is outside quotes and comments replaced by `$n`, numbered in
-- order from 1. The text is returned as is when it has none.
function M.postgres_sql(text)
    if not text:find("?", 1, true) then
        return text
    end
    local out, n, from, i, len = {}, 0, 1, 1, #text
    while i <= len do
        local c = text:sub(i, i)
        if c == "'" or c == '"' then
            i = skip_quoted(text, i, c)
        elseif c == "-" and text:sub(i + 1, i + 1) == "-" then
            local nl = text:find("\n", i, true)
            i = nl and nl + 1 or len + 1
        elseif c == "/" and text:sub(i + 1, i + 1) == "*" then
            local close = text:find("*/", i + 2, true)
            i = close and close + 2 or len + 1
        elseif c == "?" then
            n = n + 1
            out[#out + 1] = text:sub(from, i - 1)
            out[#out + 1] = "$" .. n
            from = i + 1
            i = i + 1
        else
            i = i + 1
        end
    end
    out[#out + 1] = text:sub(from)
    return table.concat(out)
end

-- ── the handle ───────────────────────────────────────────────────────

-- A handle (and the transaction that begin() returns) wraps the driver's handle. query and execute
-- convert the placeholders for PostgreSQL; begin wraps its transaction; every other method (release,
-- commit, rollback, type, prepare) is the driver's own.
local HandleMeta = {}

local methods = {}

function methods.query(self, text, params)
    if self._pg then
        text = M.postgres_sql(text)
    end
    if params == nil then
        return self._raw:query(text)
    end
    return self._raw:query(text, params)
end

function methods.execute(self, text, params)
    if self._pg then
        text = M.postgres_sql(text)
    end
    if params == nil then
        return self._raw:execute(text)
    end
    return self._raw:execute(text, params)
end

local function wrap(raw, pg)
    return setmetatable({ _raw = raw, _pg = pg }, HandleMeta)
end

function methods.begin(self, options)
    local tx, err
    if options == nil then
        tx, err = self._raw:begin()
    else
        tx, err = self._raw:begin(options)
    end
    if err or not tx then
        return nil, err
    end
    return wrap(tx, self._pg)
end

function HandleMeta.__index(_, name)
    local own = methods[name]
    if own then
        return own
    end
    return function(self, ...)
        return self._raw[name](self._raw, ...)
    end
end

-- Wraps an open driver handle. Returns the wrapped handle, or nil, err.
function M.wrap(raw: any): (any, any)
    local kind, err = raw:type()
    if err or not kind then
        raw:release()
        return nil, err or "cannot tell the database driver"
    end
    return wrap(raw, kind == sql.type.POSTGRES)
end

-- Returns an open handle of the database with this resource id, or nil, err. The caller releases it.
function M.open(id: string): (any, any)
    local raw, err = sql.get(id)
    if not raw then
        return nil, err
    end
    return M.wrap(raw)
end

-- Returns an open handle of the module's database, or nil, err. The caller releases it.
function M.get(): (any, any)
    local id, err = M.id()
    if not id then
        return nil, err
    end
    return M.open(id)
end

-- "sqlite" or "postgres", for a handle or a transaction of this library.
function M.driver(db)
    return db._pg and M.POSTGRES or M.SQLITE
end

-- ── structure ────────────────────────────────────────────────────────

-- The columns of a table of the current schema: { [column] = true }. A table that does not exist has
-- no columns, so the answer is an empty set. Returns nil, err when the query fails.
-- PostgreSQL: the schema is current_schema(), the first of the connection's search_path.
function M.columns(db, table_name)
    local rows, err
    if M.driver(db) == M.POSTGRES then
        rows, err = db:query(
            "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = ?",
            { table_name })
    else
        rows, err = db:query("SELECT name FROM pragma_table_info(?)", { table_name })
    end
    if err then
        return nil, tostring(err)
    end
    local have = {}
    for _, row in ipairs(rows or {}) do
        have[row.name] = true
    end
    return have
end

-- ── serialization ────────────────────────────────────────────────────

-- Serializes the transactions that count or read a value and then write it, for one key. Call it
-- first in a transaction (tx from db:begin()); it returns true, or nil, err. The lock is held until
-- the transaction ends, and a second transaction with the same table and key waits for it.
-- PostgreSQL runs at READ COMMITTED, where two transactions can read the same balance or count and
-- both write: this is the seam's answer. SQLite has one writer at a time; a statement that writes
-- nothing (DELETE ... WHERE 0) takes its write lock at once, so the transaction does not start as a
-- reader and fail to upgrade. table_name is a table of the module; key is any text.
function M.lock(tx, table_name, key)
    if M.driver(tx) == M.POSTGRES then
        local _, err = tx:query("SELECT pg_advisory_xact_lock(hashtext(?))", { table_name .. "|" .. tostring(key) })
        if err then
            return nil, tostring(err)
        end
        return true
    end
    if not table_name:match("^[%a_][%w_]*$") then
        return nil, "bad table name"
    end
    local _, err = tx:execute("DELETE FROM " .. table_name .. " WHERE 0")
    if err then
        return nil, tostring(err)
    end
    return true
end

-- ── ordering ─────────────────────────────────────────────────────────

local function check_name(name)
    assert(type(name) == "string" and name:match("^[%a_][%w_%.]*$"), "bad SQL name: " .. tostring(name))
    return name
end

-- The SQL to sort by when a time column holds ISO 8601 text with an offset (SQLite: "2026-06-16T20:43:42+02:00")
-- or a timestamp (PostgreSQL). Sorting the text would put 12:30+02:00 ahead of the later 11:00Z; this sorts
-- by the instant. SQLite: julianday(expr), which reads the offset. PostgreSQL: the column itself.
-- expr is a column of code, never text from a request.
function M.instant(db, expr)
    check_name(expr)
    if M.driver(db) == M.POSTGRES then
        return expr
    end
    return "julianday(" .. expr .. ")"
end

-- The last sort key, for rows that tie: the insertion order on SQLite (rowid); PostgreSQL keeps none, so
-- it is the given column (a unique id), which is stable and not chronological.
function M.tie_order(db, alias, column)
    check_name(alias)
    check_name(column)
    if M.driver(db) == M.POSTGRES then
        return alias .. "." .. column
    end
    return alias .. ".rowid"
end

-- ── text ─────────────────────────────────────────────────────────────

-- Lower-cases the ASCII letters A-Z and nothing else: the rule of SQLite's lower(), which RC1 used to
-- compare titles. PostgreSQL's lower() follows the database locale, so a comparison that must give
-- the same answer on both drivers is done in Lua with this function.
function M.fold(text)
    return (tostring(text):gsub("[A-Z]", function(c)
        return string.char(c:byte() + 32)
    end))
end

-- ── errors ───────────────────────────────────────────────────────────

-- True when the error that a statement returned is a unique or primary key violation: SQLite says
-- "UNIQUE constraint failed", PostgreSQL gives SQLSTATE 23505 ("duplicate key value violates unique
-- constraint"). PostgreSQL ends the transaction that holds a failed statement, so inside a
-- transaction use ON CONFLICT DO NOTHING and read rows_affected instead.
function M.is_unique_violation(err)
    if err == nil then
        return false
    end
    local text = tostring(err)
    return text:find("UNIQUE constraint failed", 1, true) ~= nil
        or text:find("23505", 1, true) ~= nil
        or text:find("duplicate key value violates unique constraint", 1, true) ~= nil
end

return M
