-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local request = require("request")
local reply = require("reply")

local function row(fields: any?): any
    local value = {id = "1", subject = "", received_at = "2026-01-01T00:00:00Z", seen = true, flagged = false, draft = false, folder_ids = {},
        to = {}, cc = {}, labels = {}, kind = "message", auth = "unknown"}
    for key, field in pairs(fields or {}) do value[key] = field end
    return value
end

return {run = test.run_cases(function()
    test.describe("mailbox requests", function()
        test.it("turns a date into midnight UTC and keeps other fields", function()
            local query, err = request.query({since = "2026-01-31", before = "2026-02-01T10:00:00+02:00", unread = false, from = "ada", action = "search"})
            test.is_nil(err)
            test.eq(query.since, "2026-01-31T00:00:00Z")
            test.eq(query.before, "2026-02-01T08:00:00Z")
            test.eq(query.unread, false)
            test.eq(query.from, "ada")
            test.is_nil((query :: any).action)
        end)
        test.it("refuses values a server would misread", function()
            for _, values in ipairs({{since = "yesterday"}, {from = ""}, {subject = "a\r\nb"}, {unread = "yes"}, {text = string.rep("a", 1001)}}) do
                local query, err = request.query(values)
                test.is_nil(query)
                test.is_true(errors.is(err, errors.INVALID))
            end
        end)
        test.it("bounds counts and ids", function()
            test.eq(request.count(nil, 25, 100, "limit"), 25)
            test.eq(request.count(100, 25, 100, "limit"), 100)
            for _, value in ipairs({0, 101, 1.5, "7"} :: {any}) do test.is_nil((request.count(value, 25, 100, "limit"))) end
            test.is_nil((request.ids({}, 10)))
            test.is_nil((request.ids({"a", ""}, 10)))
            test.eq(#(request.ids({"a", "b"}, 10) :: any), 2)
        end)
    end)
    test.describe("driver answers", function()
        test.it("accepts complete answers", function()
            test.is_nil(reply.problem("search", {messages = {row()}, has_more = false}))
            test.is_nil(reply.problem("search", {messages = {row()}, has_more = true, next_cursor = "2"}))
            test.is_nil(reply.problem("changes", {changes = {{id = "1", kind = "removed"}}, next_cursor = "2", has_more = false}))
            test.is_nil(reply.problem("get_attachment", {filename = "a", content_type = "text/plain", content = "abc", size = 3}))
        end)
        test.it("names what is missing", function()
            test.contains(reply.problem("search", {messages = {row()}, has_more = true}), "next_cursor")
            test.contains(reply.problem("search", {messages = {row(), row({auth = "yes"})}, has_more = false}), "messages[2]: auth")
            test.contains(reply.problem("search", {messages = {"1"}, has_more = false}), "messages[1]")
            test.contains(reply.problem("changes", {changes = {}, has_more = false}), "next_cursor")
            test.contains(reply.problem("changes", {changes = {{id = "1", kind = "added"}}, next_cursor = "1", has_more = false}), "changes[1]")
            test.contains(reply.problem("get_attachment", {filename = "a", content_type = "text/plain", content = "abc", size = 4}), "size")
            test.contains(reply.problem("get_messages", {messages = {row({text = "", truncated = false, reply_to = {}, bcc = {}, references = {},
                attachments = {{id = "1", filename = "a", content_type = "b", inline = false, kind = "link"}}})}, failures = {}}), "url")
            test.contains(reply.problem("search", nil), "record")
        end)
    end)
end)}
