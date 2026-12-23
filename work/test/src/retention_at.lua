-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local sql = require("sql")
local defaults = require("defaults")
local limits = require("limits")
local owner = require("owner")
local read_threads = require("read_threads")

local open = read_threads.open
local boundary_reads: { string } = {}
read_threads.open = function()
    local client, err = open()
    if not client then return nil, err end
    local counted: any = setmetatable({}, { __index = function(_, name: string)
        return function(_, ...) return (client :: any)[name](client, ...) end
    end })
    counted.prune_boundary = function(_, request: any)
        boundary_reads[#boundary_reads + 1] = request.thread_id
        return client:prune_boundary(request)
    end
    return counted, nil
end

local function run(input: { at: string })
    boundary_reads = {}
    local now = assert(time.parse(time.RFC3339, input.at))
    local policy = assert(defaults.read())
    local settings = assert(limits.read())
    local db, err = sql.get("app:db")
    if not db then return nil, err end
    local result = owner.sweep(db, { policy = policy, retention_batch = settings.retention_batch, cleanup_batch = settings.cleanup_batch }, now)
    local _, release_err = db:release()
    if release_err then return nil, release_err end
    if not result.success then return nil, result.error end
    return { success = true, deleted = result.deleted, needs_continue = result.needs_continue,
        deadline_ms = result.deadline_ms, boundary_reads = boundary_reads }, nil
end

return { run = run }
