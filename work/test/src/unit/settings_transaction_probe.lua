-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs one board request under the caller's actor and empties the Settings cache each time the request
-- opens a transaction, as a live update of Settings does.
local store = require("store")
local apply_ops = require("apply_ops")
local database = require("database")
local defaults = require("defaults")
local move_plan = require("move_plan")
local query = require("query")
local schema = require("schema")
local storage = require("storage")
local types = require("types")

type Input = { op: string, request: unknown, refused: string?, readable: integer? }
type Output = { result: unknown, emptied: integer }

local CACHE, SNAPSHOT = "kickside.settings:cache", "snapshot-v2"

local function empty(): boolean
    local cache = assert(store.get(CACHE))
    local held = cache:has(SNAPSHOT)
    if held then assert(cache:delete(SNAPSHOT)) end
    cache:release()
    return held
end

local OPERATIONS: { [string]: (unknown) -> (unknown, error?) } = {
    apply = function(request) return apply_ops.apply(request :: types.ApplyRequest) end,
    get_schema = function(request) return schema.get_schema(request :: types.SchemaGetRequest) end,
    plan_move = function(request) return move_plan.plan(request :: types.MoveRequest) end,
    query = function(request) return query.page(request :: types.QueryRequest) end,
}

-- run answers the operation's result and how often it opened a transaction over a filled cache.
-- Reads of the refused namespace fail after the given number of readable ones.
local function run(input: Input): (Output?, error?)
    local operation = assert(OPERATIONS[input.op])
    local open, namespace = database.read_snapshot, defaults.namespace
    local emptied, reads = 0, 0
    database.read_snapshot = function(tx: storage.Transaction, deadline: types.Deadline?, dialect: string): error?
        if empty() then emptied = emptied + 1 end
        return open(tx, deadline, dialect)
    end
    defaults.namespace = function(name: string): (types.JsonObject?, error?)
        if name == input.refused then
            reads = reads + 1
            if reads > (input.readable or 0) then
                return nil, errors.new({ kind = errors.UNAVAILABLE, message = "settings are unreadable", details = { code = "settings_refused" } })
            end
        end
        return namespace(name)
    end
    local result, err = operation(input.request)
    database.read_snapshot, defaults.namespace = open, namespace
    if err then return nil, err end
    return { result = result, emptied = emptied }, nil
end

return { run = run }
