-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local clock = require("clock")
local fixture = require("fixture")
local funcs = require("funcs")
local registry = require("registry")
local sql = require("sql")
local steps = require("steps")
local tables = require("tables")
local test = require("test")
local time = require("time")

local KIND = "kickside.work.binding:board"
local PROBE = { "app:retention_probe", "app:retention_probe_owner", "app:retention_probe_library", "app:retention_probe_rows" }
local BATCH = 110

local kind: registry.Entry? = nil

local function count(statement: string, id: string): integer
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, { id })
    db:release()
    assert(rows, tostring(err))
    return assert(math.tointeger(rows[1].n))
end

local function stored(id: string): boolean
    return count("SELECT COUNT(*) AS n FROM kickside_work_board WHERE board_id = $1", id) == 1
end

local function has_table(name: string): boolean
    local db = assert(sql.get("app:db"))
    local statement = db:type() == "postgres" and "SELECT COUNT(*) AS n FROM information_schema.tables WHERE table_name = $1"
        or "SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name = $1"
    db:release()
    return count(statement, name) == 1
end

local function take_kind_away()
    local entry = assert(registry.get(KIND))
    local changes = assert(registry.snapshot()):changes()
    changes:delete(KIND)
    assert(changes:apply())
    kind = entry
end

local function bring_kind_back()
    if not kind then return end
    local changes = assert(registry.snapshot()):changes()
    changes:create(kind)
    assert(changes:apply())
    kind = nil
end

-- ROWS is Work's own board storage whose due boards are the one board a probe names.
local ROWS = [[
local rows = require("rows")
local M = {}
for name, value in pairs(rows) do M[name] = value end
function M.ready(db) return rows.boards(db, { board_after = "%s", inclusive = 1, board_through = "%s" }, 1) end
return M
]]

-- probe runs Work's own sweep on one board with one library it reads replaced.
local function probe(id: string, import: string, source: string): (unknown, error?)
    local entry, owner = assert(registry.get("app:retention_at")), assert(registry.get("kickside.work.jobs:retention"))
    local changes = assert(registry.snapshot()):changes()
    changes:create({ id = PROBE[3], kind = "library.lua", meta = {}, data = { source = source } })
    changes:create({ id = PROBE[4], kind = "library.lua", meta = {}, data = { source = ROWS:format(id, id),
        imports = { rows = owner.data.imports.rows } } })
    owner.id, owner.data.imports[import], owner.data.imports.rows = PROBE[2], PROBE[3], PROBE[4]
    changes:create(owner)
    entry.id, entry.data.imports.owner = PROBE[1], PROBE[2]
    changes:create(entry)
    assert(changes:apply())
    return funcs.call(PROBE[1], { at = clock.timestamp(time.now()) })
end

local function drop_probe()
    local changes = assert(registry.snapshot()):changes()
    local found = false
    for _, id in ipairs(PROBE) do
        if registry.get(id) then changes:delete(id); found = true end
    end
    if found then assert(changes:apply()) end
end

local function failure(kind_name: string): string
    return 'function() return nil, errors.new({ kind = errors.' .. kind_name .. ', message = "read fails" }) end'
end

-- sweep_all passes every board once, however many calls that takes.
local function sweep_all(at: time.Time)
    for _ = 1, 100 do
        local out = assert(funcs.call("app:retention_at", { at = clock.timestamp(at) }))
        if not out.needs_continue then return end
    end
    error("the sweep does not finish")
end

local function define()
    test.describe("boards whose component is gone", function()
        test.after_each(function()
            bring_kind_back()
            drop_probe()
        end)

        test.it("finishes a deletion accepted while Work was away and serves every other board", function()
            local declaration = fixture.declaration(fixture.fresh_prefix())
            declaration.policy = { trash_days = 1 }
            local gone, neighbour, untouched = fixture.board(), fixture.board({ declaration = declaration }), fixture.board()
            local busy = steps.create(gone, "task")
            for _ = 1, 3 do
                local ops: { steps.Map } = {}
                for n = 1, 50 do ops[n] = { op = "comment", item = busy, body = "Owned" } end
                assert(steps.apply(gone, ops))
            end
            local trashed, kept = steps.create(neighbour, "task"), steps.create(untouched, "task", { title = "Kept" })
            test.eq(steps.one(neighbour, { op = "delete", item = trashed }).status, "applied")
            local deletion = steps.call(neighbour, "list_history", { item = { id = trashed } }).entries[1]
            local at = assert(time.parse(time.RFC3339, deletion.at)):add(24 * time.HOUR + time.MILLISECOND)

            take_kind_away()
            local accepted = steps.call(gone, "delete", {})
            steps.deleted(gone.id, nil, accepted.job_id :: string)
            bring_kind_back()

            steps.retention_sweep(function(): boolean
                return not stored(gone.id) and steps.call(neighbour, "count", { include_trashed = true }).total == 0
            end, function()
                return assert(funcs.call("app:retention_at", { at = clock.timestamp(at), batch = BATCH }))
            end)
            for _, name in ipairs({ "comment", "item", "generation", "prefix", "change" }) do
                test.eq(count("SELECT COUNT(*) AS n FROM kickside_work_" .. name .. " WHERE board_id = $1", gone.id), 0, name)
            end
            test.is_false(has_table(tables.names(gone.id).item))
            test.is_true(has_table(tables.names(untouched.id).item))
            test.eq(steps.get(untouched, kept).item.values.title, "Kept")
            test.eq(steps.call(untouched, "count", {}).total, 1)
        end)

        test.it("keeps a board whose component is being deleted", function()
            local h = fixture.board()
            local item = steps.create(h, "task")
            assert(probe(h.id, "component", [[return { list_system = function(request)
                local entries = {}
                for i, id in ipairs(request.component_ids) do entries[i] = { component_id = id, deleting_at = "2026-01-01T00:00:00Z" } end
                return entries, nil
            end }]]))
            test.eq(steps.item(h, item).id, item)
        end)

        test.it("keeps a board whose kind is not installed", function()
            local h = fixture.board()
            local item = steps.create(h, "task")
            take_kind_away()
            sweep_all(time.now())
            bring_kind_back()
            test.eq(steps.item(h, item).id, item)
        end)

        for _, answer in ipairs({ "UNAVAILABLE", "PERMISSION_DENIED", "NOT_FOUND" }) do
            for _, read in ipairs({
                { name = "component", import = "component", source = "return { list_system = " .. failure(answer) .. " }" },
                { name = "thread", import = "read_threads",
                    source = "return { open = function() return { prune_boundary = " .. failure(answer) .. " }, nil end }" },
            }) do
                test.it("stops and keeps its boards when the " .. read.name .. " read answers " .. answer, function()
                    local h = fixture.board()
                    local item = steps.create(h, "task")
                    local out, err = probe(h.id, read.import, read.source)
                    test.is_nil(out)
                    test.eq(assert(err):kind(), errors[answer])
                    test.eq(steps.item(h, item).id, item)
                end)
            end
        end

        test.it("keeps a board whose component is not listed while its thread exists", function()
            local h = fixture.board()
            local item = steps.create(h, "task")
            assert(probe(h.id, "component", "return { list_system = function() return {}, nil end }"))
            test.eq(steps.item(h, item).id, item)
        end)
    end)
end

return { run = test.run_cases(define) }
