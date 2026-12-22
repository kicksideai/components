-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local test = require("test")
local time = require("time")
local uuid = require("uuid")
local json = require("json")
local sql = require("sql")
local clock = require("clock")
local fixture = require("fixture")
local items = require("items")
local jobs = require("jobs")
local operation_steps = require("operation_steps")
local operations = require("operations")
local receipts = require("receipts")
local retention = require("retention")
local retention_probe = require("retention_probe")
local steps = require("steps")

-- ONE_OPERATION is a pass that can look at a single operation.
local ONE_OPERATION = 110

-- expired_operation stores an operation past every audit window or captured at a given time, with an open job or finished.
local function expired_operation(board: fixture.Handle, order: integer, open: boolean, captured: string?): { id: string, job_id: string }
    local db = assert(sql.get("app:db"))
    local tx = assert(db:begin())
    local id, job_id = uuid.v4(), ""
    assert(operations.insert(tx, board.id, id, "bulk", "expired-" .. order, "hash", board.actor:id(),
        assert(json.encode({ captured_at = captured or "2000-01-0" .. order .. "T00:00:00Z" })), {}))
    if open then
        local job = assert(jobs.enqueue_tx(tx, db:type(), { namespace = "kickside.work", scope = board.id,
            key = "bulk:" .. id, owner_locator = { kind = "component", id = board.id },
            job_type = "app:retention_backlog_worker", slot = true, parked = true,
            immutable_payload = { board_id = board.id, operation_id = id } }))
        job_id = job.id :: string
        assert(operations.set_job(tx, board.id, id, job_id))
    else
        assert(operations.cancel(tx, board.id, id))
    end
    assert(tx:commit())
    db:release()
    return { id = id, job_id = job_id }
end

-- audited is the time whose audit window ends at a given moment.
local function audited(moment: time.Time): string
    return clock.timestamp(moment:add(-(steps.policy_defaults().audit_days :: integer) * 24 * time.HOUR))
end

-- sweep_probe passes the probe's boards at one time until the check holds.
local function sweep_probe(at: time.Time, check: () -> boolean)
    steps.retention_sweep(check, function() return assert(retention_probe.sweep(at)) :: { [string]: unknown } end)
end

