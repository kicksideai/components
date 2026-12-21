-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a mailbox driver answers and what it is asked. Times are RFC3339 UTC, text
-- is UTF-8 and ids are opaque strings of the driver.
type Address = {address: string, name: string?}
type Capabilities = {
    labels: boolean, threads: "native" | "headers", server_search: "full" | "limited", unsupported_query: {string},
    send: boolean, drafts: boolean, changes: boolean, aliases: boolean,
}
type Limits = {max_message_bytes: integer, max_recipients: integer?, page_max: integer}
type Description = {account: Address & {aliases: {string}}, capabilities: Capabilities, missing_scopes: {string}?, limits: Limits}
type Folder = {id: string, name: string, path: string, role: string?, kind: "folder" | "label", selectable: boolean,
    total: integer?, unread: integer?}
type Summary = {
    id: string, thread_id: string?, rfc_message_id: string?, folder_ids: {string},
    from: Address?, to: {Address}, cc: {Address}, subject: string, received_at: string, size: integer?,
    seen: boolean, flagged: boolean, answered: boolean?, draft: boolean, labels: {string}, has_attachments: boolean?,
    snippet: string?, kind: "message" | "bounce" | "auto_reply" | "list", auth: "pass" | "fail" | "none" | "unknown",
}
-- A file has bytes, an item is another mail entry without a file, a link names its url.
type Attachment = {id: string, filename: string, content_type: string, size: integer?, inline: boolean, content_id: string?,
    kind: "file" | "item" | "link", url: string?}
type Bounce = {recipient: string, status: string, reason: string?, original_rfc_message_id: string?}
type Message = Summary & {
    reply_to: {Address}, bcc: {Address}, in_reply_to: string?, references: {string}, text: string, html: string?,
    truncated: boolean, attachments: {Attachment}, bounce: Bounce?,
}
-- The fields of a query are joined with AND.
type Query = {
    text: string?, from: string?, to: string?, subject: string?, body: string?, since: string?, before: string?,
    unread: boolean?, flagged: boolean?, has_attachments: boolean?, label: string?, rfc_message_id: string?,
}
type Failure = {id: string, code: string}
type Change = {id: string, kind: "added" | "updated" | "removed", message: Summary?}
type Gap = {reason: string, since: string?}

type DescribeRequest = {deadline: string?}
type SearchRequest = {query: Query, folder_id: string?, limit: integer, cursor: string?, deadline: string?}
type GetRequest = {ids: {string}, detail: "summary" | "body", max_body_bytes: integer, deadline: string?}
type ThreadRequest = {thread_id: string, limit: integer, cursor: string?, deadline: string?}
type AttachmentRequest = {message_id: string, attachment_id: string, max_bytes: integer, deadline: string?}
type ChangesRequest = {folder_id: string, cursor: string?, since: string?, limit: integer, deadline: string?}

type FolderList = {folders: {Folder}}
type Page = {messages: {Summary}, next_cursor: string?, has_more: boolean, total: integer?}
type MessageList = {messages: {Message}, failures: {Failure}}
type AttachmentContent = {filename: string, content_type: string, size: integer, content: string}
type ChangePage = {changes: {Change}, next_cursor: string, has_more: boolean, gap: Gap?}

type Driver = {
    describe: (Driver, DescribeRequest) -> (Description?, error?),
    list_folders: (Driver, DescribeRequest) -> (FolderList?, error?),
    search: (Driver, SearchRequest) -> (Page?, error?),
    get_messages: (Driver, GetRequest) -> (MessageList?, error?),
    get_thread: (Driver, ThreadRequest) -> (Page?, error?),
    get_attachment: (Driver, AttachmentRequest) -> (AttachmentContent?, error?),
    changes: (Driver, ChangesRequest) -> (ChangePage?, error?),
}
-- An account with a problem is listed and cannot be used.
type Account = {account: string, name: string, provider: string, state: string?, problem: string?}

return {
    DRIVER = "kickside.mailbox:driver",
    QUERY_FIELDS = {"text", "from", "to", "subject", "body", "since", "before", "unread", "flagged", "has_attachments",
        "label", "rfc_message_id"},
    -- The codes a driver puts into details.code of an error.
    CODES = {"unsupported_query", "not_found", "cursor_expired", "needs_reauth", "scope_missing", "recipient_rejected",
        "message_too_large", "rate_limited", "unavailable", "send_uncertain", "denied_by_provider", "not_downloadable"},
    PAGE_MAX = 100,
    IDS_MAX = 50,
    BODY_MAX = 1048576,
    ATTACHMENT_MAX = 26214400,
}
