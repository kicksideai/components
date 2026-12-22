-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A mailbox service held in memory: the sample mails of one connection.
local types = require("types")
local component = require("component")
local ctx = require("ctx")
local store = require("store")

local M = {}

type Mail = {id: string, thread_id: string, rfc_message_id: string, from: string, subject: string, text: string, received_at: string,
    seen: boolean, in_reply_to: string?, attachment: {filename: string, content_type: string, content: string}?}
type Box = {generation: integer, mails: {Mail}, broken: boolean?}

local UNSUPPORTED = {has_attachments = true}

local function refuse(kind: string, code: string, message: string, field: string?): error
    return errors.new({kind = kind, message = message, retryable = false, details = {code = code, field = field}})
end

local function open(): (Box?, error?)
    local id = ctx.get("component_id") :: string
    local _, access_err = component.open(id, component.ACCESS.READ)
    if access_err then return nil, access_err end
    local mails, err = store.get("app.example:mails")
    if err then return nil, err end
    local box, get_err = mails:get(id)
    mails:release()
    if get_err then return nil, get_err end
    return box :: Box, nil
end

local function summary(mail: Mail): types.Summary
    return {id = mail.id, thread_id = mail.thread_id, rfc_message_id = mail.rfc_message_id, folder_ids = {"in"},
        from = {address = mail.from}, to = {{address = "me@example.test"}}, cc = {}, subject = mail.subject, received_at = mail.received_at,
        size = #mail.text, seen = mail.seen, flagged = false, draft = false, labels = {}, has_attachments = mail.attachment ~= nil,
        kind = "message", auth = "unknown"}
end

local function attachments(mail: Mail): {types.Attachment}
    local file = mail.attachment
    if not file then return {} end
    return {
        {id = mail.id .. "/file", filename = file.filename, content_type = file.content_type, size = #file.content, inline = false, kind = "file"},
    }
end

local function page(rows: {types.Summary}, limit: integer, cursor: string?): types.Page
    local first = math.tointeger(tonumber(cursor or "0")) or 0
    local shown: {types.Summary} = {}
    for index = first + 1, math.min(first + limit, #rows) do shown[#shown + 1] = rows[index] end
    local last = first + #shown
    return {messages = shown, has_more = last < #rows, next_cursor = last < #rows and tostring(last) or nil, total = #rows}
end

local function matches(mail: Mail, query: types.Query): boolean
    local function has(value: string, part: string?): boolean
        return part == nil or value:lower():find(part:lower(), 1, true) ~= nil
    end
    return has(mail.from, query.from) and has(mail.subject, query.subject) and has(mail.text, query.body)
        and has(mail.subject .. " " .. mail.text, query.text) and has(mail.rfc_message_id, query.rfc_message_id)
        and (query.since == nil or mail.received_at >= query.since) and (query.before == nil or mail.received_at < query.before)
        and (query.unread == nil or mail.seen ~= query.unread)
end

function M.describe(_: types.DescribeRequest): (types.Description?, error?)
    local box, err = open()
    if not box then return nil, err end
    return {account = {address = "me@example.test", aliases = {}},
        capabilities = {labels = false, threads = "native", server_search = "limited", unsupported_query = {"has_attachments"},
            send = false, drafts = false, changes = true, aliases = false},
        limits = {max_message_bytes = 1048576, page_max = types.PAGE_MAX}}, nil
end

function M.list_folders(_: types.DescribeRequest): (types.FolderList?, error?)
    local box, err = open()
    if not box then return nil, err end
    return {folders = {
        {id = "in", name = "Inbox", path = "Inbox", role = "inbox", kind = "folder", selectable = true, total = #box.mails},
        {id = "out", name = "Sent", path = "Sent", role = "sent", kind = "folder", selectable = true, total = 0},
    }}, nil
end

function M.search(request: types.SearchRequest): (types.Page?, error?)
    local box, err = open()
    if not box then return nil, err end
    if box.broken then return ({messages = {}} :: any), nil end
    for field in pairs(request.query) do
        if UNSUPPORTED[field] then
            return nil, refuse(errors.INVALID, "unsupported_query", "This mailbox cannot search by " .. field, field)
        end
    end
    local rows: {types.Summary} = {}
    for _, mail in ipairs(box.mails) do
        if request.folder_id ~= "out" and matches(mail, request.query) then rows[#rows + 1] = summary(mail) end
    end
    table.sort(rows, function(a: types.Summary, b: types.Summary): boolean return a.received_at > b.received_at end)
    return page(rows, request.limit, request.cursor), nil
end

function M.get_messages(request: types.GetRequest): (types.MessageList?, error?)
    local box, err = open()
    if not box then return nil, err end
    local by_id: {[string]: Mail} = {}
    for _, mail in ipairs(box.mails) do by_id[mail.id] = mail end
    local messages: {types.Message} = {}
    local failures: {types.Failure} = {}
    for _, id in ipairs(request.ids) do
        local mail = by_id[id]
        if mail then
            local text = mail.text:sub(1, request.max_body_bytes)
            while #text > 0 and not utf8.len(text) do text = text:sub(1, #text - 1) end
            local message = summary(mail) :: types.Message
            message.reply_to, message.bcc, message.references = {}, {}, {mail.in_reply_to}
            message.text, message.truncated, message.attachments = text, #text < #mail.text, attachments(mail)
            messages[#messages + 1] = message
        else
            failures[#failures + 1] = {id = id, code = "not_found"}
        end
    end
    return {messages = messages, failures = failures}, nil
end

function M.get_thread(request: types.ThreadRequest): (types.Page?, error?)
    local box, err = open()
    if not box then return nil, err end
    local rows: {types.Summary} = {}
    for _, mail in ipairs(box.mails) do
        if mail.thread_id == request.thread_id then rows[#rows + 1] = summary(mail) end
    end
    table.sort(rows, function(a: types.Summary, b: types.Summary): boolean return a.received_at < b.received_at end)
    return page(rows, request.limit, request.cursor), nil
end

function M.get_attachment(request: types.AttachmentRequest): (types.AttachmentContent?, error?)
    local box, err = open()
    if not box then return nil, err end
    for _, mail in ipairs(box.mails) do
        local file = mail.attachment
        if file and mail.id == request.message_id and request.attachment_id == mail.id .. "/file" then
            if #file.content > request.max_bytes then
                return nil, refuse(errors.INVALID, "message_too_large", "The attachment is larger than the limit")
            end
            return {filename = file.filename, content_type = file.content_type, size = #file.content, content = file.content}, nil
        end
    end
    return nil, refuse(errors.NOT_FOUND, "not_found", "This attachment is no longer in the mailbox")
end

function M.changes(request: types.ChangesRequest): (types.ChangePage?, error?)
    local box, err = open()
    if not box then return nil, err end
    local generation, after = (request.cursor or ""):match("^(%d+):(%d+)$")
    local gap: types.Gap? = nil
    local from_date = request.cursor == nil
    if request.cursor and tonumber(generation) ~= box.generation then
        gap, from_date = {reason = "position_lost", since = request.since}, true
    end
    local position = from_date and 0 or math.tointeger(tonumber(after)) or 0
    local changes: {types.Change} = {}
    while position < #box.mails and #changes < request.limit do
        position = position + 1
        local mail = box.mails[position]
        if not from_date or (request.since and mail.received_at >= request.since) then
            changes[#changes + 1] = {id = mail.id, kind = "added", message = summary(mail)}
        end
    end
    return {changes = changes, next_cursor = tostring(box.generation) .. ":" .. tostring(position), has_more = position < #box.mails, gap = gap}, nil
end

return M
