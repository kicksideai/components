-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- People with real member rights and the example mailboxes they own.
local contract = require("contract")
local funcs = require("funcs")
local store = require("store")
local actors = require("actors")
local suite = require("suite")

local M = {}

local READ = 1

type Person = {actor: any, scope: any, id: string}

function M.person(): Person
    local actor = actors.member()
    return {actor = actor, scope = actors.scope(actor), id = actor:id()}
end

local function service(person: Person): any
    local definition = assert(contract.get("kickside.component:component_service"))
    return assert(definition:with_actor(person.actor):with_scope(person.scope):open())
end

local function save(account: string, box: any)
    local mails = assert(store.get("app.example:mails"))
    assert(mails:set(account, box))
    mails:release()
end

local function load(account: string): any
    local mails = assert(store.get("app.example:mails"))
    local box = assert(mails:get(account))
    mails:release()
    return box
end

local function append(box: any, sample: any)
    local thread = "t-" .. sample.rfc_message_id
    for _, mail in ipairs(box.mails) do
        if mail.rfc_message_id == sample.in_reply_to then thread = mail.thread_id end
    end
    local mail = {id = "m" .. tostring(#box.mails + 1), thread_id = thread}
    for key, value in pairs(sample) do mail[key] = value end
    box.mails[#box.mails + 1] = mail
end

-- Registers a connection of provider for its owner.
function M.connection(owner: Person, name: string, provider: string?): string
    local created = service(owner):register({impl_id = "app.example:connection", private_context = {},
        meta = {class = "connection", provider = provider or "example", title = name, connection_state = "connected"}})
    assert(created.success, tostring(created.error))
    return created.component_id
end

-- A connection whose mailbox holds the sample mails.
function M.mailbox(owner: Person, name: string, provider: string?): string
    local id = M.connection(owner, name, provider)
    local box = {generation = 1, mails = {}}
    for _, sample in ipairs(suite.samples()) do append(box, sample) end
    save(id, box)
    return id
end

function M.deliver(account: string, sample: any)
    local box = load(account)
    append(box, sample)
    save(account, box)
end

function M.change(account: string, fields: any)
    local box = load(account)
    for key, value in pairs(fields) do box[key] = value end
    save(account, box)
end

function M.share(owner: Person, account: string, person: Person, mask: integer?)
    local granted = service(owner):grant_subtree({root_component_id = account, access_mask = mask or READ,
        subject = {subject_id = person.id, subject_type = "user"}})
    assert(granted.success, tostring(granted.error))
end

function M.withdraw(owner: Person, account: string, person: Person)
    local revoked = service(owner):revoke_subtree({root_component_id = account,
        subject = {subject_id = person.id, subject_type = "user"}})
    assert(revoked.success, tostring(revoked.error))
end

-- Calls a tool as person. selected is the mailbox chosen on the capability.
function M.tool(person: Person, name: string, args: any, selected: string?): (any, any)
    local caller = funcs.new():with_actor(person.actor):with_scope(person.scope)
    if selected then caller = caller:with_context({connection_id = selected}) end
    return caller:call("kickside.mailbox.traits:" .. name, args)
end

-- Calls the driver itself as person.
function M.driver(person: Person, account: string, method: string, input: any): (any, any)
    local driver = assert(assert(contract.get("kickside.mailbox:driver")):with_actor(person.actor):with_scope(person.scope)
        :with_context({component_id = account}):open("app.example:driver"))
    return driver[method](driver, input)
end

return M
