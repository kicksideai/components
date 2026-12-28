-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local sql = require("sql")
local test = require("test")
local scoped = require("scoped")
local steps = require("steps")
local actors = require("actors")
local board_tables = require("board_tables")
local fixture = require("fixture")
local security = require("security")
local migrations = require("migrations")
local released_plugins = require("released_plugins")

local M = {}

type Map = { [string]: any }

local BOARD_TITLE = "Released board"
local GONE_PREFIX = "WGONE"
local MIGRATION = "kickside.work.migrations:05_prefix_and_retention_columns"

-- released_tables gives the prefix and retention tables the shape Work 0.1.56 to 0.1.70 created, with their rows,
-- a second prefix of the board, and the claim of a deleted board.
local function released_tables(db: sql.DB, board_id: string)
    local integer, strict = "bigint", ""
    if assert(db:type()) == sql.type.SQLITE then integer, strict = "INTEGER", " STRICT" end
    local held = assert(db:query("SELECT prefix, claimed_seq FROM kickside_work_prefix WHERE board_id = $1", { board_id }))
    test.eq(#held, 1)
    local claims = {
        { held[1].prefix, board_id, held[1].claimed_seq },
        { held[1].prefix .. "B", board_id, held[1].claimed_seq },
        { GONE_PREFIX, "deleted-board", 3 },
    }
    for _, claim in ipairs(assert(db:query("SELECT prefix, board_id, claimed_seq FROM kickside_work_prefix WHERE board_id <> $1", { board_id }))) do
        claims[#claims + 1] = { claim.prefix, claim.board_id, claim.claimed_seq }
    end
    for _, statement in ipairs({
        "DROP TABLE kickside_work_prefix",
        "CREATE TABLE kickside_work_prefix (prefix text NOT NULL PRIMARY KEY, board_id text NOT NULL, claimed_seq "
            .. integer .. " NOT NULL, claim_version " .. integer .. " NOT NULL)" .. strict,
        "CREATE INDEX kickside_work_prefix_board ON kickside_work_prefix (board_id)",
        "DROP TABLE kickside_work_retention",
        "CREATE TABLE kickside_work_retention (owner_id text NOT NULL PRIMARY KEY, orphan_after text NOT NULL, "
            .. "board_after text NOT NULL, inclusive integer NOT NULL, board_scan text NOT NULL CHECK (board_scan IN ('all','pending')), "
            .. "board_through text, discovery_turn integer NOT NULL DEFAULT 0, pending_page_budget " .. integer
            .. " NOT NULL DEFAULT 0 CHECK (pending_page_budget >= 0))" .. strict,
    }) do
        assert(db:execute(statement, {}))
    end
    for _, row in ipairs(claims) do
        assert(db:execute("INSERT INTO kickside_work_prefix (prefix, board_id, claimed_seq, claim_version) VALUES ($1, $2, $3, 1)", row))
    end
    assert(db:execute([[INSERT INTO kickside_work_retention (owner_id, orphan_after, board_after, inclusive, board_scan, discovery_turn)
        VALUES ('work', 'M', 'position', 0, 'pending', 7)]], {}))
end

M.install = test.run_cases(function()
    test.describe("Work installation", function()
        test.it("keeps Work retention disabled while reshaping the released schema", function()
            test.is_nil((registry.get("kickside.work.jobs:owner")))
        end)

        test.it("prepares boards with the released index table names", board_tables.prepare)
        test.it("prepares boards with plugins and deleted comments", released_plugins.prepare)

        test.it("prepares the released Work schema with a partially installed column", function()
            local owner = scoped.admin()
            local board = scoped.board(owner)
            assert(board.call("update", { title = BOARD_TITLE, description = owner.id }))
            local first = assert(steps.apply(board, { { op = "create", type = "task", values = { title = "Before upgrade" } } },
                { key = "shard-collide-1" }))
            test.is_true(first.applied)
            local result = migrations.setup("app:db"):rollback({
                count = 4,
                allowed_ids = { "kickside.work.migrations:02_command_versions", MIGRATION, board_tables.MIGRATION,
                    released_plugins.MIGRATION },
            })
            test.eq(result.status, "complete", result.error)
            test.eq(result.migrations_reverted, 4)
            local db = assert(sql.get("app:db"))
            assert(db:query("SELECT board_id FROM kickside_work_board", {}))
            local _, missing_column = db:query("SELECT command_versions FROM kickside_work_board", {})
            test.not_nil(missing_column)
            local _, missing_meta_column = db:query("SELECT command_versions FROM kickside_work_board_meta", {})
            test.not_nil(missing_meta_column)
            assert(db:execute("ALTER TABLE kickside_work_board_meta ADD COLUMN command_versions text NOT NULL DEFAULT '{}'", {}))
            released_tables(db, board.id)
            released_plugins.reshape(db)
            local reshaped = assert(db:query([[SELECT p.active, p.revision, p.applied_revision FROM kickside_work_plugin p
                JOIN kickside_work_board_meta m ON m.board_id = p.board_id
                WHERE m.title = 'Plugin detach failed']], {}))
            test.eq(#reshaped, 1)
            test.eq(reshaped[1].active, 0)
            test.eq(reshaped[1].applied_revision, reshaped[1].revision)
            db:release()
        end)
    end)
end)

M.upgrade = test.run_cases(function()
    test.describe("Work installation", function()
        test.it("gives boards created by Work 0.1.56 or older the current index tables", board_tables.verify)

        test.it("keeps the plugins and comments of boards created by Work 0.1.55 or older", released_plugins.verify)

        test.it("runs keyed writes on an install created with the released schema", function()
            local db = assert(sql.get("app:db"))
            local _, board_err = db:query("SELECT command_versions FROM kickside_work_board", {})
            local _, meta_err = db:query("SELECT command_versions FROM kickside_work_board_meta", {})
            db:release()
            test.is_nil(board_err)
            test.is_nil(meta_err)

            local board = scoped.board(scoped.admin())
            local ops = { { op = "create", type = "task", values = { title = "After upgrade" } } }
            local first = assert(steps.apply(board, ops, { key = "after-upgrade" }))
            local second = assert(steps.apply(board, ops, { key = "after-upgrade" }))
            test.is_true(first.applied)
            test.is_true(second.replayed)
            test.eq(second.seq, first.seq)
            test.eq(assert(board.call("count", {})).total, 1)
        end)

        test.it("keeps the boards, prefixes and retention of an install created by Work 0.1.56 to 0.1.70", function()
            local db = assert(sql.get("app:db"))
            local held = assert(db:query([[SELECT m.board_id, m.description, b.key_prefix FROM kickside_work_board_meta m
                JOIN kickside_work_board b ON b.board_id = m.board_id WHERE m.title = $1]], { BOARD_TITLE }))
            test.eq(#held, 1)
            local claims = assert(db:query("SELECT prefix, claimed_seq, pending_head FROM kickside_work_prefix WHERE board_id = $1 ORDER BY prefix",
                { held[1].board_id }))
            db:release()
            test.eq(#claims, 2)
            for _, claim in ipairs(claims) do
                test.is_true(claim.claimed_seq > 0)
                test.is_nil(claim.pending_head)
            end

            local groups = { actors.MEMBERS, actors.ADMIN }
            local owner = assert(security.new_actor(held[1].description, { user_id = held[1].description, status = "active", security_groups = groups }))
            local executor = actors.executor(owner, actors.scope(owner))
            local function call(op: string, request: unknown): (any, error?)
                return executor:call("app:work_call", { op = op, board_id = held[1].board_id, request = request })
            end
            local prefix = held[1].key_prefix :: string
            test.eq(assert(call("get", { item = { key = prefix .. "-1" } })).item.key, prefix .. "-1")
            test.eq(assert(call("get", { item = { key = prefix .. "B-1" } })).item.key, prefix .. "-1")
            local upgraded_keyed = assert(call("apply", {
                key = "shard-collide-306",
                ops = { { op = "create", type = "task", values = { title = "After upgrade" } } },
            }))
            test.is_true(upgraded_keyed.applied)
            local upgraded_replay = assert(call("apply", {
                key = "shard-collide-306",
                ops = { { op = "create", type = "task", values = { title = "After upgrade" } } },
            }))
            test.is_true(upgraded_replay.replayed)
            test.eq(upgraded_replay.seq, upgraded_keyed.seq)
            test.eq(assert(call("count", {})).total, 2)
            test.eq(assert(call("get", { item = { key = prefix .. "-2" } })).item.key, prefix .. "-2")

            local other = fixture.board({ bare = true })
            for _, taken in ipairs({ prefix, prefix .. "B" }) do
                local _, err = other.call("apply_schema", { declaration = fixture.declaration(taken) })
                test.eq(assert(err):details().code, "key_prefix_taken")
            end
            assert(other.call("apply_schema", { declaration = fixture.declaration(GONE_PREFIX) }))

            steps.retention_sweep()
        end)
    end)
end)

return M
