-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The mailboxes a person can reach. Every call checks the person's access to the
-- connection and runs the driver as that person.
local types = require("types")
local component = require("component")
local contract = require("contract")
local security = require("security")
local time = require("time")
local drivers = require("drivers")
local reply = require("reply")

local M = {}

local CLASS = "connection"
local CALL_TIMEOUT = "60s"
local ACCOUNTS_PER_PROVIDER = 100

local function text(value: unknown): string?
    return type(value) == "string" and value ~= "" and value or nil
end

-- The mailboxes the caller can read, by name, and whether a provider has more
-- of them. only keeps one mailbox.
function M.accounts(only: string?): ({types.Account}?, boolean, error?)
    local by_provider, err = drivers.all()
    if not by_provider then return nil, false, err end
    local has_more = false
    local accounts: {types.Account} = {}
    for provider, bindings in pairs(by_provider) do
        local rows, query_err = component.query({meta = {class = CLASS, provider = provider}, access_mask = component.ACCESS.READ,
            component_ids = only and {only} or nil, include = {meta = true}, limit = ACCOUNTS_PER_PROVIDER + 1})
        if not rows then return nil, false, query_err end
        has_more = has_more or #rows > ACCOUNTS_PER_PROVIDER
        for index = 1, math.min(#rows, ACCOUNTS_PER_PROVIDER) do
            local row = rows[index]
            local meta = row.meta or {}
            accounts[#accounts + 1] = {account = row.component_id, provider = provider,
                name = text(meta.title) or text(meta.name) or provider, state = text(meta.connection_state),
                problem = #bindings > 1 and drivers.CONFLICT or nil}
        end
    end
    table.sort(accounts, function(a: types.Account, b: types.Account): boolean
        if a.name ~= b.name then return a.name < b.name end
        return a.account < b.account
    end)
    return accounts, has_more, nil
end

local function no_mailbox(): error
    return errors.new({kind = errors.NOT_FOUND, message = "This connection has no mailbox", retryable = false,
        details = {code = "no_mailbox"}})
end

local function open(account: string, deadline: string): (types.Driver?, string?, error?)
    local _, access_err = component.validate_access(account, component.ACCESS.READ)
    if access_err then return nil, nil, access_err end
    local rows, query_err = component.query({component_ids = {account}, include = {meta = true}, limit = 1})
    if not rows then return nil, nil, query_err end
    local provider = rows[1] and rows[1].meta and text(rows[1].meta.provider)
    if not provider then return nil, nil, no_mailbox() end
    local by_provider, drivers_err = drivers.all()
    if not by_provider then return nil, nil, drivers_err end
    if not by_provider[provider] then return nil, nil, no_mailbox() end
    local binding, conflict = drivers.only(provider, by_provider[provider])
    if not binding then return nil, nil, conflict end
    local definition, definition_err = contract.get(types.DRIVER)
    if not definition then return nil, nil, definition_err end
    local driver, open_err = definition:with_actor(security.actor()):with_scope(security.scope())
        :with_context({component_id = account, deadline = deadline}):open(binding)
    if not driver then return nil, nil, open_err end
    return driver :: types.Driver, binding, nil
end

local function call<T>(account: string, method: string, input: {deadline: string?}): (T?, error?)
    local deadline = input.deadline or time.now():utc():add(CALL_TIMEOUT):format(time.RFC3339)
    input.deadline = deadline
    local driver, binding, err = open(account, deadline)
    if not driver then return nil, err end
    local answer: unknown, call_err: error? = (driver :: any)[method](driver, input)
    if call_err then return nil, call_err end
    local problem = reply.problem(method, answer)
    if problem then
        return nil, errors.new({kind = errors.INTERNAL, retryable = false, details = {code = "driver_answer"},
            message = "The mailbox driver " .. tostring(binding) .. " gave an answer to " .. method .. " that cannot be used: " .. problem})
    end
    return answer :: T, nil
end

function M.describe(account: string): (types.Description?, error?)
    return call(account, "describe", {})
end

function M.folders(account: string): (types.FolderList?, error?)
    return call(account, "list_folders", {})
end

function M.search(account: string, request: types.SearchRequest): (types.Page?, error?)
    return call(account, "search", request)
end

function M.messages(account: string, request: types.GetRequest): (types.MessageList?, error?)
    return call(account, "get_messages", request)
end

function M.thread(account: string, request: types.ThreadRequest): (types.Page?, error?)
    return call(account, "get_thread", request)
end

function M.attachment(account: string, request: types.AttachmentRequest): (types.AttachmentContent?, error?)
    return call(account, "get_attachment", request)
end

function M.changes(account: string, request: types.ChangesRequest): (types.ChangePage?, error?)
    return call(account, "changes", request)
end

return M
