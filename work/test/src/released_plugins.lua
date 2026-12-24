-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Boards as Work 0.1.55 stored them: it had no attached or detached call, and it kept a failed detach as an applied row.
local registry = require("registry")
local sql = require("sql")
local test = require("test")
local time = require("time")
local board_tables = require("board_tables")
local fixture = require("fixture")
local scoped = require("scoped")
local steps = require("steps")

local M = {}

type Map = { [string]: any }

M.MIGRATION = "kickside.work.migrations:07_released_shapes"

local PLUGIN = "app:folding_plugin"
-- Each board's title says what 0.1.55 left of its plugin.
local ATTACHED, HALF = "Plugin attached", "Plugin half attached"
local DETACHING, FAILED = "Plugin detaching", "Plugin detach failed"

local function query(statement: string, params: { any }): { Map }
    local db = assert(sql.get("app:db"))
    local rows = assert(db:query(statement, params))
    db:release()
    return rows
end

local function plugin_row(board: fixture.Handle): Map?
    return query("SELECT * FROM kickside_work_plugin WHERE board_id = $1", { board.id })[1]
end

-- calls lists the lifecycle calls the plugin received for a board, in their order.
local function calls(board: fixture.Handle): string
    local out: { string } = {}
    for _, row in ipairs(query("SELECT phase FROM work_test_plugin_lifecycle WHERE board_id = $1", { board.id })) do out[#out + 1] = row.phase end
    return table.concat(out, " ")
end

local function held(board: fixture.Handle): integer
    return tonumber(query("SELECT COUNT(DISTINCT item_id) AS n FROM work_test_plugin_fold WHERE board_id = $1", { board.id })[1].n) :: integer
end

-- folded counts the items the plugin holds once its projection has seen every event of the board.
local function folded(board: fixture.Handle): integer
    local reached, err = steps.await_projection(board, "app:item_fold", "kickside.work.plugin:" .. PLUGIN, time.now():add(60 * time.SECOND))
    assert(reached and reached.covered, steps.detail(err))
    return held(board)
end

local function lifecycle(board: fixture.Handle): Map
    return steps.call(board, "plugin_context", { plugin = PLUGIN }).lifecycle
end

-- declare applies a schema with the plugin or without it; field names a new field the schema gains.
local function declare(board: fixture.Handle, active: boolean, field: string?)
    steps.call(board, "apply_schema", {
        declaration = { plugins = active and { { use = PLUGIN } } or {}, fields = field and { { code = field, form = "text" } } or nil },
        plugin_configs = active and { [PLUGIN] = { marker = "lifecycle-proof" } } or nil,
    })
end

local function settled(board: fixture.Handle, done: (Map) -> boolean)
    steps.wait_for_job(steps.board_job(board.id, "kickside.work.jobs:plugins"), done, "30s")
end

local function idle(job: Map): boolean
    return job.status == "pending" and job.scheduled_at == nil and job.last_error == nil
end

local function detach_with(target: string)
    local entry = assert(registry.get(PLUGIN))
    entry.data.contracts[1].methods.detached = target
    local changes = assert(registry.snapshot()):changes()
    changes:update(entry)
    assert(changes:apply())
end

function M.prepare()
    local owner = scoped.admin()
    -- The plugin refuses its removal until this stage ends, so no retry succeeds before the update.
    for _, title in ipairs({ ATTACHED, HALF, FAILED, DETACHING }) do
        local board = scoped.board(owner)
        assert(board.call("update", { title = title, description = owner.id }))
        declare(board, true)
        settled(board, idle)
        local id = steps.create(board, "task", { title = "First" })
        steps.create(board, "task", { title = "Second" })
        test.eq(folded(board), 2)
        test.eq(calls(board), "attached")
        local comment = steps.one(board, { op = "comment", item = id, body = "Deleted before" }).comment
        test.eq(steps.one(board, { op = "comment", item = id, comment = comment, delete = true }).status, "applied")
        if title == DETACHING then
            -- A removal that may succeed later keeps a scheduled retry.
            detach_with("app:retryable_plugin_attach")
            declare(board, false)
            settled(board, function(job: Map): boolean return job.scheduled_at ~= nil and job.last_error ~= nil end)
            test.eq(assert(plugin_row(board)).active, 0)
        elseif title == FAILED then
            -- A refused removal leaves its row and no work for the job.
            detach_with("app:refused_plugin_detach")
            declare(board, false)
            settled(board, function(job: Map): boolean
                return job.status ~= "running" and job.scheduled_at == nil and assert(plugin_row(board)).cleanup_blocked == 1
            end)
            test.eq(assert(plugin_row(board)).active, 0)
        end
    end
end

-- reshape gives the plugin, item and comment tables and the prepared rows the state Work 0.1.55 stored.
function M.reshape(db: sql.DB)
    local function board_id(title: string): string
        return "(SELECT board_id FROM kickside_work_board_meta WHERE title = '" .. title .. "')"
    end
    for _, statement in ipairs({
        "DROP INDEX kickside_work_plugin_cleanup",
        "ALTER TABLE kickside_work_plugin DROP COLUMN phase",
        "ALTER TABLE kickside_work_plugin DROP COLUMN cleanup_blocked",
        "ALTER TABLE kickside_work_plugin DROP COLUMN described_digest",
        "ALTER TABLE kickside_work_item DROP COLUMN moved_out",
        "UPDATE kickside_work_comment SET deleted = 1 WHERE deleted > 0",
        "UPDATE kickside_work_plugin SET applied_revision = 0, progress = '{}', lifecycle = '{\"state\":\"pending\"}' WHERE board_id = " .. board_id(HALF),
        "UPDATE kickside_work_plugin SET applied_revision = revision, progress = '{}', "
            .. "lifecycle = '{\"state\":\"failed\",\"error\":{\"code\":\"example\"}}' WHERE board_id = " .. board_id(FAILED),
        "DELETE FROM work_test_plugin_lifecycle",
    }) do
        assert(db:execute(statement, {}))
    end
end

function M.verify()
    local attached, half = board_tables.held(ATTACHED), board_tables.held(HALF)
    local detaching, failed = board_tables.held(DETACHING), board_tables.held(FAILED)

    for _, board in ipairs({ attached, half, detaching, failed }) do
        local rows = query([[SELECT c.deleted, b.applied_seq FROM kickside_work_comment c JOIN kickside_work_board b ON b.board_id = c.board_id
            WHERE c.board_id = $1]], { board.id })
        test.eq(#rows, 1)
        test.is_true(rows[1].deleted > 1 and rows[1].deleted <= rows[1].applied_seq)
    end

    -- The first update tells the plugin once about an attachment it holds; its rows and the board's items stay.
    declare(half, true, "extra")
    for _, board in ipairs({ attached, half }) do
        settled(board, function(job: Map): boolean return idle(job) and calls(board) ~= "" end)
        test.eq(calls(board), "attached")
        test.eq(lifecycle(board).state, "ready")
        test.eq(assert(plugin_row(board)).phase, "attached")
        test.eq(folded(board), 2)
        local revision = assert(plugin_row(board)).revision
        steps.call(board, "configure_plugin", { plugin = PLUGIN, config = { marker = "lifecycle-proof", fail = false } })
        settled(board, function(job: Map): boolean
            local row = assert(plugin_row(board))
            return idle(job) and row.revision > revision and row.applied_revision == row.revision
        end)
        steps.create(board, "task", { title = "Third" })
        test.eq(folded(board), 3)
        test.eq(calls(board), "attached")
    end

    -- The scheduled retry runs before the clean-up: the plugin gets its detached call, then the row leaves.
    settled(detaching, function(job: Map): boolean return idle(job) and plugin_row(detaching) == nil end)
    test.eq(calls(detaching), "detached")
    -- The failed removal has no scheduled run, so the clean-up comes first and keeps its row.
    test.eq(calls(failed), "")
    steps.retention_sweep()
    test.not_nil(plugin_row(failed))
    test.eq(calls(failed), "")
    test.eq(calls(detaching), "detached")

    -- The board's next schema finishes the failed removal and leaves the finished one alone.
    for _, board in ipairs({ detaching, failed }) do
        declare(board, false, "extra")
        settled(board, function(job: Map): boolean return idle(job) and plugin_row(board) == nil end)
        test.eq(calls(board), "detached")
        test.eq(held(board), 0)
        test.eq(steps.call(board, "count", {}).total, 2)
    end
end

return M
