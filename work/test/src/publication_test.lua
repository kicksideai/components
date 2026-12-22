-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board_repo = require("board_repo")
local fixture = require("fixture")
local funcs = require("funcs")
local scoped = require("scoped")
local sql = require("sql")
local steps = require("steps")
local test = require("test")
local uuid = require("uuid")

local FORM = "UPDATE kickside_work_board SET published_form = $1 WHERE board_id = $2"

local function execute(statement: string, params: { unknown })
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, params)
    db:release()
    assert(not err, tostring(err))
end

local function form(board_id: string): integer
    local db = assert(sql.get("app:db"))
    local rows, err = db:query("SELECT published_form FROM kickside_work_board WHERE board_id = $1", { board_id })
    db:release()
    assert(rows, tostring(err))
    return rows[1].published_form :: integer
end

local function pass_until_done()
    for _ = 1, 50 do
        local result, err = funcs.call("kickside.work.jobs:owner", {})
        assert(not err, tostring(err))
        assert(result.success or result.needs_continue, tostring(result.error))
        if not result.needs_continue then return end
    end
    error("retention does not finish")
end

local function define()
    test.describe("publication of existing boards", function()
        test.it("names the class of a board from before the class once and leaves its history and head alone", function()
            local owner = scoped.admin("app:board_class_reset")
            local h = scoped.board(owner)
            steps.create(h, "task")
            local function class(): string?
                return assert(owner.call("get_meta", {}, h.id)).meta.class
            end
            assert(owner.call("set_runtime_meta", { class = "" }, h.id))
            local events, head = #steps.events(h), steps.call(h, "get_schema", {}).as_of
            execute(FORM, { 0, h.id })
            pass_until_done()
            test.eq(class(), "work_board")
            test.eq(form(h.id), 1)
            test.eq(#steps.events(h), events)
            test.eq(steps.call(h, "get_schema", {}).as_of, head)

            assert(owner.call("set_runtime_meta", { class = "" }, h.id))
            pass_until_done()
            test.eq(class(), "", "a published board is not visited again")
        end)

        test.it("creates boards in the current form", function()
            test.eq(form(scoped.board(scoped.admin()).id), 1)
        end)

        test.it("passes a board whose component is gone and publishes the others", function()
            local owner = scoped.admin("app:board_class_reset")
            local h = scoped.board(owner)
            assert(owner.call("set_runtime_meta", { class = "" }, h.id))
            execute(FORM, { 0, h.id })
            local orphan = uuid.v4()
            execute([[INSERT INTO kickside_work_board (board_id, key_prefix, generation, schema_version, compiled, digest, applied_seq, counter,
                tombstone_floor_seq, created_at, updated_at, published_form)
                SELECT $1, $2, generation, schema_version, compiled, digest, 0, 0, 0, created_at, updated_at, 0
                FROM kickside_work_board WHERE board_id = $3]], { orphan, fixture.fresh_prefix(), h.id })
            local more, err = funcs.call("app:publish_boards", { limit = 100 })
            local passed = form(orphan)
            execute("DELETE FROM kickside_work_board WHERE board_id = $1", { orphan })
            test.is_nil(err, steps.detail(err))
            test.eq(more, false)
            test.eq(passed, 1)
            test.eq(assert(owner.call("get_meta", {}, h.id)).meta.class, "work_board")
        end)

        test.it("reads the waiting boards in pages", function()
            local owner = scoped.admin()
            local ids: { [string]: boolean } = {}
            for _ = 1, 3 do ids[scoped.board(owner).id] = true end
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            for id in pairs(ids) do assert(tx:execute(FORM, { -1, id })) end
            local first = assert(board_repo.unpublished(tx, 0, 2))
            for _, id in ipairs(first) do assert(board_repo.mark_published(tx, id, 0)) end
            local second = assert(board_repo.unpublished(tx, 0, 2))
            tx:rollback()
            db:release()
            test.eq(#first, 2)
            test.eq(#second, 1)
            test.is_true(ids[first[1]] and ids[first[2]] and ids[second[1]])
            test.neq(first[1], second[1])
            test.neq(first[2], second[1])
        end)
    end)
end

return { run = test.run_cases(define) }
