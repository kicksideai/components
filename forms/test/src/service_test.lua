-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local database = require("database")
local forms = require("forms_client")
local people = require("people")
local registry = require("registry")
local requests = require("requests")
local responses = require("responses")
local test = require("test")
local time = require("time")
local uuid = require("uuid")
local DATABASE = "kickside.forms:database_provider"

local function define()
    test.describe("Forms service", function()
        test.it("identifies a source by its form and placement", function()
            local port = assert(registry.get("kickside.forms:submissions"))
            local scope = assert(port.meta.scope_narrowing or (port.data or {}).scope_narrowing, "scope_narrowing")
            test.is_true(scope.fields.form_id.narrows_on_change)
            test.is_true(scope.fields.placement.narrows_on_change)
        end)
        test.it("reports a failing store as unavailable to a definition reader", function()
            local owner = people.person()
            local form = forms.publish(owner)
            local request = {action = "resolve", ref = {provider = DATABASE, id = form.id, revision = "1"}}
            forms.admin(owner, request, 200)
            local _, code = forms.without("kickside_forms_revisions", function()
                return forms.admin(owner, request)
            end)
            test.eq(code, 503)
        end)
        test.it("reports a failing store to Inbox instead of an open request", function()
            local member = people.person()
            local form = forms.publish(member, forms.document("internal"))
            local sent = forms.answer(form)
            local receipt = forms.respond(member, sent, 201).receipt
            local input = {action = "submitted", form = {receipt = receipt}, item = {metadata = {
                form_id = form.id, revision = form.version, request_id = sent.request}}}
            local validate = "kickside.forms.binding:validate_receipt"
            test.is_true(assert(member.call(validate, input)).ok)
            local result, err = forms.without("kickside_forms_responses", function()
                return member.call(validate, input)
            end)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
        end)
        test.it("lets a member find, answer and close a request with the default role", function()
            local owner, member = people.person(), people.person()
            local kind = assert(member.call("app:item_type", "form_request", "app:probe_calls"))
            test.eq(kind.id, "kickside.forms:inbox_request")
            local validate = kind.meta.on_validate
            local form = forms.publish(owner, forms.document("internal"))
            local sent = forms.answer(form)
            local item = {metadata = {form_id = form.id, revision = form.version, request_id = sent.request}}
            local early = assert(member.call(validate, {action = "submitted", form = {receipt = uuid.v4()}, item = item}))
            test.eq(early.refusal.code, "submission_required")
            forms.respond(member, {action = "open", id = form.id, revision = form.version, request = sent.request}, 200)
            local receipt = forms.respond(member, sent, 201).receipt
            test.is_true(assert(member.call(validate, {action = "submitted", form = {receipt = receipt}, item = item})).ok)
            local other = assert(people.person().call(validate, {action = "submitted", form = {receipt = receipt}, item = item}))
            test.eq(other.refusal.code, "submission_required")
            forms.admin(member, {action = "responses", id = form.id}, 403)
        end)
        test.it("stops a source at an unreadable response and delivers what precedes it", function()
            local owner = people.person()
            local form = forms.publish(owner)
            local first = forms.visit(forms.answer(form), 201).receipt
            local broken = forms.visit(forms.answer(form), 201).receipt
            forms.visit(forms.answer(form), 201)
            forms.sql("UPDATE kickside_forms_responses SET answers='{' WHERE id=$1", {broken})
            local request = {config = {form_id = form.id}}
            local page = assert(forms.pull(owner, request))
            test.is_true(page.success)
            test.eq(#page.items, 1)
            test.eq(page.items[1].item_key, first)
            test.is_true(page.has_more)
            request.cursor = page.next_cursor
            for _ = 1, 2 do
                local stopped = assert(forms.pull(owner, request))
                test.is_false(stopped.success)
                test.eq(stopped.error.code, "provider_error")
                test.eq(stopped.error.scope, "item")
                test.is_false(stopped.error.retriable)
                test.is_nil(stopped.next_cursor)
            end
        end)
        test.it("starts a source after a response accepted earlier in the same second", function()
            local owner = people.person()
            local form = forms.publish(owner)
            local first = forms.visit(forms.answer(form), 201).receipt
            local function pulled(since)
                local page = assert(forms.pull(owner, {config = {form_id = form.id, backfill_since = since}}))
                test.is_true(page.success)
                return page.items
            end
            local held = pulled()[1]
            local next_instant = assert(time.parse(time.RFC3339, held.occurred_at)):add(time.NANOSECOND):format(time.RFC3339NANO)
            test.eq(pulled(held.occurred_at)[1].item_key, first)
            test.eq(#pulled(next_instant), 0)
            local second = forms.visit(forms.answer(form), 201).receipt
            local items = pulled(next_instant)
            test.eq(#items, 1)
            test.eq(items[1].item_key, second)
        end)
        test.it("shows the questions of a response that is deleted while the page is read", function()
            local owner = people.person()
            local form = forms.publish(owner)
            forms.visit(forms.answer(form), 201)
            local page = assert(database.transaction(function(tx)
                local reading = {}
                function reading:query(statement, args)
                    local rows, err = tx:query(statement, args)
                    tx:execute("DELETE FROM kickside_forms_responses WHERE form_id=$1", {form.id})
                    return rows, err
                end
                return responses.page(reading, form.id, 0)
            end))
            test.eq(#page.responses, 1)
            test.eq(page.sections["1"][1].fields[1].label, "Name")
        end)
        test.it("reads the questions of the live revision with the responses", function()
            local owner = people.person()
            local form = forms.publish(owner)
            local draft = forms.document()
            draft.sections[1].title = "Draft title"
            forms.admin(owner, {action = "save", id = form.id, version = 1, definition = draft}, 200)
            local page = forms.admin(owner, {action = "responses", id = form.id}, 200)
            test.eq(#page.responses, 0)
            test.eq(page.sections["1"][1].title, "Contact")
        end)
        test.it("reads the embedding website of the live revision with the form", function()
            local owner = people.person()
            local d = forms.document()
            d.frame = "https://pages.example.com"
            local form = forms.publish(owner, d)
            d.frame = "https://other.example.com"
            forms.admin(owner, {action = "save", id = form.id, version = 1, definition = d}, 200)
            local found = forms.admin(owner, {action = "get", id = form.id}, 200)
            test.eq(found.live, 1)
            test.eq(found.frame, "https://pages.example.com")
            test.eq(found.definition.frame, "https://other.example.com")
        end)
        test.it("answers a source with the codes of the pull contract", function()
            local owner, stranger = people.person(), people.person()
            local form = forms.publish(owner)
            local function refused(person, config, code, scope, retriable)
                local page = assert(forms.pull(person, {config = config}))
                test.is_false(page.success)
                test.eq(page.error.code, code)
                test.eq(page.error.scope, scope)
                test.eq(page.error.retriable, retriable)
                test.eq(type(page.error.message), "string")
            end
            refused(owner, {}, "invalid_config", "flow", false)
            refused(owner, {form_id = form.id, backfill_since = "yesterday"}, "invalid_config", "flow", false)
            refused(owner, {form_id = uuid.v4()}, "permission_denied", "identity", false)
            refused(stranger, {form_id = form.id}, "permission_denied", "identity", false)
            forms.without("kickside_forms_responses", function()
                refused(owner, {form_id = form.id}, "provider_unavailable", "provider", true)
            end)
        end)
        test.it("accepts every answer a valid form can hold up to one request size", function()
            local owner = people.person()
            local document = forms.document()
            local fields, values = {}, {}
            for i = 1, 40 do
                fields[i] = {id = "q" .. i, type = "textarea", label = "Question " .. i, max = 16000}
                values["q" .. i] = string.rep("a", 16000)
            end
            document.sections[1].fields = fields
            local form = forms.publish(owner, document)
            forms.visit(forms.answer(form, values), 201)
        end)
        test.it("names the longest answer when a request is too large", function()
            local owner = people.person()
            local document = forms.document()
            document.sections[1].fields[2] = {id = "story", type = "textarea", label = "Your story"}
            local form = forms.publish(owner, document)
            local refused = forms.visit(forms.answer(form, {name = "Alex", story = string.rep("a", 1100000)}), 400)
            test.eq(refused.details.issue.field, "story")
            test.is_true(refused.error:find("Your story", 1, true) ~= nil, refused.error)
        end)
        test.it("explains a request that is too large without a long answer", function()
            local owner = people.person()
            local document = forms.document()
            document.sections[1].repeated = true
            document.sections[1].fields[1].required = nil
            local form = forms.publish(owner, document)
            local sent = forms.answer(form)
            local rows = {}
            for i = 1, 30000 do rows[i] = {id = "row-" .. i, values = {name = ""}} end
            sent.answers.contact = rows
            test.eq(forms.visit(sent, 400).error, "Your answers are too long to send. Remove some items first.")
            test.eq(forms.admin(owner, {action = "responses", id = form.id}, 200).count, 0)
        end)
        test.it("refuses a length limit on a field that holds no text", function()
            local owner = people.person()
            local document = forms.document()
            document.sections[1].fields[2] = {id = "proof", type = "file", label = "Proof", required = true, max = 1}
            forms.admin(owner, {action = "publish", definition = document}, 400)
        end)
        test.it("counts the author's maximum in characters", function()
            local owner = people.person()
            local document = forms.document()
            document.sections[1].fields[1].max = 4
            local form = forms.publish(owner, document)
            forms.visit(forms.answer(form, {name = "Jānī"}), 201)
            forms.visit(forms.answer(form, {name = "Jānis"}), 400)
        end)
        test.it("reads a revision by its exact number", function()
            local owner = people.person()
            local form = forms.publish(owner)
            for _, revision in ipairs({"01", "1.0", " 1", "0x1"}) do
                forms.admin(owner, {action = "resolve", ref = {provider = DATABASE, id = form.id, revision = revision}}, 400)
            end
        end)
        test.it("answers an open request in the revision it names until the form is withdrawn", function()
            local owner, member = people.person(), people.person()
            local form = forms.publish(owner, forms.document("internal"))
            local waiting = forms.answer(form)
            local changed = forms.document("internal")
            changed.sections[1].fields[1].label = "Full name"
            changed.sections[1].fields[2] = {id = "team", type = "text", label = "Team", required = true}
            forms.admin(owner, {action = "publish", id = form.id, version = 1, definition = changed}, 200)
            local opened = forms.respond(member, {action = "open", id = form.id, revision = 1, request = waiting.request}, 200)
            test.eq(opened.revision, 1)
            test.eq(opened.definition.sections[1].fields[1].label, "Name")
            forms.respond(member, waiting, 201)
            local latest = forms.respond(member, {action = "open", id = form.id}, 200)
            test.eq(latest.revision, 2)
            local request = {config = {form_id = form.id, revision = 1}, input = {request_id = uuid.v4()}}
            local block = "kickside.forms.binding:request_form"
            local delivered = assert(member.call(block, request))
            test.eq(delivered.item_id, requests.reference(member.id, form.id, 1, request.input.request_id))
            forms.admin(owner, {action = "withdraw", id = form.id, version = 2}, 200)
            local _, withdrawn = member.call(block, request)
            test.is_true(errors.is(withdrawn, errors.NOT_FOUND), tostring(withdrawn))
            forms.respond(member, {action = "open", id = form.id, revision = 1}, 404)
            forms.respond(member, forms.answer(form), 404)
        end)
    end)
end
return {run = test.run_cases(define)}
