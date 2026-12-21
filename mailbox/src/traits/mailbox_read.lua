-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local types = require("types")
local mailbox = require("mailbox")
local request = require("request")
local selection = require("selection")

type Args = {[string]: unknown}
type Result = {[string]: unknown}

local PAGE = 25
local READ_MAX = 10
local SEARCH_ACCOUNTS_MAX = 5
-- Text of one message and of one answer.
local TEXT_BYTES = 32768
local ANSWER_BYTES = 65536
local OUTSIDE = "outside"

-- The part of text from offset, cut between two characters.
local function window(text: string, offset: integer, size: integer): (string, integer?)
    local last = offset + size
    if last >= #text then return text:sub(offset + 1), nil end
    while last > offset and (string.byte(text, last + 1) or 0) >= 0x80 and (string.byte(text, last + 1) or 0) < 0xC0 do
        last = last - 1
    end
    return text:sub(offset + 1, last), last
end

-- The bytes each text may take. A text shorter than an even part leaves the rest to
-- the longer ones.
local function shares(lengths: {integer}): {integer}
    local order: {integer} = {}
    for index in ipairs(lengths) do order[index] = index end
    table.sort(order, function(a: integer, b: integer): boolean return lengths[a] < lengths[b] end)
    local out: {integer} = {}
    local room = ANSWER_BYTES
    for place, index in ipairs(order) do
        out[index] = math.min(lengths[index], TEXT_BYTES, room // (#order - place + 1))
        room = room - out[index]
    end
    return out
end

local function accounts(): (Result?, error?)
    local rows, has_more, err = mailbox.accounts(selection.selected())
    if not rows then return nil, err end
    return {accounts = rows, has_more = has_more}, nil
end

local function folders(args: Args): (Result?, error?)
    local account, err = selection.account(args.account)
    if not account then return nil, err end
    local answer, call_err = mailbox.folders(account)
    if not answer then return nil, call_err end
    return {folders = answer.folders}, nil
end

local function searched(args: Args): ({string}?, error?)
    if args.accounts == nil then
        local account, err = selection.account(args.account)
        if not account then return nil, err end
        return {account}, nil
    end
    if args.account ~= nil then return nil, request.invalid("Name account or accounts, one of them") end
    if type(args.accounts) ~= "table" or #args.accounts == 0 or #args.accounts > SEARCH_ACCOUNTS_MAX then
        return nil, request.invalid("accounts must list 1 to " .. tostring(SEARCH_ACCOUNTS_MAX) .. " mailboxes")
    end
    local named: {string} = {}
    for index, value in ipairs(args.accounts) do
        local account, err = selection.account(value)
        if not account then return nil, err end
        named[index] = account
    end
    return named, nil
end

local function search(args: Args): (Result?, error?)
    local named, err = searched(args)
    if not named then return nil, err end
    local query, query_err = request.query(args)
    if not query then return nil, query_err end
    local limit, limit_err = request.count(args.limit, PAGE, types.PAGE_MAX, "limit")
    if not limit then return nil, limit_err end
    local folder, folder_err = request.optional_id(args.folder_id, "folder_id")
    if folder_err then return nil, folder_err end
    local cursor, cursor_err = request.optional_id(args.cursor, "cursor")
    if cursor_err then return nil, cursor_err end
    if #named > 1 and (cursor or folder) then
        return nil, request.invalid("cursor and folder_id belong to one mailbox; name it with account")
    end
    local results: {Result} = {}
    for index, account in ipairs(named) do
        local page, search_err = mailbox.search(account, {query = query, folder_id = folder, limit = limit, cursor = cursor})
        if page then
            results[index] = {account = account, messages = page.messages, next_cursor = page.next_cursor, has_more = page.has_more}
        elseif #named == 1 then
            return nil, search_err
        else
            results[index] = {account = account, error = tostring(search_err)}
        end
    end
    return {results = results, source = OUTSIDE}, nil
end

local function read(args: Args): (Result?, error?)
    local account, err = selection.account(args.account)
    if not account then return nil, err end
    local ids, ids_err = request.ids(args.message_ids, READ_MAX)
    if not ids then return nil, ids_err end
    local offset = 0
    if args.text_offset ~= nil and args.text_offset ~= 0 then
        local given, offset_err = request.count(args.text_offset, 0, types.BODY_MAX - TEXT_BYTES, "text_offset")
        if not given then return nil, offset_err end
        if #ids > 1 then return nil, request.invalid("text_offset continues one message; name only that one") end
        offset = given
    end
    local answer, call_err = mailbox.messages(account, {ids = ids, detail = "body", max_body_bytes = offset + TEXT_BYTES + 4})
    if not answer then return nil, call_err end
    local lengths: {integer} = {}
    for index, message in ipairs(answer.messages) do lengths[index] = math.max(#message.text - offset, 0) end
    local sizes = shares(lengths)
    local messages: {Result} = {}
    for index, message in ipairs(answer.messages) do
        local shown: Result = {}
        for key, value in pairs(message :: Result) do shown[key] = value end
        local text, next_offset = window(message.text, offset, sizes[index])
        shown.text, shown.next_text_offset, shown.html = text, next_offset, nil
        shown.truncated = next_offset ~= nil or message.truncated
        messages[index] = shown
    end
    return {messages = messages, failures = answer.failures, source = OUTSIDE}, nil
end

local function thread(args: Args): (Result?, error?)
    local account, err = selection.account(args.account)
    if not account then return nil, err end
    local id, id_err = request.id(args.thread_id, "thread_id")
    if not id then return nil, id_err end
    local limit, limit_err = request.count(args.limit, PAGE, types.PAGE_MAX, "limit")
    if not limit then return nil, limit_err end
    local cursor, cursor_err = request.optional_id(args.cursor, "cursor")
    if cursor_err then return nil, cursor_err end
    local page, call_err = mailbox.thread(account, {thread_id = id, limit = limit, cursor = cursor})
    if not page then return nil, call_err end
    return {messages = page.messages, next_cursor = page.next_cursor, has_more = page.has_more, source = OUTSIDE}, nil
end

local ACTIONS: {[string]: (args: Args) -> (Result?, error?)} = {
    accounts = accounts, folders = folders, search = search, read = read, thread = thread,
}

local function run(args: Args): (Result?, error?)
    local action = ACTIONS[tostring(args.action)]
    if not action then return nil, request.invalid("action must be accounts, folders, search, read or thread") end
    return action(args)
end

return {run = run}
