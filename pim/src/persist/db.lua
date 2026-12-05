-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local sql = require("sql")
local catalog_repo = require("catalog_repo")
local error_envelope = require("error_envelope")
local failure = require("failure")
local types = require("types")

local M = {}
M.CONFIG = "kickside.pim.persist:config"

local function unavailable(message: string): error
    return errors.new({ kind = errors.UNAVAILABLE, message = message, details = { code = "database_unavailable" } })
end

function M.db_id(): (string?, error?)
    local entry, err = registry.get(M.CONFIG)
    if err then return nil, failure.coded(errors.wrap(err, "PIM database configuration lookup failed"), "database_unavailable") end
    local id = entry and entry.meta and entry.meta.db_id
    if type(id) ~= "string" or id == "" then return nil, unavailable("PIM database is not configured") end
    return id, nil
end

function M.receipt_days(): (integer?, error?)
    local binding, err = registry.get("kickside.pim.binding:catalog")
    if err then return nil, failure.coded(err, "internal") end
    local retention = binding and binding.meta and binding.meta.retention
    local days = retention and math.tointeger(tonumber(retention.event_days))
    if not days then return nil, failure.corrupt("catalog event retention is missing") end
    return days, nil
end

function M.open(): (sql.DB?, error?)
    local id, err = M.db_id()
    if err or not id then return nil, err end
    local db, open_err = sql.get(id)
    if open_err then return nil, failure.coded(open_err, "database_unavailable") end
    if not db then return nil, unavailable("PIM database unavailable") end
    return db, nil
end

function M.release(db: sql.DB, err: error?): error?
    local release_err = error_envelope.cleanup(function() return db:release() end, err, "database release failed")
    return release_err and failure.coded(release_err, "internal") or nil
end

function M.with_db<T>(fn: (sql.DB, string) -> (T?, error?)): (T?, error?)
    local db, err = M.open()
    if err or not db then return nil, err end
    local result, read_err = fn(db, db:type())
    local release_err = M.release(db, read_err)
    if release_err then return nil, release_err end
    return result, nil
end

function M.with_tx<T>(what: string, fn: (sql.Transaction, string) -> (T?, error?), executor: sql.DB?): (T?, error?)
    local db, err = executor, nil
    if not db then db, err = M.open() end
    if err or not db then return nil, err end
    local tx, begin_err = db:begin()
    if begin_err then
        local wrapped = errors.wrap(begin_err, what .. " begin failed")
        return nil, executor and failure.coded(wrapped, "internal") or M.release(db, wrapped)
    end
    local result, write_err = fn(tx, db:type())
    if write_err then
        write_err = error_envelope.cleanup(function() return tx:rollback() end, write_err, what .. " rollback failed")
    else
        local _, commit_err = tx:commit()
        if commit_err then write_err = errors.wrap(commit_err, what .. " commit failed") end
    end
    if executor then
        if write_err then write_err = failure.coded(write_err, "internal") end
    else
        write_err = M.release(db, write_err)
    end
    if write_err then return nil, write_err end
    return result, nil
end

local function snapshot_catalog(ex: sql.DB | sql.Transaction, catalog_id: string): (types.CatalogState?, error?)
    local catalog, err = catalog_repo.get(ex, catalog_id)
    if err then return nil, err end
    if not catalog then return nil, failure.catalog_not_initialized() end
    local seq, work_err = catalog_repo.schema_applying(ex, catalog_id)
    if work_err then return nil, work_err end
    if seq ~= nil then
        return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "catalog schema is being applied",
            details = { code = "schema_applying", seq = seq } })
    end
    return catalog, nil
end

function M.with_snapshot<T>(catalog_id: string, fn: (sql.Transaction, types.CatalogState, string) -> (T?, error?)): (T?, types.CatalogState?, error?)
    local db, err = M.open()
    if err or not db then return nil, nil, err end
    local dialect = db:type()
    local options = dialect == sql.type.POSTGRES and { isolation = sql.isolation.REPEATABLE_READ, read_only = true } or nil
    local tx, begin_err = db:begin(options)
    if begin_err then
        return nil, nil, M.release(db, errors.wrap(begin_err, "read transaction begin failed"))
    end
    local catalog, read_err = snapshot_catalog(tx, catalog_id)
    local result: T?
    if catalog and not read_err then result, read_err = fn(tx, catalog, dialect) end
    local rollback_err = error_envelope.cleanup(function() return tx:rollback() end, read_err, "read transaction rollback failed")
    local release_err = M.release(db, rollback_err)
    if release_err then return nil, nil, release_err end
    return result, catalog, nil
end

function M.with_command_view<T>(catalog_id: string, dialect: string,
    fn: (sql.DB | sql.Transaction, types.CatalogState) -> (T?, error?)): (T?, error?)
    if dialect == sql.type.SQLITE then
        -- SQLite has one SQL connection. Let plugin and platform calls use it
        -- between reads. Planners read the folded guards with or before their
        -- dependencies, and Core validates them together at append.
        return M.with_db(function(db)
            local catalog, err = snapshot_catalog(db, catalog_id)
            if err or not catalog then return nil, err end
            return fn(db, catalog)
        end)
    end
    local result, _, err = M.with_snapshot(catalog_id, fn)
    return result, err
end

return M
