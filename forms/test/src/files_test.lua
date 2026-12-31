-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local forms = require("forms_client")
local people = require("people")
local json = require("json")
local sql = require("sql")
local test = require("test")
local time = require("time")
local uuid = require("uuid")
local BINARY = "\137PNG\r\n\26\n\0\1\255binary"

local function document(audience)
    local d = forms.document(audience)
    d.sections[1].fields[2] = {id = "proof", type = "file", label = "Proof"}
    return d
end

local function sending(form, request)
    return {id = form.id, request = request or uuid.v4(), revision = form.version, field = "proof"}
end

local function retire(person)
    local report
    repeat
        report = assert(person.call("kickside.forms.command:retire", nil, "app:probe_calls"))
        test.is_true(report.success, tostring(report.error))
    until not report.needs_continue
    return report
end

local function define()
    test.describe("Response files", function()
        test.it("keeps a visitor's file for the people who can read the form", function()
            local owner, reader = people.person(), people.person()
            local form = forms.publish(owner, document())
            local answer = forms.answer(form)
            local file = forms.attach(sending(form, answer.request), "Quarterly report (final).png", BINARY, 200).file
            answer.answers.contact[1].values.proof = file
            forms.visit(answer, 201)
            local code, content = forms.raw(owner, file)
            test.eq(code, 200, content)
            test.is_true(content == BINARY)
            local denied = forms.raw(reader, file)
            test.is_true(denied == 403 or denied == 404, tostring(denied))
            local held = forms.admin(owner, {action = "responses", id = form.id}, 200).responses[1].files[1]
            test.eq(held.id, file)
            test.eq(held.label, "Quarterly report (final).png")
            test.eq(held.size, #BINARY)
        end)
        test.it("leaves the personal uploads of the form's owner alone", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            forms.attach(sending(form), "note.txt", "text", 200)
            local code, list = owner.request("GET", "/api/v1/uploads/list")
            test.eq(code, 200, list)
            test.eq(#json.decode(list).uploads, 0, list)
            test.eq(#forms.rows("SELECT uuid FROM kickside_uploads WHERE actor_id=$1", {owner.id}), 0)
        end)
        test.it("gives a visitor no right beyond answering", function()
            local form = forms.publish(people.person(), document())
            local reply = people.send("app:forms_public", "GET", "/f/" .. form.id .. "/rights")
            test.eq(reply.status_code, 200, reply.body)
            for name, held in pairs(json.decode(reply.body)) do test.is_false(held, name) end
        end)
        test.it("binds a file to its request, field and respondent", function()
            local owner, member = people.person(), people.person()
            local form = forms.publish(owner, document())
            local answer = forms.answer(form)
            local file = forms.attach(sending(form), "note.txt", "text", 200).file
            answer.answers.contact[1].values.proof = file
            local issue = forms.visit(answer, 400).details.issue
            test.eq(issue.section, "contact")
            test.eq(issue.rowId, "a")
            test.eq(issue.field, "proof")
            answer.request = uuid.v4()
            answer.answers.contact[1].values.proof = forms.attach(sending(form, answer.request), "note.txt", "text", 200, member).file
            forms.visit(answer, 400)
            forms.respond(member, answer, 201)
            local other = sending(form)
            other.field = "name"
            forms.attach(other, "note.txt", "text", 400)
            forms.attach(sending(form), "note.txt", "", 400)
        end)
        test.it("releases a file that nobody submitted and accepts new files meanwhile", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local waiting = forms.attach(sending(form), "fresh.txt", "text", 200).file
            local left = {}
            for i = 1, 3 do left[i] = forms.attach(sending(form), "left.txt", "text", 200).file end
            local past = time.now():unix() - 1
            for i = 1, 300 do
                forms.sql([[INSERT INTO kickside_forms_files(version_id,form_id,revision,actor_id,request_id,field_id,label,size,response_id,due)
                    VALUES($1,$2,1,'visitor',$3,'proof','lost.txt',4,'',$4)]], {uuid.v7(), form.id, uuid.v4(), past - i})
            end
            for _, file in ipairs(left) do forms.sql("UPDATE kickside_forms_files SET due=$1 WHERE version_id=$2", {past, file}) end
            forms.attach(sending(form), "more.txt", "text", 200)
            retire(owner)
            for _, file in ipairs(left) do
                test.eq((forms.raw(owner, file)), 404)
                test.eq(#forms.rows("SELECT uuid FROM kickside_uploads WHERE uuid=$1", {file}), 0)
            end
            test.eq((forms.raw(owner, waiting)), 200)
            test.eq(#forms.rows("SELECT version_id FROM kickside_forms_files WHERE form_id=$1", {form.id}), 2)
        end)
        test.it("lets retention and the deletion of a response take their locks in one order", function()
            local db = assert(sql.get("app:db"))
            if assert(db:type()) ~= sql.type.POSTGRES then
                -- SQLite has one writer, so two row locks cannot exist at the same time.
                db:release()
                return
            end
            local owner = people.person()
            local form = forms.publish(owner)
            local receipt = forms.visit(forms.answer(form), 201).receipt
            local tx = assert(db:begin())
            assert(tx:execute("UPDATE kickside_forms_catalog SET seq=seq WHERE id=$1", {form.id}))
            -- The scheduled retention also removes an expired response, so it expires under the lock.
            forms.sql("UPDATE kickside_forms_responses SET created='2000-01-01T00:00:00Z' WHERE id=$1", {receipt})
            local finished = channel.new(1)
            coroutine.spawn(function()
                finished:send(owner.call("kickside.forms.command:retire", nil, "app:probe_calls") or false)
            end)
            local deadline = time.now():add(30 * time.SECOND)
            while #forms.rows([[SELECT pid FROM pg_stat_activity WHERE datname=current_database() AND wait_event_type='Lock'
                AND query LIKE '%kickside_forms_%']]) == 0 do
                assert(time.now():before(deadline), "retention did not wait for the form")
                time.sleep("10ms")
            end
            local _, blocked = tx:execute("SELECT id FROM kickside_forms_responses WHERE id=$1 FOR UPDATE NOWAIT", {receipt})
            tx:rollback()
            db:release()
            local report = finished:receive()
            test.is_nil(blocked)
            test.is_true(report and report.success)
            test.eq(#forms.rows("SELECT id FROM kickside_forms_responses WHERE id=$1", {receipt}), 0)
        end)
        test.it("deletes the files of a deleted response", function()
            local owner = people.person()
            local form = forms.publish(owner, document())
            local answer = forms.answer(form)
            local file = forms.attach(sending(form, answer.request), "note.txt", "text", 200).file
            answer.answers.contact[1].values.proof = file
            local receipt = forms.visit(answer, 201).receipt
            forms.admin(owner, {action = "erase", id = form.id, receipt = receipt}, 200)
            test.eq((forms.raw(owner, file)), 404)
            local page = forms.admin(owner, {action = "responses", id = form.id}, 200)
            test.eq(page.count, 0)
            test.eq(#page.responses, 0)
            test.eq(#assert(forms.pull(owner, {config = {form_id = form.id}})).items, 0)
            forms.admin(owner, {action = "erase", id = form.id, receipt = receipt}, 404)
        end)
    end)
end
return {run = test.run_cases(define)}
