-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local forms = require("forms_client")
local people = require("people")
local security = require("security")
local test = require("test")
local uuid = require("uuid")
local waiting = require("waiting")
local READ, WRITE = 1, 3

local function share(owner, form, person, mask)
    local code, body = owner.request("POST", "/api/v1/component-access/share/" .. form.id,
        {subject_id = person.id, subject_type = "user", access_mask = mask})
    test.eq(code, 200, body)
end

local function titles(person, search)
    local found = {}
    for _, form in ipairs(forms.admin(person, {action = "list", search = search}, 200).forms) do found[form.id] = form end
    return found
end

-- Core reports the finished deletion job to every retention owner.
local function gone(form)
    waiting.until_true("forms-test", "retention", "form deletion did not finish", function()
        return #forms.rows("SELECT component_id FROM kickside_components WHERE component_id=$1", {form.id}) == 0
    end)
end

local function define()
    test.describe("Shared forms", function()
        test.it("lets a reader see answers and an editor change the form", function()
            local owner, reader, editor = people.person(), people.person(), people.person()
            local form = forms.publish(owner)
            local receipt = forms.visit(forms.answer(form), 201).receipt
            test.is_nil(titles(reader)[form.id])
            forms.admin(reader, {action = "responses", id = form.id}, 403)
            share(owner, form, reader, READ)
            share(owner, form, editor, WRITE)
            test.eq(titles(reader)[form.id].access, READ)
            test.eq(#forms.admin(reader, {action = "responses", id = form.id}, 200).responses, 1)
            test.is_true(assert(forms.pull(reader, {config = {form_id = form.id}})).success)
            for _, request in ipairs({
                {action = "save", id = form.id, version = 1, definition = forms.document()},
                {action = "publish", id = form.id, version = 1, definition = forms.document()},
                {action = "withdraw", id = form.id, version = 1}, {action = "invite", id = form.id},
                {action = "erase", id = form.id, receipt = receipt}, {action = "delete", id = form.id},
            }) do forms.admin(reader, request, 403) end
            local changed = forms.document()
            changed.title = "Changed by an editor"
            forms.admin(editor, {action = "save", id = form.id, version = 1, definition = changed}, 200)
            test.eq(titles(owner)[form.id].title, "Changed by an editor")
            forms.admin(editor, {action = "delete", id = form.id}, 403)
        end)
        test.it("keeps the title of the editor whose save is accepted", function()
            local owner, editor = people.person(), people.person()
            local form = forms.publish(owner)
            share(owner, form, editor, WRITE)
            local first, second = forms.document(), forms.document()
            first.title, second.title = "Accepted title", "Refused title"
            forms.admin(owner, {action = "save", id = form.id, version = 1, definition = first}, 200)
            for _ = 1, 2 do
                forms.admin(editor, {action = "save", id = form.id, version = 1, definition = second}, 409)
                forms.admin(editor, {action = "save", id = form.id, version = 0, definition = second}, 409)
            end
            test.eq(titles(owner)[form.id].title, "Accepted title")
            local _, code = forms.without("kickside_forms_revisions", function()
                return forms.admin(owner, {action = "publish", id = form.id, version = 2, definition = second})
            end)
            test.eq(code, 503)
            test.eq(titles(owner)[form.id].title, "Accepted title")
            test.eq(forms.admin(owner, {action = "get", id = form.id}, 200).definition.title, "Accepted title")
        end)
        test.it("shows status and counts in the public component meta", function()
            local owner = people.person()
            local form = forms.publish(owner)
            local function shown()
                local meta = {}
                for _, row in ipairs(forms.rows("SELECT key,value FROM kickside_component_meta WHERE component_id=$1", {form.id})) do
                    meta[row.key] = row.value
                end
                return table.concat({meta.title, meta.status, meta.version, meta.live_revision, meta.response_count}, "|")
            end
            test.eq(shown(), "Intake|live|1|1|0")
            local receipt = forms.visit(forms.answer(form), 201).receipt
            forms.visit(forms.answer(form), 201)
            test.eq(shown(), "Intake|live|1|1|2")
            local listed = titles(owner)[form.id]
            test.eq(listed.live .. "|" .. listed.version .. "|" .. listed.responses, "1|1|2")
            forms.admin(owner, {action = "erase", id = form.id, receipt = receipt}, 200)
            test.eq(shown(), "Intake|live|1|1|1")
            forms.admin(owner, {action = "withdraw", id = form.id, version = 1}, 200)
            test.eq(shown(), "Intake|draft|2|0|1")
        end)
        test.it("creates a form once for a repeated first save", function()
            local owner = people.person()
            local request = {action = "save", id = uuid.v4(), definition = forms.document()}
            forms.admin(owner, request, 200)
            test.eq(forms.admin(owner, request, 200).version, 1)
            forms.admin(people.person(), request, 409)
            local next_save = {action = "publish", id = request.id, version = 1, definition = forms.document()}
            next_save.definition.title = "Renamed"
            forms.admin(owner, next_save, 200)
            test.eq(forms.admin(owner, next_save, 200).version, 2)
            next_save.definition.title = "Other content"
            forms.admin(owner, next_save, 409)
        end)
        test.it("deletes a form with everything it holds", function()
            local owner, member = people.person(), people.person()
            local d = forms.document("internal")
            d.sections[1].fields[2] = {id = "proof", type = "file", label = "Proof"}
            local form = forms.publish(owner, d)
            local files = {}
            for i = 1, 3 do
                local answer = forms.answer(form)
                files[i] = forms.attach({id = form.id, request = answer.request, revision = 1, field = "proof"}, "note.txt", "text", 200, member).file
                answer.answers.contact[1].values.proof = files[i]
                forms.respond(member, answer, 201)
            end
            forms.admin(owner, {action = "delete", id = form.id}, 200)
            gone(form)
            forms.respond(member, {action = "open", id = form.id}, 404)
            test.is_nil(titles(owner)[form.id])
            for _, name in ipairs({"revisions", "invitations", "responses", "files", "activity"}) do
                test.eq(#forms.rows("SELECT form_id FROM kickside_forms_" .. name .. " WHERE form_id=$1", {form.id}), 0, name)
            end
            for _, file in ipairs(files) do test.eq(#forms.rows("SELECT uuid FROM kickside_uploads WHERE uuid=$1", {file}), 0) end
            local page = assert(forms.pull(owner, {config = {form_id = form.id}}))
            test.eq(page.error.code, "permission_denied")
        end)
        test.it("opens the designer in System for a role that holds only its policy", function()
            local tab, wanted = "kickside.forms.admin:settings_tab", {type = "ui.settings_tab"}
            local designer = people.person({"app:form_designers"})
            test.is_true(assert(designer.call("app:find", wanted, "app:probe_calls"))[tab])
            test.is_nil(assert(people.person().call("app:find", wanted, "app:probe_calls"))[tab])
        end)
        test.it("publishes the counts of a form for a caller that may only ask for it", function()
            local owner = people.person()
            local form = forms.publish(owner, forms.document())
            forms.sql("UPDATE kickside_forms_catalog SET responses=3 WHERE id=$1", {form.id})
            local visitor = assert(security.new_actor("forms-visitor"))
            local scope = security.new_scope({assert(security.policy("kickside.forms.security:summary_dispatch"))})
            local published, err = funcs.new():with_actor(visitor):with_scope(scope)
                :call("kickside.forms.command:publish_summary", form.id)
            test.eq(err, nil)
            test.eq(published, true)
            test.eq(titles(owner)[form.id].responses, 3)
        end)
        test.it("belongs to the member role as one capability", function()
            local member, outsider = people.scope({people.MEMBERS}), people.scope({"app:signed_in"})
            for _, id in ipairs({"kickside.forms:admin.endpoint", "kickside.forms:respond.endpoint"}) do
                local actor = people.person().actor
                test.eq(member:evaluate(actor, "access", id), "allow")
                test.is_true(outsider:evaluate(actor, "access", id) ~= "allow")
            end
            local designer = people.scope({"app:form_designers"})
            for _, id in ipairs({"kickside.forms.admin:page", "kickside.forms.admin:ui_static"}) do
                local actor = people.person().actor
                test.eq(designer:evaluate(actor, "access", id), "allow")
                test.is_true(member:evaluate(actor, "access", id) ~= "allow")
            end
            local granting = assert(security.named_scope("kickside.forms:visitors"))
            test.is_true(granting:evaluate(people.person().actor, "access", "kickside.forms:respond.endpoint") ~= "allow")
        end)
    end)
end
return {run = test.run_cases(define)}
