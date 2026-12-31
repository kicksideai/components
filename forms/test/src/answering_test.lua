-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a respondent is told when the form changes around their answer.
local forms = require("forms_client")
local json = require("json")
local people = require("people")
local test = require("test")
local uuid = require("uuid")
local MIB = 1048576

local function document(audience, title)
    local d = forms.document(audience)
    d.title = title or d.title
    return d
end

local function republish(owner, form, version, definition)
    return forms.admin(owner, {action = "publish", id = form.id, version = version, definition = definition}, 200)
end

local function invited(owner, form)
    return forms.admin(owner, {action = "invite", id = form.id}, 200).url:match("#invite=(.+)$")
end

local function with_file(audience)
    local d = document(audience)
    d.sections[1].fields[2] = {id = "proof", type = "file", label = "Proof"}
    return d
end

local function define()
    test.describe("Answers and a changing form", function()
        test.it("recognizes a visitor's accepted answer after the form changes", function()
            local owner = people.person()
            local form = forms.publish(owner)
            local sent = forms.answer(form)
            local receipt = forms.visit(sent, 201).receipt
            local function repeated()
                test.eq(forms.visit(sent, 200).receipt, receipt)
                test.eq(forms.visit({action = "open", id = form.id, request = sent.request}, 200).receipt, receipt)
                local other = forms.answer(form, {name = "Someone else"})
                other.request = sent.request
                test.eq(forms.visit(other, 409).details.code, "request_accepted")
            end
            republish(owner, form, 1, document("open", "Second"))
            repeated()
            republish(owner, form, 2, document("invite"))
            repeated()
            republish(owner, form, 3, document("internal"))
            repeated()
            forms.admin(owner, {action = "withdraw", id = form.id, version = 4}, 200)
            repeated()
            forms.visit(forms.answer(form), 404)
            test.eq(forms.admin(owner, {action = "responses", id = form.id}, 200).count, 1)
        end)
        test.it("recognizes a member's accepted answer after the form changes", function()
            local owner, member, other = people.person(), people.person(), people.person()
            local form = forms.publish(owner, document("internal"))
            local sent = forms.answer(form)
            local receipt = forms.respond(member, sent, 201).receipt
            local open = {action = "open", id = form.id, revision = 1, request = sent.request}
            republish(owner, form, 1, document("invite"))
            test.eq(forms.respond(member, sent, 200).receipt, receipt)
            test.eq(forms.respond(member, open, 200).receipt, receipt)
            forms.admin(owner, {action = "withdraw", id = form.id, version = 2}, 200)
            test.eq(forms.respond(member, sent, 200).receipt, receipt)
            test.eq(forms.respond(member, open, 200).receipt, receipt)
            forms.respond(other, sent, 404)
            forms.respond(other, open, 404)
            sent.answers.contact[1].values.name = "Different"
            test.eq(forms.respond(member, sent, 409).details.code, "request_accepted")
        end)
        test.it("recognizes an invited answer after the form is withdrawn", function()
            local owner = people.person()
            local form = forms.publish(owner, document("invite"))
            local sent = forms.answer(form)
            sent.token = invited(owner, form)
            local receipt = forms.visit(sent, 201).receipt
            forms.admin(owner, {action = "withdraw", id = form.id, version = 1}, 200)
            test.eq(forms.visit(sent, 200).receipt, receipt)
            local stranger = forms.answer(form)
            stranger.request = sent.request
            forms.visit(stranger, 404)
        end)
        test.it("repeats the score and ending of the revision that was answered", function()
            local owner = people.person()
            local scored = document()
            scored.sections[1].fields[1] = {id = "name", type = "choice", label = "Interest", options = {"Low", "High"}, points = {0, 5}}
            scored.outcomes = {{minimum = 5, message = "Welcome"}}
            local form = forms.publish(owner, scored)
            local sent = forms.answer(form, {name = "High"})
            forms.visit(sent, 201)
            republish(owner, form, 1, document())
            local again = forms.visit(sent, 200)
            test.eq(again.score, 5)
            test.eq(again.ending, "Welcome")
        end)
        test.it("keeps an invitation valid across publications until the form is withdrawn", function()
            local owner = people.person()
            local form = forms.publish(owner, document("invite"))
            local first, second = invited(owner, form), invited(owner, form)
            republish(owner, form, 1, document("invite", "Second"))
            local opened = forms.visit({action = "open", id = form.id, token = first}, 200)
            test.eq(opened.definition.title, "Second")
            local sent = forms.answer({id = form.id, version = 2})
            sent.token = first
            forms.visit(sent, 201)
            forms.admin(owner, {action = "withdraw", id = form.id, version = 2}, 200)
            republish(owner, form, 3, document("invite"))
            forms.visit({action = "open", id = form.id, token = second}, 403)
        end)
        test.it("keeps an open request answerable after the audience changes", function()
            local owner, member = people.person(), people.person()
            local form = forms.publish(owner, document("internal"))
            local waiting = forms.answer(form)
            republish(owner, form, 1, document("invite"))
            local open = {action = "open", id = form.id, revision = 1, request = waiting.request}
            test.eq(forms.respond(member, open, 200).revision, 1)
            forms.respond(member, {action = "open", id = form.id}, 403)
            forms.respond(member, waiting, 201)
            forms.admin(owner, {action = "withdraw", id = form.id, version = 2}, 200)
            forms.respond(member, forms.answer(form), 404)
        end)
        test.it("keeps a request of a withdrawn revision closed after a new publication", function()
            local owner, member = people.person(), people.person()
            local form = forms.publish(owner, with_file("internal"))
            local accepted, waiting = forms.answer(form), forms.answer(form)
            local receipt = forms.respond(member, accepted, 201).receipt
            forms.admin(owner, {action = "withdraw", id = form.id, version = 1}, 200)
            republish(owner, form, 2, with_file("internal"))
            forms.respond(member, {action = "open", id = form.id, revision = 1, request = waiting.request}, 404)
            forms.respond(member, waiting, 404)
            forms.attach({id = form.id, request = waiting.request, revision = 1, field = "proof"}, "note.txt", "text", 404, member)
            test.eq(forms.respond(member, accepted, 200).receipt, receipt)
            republish(owner, form, 3, with_file("internal"))
            forms.respond(member, waiting, 404)
            forms.respond(member, forms.answer({id = form.id, version = 3}), 201)
        end)
        test.it("accepts a request of exactly one mebibyte and none above it", function()
            local owner = people.person()
            local d = document()
            d.sections[1].fields[2] = {id = "story", type = "textarea", label = "Your story"}
            local form = forms.publish(owner, d)
            local function sized(bytes)
                local sent = forms.answer(form, {name = "Alex", story = ""})
                sent.answers.contact[1].values.story = string.rep("a", bytes - #json.encode(sent))
                test.eq(#json.encode(sent), bytes)
                return sent
            end
            local refused = forms.visit(sized(MIB + 1), 400)
            test.eq(refused.details.issue.field, "story")
            forms.visit(sized(MIB), 201)
        end)
        test.it("reads a revision by its number at every entrance", function()
            local owner, member = people.person(), people.person()
            local form = forms.publish(owner, with_file("internal"))
            for _, revision in ipairs({"01", "1.0", " 1", "0x1", "0"}) do
                forms.attach({id = form.id, request = uuid.v4(), revision = revision, field = "proof"}, "note.txt", "text", 400, member)
                forms.respond(member, {action = "open", id = form.id, revision = revision}, 400)
            end
            local sent = forms.answer(form)
            local receipt = forms.respond(member, sent, 201).receipt
            local function closes(revision)
                return assert(member.call("kickside.forms.binding:validate_receipt", {action = "submitted", form = {receipt = receipt},
                    item = {metadata = {form_id = form.id, revision = revision, request_id = sent.request}}})).ok == true
            end
            test.is_true(closes(1))
            test.is_true(closes("1"))
            test.is_false(closes("01"))
        end)
        test.it("tells a respondent when a form cannot take their file for good", function()
            local owner = people.person()
            local form = forms.publish(owner, with_file())
            forms.sql("UPDATE app_users SET status='inactive' WHERE user_id=$1", {owner.id})
            local refused = forms.attach({id = form.id, request = uuid.v4(), revision = 1, field = "proof"}, "note.txt", "text", 403)
            test.is_false(refused.retryable == true)
            test.eq(refused.error, "The file could not be stored.")
        end)
    end)
end
return {run = test.run_cases(define)}
