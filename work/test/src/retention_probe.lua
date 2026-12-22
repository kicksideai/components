-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local clock = require("clock")
local funcs = require("funcs")
local json = require("json")
local registry = require("registry")
local sql = require("sql")
local time = require("time")

local M = {}

local ENTRY, OWNER = "app:retention_probe", "app:retention_probe_owner"
local LIBRARY, ROWS = "app:retention_probe_library", "app:retention_probe_rows"

-- SOURCE is Work's own board storage limited to the boards a probe names. Their continuation and due time are
-- kept beside the board, because the installed sweep passes the same boards at any moment.
local SOURCE = [[
local rows = require("rows")
local json = require("json")
local sql = require("sql")
local M = {}
for name, value in pairs(rows) do M[name] = value end
function M.position()
    return { board_after = "", inclusive = 0, board_scan = "pending", discovery_turn = 0, pending_page_budget = 1 }, nil
end
function M.ready(db, now, limit)
    local found = {}
    for _, id in ipairs(json.decode('%s')) do
        local page, err = rows.boards(db, { board_after = id, inclusive = 1, board_through = id }, 1)
        if err then return nil, err end
        local marks, mark_err = db:query("SELECT after, due_ms FROM retention_probe_mark WHERE board_id = $1", { id })
        if mark_err then return nil, mark_err end
        local mark = marks[1] or { due_ms = 0 }
        page[1].retention_after, page[1].retention_due_ms = mark.after, mark.due_ms
        if mark.due_ms and mark.due_ms <= now then found[#found + 1] = page[1] end
    end
    table.sort(found, function(a, b) return a.retention_due_ms < b.retention_due_ms end)
    while #found > limit do table.remove(found) end
    return found, nil
end
function M.advance(tx, _, checkpoints)
    for _, mark in ipairs(checkpoints or {}) do
        local _, err = tx:execute("INSERT INTO retention_probe_mark (board_id, after, due_ms) VALUES ($1, $2, $3) " ..
            "ON CONFLICT (board_id) DO UPDATE SET after = excluded.after, due_ms = excluded.due_ms",
            { mark.board_id, mark.after or sql.NULL, mark.due_ms or sql.NULL })
        if err then return nil, err end
    end
    local due, err = tx:query("SELECT MIN(due_ms) AS due_ms FROM retention_probe_mark", {})
    if err then return nil, err end
    return due[1].due_ms, nil
end
return M
]]

local function execute(statement: string)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement)
    db:release()
    assert(not err, tostring(err))
end

-- open installs Work's own sweep reading the named boards; import and source replace one library it reads.
function M.open(ids: { string }, import: string?, source: string?)
    execute("CREATE TABLE IF NOT EXISTS retention_probe_mark (board_id text NOT NULL PRIMARY KEY, after text, due_ms bigint)")
    local entry, owner = assert(registry.get("app:retention_at")), assert(registry.get("kickside.work.jobs:retention"))
    local changes = assert(registry.snapshot()):changes()
    changes:create({ id = ROWS, kind = "library.lua", meta = {}, data = { source = SOURCE:format(assert(json.encode(ids))),
        modules = { "json", "sql" }, imports = { rows = owner.data.imports.rows } } })
    owner.id, owner.data.imports.rows = OWNER, ROWS
    if import then
        changes:create({ id = LIBRARY, kind = "library.lua", meta = {}, data = { source = source } })
        owner.data.imports[import] = LIBRARY
    end
    changes:create(owner)
    entry.id, entry.data.imports.owner = ENTRY, OWNER
    changes:create(entry)
    assert(changes:apply())
end

-- sweep makes one pass at the given time; batch bounds it.
function M.sweep(at: time.Time?, batch: integer?): (unknown, error?)
    return funcs.call(ENTRY, { at = clock.timestamp(at or time.now()), batch = batch })
end

-- place puts the board at a stored position and makes it due.
function M.place(id: string, after: string)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute("INSERT INTO retention_probe_mark (board_id, after, due_ms) VALUES ($1, $2, 0) " ..
        "ON CONFLICT (board_id) DO UPDATE SET after = excluded.after, due_ms = 0", { id, after })
    db:release()
    assert(not err, tostring(err))
end

-- after is the position the last pass left; nil when the board is finished.
function M.after(id: string): string?
    local db = assert(sql.get("app:db"))
    local marks = assert(db:query("SELECT after FROM retention_probe_mark WHERE board_id = $1", { id }))
    db:release()
    return marks[1] and marks[1].after or nil
end

-- due_ms is the time the last pass gave the board.
function M.due_ms(id: string): integer?
    local db = assert(sql.get("app:db"))
    local marks = assert(db:query("SELECT due_ms FROM retention_probe_mark WHERE board_id = $1", { id }))
    db:release()
    return marks[1] and math.tointeger(marks[1].due_ms) or nil
end

function M.close()
    local changes = assert(registry.snapshot()):changes()
    local found = false
    for _, id in ipairs({ ENTRY, OWNER, LIBRARY, ROWS }) do
        if registry.get(id) then changes:delete(id); found = true end
    end
    if found then assert(changes:apply()) end
    execute("DROP TABLE IF EXISTS retention_probe_mark")
end

return M
