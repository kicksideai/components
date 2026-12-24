-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The source entry `saved_query` (type kickside.dashboards.source): the rows of a Database Explorer saved query.
-- Every call runs as the caller. The target is the id of a saved query component (a string).
-- Database Explorer is not a dependency of this module: the Block function is called by id. Without it,
-- `list` is empty and `read` fails with a fixed message and a log reason.
local component = require("component")
local funcs = require("funcs")
local logger = require("logger")
local registry = require("registry")
local support = require("block_support")

local M = {}

local RUN_FUNC = "kickside.db_explorer.blocks:run_saved_query_func"
local SAVED_BLOCK = "kickside.db_explorer.blocks:block.run_saved_query"
local SAVED_IMPL = "kickside.db_explorer:saved_query"
local READ = 1
local MAX_TARGETS = 200
local MAX_ROWS = 1000
local SAMPLE_ROWS = 20
local REFRESH_MS = 60000

local saved_failures = {
    config_invalid = true, engine_mismatch = true, sql_required = true, sql_invalid = true, query_failed = true,
}

local function invalid(message)
    return nil, errors.new({ kind = errors.INVALID, message = message })
end

local function target_ok(value)
    return type(value) == "string" and #value <= 128 and value:match("^[A-Za-z0-9_.:-]+$") ~= nil
end

-- The same refusals as the Block point: a refusal clears the tile, a timeout keeps its state, anything else
-- is a fixed failure. The provider text goes to the log only.
local function classify(err)
    if type(err) == "userdata" then
        local details = err:details()
        if err:kind() == errors.PERMISSION_DENIED or (type(details) == "table" and details.code == "denied") then
            return support.denied()
        end
    end
    local message = type(err) == "userdata" and err:message() or tostring(err)
    local code = message:match("^([a-z_]+): ")
    -- The refusal code of Database Explorer wins over the timeout words in its text.
    if code == "query_unreadable" then return support.denied() end
    if support.is_timeout_text(err) then return support.timed_out() end
    if code and saved_failures[code] then return support.failed("call_failed") end
    return support.failed("call_failed")
end

