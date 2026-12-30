-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- How forms, expired answers and unused files leave the store.
local expiry = require("expiry")
local forms = require("forms_client")
local people = require("people")
local sql = require("sql")
local test = require("test")
local time = require("time")
local uuid = require("uuid")
local waiting = require("waiting")
local DAY = 86400
-- Expired rows of one case lie in the year 2000, and so does the clock that removes them.
local EXPIRED, THEN = "2000-01-01T00:00:00Z", 949363200
local LEASE = 300

local function document()
    local d = forms.document()
    d.sections[1].fields[2] = {id = "proof", type = "file", label = "Proof"}
    return d
end

local function sending(form, request)
    return {id = form.id, request = request or uuid.v4(), revision = form.version, field = "proof"}
end

local function delete_at(person, form, now)
    return assert(person.call("app:delete_at", {id = form.id, now = now}, "app:probe_calls"))
end

local function retire_at(person, now, change)
    return assert(person.call("app:retire_at", {now = now, change = change}, "app:probe_calls"))
end

local function count(name, form)
    return #forms.rows("SELECT form_id FROM kickside_forms_" .. name .. " WHERE form_id=$1", {form.id})
end

local function stage(form, version, due)
    forms.sql([[INSERT INTO kickside_forms_files(version_id,form_id,revision,actor_id,request_id,field_id,label,size,response_id,due)
        VALUES($1,$2,1,'visitor',$3,'proof','note.txt',4,'',$4)]], {version, form.id, uuid.v4(), due})
end

-- storing puts a file into the state Uploads keeps while its bytes are written.
local function storing(file, until_ms)
    forms.sql("UPDATE kickside_uploads SET storage_state='component_staging',metadata=$1 WHERE uuid=$2",
        {'{"filename":"note.txt","_component_owner_impl":"kickside.forms.binding:form","_component_write_until_ms":' .. until_ms .. '}', file})
end

local function gone(form)
    waiting.until_true("forms-test", "retention", "form deletion did not finish", function()
        return #forms.rows("SELECT component_id FROM kickside_components WHERE component_id=$1", {form.id}) == 0
    end)
end

-- in_line waits until a number of sessions wait for a row of Forms. PostgreSQL announces no such wait.
local function in_line(sessions)
    local deadline = time.now():add(30 * time.SECOND)
    while #forms.rows([[SELECT pid FROM pg_stat_activity WHERE datname=current_database() AND wait_event_type='Lock'
        AND query LIKE '%kickside_forms_%']]) < sessions do
        assert(time.now():before(deadline), "no session waits for the form")
        time.sleep("10ms")
    end
end

