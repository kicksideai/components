-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Checks the answers of a driver before anybody relies on them.
local types = require("types")

local M = {}

type Check = (unknown) -> string?

local KINDS = {message = true, bounce = true, auto_reply = true, list = true}
local VERDICTS = {pass = true, fail = true, none = true, unknown = true}
local ATTACHMENTS = {file = true, item = true, link = true}
local CHANGES = {added = true, updated = true, removed = true}
local ROLES = {inbox = true, sent = true, drafts = true, trash = true, junk = true, archive = true, all = true}

local function fields(value: {[string]: unknown}, kind: string, names: {string}): string?
    for _, name in ipairs(names) do
        if type(value[name]) ~= kind then return name .. " is not a " .. kind end
    end
    return nil
end

local function each(value: unknown, name: string, check: Check): string?
    if type(value) ~= "table" then return name .. " is not a list" end
    for index, item in ipairs(value) do
        local problem = "is not a record"
        if type(item) == "table" then
            local found = check(item)
            if not found then problem = "" else problem = found end
        end
        if problem ~= "" then return name .. "[" .. tostring(index) .. "]: " .. problem end
    end
    return nil
end

local function summary(value: {[string]: unknown}): string?
    if value.id == "" then return "id is empty" end
    if not KINDS[tostring(value.kind)] then return "kind is unknown" end
    if not VERDICTS[tostring(value.auth)] then return "auth is unknown" end
    return fields(value, "string", {"id", "subject", "received_at"})
        or fields(value, "boolean", {"seen", "flagged", "draft"})
        or fields(value, "table", {"folder_ids", "to", "cc", "labels"})
end

local function attachment(value: {[string]: unknown}): string?
    if not ATTACHMENTS[tostring(value.kind)] then return "kind is unknown" end
    if value.kind == "link" and type(value.url) ~= "string" then return "a link has no url" end
    return fields(value, "string", {"id", "filename", "content_type"}) or fields(value, "boolean", {"inline"})
end

local function message(value: {[string]: unknown}): string?
    return summary(value) or fields(value, "string", {"text"}) or fields(value, "boolean", {"truncated"})
        or fields(value, "table", {"reply_to", "bcc", "references"}) or each(value.attachments, "attachments", attachment)
end

local function more(value: {[string]: unknown}): string?
    if type(value.has_more) ~= "boolean" then return "has_more is not a boolean" end
    if value.has_more and type(value.next_cursor) ~= "string" then return "has_more comes without next_cursor" end
    return nil
end

local CHECKS: {[string]: (value: {[string]: unknown}) -> string?} = {
    describe = function(value): string?
        local account, limits = value.account, value.limits
        if type(account) ~= "table" or type(limits) ~= "table" or type(value.capabilities) ~= "table" then
            return "account, limits and capabilities are required"
        end
        return fields(account, "string", {"address"}) or fields(limits, "number", {"max_message_bytes", "page_max"})
            or fields(value.capabilities, "boolean", {"labels", "send", "drafts", "changes", "aliases"})
            or fields(value.capabilities, "table", {"unsupported_query"})
    end,
    list_folders = function(value): string?
        return each(value.folders, "folders", function(item): string?
            local folder = item :: {[string]: unknown}
            if folder.role ~= nil and not ROLES[tostring(folder.role)] then return "role is unknown" end
            if folder.kind ~= "folder" and folder.kind ~= "label" then return "kind is unknown" end
            return fields(folder, "string", {"id", "name", "path"}) or fields(folder, "boolean", {"selectable"})
        end)
    end,
    search = function(value): string? return more(value) or each(value.messages, "messages", summary) end,
    get_thread = function(value): string? return more(value) or each(value.messages, "messages", summary) end,
    get_messages = function(value): string?
        return each(value.messages, "messages", message) or each(value.failures, "failures", function(item): string?
            return fields(item :: {[string]: unknown}, "string", {"id", "code"})
        end)
    end,
    get_attachment = function(value): string?
        if type(value.content) == "string" and value.size ~= #value.content then return "size differs from the content" end
        return fields(value, "string", {"filename", "content_type", "content"})
    end,
    changes = function(value): string?
        if type(value.next_cursor) ~= "string" then return "next_cursor is required" end
        if value.gap ~= nil and type(value.gap) ~= "table" then return "gap is not a record" end
        return more(value) or each(value.changes, "changes", function(item): string?
            local change = item :: {[string]: unknown}
            if not CHANGES[tostring(change.kind)] then return "kind is unknown" end
            if change.kind == "added" and type(change.message) ~= "table" then return "an added message is missing" end
            return fields(change, "string", {"id"})
        end)
    end,
}

-- The reason why value does not answer method, or nil when it does.
function M.problem(method: string, value: unknown): string?
    if type(value) ~= "table" then return "the answer is not a record" end
    local check = CHECKS[method]
    if not check then return "the method is unknown" end
    return check(value)
end

return M