local function define()
    test.describe("retention selection", function()
        test.after_each(retention_probe.close)

        test.it("pages terminal operations by committed age and key", function()
            local board = fixture.board()
            local started: { steps.Map } = {}
            for _, key in ipairs({ "first", "second" }) do
                local operation = steps.call(board, "bulk", { key = key, query = {},
                    ops_template = { { op = "set", values = { title = key } } } })
                steps.wait_for_slot(operation.job_id :: string)
                test.eq(steps.call(board, "bulk_status", { bulk_id = operation.bulk_id }).status, "done")
                started[#started + 1] = operation
            end

            local db = assert(sql.get("app:db"))
            local dialect = db:type()
            local future = clock.offset(1, time.now())
            local first = assert(operations.retirement_candidate(db, dialect, board.id, future))
            local second = assert(operations.retirement_candidate(db, dialect, board.id, future,
                assert(json.encode({ at = first.retention_at, id = first.operation_id }))))
            local selected = { [first.operation_id :: string] = true, [second.operation_id :: string] = true }
            test.eq(first.eligible, 1)
            test.eq(second.eligible, 1)
            test.is_true(selected[started[1].bulk_id :: string])
            test.is_true(selected[started[2].bulk_id :: string])
            local premature, premature_err = operations.retirement_candidate(db, dialect, board.id, first.retention_at :: string)
            test.is_nil(premature_err)
            test.is_nil(premature)
            local by_key = { [first.key :: string] = first.operation_id, [second.key :: string] = second.operation_id }
            test.eq(by_key.second, started[2].bulk_id)
            local exhausted, exhausted_err = operations.retirement_candidate(db, dialect, board.id, future,
                assert(json.encode({ at = second.retention_at, id = second.operation_id })))
            test.is_nil(exhausted_err)
            test.is_nil(exhausted)
            db:release()
        end)

        test.it("keeps an expired key reserved until its owner is retired", function()
            local board = fixture.board()
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local expired_id, replacement_id = uuid.v4(), uuid.v4()
            local key = "expired-transaction-key"
            local context = assert(json.encode({ captured_at = "2000-01-01T00:00:00Z" }))
            assert(operations.insert(tx, board.id, expired_id, "bulk", key, "old", board.actor:id(), context, {}))
            assert(operations.cancel(tx, board.id, expired_id))
            local cutoff = clock.timestamp(time.now())
            local visible, lookup_err = operations.get(tx, db:type(), board.id, nil, "bulk", key, cutoff)
            test.is_nil(lookup_err)
            test.is_nil(visible)
            local inserted, insert_err = operations.insert(tx, board.id, replacement_id, "bulk", key, "new",
                board.actor:id(), context, {})
            test.is_nil(insert_err)
            test.is_false(inserted)
            local candidate = assert(operations.retirement_candidate(tx, db:type(), board.id, cutoff))
            test.eq(candidate.operation_id, expired_id)
            test.eq(candidate.eligible, 1)
            test.is_true(assert(operations.delete_retirable(tx, db:type(), board.id, expired_id, cutoff)))
            test.is_true(assert(operations.insert(tx, board.id, replacement_id, "bulk", key, "new",
                board.actor:id(), context, {})))
            assert(tx:rollback())
            db:release()
        end)

        test.it("drains an operation backlog across bounded owner visits", function()
            local board = fixture.board()
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local now = time.now()
            local near_expiry = now:add(-365 * 24 * time.HOUR + 10 * time.MINUTE)
            local expired = assert(json.encode({ captured_at = clock.timestamp(near_expiry) }))
            local live = uuid.v4()
            for i = 1, 9 do
                local id = uuid.v4()
                assert(operations.insert(tx, board.id, id, "bulk", "expired-" .. i, "old", board.actor:id(), expired, {}))
                assert(operations.cancel(tx, board.id, id))
            end
            local future = now:add(20 * time.MINUTE)
            local retained = assert(json.encode({ captured_at = clock.timestamp(now) }))
            assert(operations.insert(tx, board.id, live, "bulk", "live", "live", board.actor:id(), retained, {}))
            assert(operations.cancel(tx, board.id, live))
            assert(tx:commit())
            db:release()

            local previous, pages, largest_page = 10, 0, 0
            steps.retention_sweep(function(): boolean
                local count = steps.count_rows("kickside_work_operation", board.id)
                if count < previous then
                    pages = pages + 1
                    largest_page = math.max(largest_page, previous - count)
                    previous = count
                end
                return count == 1
            end, function() return steps.retention_run(future) end)
            test.is_true(pages > 1, "the backlog exceeds one owner pass")
            test.is_true(largest_page > 1, "an owner pass retires more than one operation")
            local check = assert(sql.get("app:db"))
            test.not_nil(assert(operations.get(check, check:type(), board.id, live)))
            check:release()
        end)

        test.it("releases expired dead, cancelled and missing job owners and their receipts", function()
            local board = fixture.board()
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local now = time.now()
            local at = clock.timestamp(now)
            local current = assert(json.encode({ captured_at = at }))
            local actor = board.actor:id()
            local owners = {}
            for _, status in ipairs({ "dead", "cancelled", "missing", "parked" }) do
                local id = uuid.v4()
                assert(operations.insert(tx, board.id, id, "bulk", status, "hash", actor, current, {}))
                local key = "bulk/" .. id .. "/page"
                assert(receipts.record(tx, board.id, key, "hash", actor, at, {}, 1))
                local job_id = uuid.v4()
                if status ~= "missing" then
                    local job = assert(jobs.enqueue_tx(tx, db:type(), { namespace = "kickside.work", scope = board.id,
                        key = "bulk:" .. id, owner_locator = { kind = "component", id = board.id },
                        job_type = "app:retention_backlog_worker", slot = status ~= "dead", parked = status ~= "dead",
                        immutable_payload = { board_id = board.id, operation_id = id } }))
                    job_id = job.id :: string
                end
                assert(operations.set_job(tx, board.id, id, job_id))
                owners[status] = { id = id, job_id = job_id, key = key }
            end
            assert(tx:commit())
            db:release()
            assert(jobs.cancel(owners.cancelled.job_id))
            test.eq(assert(jobs.get_job_statuses({ owners.cancelled.job_id }))[owners.cancelled.job_id], "cancelled")
            assert(jobs.nudge_workers())
            steps.wait_for_job(owners.dead.job_id, function(job): boolean return job.status == "dead" end)

            local future = now:add(366 * 24 * time.HOUR)
            retention_probe.open({ board.id })
            sweep_probe(future, function(): boolean
                return steps.count_rows("kickside_work_operation", board.id) == 1
            end)
            local check = assert(sql.get("app:db"))
            local prune = assert(check:begin())
            local old = clock.timestamp(future)
            local cuts = { trash = old, tombstone = old, audit = old, interval = old }
            assert(retention.prune_page(prune, check:type(), board.id, 100, nil, cuts, 1))
            test.is_nil(receipts.get(prune, board.id, owners.dead.key, actor, 0))
            test.is_nil(receipts.get(prune, board.id, owners.cancelled.key, actor, 0))
            test.is_nil(receipts.get(prune, board.id, owners.missing.key, actor, 0))
            test.eq(assert(receipts.get(prune, board.id, owners.parked.key, actor, 1)).seq, 1)
            test.eq(assert(operations.get(prune, check:type(), board.id, owners.parked.id)).status, "pending")
            assert(prune:commit())
            check:release()
            local statuses = assert(jobs.get_job_statuses({ owners.cancelled.job_id, owners.parked.job_id }))
            test.is_nil(statuses[owners.cancelled.job_id])
            test.eq(statuses[owners.parked.job_id], "pending")
        end)

        test.it("looks again within the hour at an operation whose job is open and retires it afterwards", function()
            local board = fixture.board()
            local open = expired_operation(board, 1, true)
            retention_probe.open({ board.id })
            local at = time.now()
            assert(retention_probe.sweep(at))
            test.eq(steps.count_rows("kickside_work_operation", board.id), 1)
            test.eq(retention_probe.due_ms(board.id), at:unix_nano() // 1000000 + 3600000)

            assert(jobs.cancel(open.job_id))
            assert(retention_probe.sweep(at:add(time.HOUR + time.SECOND)))
            test.eq(steps.count_rows("kickside_work_operation", board.id), 0)
        end)

        test.it("looks again when other data expires before the hour is over", function()
            local board = fixture.board()
            expired_operation(board, 1, true)
            local at = time.now()
            expired_operation(board, 2, false, audited(at:add(10 * time.MINUTE)))
            retention_probe.open({ board.id })
            assert(retention_probe.sweep(at))
            test.eq(retention_probe.due_ms(board.id), (at:unix() + 600) * 1000 + 1)
        end)

        test.it("reads many operations with open jobs in one pass", function()
            local board = fixture.board()
            for n = 1, 9 do expired_operation(board, n, true) end
            retention_probe.open({ board.id })
            local at = time.now()
            assert(retention_probe.sweep(at))
            test.eq(retention_probe.due_ms(board.id), at:unix_nano() // 1000000 + 3600000)
        end)

        test.it("cleans the rest of the board while operations keep expiring", function()
            local board = fixture.board()
            -- The row expires on the probe's clock and stays current for the installed sweep.
            local start = time.now():add((steps.policy_defaults().audit_days :: integer) * 24 * time.HOUR)
            local db = assert(sql.get("app:db"))
            assert(db:execute("INSERT INTO kickside_work_change (board_id, seq, n, subject, kind, actor, at) VALUES ($1, 0, 1, 'i:old', 'set', 'someone', $2)",
                { board.id, clock.timestamp(time.now():add(-time.HOUR)) }))
            db:release()
            retention_probe.open({ board.id })
            for pass = 1, 20 do
                local at = start:add(pass * time.MINUTE)
                for n = 1, 2 do expired_operation(board, pass * 2 + n, false, audited(at:add(-(30 - n) * time.SECOND))) end
                assert(retention_probe.sweep(at, ONE_OPERATION))
            end
            test.eq(steps.count_rows("kickside_work_change", board.id, " AND seq = 0"), 0)
        end)

        test.it("removes an operation whose job ran more often than one page holds", function()
            local board = fixture.board()
            -- The operation expires on the probe's clock and stays current for the installed sweep.
            local at = time.now():add((steps.policy_defaults().audit_days :: integer) * 24 * time.HOUR)
            local operation = expired_operation(board, 1, true, clock.timestamp(time.now():add(-time.HOUR)))
            local db = assert(sql.get("app:db"))
            assert(operations.cancel(db, board.id, operation.id))
            local ended = clock.timestamp(time.now())
            for n = 1, 250 do
                local _, err = db:execute("INSERT INTO kickside_job_run (id, job_id, job_type, attempt_no, status, started_at, finished_at, execution_seq, owner_kind, owner_id) " ..
                    "VALUES ($1, $2, 'app:retention_backlog_worker', $3, 'completed', $4, $4, $5, 'component', $6)",
                    { uuid.v4(), operation.job_id, n, ended, n, board.id })
                assert(not err, tostring(err))
            end
            local function left(statement: string): integer
                return tonumber(assert(db:query(statement, { operation.job_id }))[1].n) :: integer
            end
            retention_probe.open({ board.id })
            local runs = {}
            for pass = 1, 3 do
                test.is_true(assert(retention_probe.sweep(at, ONE_OPERATION)).needs_continue)
                runs[pass] = left("SELECT COUNT(*) AS n FROM kickside_job_run WHERE job_id = $1")
            end
            test.eq(assert(json.encode(runs)), "[150,50,0]")
            test.eq(left("SELECT COUNT(*) AS n FROM kickside_job WHERE id = $1"), 0)
            db:release()
            test.eq(steps.count_rows("kickside_work_operation", board.id), 0)
        end)

        test.it("settles no more pinned operations in a pass than it could retire", function()
            local board = fixture.board()
            local at = time.now():add((steps.policy_defaults().audit_days :: integer) * 24 * time.HOUR)
            local db = assert(sql.get("app:db"))
            for n = 1, 9 do
                local item, id = steps.create(board, "task", { title = "Moving " .. n }), uuid.v4()
                assert(operations.insert(db, board.id, id, "move", "pinned-" .. n, "hash", board.actor:id(),
                    assert(json.encode({ captured_at = clock.timestamp(time.now():add(-time.HOUR)) })), {}))
                local _, err = db:execute("UPDATE kickside_work_item SET move_id = $1 WHERE board_id = $2 AND item_id = $3", { id, board.id, item })
                assert(not err, tostring(err))
            end
            db:release()
            retention_probe.open({ board.id })
            local settled = {}
            for pass = 1, 3 do
                assert(retention_probe.sweep(at, 500))
                settled[pass] = steps.count_rows("kickside_work_operation", board.id, " AND status = 'failed'")
            end
            test.eq(assert(json.encode(settled)), "[4,8,9]")
        end)

        test.it("continues a walk from a position stored without a cutoff", function()
            local board = fixture.board()
            for n = 1, 2 do expired_operation(board, n, true) end
            expired_operation(board, 3, false)
            retention_probe.open({ board.id })
            retention_probe.place(board.id, "operations:" .. assert(json.encode({ at = "2000-01-01T00:00:00.000000000Z", id = "" })))
            local at = time.now()
            for _ = 1, 4 do
                local out = assert(retention_probe.sweep(at))
                if not out.needs_continue then break end
            end
            test.eq(steps.count_rows("kickside_work_operation", board.id), 2)
            test.is_nil(retention_probe.after(board.id))
            test.eq(retention_probe.due_ms(board.id), at:unix_nano() // 1000000 + 3600000)
        end)

        test.it("retires an operation behind more open ones than a pass can look at", function()
            local board = fixture.board()
            for n = 1, 8 do expired_operation(board, n, true) end
            local last = expired_operation(board, 9, false)
            retention_probe.open({ board.id })
            local at, passes = time.now(), 0
            repeat
                assert(retention_probe.sweep(at, ONE_OPERATION))
                passes = passes + 1
            until assert(retention_probe.due_ms(board.id)) > at:unix_nano() // 1000000 or passes == 20
            test.is_true(passes < 20, "the board comes to rest")
            test.eq(steps.count_rows("kickside_work_operation", board.id, " AND operation_id = '" .. last.id .. "'"), 0)
            test.eq(steps.count_rows("kickside_work_operation", board.id), 8)
            test.eq(retention_probe.due_ms(board.id), at:unix_nano() // 1000000 + 3600000)
        end)

        test.it("serves the next board before a board with open operations takes its second turn", function()
            local held, neighbour = fixture.board(), fixture.board()
            for n = 1, 8 do expired_operation(held, n, true) end
            expired_operation(neighbour, 1, false)
            retention_probe.open({ held.id, neighbour.id })
            for _ = 1, 2 do assert(retention_probe.sweep(time.now(), ONE_OPERATION)) end
            test.eq(steps.count_rows("kickside_work_operation", neighbour.id), 0)
            test.eq(steps.count_rows("kickside_work_operation", held.id), 8)
        end)

        test.it("holds an expired operation key until the retention owner releases it", function()
            local board = fixture.board()
            local key = "retained-operation-key"
            local expired_id = uuid.v4()
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            assert(operations.insert(tx, board.id, expired_id, "bulk", key, "expired-request", board.actor:id(),
                assert(json.encode({ captured_at = "2000-01-01T00:00:00Z" })), {}))
            assert(operations.cancel(tx, board.id, expired_id))
            assert(tx:commit())
            db:release()

            local request = { key = key, query = {}, ops_template = { { op = "set", values = { title = "Reuse" } } } }
            local result, err = board.call("bulk", request)
            if result then
                -- The installed sweeper may release this old owner before the call.
                -- Success is valid only if that exact owner has already gone.
                test.is_nil(err)
                local check = assert(sql.get("app:db"))
                local previous, lookup_err = operations.get(check, check:type(), board.id, expired_id)
                check:release()
                test.is_nil(lookup_err)
                test.is_nil(previous, "the expired owner must be removed before the key is reused")
                test.is_true(result.bulk_id ~= expired_id)
                steps.wait_for_slot(result.job_id :: string)
                test.eq(steps.call(board, "bulk_status", { bulk_id = result.bulk_id }).status, "done")
                return
            end
            test.eq(assert(err):kind(), errors.CONFLICT)
            test.eq(err:details().code, "idempotency_conflict")
            -- Retention may release the owner between the conflict and this lookup.
            local check = assert(sql.get("app:db"))
            local owner, lookup_err = operations.get(check, check:type(), board.id, nil, "bulk", key)
            check:release()
            test.is_nil(lookup_err)
            if owner then
                test.eq(owner.operation_id, expired_id)
                test.eq(owner.kind, "bulk")
                test.eq(owner.status, "cancelled")
            end

            retention_probe.open({ board.id })
            sweep_probe(time.now():add(366 * 24 * time.HOUR), function(): boolean
                return steps.count_rows("kickside_work_operation", board.id) == 0
            end)
            local reused = steps.call(board, "bulk", request)
            test.is_true(reused.bulk_id ~= expired_id)
            steps.wait_for_slot(reused.job_id :: string)
            test.eq(steps.call(board, "bulk_status", { bulk_id = reused.bulk_id }).status, "done")
        end)

        test.it("collects a receipt only when the supplied sequence reaches its committed fact", function()
            local board = fixture.board()
            local ops = { { op = "create", type = "task" } }
            local key = "retained"
            local first = assert(steps.apply(board, ops, { key = key }))
            local seq = first.seq :: integer
            test.is_true(assert(steps.apply(board, ops, { key = key })).replayed)
            local live_boundary = steps.call(board, "events", {}).max_pruned_seq :: integer
            test.is_true(live_boundary < seq)
            local fact = steps.events(board, seq)[1]
            test.eq(fact.type, "kickside.work.events:command.recorded")
            local stored_key = assert(fact.body.command_key) :: string

            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local old = "2000-01-01T00:00:00.000000000Z"
            local cuts = { trash = old, tombstone = old, audit = old, interval = old }
            local principal = board.actor:id()
            local pending = assert(retention.prune_page(tx, db:type(), board.id, 20, nil, cuts, seq - 1))
            test.is_false(pending.more)
            test.eq(assert(receipts.get(tx, board.id, stored_key, principal, live_boundary)).seq, seq)
            local expired, expired_err = receipts.get(tx, board.id, stored_key, principal, seq)
            test.is_nil(expired_err)
            test.is_nil(expired)
            local due = assert(retention.prune_page(tx, db:type(), board.id, 2, nil, cuts, seq))
            test.eq(due.removed, 1)
            test.eq(due.spent, 2)
            test.is_true(due.more)
            local found, err = receipts.get(tx, board.id, stored_key, principal, live_boundary)
            test.is_nil(err)
            test.is_nil(found)
            assert(tx:rollback())
            db:release()
            test.eq(assert(steps.apply(board, ops, { key = key })).seq, seq)
        end)

        test.it("includes a retained purged item in the rank replay population", function()
            local declaration = fixture.declaration(fixture.fresh_prefix())
            declaration.policy = { trash_days = 0 }
            local board = fixture.board({ declaration = declaration })
            local live = steps.create(board, "task")
            local retired = steps.create(board, "task")
            steps.one(board, { op = "delete", item = retired })
            steps.wait_for_meta(board.id, "purged rank identity", function(): boolean
                return steps.call(board, "count", { include_trashed = true }).total == 1
            end)
            local db = assert(sql.get("app:db"))
            test.eq(assert(items.count(db, board.id)), 2)
            local rank = assert(items.rank_page(db, board.id, 2, 0))
            db:release()
            test.eq(#rank, 2)
            local present = { [rank[1].item_id :: string] = true, [rank[2].item_id :: string] = true }
            test.is_true(present[live])
            test.is_true(present[retired])
        end)

        test.it("retires an eventless cancelled operation by its audit cutoff", function()
            local board = fixture.board()
            steps.create(board, "task", { estimate = 1 })
            local before = steps.call(board, "events", {})
            operation_steps.gate(board, false)
            local started = operation_steps.bulk(board, "cancelled-before-write")
            local id = assert(started.bulk_id)
            test.eq(steps.call(board, "cancel_bulk", { bulk_id = id }).status, "cancelled")
            operation_steps.gate(board, true)
            steps.wait_for_slot(started.job_id)
            local after = steps.call(board, "events", {})
            test.eq(#after.events, #before.events)
            test.eq(after.max_pruned_seq, before.max_pruned_seq)

            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local future = clock.offset(1, time.now())
            local row = assert(operations.retirement_candidate(tx, db:type(), board.id, future))
            test.eq(row.operation_id, id)
            test.eq(row.key, "cancelled-before-write")
            test.eq(row.eligible, 1)
            local early, early_err = operations.delete_retirable(tx, db:type(), board.id, id, row.retention_at :: string)
            test.is_nil(early_err)
            test.is_false(early)
            test.is_true(assert(operations.delete_retirable(tx, db:type(), board.id, id, future)))
            assert(tx:rollback())
            db:release()
            test.eq(steps.call(board, "bulk_status", { bulk_id = id }).status, "cancelled")
        end)

        test.it("does not query the next row class when its allowance is exhausted", function()
            local db = assert(sql.get("app:db"))
            local removed, more, err = retention.page(db, "unused_retention_fixture_table", "id",
                "board_id = $1", { "unused" }, 0)
            db:release()
            test.is_nil(err)
            test.eq(removed, 0)
            test.is_true(more)
        end)

        test.it("deletes the first page of a board in one pass over it when the planner knows nothing of its size", function()
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local function run(statement: string) assert(tx:execute(statement, {})) end
            run("CREATE TABLE retention_page_probe (board_id TEXT NOT NULL, seq INTEGER NOT NULL, at TEXT NOT NULL, PRIMARY KEY (board_id, seq))")
            run("WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 3000) "
                .. "INSERT INTO retention_page_probe SELECT 'other' || i, i, 'a' FROM n")
            if db:type() == sql.type.POSTGRES then
                -- PostgreSQL knows the small boards only and expects one row of the board that grows after this.
                run("ANALYZE retention_page_probe")
                run("SET LOCAL statement_timeout = '1s'")
            end
            run("WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 10000) "
                .. "INSERT INTO retention_page_probe SELECT 'grown', i, 'a' FROM n")
            local function count(where: string): integer
                return assert(tx:query("SELECT COUNT(*) AS n FROM retention_page_probe WHERE " .. where, {}))[1].n :: integer
            end
            local removed, more, err = retention.page(tx, "retention_page_probe", "seq", "board_id = $1", { "grown" }, 4000)
            test.is_nil(err)
            test.eq(removed, 4000)
            test.is_true(more)
            test.eq(count("board_id = 'grown'"), 6000)
            test.eq(count("board_id = 'grown' AND seq <= 4000"), 0, "the page takes the first rows in key order")
            local by_age, _, age_err = retention.page(tx, "retention_page_probe", "seq", "board_id = $1", { "grown" }, 10, "at, seq")
            test.is_nil(age_err)
            test.eq(by_age, 10)
            local last, last_more = retention.page(tx, "retention_page_probe", "seq", "board_id = $1", { "grown" }, 9000)
            test.eq(last, 5990)
            test.is_false(last_more)
            test.eq(count("board_id <> 'grown'"), 3000, "the other boards keep their rows")
            assert(tx:rollback())
            db:release()
        end)

        test.it("completes overlapping checkpoint advances with opposite board orders", function()
            local ids = { fixture.board().id, fixture.board().id }
            table.sort(ids)
            local db = assert(sql.get("app:db"))
            local position = assert(retention.position(db))
            local now = time.now():unix_nano() // 1000000
            local boards = assert(db:query("SELECT board_id, applied_seq FROM kickside_work_board WHERE board_id IN ($1, $2) ORDER BY board_id", ids))
            local first = { board_id = ids[1], applied_seq = boards[1].applied_seq :: integer }
            local second = { board_id = ids[2], applied_seq = boards[2].applied_seq :: integer }
            local function advance(tx: sql.Transaction, checkpoints: { typeof(first) }, executor: sql.Transaction?): error?
                local _, err = retention.advance(executor or tx, position, checkpoints, false, now)
                if err then
                    tx:rollback()
                    return err
                end
                local _, commit_err = tx:commit()
                return commit_err
            end

            local forward = assert(db:begin())
            local postgres = db:type() == sql.type.POSTGRES
            local finished = channel.new(1)
            if postgres then
                local locked = assert(forward:query("SELECT board_id FROM kickside_work_board WHERE board_id = $1 FOR NO KEY UPDATE", { ids[1] }))
                test.eq(#locked, 1)
                local reverse = assert(db:begin())
                local started = channel.new(1)
                local first_update = true
                local executor = {
                    execute = function(_, statement: string, params: any)
                        if not first_update then return reverse:execute(statement, params) end
                        first_update = false
                        -- Signal before waiting for the held row or after locking the other row.
                        local waits = params[5] == ids[1]
                        if waits then started:send(true) end
                        local result, err = reverse:execute(statement, params)
                        if not waits then started:send(true) end
                        return result, err
                    end,
                    query = function(_, statement: string, params: any) return reverse:query(statement, params) end,
                }
                coroutine.spawn(function() finished:send({ err = advance(reverse, { second, first }, executor :: any) }) end)
                local deadline = time.after("15s")
                local result = channel.select({ started:case_receive(), deadline:case_receive() })
                assert(result.channel == started, "reverse advance reaches its first checkpoint")
            end

            local forward_err = advance(forward, { first, second })
            local reverse_err: error?
            if postgres then
                local deadline = time.after("15s")
                local result = channel.select({ finished:case_receive(), deadline:case_receive() })
                assert(result.channel == finished, "reverse advance completes")
                reverse_err = result.value.err
            else
                reverse_err = advance(assert(db:begin()), { second, first })
            end
            db:release()
            assert(not forward_err, steps.detail(forward_err))
            assert(not reverse_err, steps.detail(reverse_err))
        end)
    end)
end

return { run = test.run_cases(define) }