local function define()
    test.describe("Removing forms, answers and files", function()
        test.it("accepts no change of a form that is being deleted", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local receipt = forms.visit(forms.answer(form), 201).receipt
            local fresh = forms.admin(owner, {action = "save", id = uuid.v4(), definition = forms.document()}, 200)
            for _, id in ipairs({form.id, fresh.id}) do
                forms.sql("UPDATE kickside_components SET deleting_at=$1,delete_intent='{}' WHERE component_id=$2",
                    {time.now():utc():format(time.RFC3339), id})
            end
            forms.sql("DELETE FROM kickside_forms_catalog WHERE id=$1", {fresh.id})
            for _, request in ipairs({
                {action = "save", id = form.id, version = 1, definition = forms.document()},
                {action = "publish", id = form.id, version = 1, definition = forms.document("invite")},
                {action = "withdraw", id = form.id, version = 1}, {action = "invite", id = form.id},
                {action = "revoke", id = form.id, invitation = uuid.v4()},
                {action = "erase", id = form.id, receipt = receipt},
                {action = "save", id = fresh.id, version = 0, definition = forms.document()},
                {action = "publish", id = fresh.id, version = 0, definition = forms.document()},
            }) do forms.admin(owner, request, 404) end
            forms.visit(forms.answer(form), 404)
            forms.visit({action = "activity", event = "view", revision = 1, id = form.id}, 404)
            forms.attach(sending(form), "note.txt", "text", 404)
            test.eq(#forms.rows("SELECT id FROM kickside_forms_catalog WHERE id=$1", {fresh.id}), 0)
            test.eq(count("responses", form), 1)
            test.eq(count("files", form), 0)
        end)
        test.it("finishes the deletion of a form whose file is still being stored", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local file = forms.attach(sending(form), "note.txt", "text", 200).file
            local stored = time.now():unix() + 6
            forms.sql("UPDATE kickside_forms_files SET due=$1 WHERE version_id=$2", {stored - LEASE + DAY, file})
            storing(file, stored * 1000)
            forms.admin(owner, {action = "delete", id = form.id}, 200)
            gone(form)
            test.eq(count("files", form), 0)
            test.eq(#forms.rows("SELECT uuid FROM kickside_uploads WHERE uuid=$1", {file}), 0)
        end)
        test.it("names the time a deletion waits for and releases the other files first", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local busy = forms.attach(sending(form), "busy.txt", "text", 200).file
            local ready = forms.attach(sending(form), "ready.txt", "text", 200).file
            local now = time.now():unix()
            forms.sql("UPDATE kickside_forms_files SET due=$1 WHERE form_id=$2", {now + 100 - LEASE + DAY, form.id})
            storing(busy, (now + 100) * 1000)
            local first = delete_at(owner, form, now)
            test.is_true(first.error:details().needs_continue)
            local rest = forms.rows("SELECT version_id FROM kickside_forms_files WHERE form_id=$1", {form.id})
            test.eq(#rest, 1)
            test.eq(rest[1].version_id, busy)
            test.eq(#forms.rows("SELECT uuid FROM kickside_uploads WHERE uuid=$1", {ready}), 0)
            local second = delete_at(owner, form, now).error
            test.is_true(second:retryable())
            test.is_true(second:details().cleanup_pending)
            test.eq(second:details().wait_for, "asset_adoption")
            test.eq(second:details().retry_after_ms, 100000)
            storing(busy, 0)
            repeat local last = delete_at(owner, form, now + 100) until last.done or not last.error:details().needs_continue
            test.eq(#forms.rows("SELECT id FROM kickside_forms_catalog WHERE id=$1", {form.id}), 0)
        end)
        test.it("deletes a large form in committed batches", function()
            local owner = people.person()
            local form = forms.publish(owner)
            for i = 1, 400 do
                forms.sql("INSERT INTO kickside_forms_invitations(id,form_id,digest,created) VALUES($1,$2,$3,1)", {uuid.v4(), form.id, uuid.v4()})
                forms.sql("INSERT INTO kickside_forms_activity(form_id,revision,event,hits) VALUES($1,$2,'view',1)", {form.id, i})
                forms.sql("INSERT INTO kickside_forms_revisions(form_id,revision,body,created) VALUES($1,$2,'{}',1)", {form.id, i + 1})
            end
            local function left() return count("invitations", form) + count("activity", form) + count("revisions", form) end
            local before, result = left()
            repeat
                result = delete_at(owner, form, time.now():unix())
                local after = left()
                test.is_true(before - after <= 500, before .. " to " .. after)
                before = after
            until result.done or not result.error:details().needs_continue
            test.is_true(result.done)
            test.eq(before, 0)
            test.is_true(delete_at(owner, form, time.now():unix()).done)
        end)
        test.it("releases the files behind those that cannot be released", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local good = forms.attach(sending(form), "good.txt", "text", 200).file
            forms.sql("UPDATE kickside_forms_files SET due=$1 WHERE version_id=$2", {THEN, good})
            for i = 1, 70 do stage(form, "unreadable-" .. i, THEN - i) end
            local report
            repeat report = retire_at(owner, THEN) until not report.needs_continue
            test.is_true(report.success)
            test.eq(count("files", form), 70)
            test.eq(#forms.rows("SELECT uuid FROM kickside_uploads WHERE uuid=$1", {good}), 0)
            test.eq(#report.blocked, 1)
            test.eq(report.blocked[1].component_id, form.id)
            test.is_true(errors.is(report.blocked[1].error, errors.INVALID))
            test.is_true(report.deadline_ms == nil or report.deadline_ms > THEN * 1000)
            local removed = delete_at(owner, form, time.now():unix())
            test.is_true(errors.is(removed.error, errors.INVALID))
            forms.sql("DELETE FROM kickside_forms_files WHERE form_id=$1", {form.id})
        end)
        test.it("answers retention with the native error of a file that is busy", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local file = forms.attach(sending(form), "busy.txt", "text", 200).file
            storing(file, (time.now():unix() + DAY) * 1000)
            forms.sql("UPDATE kickside_forms_files SET due=$1 WHERE version_id=$2", {THEN, file})
            local report = retire_at(owner, THEN)
            test.is_false(report.success)
            test.is_true(errors.is(report.error, errors.CONFLICT), tostring(report.error))
            test.is_true(report.error:retryable())
            storing(file, 0)
            test.is_true(retire_at(owner, THEN).success)
            test.eq(count("files", form), 0)
        end)
        test.it("leaves its rows alone when another module's job ends", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local later = time.now():unix() + 365 * DAY
            stage(form, uuid.v7(), later)
            local report = retire_at(owner, later, {kind = "lease_released", job_id = uuid.v4()})
            test.is_true(report.success)
            test.is_nil(report.deadline_ms)
            test.eq(count("files", form), 1)
            forms.sql("DELETE FROM kickside_forms_files WHERE form_id=$1", {form.id})
        end)
        test.it("names the earliest time at which something expires", function()
            local form = forms.publish(people.person(), document())
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            local config = {db_id = "app:db", retention_days = 30}
            local found = {}
            local function look()
                local at, failed = expiry.next(tx, config, THEN)
                assert(not failed, tostring(failed))
                found[#found + 1] = tostring(at)
            end
            local ok, err = pcall(function()
                -- Empty tables of this session stand in front of the shared ones.
                for _, name in ipairs({"kickside_forms_files", "kickside_forms_responses"}) do
                    assert(tx:execute("CREATE TEMP TABLE " .. name .. " AS SELECT * FROM " .. name .. " WHERE 1=0"))
                end
                look()
                assert(tx:execute([[INSERT INTO kickside_forms_responses(id,form_id,revision,seq,request_id,actor_id,fingerprint,answers,placement,created,score)
                    VALUES($1,$2,1,1,$3,'visitor','','{}','','2000-01-31T00:00:00Z',0)]], {uuid.v4(), form.id, uuid.v4()}))
                look()
                assert(tx:execute([[INSERT INTO kickside_forms_files(version_id,form_id,revision,actor_id,request_id,field_id,label,size,response_id,due)
                    VALUES($1,$2,1,'visitor','','proof','note.txt',4,'',$3)]], {uuid.v7(), form.id, THEN + 10}))
                look()
                config.retention_days = 0
                assert(tx:execute("DELETE FROM kickside_forms_files"))
                look()
            end)
            tx:rollback()
            db:release()
            assert(ok, err)
            test.eq(table.concat(found, " "), "nil " .. 949276800 + 30 * DAY .. " " .. THEN + 10 .. " nil")
        end)
        test.it("wakes retention for a file that is the next to expire", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            forms.sql("UPDATE kickside_forms_files SET due=due+$1 WHERE due IS NOT NULL", {DAY})
            repeat local left = retire_at(owner, time.now():unix()) until not left.needs_continue
            waiting.announced("forms-test", "retention", form.id, "retention was not woken", function()
                forms.attach(sending(form), "note.txt", "text", 200)
            end)
        end)
        test.it("lets deletion and retention of one form run together", function()
            local db = assert(sql.get("app:db"))
            if assert(db:type()) ~= sql.type.POSTGRES then
                -- SQLite has one writer, so two row locks cannot exist at the same time.
                db:release()
                return
            end
            local owner = people.person()
            local form = forms.publish(owner)
            local receipt = forms.visit(forms.answer(form), 201).receipt
            forms.visit(forms.answer(form), 201)
            forms.sql("UPDATE kickside_forms_responses SET created=$1 WHERE form_id=$2", {EXPIRED, form.id})
            local tx = assert(db:begin())
            assert(tx:query("SELECT id FROM kickside_forms_responses WHERE id=$1 FOR UPDATE", {receipt}))
            local deleted, retired = channel.new(1), channel.new(1)
            coroutine.spawn(function() deleted:send(delete_at(owner, form, THEN)) end)
            in_line(1)
            -- A refused lock ends its transaction and frees the locks of it, so the probe has its own.
            local probe = assert(db:begin())
            local _, held = probe:query("SELECT id FROM kickside_forms_catalog WHERE id=$1 FOR UPDATE NOWAIT", {form.id})
            probe:rollback()
            coroutine.spawn(function() retired:send(retire_at(owner, THEN)) end)
            in_line(2)
            tx:rollback()
            db:release()
            local removal, report = deleted:receive(), retired:receive()
            test.not_nil(held, "the deletion holds the form while it waits for a response")
            test.is_true(removal.done, tostring(removal.error))
            test.is_true(report.success, tostring(report.error))
            test.eq(count("responses", form), 0)
        end)
    end)
end
return {run = test.run_cases(define)}
