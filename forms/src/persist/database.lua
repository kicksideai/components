-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- One transaction per call. An error from the work rolls it back.
local json = require("json")
local registry = require("registry")
local sql = require("sql")
local failure = require("failure")
local schema = require("schema")
local types = require("types")
local M = {}
type Tx = sql.Transaction

function M.config(): (types.Config?, error?)
    local entry, err = registry.get("kickside.forms:config")
    if err or not entry then return nil, failure.storage(err or "configuration entry is absent") end
    local meta = entry.meta :: {[string]: unknown}
    local days = tonumber(meta.retention_days)
    if not days or days < 0 or days % 1 ~= 0 then
        return nil, failure.invalid("Response retention needs 0 or a whole number of days.", "invalid_retention")
    end
    return {db_id = tostring(meta.db_id), origin = schema.origin(meta.origin) :: string?, retention_days = math.floor(days) :: integer}
end

function M.rows(tx: Tx, statement: string, args: {unknown}?): ({types.Row}?, error?)
    local rows, err = tx:query(statement, args or {})
    if err or not rows then return nil, failure.storage(err) end
    return rows
end

function M.first(tx: Tx, statement: string, args: {unknown}?): (types.Row?, error?)
    local rows, err = M.rows(tx, statement, args)
    if err or not rows then return nil, err end
    return rows[1]
end

-- write returns how many rows the statement changed.
function M.write(tx: Tx, statement: string, args: {unknown}?): (integer?, error?)
    local result, err = tx:execute(statement, args or {})
    if err or not result then return nil, failure.storage(err) end
    return result.rows_affected
end

function M.decode(text: unknown, what: string): (unknown?, error?)
    if type(text) ~= "string" then return nil, failure.unreadable(what) end
    local value, err = json.decode(text)
    if err or type(value) ~= "table" then return nil, failure.unreadable(what) end
    return value
end

function M.transaction<T>(work: (Tx, types.Config) -> (T?, error?)): (T?, error?)
    local config, config_err = M.config()
    if config_err or not config then return nil, config_err end
    local db, open_err = sql.get(config.db_id)
    if open_err or not db then return nil, failure.storage(open_err) end
    local tx, tx_err = db:begin()
    if tx_err or not tx then
        db:release()
        return nil, failure.storage(tx_err)
    end
    local value, err = work(tx, config)
    local _, end_err
    if err then _, end_err = tx:rollback() else _, end_err = tx:commit() end
    local _, release_err = db:release()
    if err then return nil, err end
    if end_err or release_err then return nil, failure.storage(end_err or release_err) end
    return value
end

return M
