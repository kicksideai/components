-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The cases every mailbox driver passes. The tests of a driver put M.samples()
-- into the inbox of an otherwise empty mailbox and run M.cases(spec):
--   spec.call(method, input)       calls the driver as a person with READ access
--   spec.stranger(method, input)   calls it as a person without access
--   spec.deliver(sample)           puts one more mail into the inbox
--   spec.lose_position()           optional: makes cursors handed out before unusable
local types = require("types")
local reply = require("reply")

local M = {}

type Sample = {rfc_message_id: string, from: string, subject: string, text: string, received_at: string, seen: boolean,
    in_reply_to: string?, attachment: {filename: string, content_type: string, content: string}?}
type Call = (method: string, input: {[string]: unknown}) -> (any, error?)
type Spec = {call: Call, stranger: Call, deliver: (sample: Sample) -> (), lose_position: (() -> ())?}
type Case = {title: string, run: () -> ()}

local BYTES = "%PDF-1.4\n\0\1\2\255\254 end"
local LONG = string.rep("Grüße ", 200)

local function sample(number: integer, fields: {from: string?, subject: string?, text: string?, seen: boolean?, in_reply_to: string?, attached: boolean?}): Sample
    return {rfc_message_id = "sample-" .. tostring(number) .. "@example.test", from = fields.from or "ada@example.test",
        subject = fields.subject or "Note " .. tostring(number), text = fields.text or "Plain text " .. tostring(number),
        received_at = string.format("2026-03-%02dT09:00:00Z", number), seen = fields.seen ~= false, in_reply_to = fields.in_reply_to,
        attachment = fields.attached and {filename = "plan.pdf", content_type = "application/pdf", content = BYTES} or nil}
end

function M.samples(): {Sample}
    return {
        sample(1, {subject = "Budget for spring", text = "The number is in the plan."}),
        sample(2, {from = "grace@example.test", subject = "Re: Budget for spring", in_reply_to = "sample-1@example.test"}),
        sample(3, {seen = false, subject = "Привет, мир", text = "Текст письма"}),
        sample(4, {attached = true, subject = "The plan"}),
        sample(5, {seen = false, text = LONG}),
        sample(6, {from = "grace@example.test"}),
        sample(7, {}),
    }
end

local function check(condition: boolean, message: string)
    if not condition then error(message, 2) end
end

local function code(err: error?): string?
    local details = err and err:details()
    return type(details) == "table" and type(details.code) == "string" and details.code or nil
end

local function text(value: unknown): string
    return tostring(value):gsub("\r\n", "\n"):gsub("%s+$", "")
end