-- ports: available() -> boolean; list_queries() -> rows, err (as the caller); query_meta(id) -> meta, err (READ on
-- the query as the caller); can_read(component_id) -> boolean (READ as the caller); call(args) -> output, err.
-- log(message, fields).
function M.new(ports)
    local function unavailable()
        ports.log("dashboards: Database Explorer is not installed; saved_query reads nothing", {})
        return nil, support.failed("source_error")
    end

    local function connection_of(meta)
        local connection = type(meta) == "table" and meta.connection_id
        if type(connection) ~= "string" or connection == "" then return nil end
        return connection
    end

    local function matches(text, meta)
        if text == nil or text == "" then return true end
        local needle = text:lower()
        for _, key in ipairs({ "title", "description" }) do
            local value = meta[key]
            if type(value) == "string" and value:lower():find(needle, 1, true) then return true end
        end
        return false
    end

    local function list(request)
        local filter = type(request) == "table" and request.query
        if filter == false then filter = 0 end
        if filter ~= nil and type(filter) ~= "string" then return invalid("query must be text") end
        if not ports.available() then return { targets = {} } end
        local rows, err = ports.list_queries()
        if err then
            ports.log("dashboards: saved query list failed", { error = tostring(err) })
            return nil, support.failed("list_failed")
        end
        local targets = {}
        for _, row in ipairs(rows or {}) do
            if #targets >= MAX_TARGETS then break end
            local meta = type(row.meta) == "table" and row.meta or {}
            local deleting = row.deleting_at ~= nil and row.deleting_at ~= ""
            local connection = connection_of(meta)
            -- The caller must read the saved query (the component list is filtered as the caller) and its
            -- connection: the Block reports a refused connection as query_failed, so it is checked here.
            if not deleting and target_ok(row.component_id) and connection and matches(filter, meta)
                and ports.can_read(connection) then
                targets[#targets + 1] = { id = row.component_id, title = meta.title or row.component_id,
                    description = meta.description }
            end
        end
        table.sort(targets, function(a, b)
            if a.title ~= b.title then return tostring(a.title) < tostring(b.title) end
            return a.id < b.id
        end)
        return { targets = targets }
    end

    local function read_result(target, limit)
        if not ports.available() then return unavailable() end
        local meta, meta_err = ports.query_meta(target)
        if meta_err or type(meta) ~= "table" then return nil, support.denied() end
        local connection = connection_of(meta)
        if not connection then return invalid("This saved query has no connection") end
        if not ports.can_read(connection) then return nil, support.denied() end

        local output, err = ports.call({ input = { query_id = target }, config = { max_rows = limit } })
        if err then
            ports.log("dashboards: saved query call failed", { error = tostring(err) })
            return nil, classify(err)
        end
        local converted, convert_err = support.rows[SAVED_BLOCK].convert(output)
        if not converted then return nil, convert_err end
        local rows, columns = {}, {}
        for i, row in ipairs(converted) do
            local record = {}
            for _, cell in ipairs(row.cells) do
                record[cell.name] = cell.value
                if i == 1 then columns[#columns + 1] = { name = cell.name, type = cell.type, nullable = cell.nullable } end
            end
            rows[i] = record
        end
        if #rows == 0 and type(output) == "table" then
            -- No row gives no type: the columns stay known by name, as nullable text.
            for _, name in ipairs(output.columns or {}) do
                columns[#columns + 1] = { name = name, type = "string", nullable = true }
            end
        end
        -- The Block holds the cap, but the source never gives more rows than the limit.
        local capped = false
        while #rows > limit do
            table.remove(rows)
            capped = true
        end
        local meta_out = { completeness = "complete" }
        if capped or (type(output) == "table" and output.truncated == true) then
            meta_out.completeness = "partial"
            meta_out.warnings = { { code = "row_cap", message = "Only the first " .. tostring(limit) .. " rows are shown" } }
        end
        return { ["$meta"] = meta_out, rows = rows }, nil, columns
    end

    local function limit_of(request)
        local limit = request.limit
        if limit == nil then return MAX_ROWS end
        if type(limit) ~= "number" or limit % 1 ~= 0 or limit < 1 or limit > MAX_ROWS then
            return nil, errors.new({ kind = errors.INVALID, message = "limit must be an integer from 1 to 1000" })
        end
        return limit
    end

    local function read(request)
        if type(request) ~= "table" or not target_ok(request.target) then return invalid("Invalid saved query target") end
        if request.query ~= nil then return invalid("saved_query takes no query") end
        local limit, limit_err = limit_of(request)
        if not limit then return nil, limit_err end
        local result, err = read_result(request.target, limit)
        if not result then return nil, err end
        return result
    end

    local function describe(request)
        if type(request) ~= "table" or not target_ok(request.target) then return invalid("Invalid saved query target") end
        if request.query ~= nil then return invalid("saved_query takes no query") end
        local sample, err, columns = read_result(request.target, SAMPLE_ROWS)
        if not sample then return nil, err end
        return { columns = columns or {}, changes = { by = "refresh", min_refresh_ms = REFRESH_MS }, sample = sample }
    end

    return { list = list, describe = describe, read = read }
end

-- The ports of the running module: the component service as the caller and the Block function as the caller.
function M.real_ports()
    local ports = {}
    function ports.available()
        local ok, entry = pcall(registry.get, RUN_FUNC)
        return ok and entry ~= nil
    end
    function ports.list_queries()
        return component.query({ impl_ids = { SAVED_IMPL }, include = { meta = true } })
    end
    function ports.query_meta(id)
        local _, access_err = component.validate_access(id, READ)
        if access_err then return nil, access_err end
        local service, service_err = component.get_service()
        if service_err or not service then return nil, service_err or "component service unavailable" end
        local record, get_err = service:get({ component_id = id })
        if get_err or not record then return nil, get_err or "no such saved query" end
        -- Only a saved query that is not being deleted reaches the Block.
        if (record.impl_id ~= nil and record.impl_id ~= SAVED_IMPL)
            or (record.deleting_at ~= nil and record.deleting_at ~= "") then
            return nil, "no such saved query"
        end
        return record.meta or {}
    end
    function ports.can_read(id)
        local _, access_err = component.validate_access(id, READ)
        return access_err == nil
    end
    function ports.call(args)
        return funcs.new():call(RUN_FUNC, args)
    end
    function ports.log(message, fields)
        logger:warn(message, fields)
    end
    return ports
end

local function instance()
    return M.new(M.real_ports())
end

function M.list(request) return instance().list(request) end
function M.describe(request) return instance().describe(request) end
function M.read(request) return instance().read(request) end

return M
