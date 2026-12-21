-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local types = require("types")
local mailbox = require("mailbox")
local request = require("request")
local security = require("security")
local selection = require("selection")
local uploads = require("uploads")

local NAME_MAX = 200

-- The last path element of a sender's file name, without control characters.
local function file_name(value: string): string
    local name = value:gsub("[%c]", ""):gsub("^.*[/\\]", ""):gsub("^%.+", "")
    if #name > NAME_MAX then name = name:sub(#name - NAME_MAX + 1):gsub("^[\128-\191]+", "") end
    return name ~= "" and name or "attachment"
end

local function run(args: {[string]: unknown}): ({upload_id: string, filename: string, content_type: string, size: integer}?, error?)
    local account, err = selection.account(args.account)
    if not account then return nil, err end
    local message, message_err = request.id(args.message_id, "message_id")
    if not message then return nil, message_err end
    local attachment, attachment_err = request.id(args.attachment_id, "attachment_id")
    if not attachment then return nil, attachment_err end
    local actor = security.actor()
    if not actor then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "A person is required to save an attachment", retryable = false})
    end
    local file, read_err = mailbox.attachment(account, {message_id = message, attachment_id = attachment, max_bytes = types.ATTACHMENT_MAX})
    if not file then return nil, read_err end
    local name = file_name(file.filename)
    local upload, upload_err = uploads.store_file(actor:id(), file.content, name, #file.content, file.content_type, nil,
        {source = "mailbox", connection_id = account, message_id = message})
    if not upload then return nil, upload_err end
    return {upload_id = tostring(upload.uuid), filename = name, content_type = tostring(upload.mime_type), size = #file.content}, nil
end

return {run = run}
