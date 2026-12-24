-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local security = require("security")
local uuid = require("uuid")

local function open(name, binding)
    local def, err = contract.get("kickside.data:" .. name)
    if err or not def then return nil end
    local scoped = def:with_actor(security.actor()):with_scope(security.scope())
    if binding then return scoped:open(binding) end
    return scoped:open()
end

local function call(instance, method, input)
    local ok, result, err = pcall(function() return instance[method](instance, input) end)
    if not ok or err or type(result) ~= "table" then return nil end
    if result.success == true then return result end
    local failure = result.error
    if failure and failure.code == "conflict" and failure.details then return nil, failure.details.reason end
    return nil
end

local function snapshot(reader, target)
    if not reader then return nil end
    local name = target.target
    local result = call(reader, "query", { from = { target = name }, limit = 2,
        select = { { expr = { col = "written_at" } }, { expr = { col = "line" } } } })
    if not result or not result.page then return nil end
    if result.page.filtered ~= 1 or #result.rows ~= 1 then return nil, "one_row" end
    local row = result.rows[1]
    local version = result.data_versions and result.data_versions[name]
    if type(version) ~= "string" or version == "" or type(row.line) ~= "string"
        or type(row.written_at) ~= "string" or not row.written_at:match("^%d%d%d%d%-%d%d%-%d%dT%d%d:%d%d:%d%d$") then
        return nil
    end
    return { version = version, written_at = row.written_at,
        columns = result.columns_versions and result.columns_versions[name] }
end

local function replace(loader, target, snapshot, row, run)
    local id = uuid.v4()
    if not loader or not id then return nil end
    local name = target.target
    local load = call(loader, "begin", { run = { run_id = id, source = { kind = "summary" } },
        targets = { { target = name, columns_version = snapshot.columns } } })
    if not load or not load.load_id then return nil end
    local appended = call(loader, "append", { load_id = load.load_id, target = name, batch_index = 1, rows = { row } })
    local result, reason
    if appended and not run.expired and run.elapsed() < 50 then
        result, reason = call(loader, "commit", { load_id = load.load_id, targets = {
            { target = name, batches = 1, replace_scope = { all = true }, expect = { data_version = snapshot.version } },
        } })
    end
    if not result then call(loader, "discard", { load_id = load.load_id }) end
    return result, reason
end

local function new(connect)
    return {
        snapshot = function(target) return snapshot(connect("readable", target.reader), target) end,
        replace = function(target, before, row, run) return replace(connect("loadable"), target, before, row, run) end,
    }
end

local store = new(open)
store.new = new
return store
