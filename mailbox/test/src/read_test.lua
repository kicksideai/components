-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local registry = require("registry")
local json = require("json")
local security = require("security")
local people = require("people")

local function read(person: any, args: any, selected: string?): any
    local answer, err = people.tool(person, "mailbox_read", args, selected)
    test.is_nil(err, tostring(err))
    return answer
end

local function refused(kind: string, person: any, args: any, selected: string?): any
    local answer, err = people.tool(person, "mailbox_read", args, selected)
    test.is_nil(answer)
    test.is_true(errors.is(err, kind), tostring(err))
    return err
end

return {run = test.run_cases(function()
    test.describe("MailboxRead", function()
        local owner, reader = people.person(), people.person()
        local work, private = people.mailbox(owner, "Work"), people.mailbox(owner, "Private")
        people.share(owner, work, reader)

        test.it("lists the mailboxes a person can access, and only those", function()
            people.connection(owner, "Not a mailbox", "other")
            local mine = read(owner, {action = "accounts"}).accounts
            test.eq(#mine, 2)
            test.eq(mine[1].name, "Private")
            test.eq(mine[2].account, work)
            local shared = read(reader, {action = "accounts"}).accounts
            test.eq(#shared, 1)
            test.eq(shared[1].account, work)
            test.eq(#read(people.person(), {action = "accounts"}).accounts, 0)
        end)

        test.it("reads for the owner and for a person with read access", function()
            for _, person in ipairs({owner, reader}) do
                local page = read(person, {action = "search", account = work, subject = "plan"})
                test.eq(page.source, "outside")
                test.eq(#page.results[1].messages, 1)
                local message = read(person, {action = "read", account = work, message_ids = {page.results[1].messages[1].id}}).messages[1]
                test.eq(message.text, "Plain text 4")
                test.eq(message.attachments[1].filename, "plan.pdf")
                test.eq(#read(person, {action = "folders", account = work}).folders, 2)
            end
        end)

        test.it("refuses a person without access, also after the share is withdrawn", function()
            local guest = people.person()
            for _, args in ipairs({{action = "folders"}, {action = "search"}, {action = "read", message_ids = {"m1"}}, {action = "thread", thread_id = "t"}}) do
                args.account = private
                refused(errors.PERMISSION_DENIED, reader, args)
            end
            people.share(owner, private, guest)
            read(guest, {action = "folders", account = private})
            people.withdraw(owner, private, guest)
            refused(errors.PERMISSION_DENIED, guest, {action = "folders", account = private})
        end)

        test.it("asks for the mailbox when none is selected", function()
            test.contains(tostring(refused(errors.INVALID, reader, {action = "search", from = "ada"})), "account")
        end)

        test.it("stays with the mailbox selected on the capability", function()
            local accounts = read(owner, {action = "accounts"}, work).accounts
            test.eq(#accounts, 1)
            test.eq(accounts[1].account, work)
            test.eq(#read(owner, {action = "search", from = "grace"}, work).results[1].messages, 2)
            refused(errors.PERMISSION_DENIED, owner, {action = "search", account = private}, work)
            refused(errors.PERMISSION_DENIED, owner, {action = "search", accounts = {work, private}}, work)
        end)

        test.it("searches several mailboxes and names the one that fails", function()
            local results = read(reader, {action = "search", accounts = {work, private}, from = "grace"}).results
            test.eq(#results[1].messages, 2)
            test.is_nil(results[2].messages)
            test.not_nil(results[2].error)
        end)

        test.it("continues a long text without losing a character", function()
            local text = string.rep("Größe ", 12000)
            people.deliver(work, {rfc_message_id = "long@example.test", from = "ada@example.test", subject = "Long", text = text,
                received_at = "2026-04-01T00:00:00Z", seen = true})
            local id = read(reader, {action = "search", account = work, rfc_message_id = "long@example.test"}).results[1].messages[1].id
            local whole, offset, rounds = "", nil, 0
            repeat
                local message = read(reader, {action = "read", account = work, message_ids = {id}, text_offset = offset}).messages[1]
                whole, offset, rounds = whole .. message.text, message.next_text_offset, rounds + 1
                test.not_nil(utf8.len(message.text))
                test.eq(message.truncated, offset ~= nil)
            until not offset or rounds > 5
            test.eq(rounds, 3)
            test.is_true(whole == text)
        end)

        test.it("keeps the other mailboxes when two drivers serve one provider", function()
            local person = people.person()
            local first, twin, third = people.mailbox(person, "A"), people.mailbox(person, "B", "twin"), people.mailbox(person, "C", "third")
            local listed = read(person, {action = "accounts"}).accounts
            test.eq(#listed, 3)
            test.is_nil(listed[1].problem)
            test.eq(listed[2].problem, "driver_conflict")
            test.is_nil(listed[3].problem)
            test.eq(refused(errors.CONFLICT, person, {action = "folders", account = twin}):details().code, "driver_conflict")
            local results = read(person, {action = "search", accounts = {first, twin, third}, from = "grace"}).results
            test.eq(#results[1].messages, 2)
            test.not_nil(results[2].error)
            test.eq(#results[3].messages, 2)
        end)

        test.it("says when a service has more mailboxes than it lists", function()
            local person = people.person()
            for number = 1, 100 do people.connection(person, string.format("Box %03d", number)) end
            test.is_false(read(person, {action = "accounts"}).has_more)
            people.connection(person, "Box 101")
            local answer = read(person, {action = "accounts"})
            test.eq(#answer.accounts, 100)
            test.is_true(answer.has_more)
        end)

        test.it("shares one limit between the texts of an answer", function()
            local person = people.person()
            local account = people.mailbox(person, "Long")
            for number, size in ipairs({40000, 1000, 40000, 40000}) do
                people.deliver(account, {rfc_message_id = "size-" .. tostring(number) .. "@example.test", from = "ada@example.test", subject = "Size",
                    text = string.rep("x", size), received_at = "2026-04-0" .. tostring(number) .. "T00:00:00Z", seen = true})
            end
            local ids = {"m8", "m9", "m10", "m11"}
            local messages = read(person, {action = "read", account = account, message_ids = ids}).messages
            local total = 0
            for _, message in ipairs(messages) do
                total = total + #message.text
                test.eq(message.truncated, message.next_text_offset ~= nil)
            end
            test.is_true(total <= 65536 and total > 65000, tostring(total))
            test.eq(#messages[2].text, 1000)
            test.is_false(messages[2].truncated)
            test.eq(messages[1].next_text_offset, #messages[1].text)
            refused(errors.INVALID, person, {action = "read", account = account, message_ids = ids, text_offset = 100})
            local rest = read(person, {action = "read", account = account, message_ids = {"m8"}, text_offset = messages[1].next_text_offset}).messages[1]
            test.eq(#rest.text + #messages[1].text, 40000)
        end)

        test.it("says that a connection has no mailbox", function()
            local other = people.connection(owner, "Tasks", "other")
            test.eq(refused(errors.NOT_FOUND, owner, {action = "folders", account = other}):details().code, "no_mailbox")
        end)

        test.it("keeps the driver's refusal and rejects a broken answer", function()
            local err = refused(errors.INVALID, reader, {action = "search", account = work, has_attachments = true})
            test.eq(err:details().code, "unsupported_query")
            test.eq(err:details().field, "has_attachments")
            local broken = people.mailbox(owner, "Broken")
            people.change(broken, {broken = true})
            local answer_err = refused(errors.INTERNAL, owner, {action = "search", account = broken})
            test.eq(answer_err:details().code, "driver_answer")
            test.contains(tostring(answer_err), "app.example:driver")
        end)
    end)

    test.describe("MailboxSaveAttachment", function()
        test.it("stores the bytes in the caller's Uploads under a safe name", function()
            local owner, reader = people.person(), people.person()
            local account = people.mailbox(owner, "Files")
            people.share(owner, account, reader)
            people.deliver(account, {rfc_message_id = "file@example.test", from = "ada@example.test", subject = "File", text = "x",
                received_at = "2026-04-01T00:00:00Z", seen = true,
                attachment = {filename = "../../etc/no\ntes.txt", content_type = "text/plain", content = "hello"}})
            local saved, err = people.tool(reader, "mailbox_save_attachment", {account = account, message_id = "m8", attachment_id = "m8/file"})
            test.is_nil(err, tostring(err))
            test.eq(saved.filename, "notes.txt")
            test.eq(saved.size, 5)
            local db = assert(sql.get("app:db"))
            local rows = assert(db:query("SELECT actor_id, size FROM kickside_uploads WHERE uuid = $1", {saved.upload_id}))
            db:release()
            test.eq(rows[1].actor_id, reader.id)
            local denied, denied_err = people.tool(people.person(), "mailbox_save_attachment",
                {account = account, message_id = "m8", attachment_id = "m8/file"})
            test.is_nil(denied)
            test.is_true(errors.is(denied_err, errors.PERMISSION_DENIED), tostring(denied_err))
        end)
    end)

    test.describe("MailboxReader trait", function()
        test.it("declares the mailbox_reader agent trait with its tools and module_access policy", function()
            local trait_entry, trait_err = registry.get("kickside.mailbox.traits:mailbox_reader")
            test.is_nil(trait_err, tostring(trait_err))
            test.not_nil(trait_entry)
            test.eq((trait_entry :: any).kind, "registry.entry")
            local meta = (trait_entry :: any).meta or {}
            test.eq(meta.type, "agent.trait")
            test.eq(meta.public, true)
            test.eq(meta.provider_contract, "kickside.mailbox:driver")
            test.not_nil(meta.context_schema)
            test.not_nil(meta.context_schema.properties.connection_id)
            local data = (trait_entry :: any).data or trait_entry
            test.is_true(type(data.prompt) == "string" and #data.prompt > 20)
            local tools = data.tools or {}
            test.eq(#tools, 2)
            test.eq(tools[1], "kickside.mailbox.traits:mailbox_read")
            test.eq(tools[2], "kickside.mailbox.traits:mailbox_save_attachment")

            for _, pair in ipairs({
                {"kickside.mailbox.traits:mailbox_read", "MailboxRead"},
                {"kickside.mailbox.traits:mailbox_save_attachment", "MailboxSaveAttachment"},
            }) do
                local tool_entry, err = registry.get(pair[1])
                test.is_nil(err, pair[1])
                test.not_nil(tool_entry, pair[1])
                test.eq((tool_entry :: any).meta.type, "tool")
                test.eq((tool_entry :: any).meta.llm_alias, pair[2])
                local schema, schema_err = json.decode(tostring((tool_entry :: any).meta.input_schema or ""))
                test.is_nil(schema_err, pair[1])
                test.is_table(schema)
            end

            local policy, policy_err = security.policy("kickside.mailbox.security:module_access")
            test.is_nil(policy_err, tostring(policy_err))
            test.not_nil(policy)
            local runtime_policy, runtime_err = security.policy("kickside.mailbox.security:module_runtime")
            test.is_nil(runtime_err, tostring(runtime_err))
            test.not_nil(runtime_policy)
            local member_actor = security.new_actor("mailbox-member", {})
            local empty_scope, scope_err = security.new_scope({})
            test.is_nil(scope_err, tostring(scope_err))
            test.eq(policy:evaluate(member_actor, "registry.get", "kickside.mailbox.traits:mailbox_reader"), "allow")
            test.eq(policy:evaluate(member_actor, "funcs.call", "kickside.mailbox.traits:mailbox_reader"), "undefined")
            test.eq(runtime_policy:evaluate(member_actor, "funcs.call", "kickside.mailbox.traits:mailbox_read"), "allow")
            test.eq(runtime_policy:evaluate(member_actor, "funcs.call", "kickside.mailbox.traits:mailbox_save_attachment"), "allow")
            test.eq(empty_scope:evaluate(member_actor, "registry.get", "kickside.mailbox.traits:mailbox_reader"), "undefined")
            test.eq(empty_scope:evaluate(member_actor, "funcs.call", "kickside.mailbox.traits:mailbox_read"), "undefined")
            test.eq(policy:evaluate(member_actor, "registry.get", "unrelated.module:secret"), "undefined")
        end)
    end)
end)}