function M.cases(spec: Spec): {Case}
    local cases: {Case} = {}
    local samples = M.samples()

    local function case(title: string, run: () -> ())
        cases[#cases + 1] = {title = title, run = run}
    end

    local function ask(method: string, input: {[string]: unknown}): any
        local answer, err = spec.call(method, input)
        check(err == nil, method .. " failed: " .. tostring(err))
        local problem = reply.problem(method, answer)
        check(problem == nil, method .. ": " .. tostring(problem))
        return answer
    end

    local function refused(method: string, input: {[string]: unknown}, expected: string): error
        local answer, err = spec.call(method, input)
        check(answer == nil and err ~= nil, method .. " answers instead of refusing")
        check(code(err) == expected, method .. " refuses with code " .. tostring(code(err)) .. " instead of " .. expected)
        return err :: error
    end

    local function inbox(): string
        for _, folder in ipairs(ask("list_folders", {}).folders) do
            if folder.role == "inbox" then return tostring(folder.id) end
        end
        error("no folder has the role inbox")
    end

    local function search(query: {[string]: unknown}, limit: integer?, cursor: string?): any
        return ask("search", {query = query, folder_id = inbox(), limit = limit or 50, cursor = cursor})
    end

    local function found(number: integer): any
        local page = search({rfc_message_id = samples[number].rfc_message_id})
        check(#page.messages == 1, "search by rfc_message_id finds " .. tostring(#page.messages) .. " messages")
        return page.messages[1]
    end

    local function read(id: any, bytes: integer?): any
        local answer = ask("get_messages", {ids = {id}, detail = "body", max_body_bytes = bytes or 65536})
        check(#answer.messages == 1, "get_messages leaves out a message it was asked for")
        return answer.messages[1]
    end

    local function news(cursor: string?, since: string?, limit: integer?): any
        return ask("changes", {folder_id = inbox(), cursor = cursor, since = since, limit = limit or 50})
    end

    local function position(): string
        local page = news()
        while page.has_more do page = news(tostring(page.next_cursor)) end
        return tostring(page.next_cursor)
    end

    local function added(page: any): {string}
        local ids: {string} = {}
        for _, change in ipairs(page.changes) do
            if change.kind == "added" then ids[#ids + 1] = tostring(change.message.rfc_message_id) end
        end
        return ids
    end

    case("names the account and its limits", function()
        local about = ask("describe", {})
        check(about.account.address:find("@", 1, true) ~= nil, "the account has no address")
        check(about.limits.page_max >= 1 and about.limits.page_max <= types.PAGE_MAX, "page_max is out of range")
    end)

    case("lists folders with one inbox and distinct ids", function()
        local seen, inboxes = {}, 0
        for _, folder in ipairs(ask("list_folders", {}).folders) do
            check(not seen[folder.id], "a folder id repeats")
            seen[folder.id] = true
            if folder.role == "inbox" then inboxes = inboxes + 1 end
        end
        check(inboxes == 1, tostring(inboxes) .. " folders have the role inbox")
    end)

    case("pages through a folder, newest first, each message once", function()
        local seen: {[string]: boolean} = {}
        local last: string? = nil
        local cursor: string? = nil
        local count = 0
        repeat
            local page = search({}, 3, cursor)
            check(#page.messages <= 3, "a page is longer than its limit")
            for _, message in ipairs(page.messages) do
                check(not seen[message.id], "a message repeats")
                check(last == nil or message.received_at <= last, "the order is not newest first")
                seen[message.id], last, count = true, tostring(message.received_at), count + 1
            end
            cursor = page.has_more and tostring(page.next_cursor) or nil
        until not cursor or count > 100
        check(count >= #samples, "only " .. tostring(count) .. " messages are listed")
    end)

    case("searches by each field or refuses it by name", function()
        local expected = {
            {field = "from", value = "grace@example.test", numbers = {2, 6}},
            {field = "subject", value = "spring", numbers = {1, 2}},
            {field = "body", value = "number", numbers = {1}},
            {field = "since", value = "2026-03-06T00:00:00Z", numbers = {6, 7}},
            {field = "before", value = "2026-03-02T00:00:00Z", numbers = {1}},
            {field = "unread", value = true, numbers = {3, 5}},
            {field = "has_attachments", value = true, numbers = {4}},
        }
        local unsupported = {}
        for _, field in ipairs(ask("describe", {}).capabilities.unsupported_query) do unsupported[field] = true end
        for _, probe in ipairs(expected) do
            if unsupported[probe.field] then
                local err = refused("search", {query = {[probe.field] = probe.value}, folder_id = inbox(), limit = 50}, "unsupported_query")
                local details = err:details() :: any
                check(details.field == probe.field, "the refusal does not name " .. probe.field)
            else
                local wanted, ids = {}, {}
                for _, number in ipairs(probe.numbers) do wanted[samples[number].rfc_message_id] = true end
                for _, message in ipairs(search({[probe.field] = probe.value}).messages) do
                    if tostring(message.rfc_message_id):find("^sample%-") then ids[message.rfc_message_id] = true end
                end
                for id in pairs(wanted) do check(ids[id] == true, probe.field .. " misses " .. id) end
                for id in pairs(ids) do check(wanted[id] == true, probe.field .. " also finds " .. id) end
            end
        end
    end)

    case("reads text in UTF-8 and leaves the message unread", function()
        local message = read(found(3).id)
        check(message.subject == samples[3].subject, "the subject is " .. tostring(message.subject))
        check(text(message.text) == samples[3].text, "the text is " .. tostring(message.text))
        check(message.truncated == false, "a short text is marked as cut")
        check(found(3).seen == false, "reading marks the message as read")
    end)

    case("says when a text is cut and cuts between characters", function()
        local message = read(found(5).id, 101)
        check(message.truncated == true, "a cut text is not marked")
        check(#message.text <= 101, "the text is longer than max_body_bytes")
        check(utf8.len(message.text) ~= nil, "the text ends inside a character")
        check(LONG:sub(1, #message.text) == message.text, "the text differs from its beginning")
    end)

    case("names a message that does not exist and answers the others", function()
        local id = found(1).id
        local missing = id .. "0000"
        local answer = ask("get_messages", {ids = {missing, id}, detail = "summary", max_body_bytes = 0})
        check(#answer.messages == 1 and answer.messages[1].id == id, "the existing message is not answered")
        check(#answer.failures == 1 and answer.failures[1].id == missing and answer.failures[1].code == "not_found",
            "the missing message is not named as not_found")
    end)

    case("lists a conversation, oldest first", function()
        local thread = found(2).thread_id
        check(type(thread) == "string", "a reply has no thread_id")
        local page = ask("get_thread", {thread_id = thread, limit = 50})
        check(#page.messages == 2, "the conversation has " .. tostring(#page.messages) .. " messages")
        check(page.messages[1].rfc_message_id == samples[1].rfc_message_id, "the conversation does not start with its first message")
    end)

    case("returns the exact bytes of an attachment within max_bytes", function()
        local message = read(found(4).id)
        check(#message.attachments == 1, "the message shows " .. tostring(#message.attachments) .. " attachments")
        local listed = message.attachments[1]
        check(listed.kind == "file" and listed.filename == "plan.pdf", "the attachment is listed as " .. listed.kind .. " " .. listed.filename)
        local request = {message_id = message.id, attachment_id = listed.id, max_bytes = 1000}
        check(ask("get_attachment", request).content == BYTES, "the bytes differ")
        refused("get_attachment", {message_id = message.id, attachment_id = listed.id, max_bytes = 5}, "message_too_large")
        refused("get_attachment", {message_id = message.id, attachment_id = listed.id .. "9", max_bytes = 1000}, "not_found")
    end)

    case("starts watching at now, or at a date", function()
        check(#news().changes == 0, "the first call without a date lists old mail")
        local ids = added(news(nil, "2026-03-07T00:00:00Z"))
        local listed = false
        for _, id in ipairs(ids) do
            listed = listed or id == samples[7].rfc_message_id
            check(id ~= samples[6].rfc_message_id, "a mail from before the date is listed")
        end
        check(listed, "a mail from after the date is missing")
    end)

    case("lists new mail once, and again for the same cursor", function()
        local start = position()
        for number = 20, 22 do spec.deliver(sample(number, {})) end
        local cursor = start
        local ids: {string} = {}
        for _ = 1, 10 do
            local page = news(cursor, nil, 1)
            local again = news(cursor, nil, 1)
            check(table.concat(added(page), " ") == table.concat(added(again), " "), "the same cursor lists other mail")
            for _, id in ipairs(added(page)) do ids[#ids + 1] = id end
            cursor = tostring(page.next_cursor)
            if not page.has_more then break end
        end
        table.sort(ids)
        check(table.concat(ids, " ") == "sample-20@example.test sample-21@example.test sample-22@example.test",
            "the new mail is listed as " .. table.concat(ids, " "))
        check(#news(cursor).changes == 0, "mail is listed twice")
    end)

    local lose_position = spec.lose_position
    if lose_position then case("says when its position is lost and continues from a date", function()
        local start = position()
        lose_position()
        spec.deliver(sample(25, {}))
        local page = news(start, "2026-03-25T00:00:00Z")
        check(page.gap ~= nil, "a lost position is not reported")
        check(table.concat(added(page), " "):find("sample-25@example.test", 1, true) ~= nil, "mail since the date is missing")
    end) end

    case("refuses a person without access to the connection", function()
        for method, input in pairs({describe = {}, list_folders = {}, search = {query = {}, limit = 5}}) do
            local answer, err = spec.stranger(method, input)
            check(answer == nil and err ~= nil, method .. " serves a person without access")
        end
    end)

    return cases
end

return M
