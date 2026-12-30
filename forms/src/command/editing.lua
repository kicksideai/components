-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a person who works on a form can do with it.
local uuid = require("uuid")
local time = require("time")
local logger = require("logger"):named("kickside.forms")
local access = require("access")
local activity = require("activity")
local database = require("database")
local definitions = require("definitions")
local failure = require("failure")
local forms = require("forms")
local invitations = require("invitations")
local release = require("release")
local responses = require("responses")
local schema = require("schema")
local types = require("types")
local M = {}

local function position(value: unknown, what: string): (integer?, error?)
    if value == nil then return 0 end
    if type(value) ~= "number" or value < 0 or value % 1 ~= 0 then return nil, failure.invalid("Invalid " .. what .. " position.") end
    return math.floor(value)
end

local function now(): integer
    return time.now():unix()
end

local function stale(): error
    return failure.conflict("Another editor saved this form. Your draft is still here.", "version_mismatch")
end

local function list(b: types.Command): (unknown?, error?)
    local search = b.search or ""
    if type(search) ~= "string" then return nil, failure.invalid("Invalid catalog search.") end
    local offset, offset_err = position(b.offset, "catalog")
    if offset_err or not offset then return nil, offset_err end
    local listed, err, more = access.list(search, offset)
    if err or not listed then return nil, err end
    return database.transaction(function(tx, config): (unknown?, error?)
        local ids = {}
        for i, item in ipairs(listed) do ids[i] = item.id end
        local found, read_err = forms.summaries(tx, ids)
        if read_err or not found then return nil, read_err end
        local rows = {}
        for i, item in ipairs(listed) do
            local form = found[item.id] or {version = 0, live = 0, responses = 0, changed = 0}
            rows[i] = {id = item.id, title = item.title, access = item.access, version = form.version, live = form.live,
                responses = form.responses, changed = form.changed}
        end
        return {origin = config.origin or "disabled", forms = rows, more = more}
    end)
end

-- admit registers a new form as a component of its author, or checks the right to change an
-- existing one. It tells whether it registered the form, which then carries its title already.
local function admit(id: string, known: boolean, version: integer, title: string): (boolean?, error?)
    if known or version > 0 then
        local _, denied = access.require(id, access.ACCESS.WRITE)
        if not denied then return false end
        local unknown = errors.is(denied, errors.NOT_FOUND) or errors.is(denied, errors.PERMISSION_DENIED)
        if version > 0 or not unknown then return nil, denied end
    end
    local err = access.register(id, title)
    if err then return nil, err end
    return true
end

local function save(b: types.Command): (unknown?, error?)
    local problem = schema.check(b.definition)
    if problem then return nil, failure.invalid(problem, "invalid_definition") end
    local definition = b.definition :: types.Definition
    local version = b.version or 0
    if type(version) ~= "number" or version < 0 or version % 1 ~= 0 then return nil, failure.invalid("Invalid version.") end
    if b.id ~= nil and (type(b.id) ~= "string" or not uuid.validate(b.id)) then return nil, failure.invalid("Select a form.") end
    local id, known = (b.id or uuid.v4()) :: string, b.id ~= nil
    local publishing = b.action == "publish"
    if publishing and (definition.audience or "internal") ~= "internal" then
        local config, config_err = database.config()
        if config_err or not config then return nil, config_err end
        if not config.origin then return nil, failure.conflict("Configure Forms Public before publishing external forms.", "public_disabled") end
    end
    local registered, refused = admit(id, known, math.floor(version), definition.title)
    if refused then return nil, refused end
    local saved, err = database.transaction(function(tx): (unknown?, error?)
        local at, draft = now(), forms.encode(definition)
        local saved, err
        if version == 0 then saved, err = forms.create(tx, id, draft, at)
        else saved, err = forms.edit(tx, id, math.floor(version), draft, at) end
        if err then return nil, err end
        if not saved then return nil, stale() end
        local current = math.floor(version) + 1
        if publishing then
            local publish_err = forms.publish(tx, id, current, draft, at) or invitations.clear(tx, id)
            if publish_err then return nil, publish_err end
        end
        return {id = id, version = current}
    end)
    if err then return nil, err end
    if not registered then
        local title_err = access.rename(id, definition.title)
        if title_err then logger:error("Form title was not updated", {form_id = id, error = tostring(title_err)}) end
    end
    return saved
end

local function get(b: types.Command, held: integer): (unknown?, error?)
    local revisions_offset, revisions_err = position(b.revisionsOffset, "history")
    if revisions_err or not revisions_offset then return nil, revisions_err end
    local invites_offset, invites_err = position(b.invitesOffset, "invitation")
    if invites_err or not invites_offset then return nil, invites_err end
    return database.transaction(function(tx): (unknown?, error?)
        local form, err = forms.get(tx, b.id :: string)
        if err or not form then return nil, err end
        local definition, draft_err = database.decode(form.draft, "draft")
        if draft_err then return nil, draft_err end
        local revisions, history_err, older = forms.history(tx, form.id, revisions_offset)
        if history_err then return nil, history_err end
        local invited, invited_err, more = invitations.list(tx, form.id, invites_offset)
        if invited_err then return nil, invited_err end
        local audience = "internal"
        if form.live > 0 then
            local live, live_err = forms.revision(tx, form.id, form.live)
            if live_err or not live then return nil, live_err end
            audience = live.audience or "internal"
        end
        return {id = form.id, version = form.version, live = form.live, audience = audience, seq = form.seq, access = held,
            definition = definition, revisions = revisions, invitations = invited, older = older, more = more}
    end)
end

local function status(b: types.Command): (unknown?, error?)
    return database.transaction(function(tx): (unknown?, error?)
        local form, err = forms.get(tx, b.id :: string)
        if err or not form then return nil, err end
        return {seq = form.seq, version = form.version, live = form.live, responses = form.responses}
    end)
end

local function read(b: types.Command): (unknown?, error?)
    local after, after_err = position(b.after, "response")
    if after_err or not after then return nil, after_err end
    return database.transaction(function(tx): (unknown?, error?)
        local form, err = forms.get(tx, b.id :: string)
        if err or not form then return nil, err end
        local counts, counts_err = activity.read(tx, form.id, form.live)
        if counts_err then return nil, counts_err end
        local page, page_err = responses.page(tx, form.id, after)
        if page_err or not page then return nil, page_err end
        return {responses = page.responses, labels = page.labels, more = page.more, count = form.responses, counts = counts, live = form.live}
    end)
end

local function erase(b: types.Command): (unknown?, error?)
    if type(b.receipt) ~= "string" then return nil, failure.invalid("Select a response.") end
    local freed, err = database.transaction(function(tx): (unknown?, error?)
        local form, read_err = forms.lock(tx, b.id :: string)
        if read_err or not form then return nil, read_err end
        local files, remove_err = responses.remove(tx, form.id, b.receipt :: string, now())
        if remove_err then return nil, remove_err end
        if not files then return nil, failure.absent("Response unavailable.") end
        return files
    end)
    if err then return nil, err end
    release.now(freed :: {release.File})
    return {ok = true}
end

local function withdraw(b: types.Command): (unknown?, error?)
    if type(b.version) ~= "number" then return nil, failure.invalid("Invalid version.") end
    local version = math.floor(b.version :: number)
    return database.transaction(function(tx): (unknown?, error?)
        local done, err = forms.withdraw(tx, b.id :: string, version)
        if err then return nil, err end
        if not done then return nil, failure.conflict("Refresh this form first.", "version_mismatch") end
        local clear_err = invitations.clear(tx, b.id :: string)
        if clear_err then return nil, clear_err end
        return {id = b.id, version = version + 1}
    end)
end

local function delete(b: types.Command): (unknown?, error?)
    local err = access.delete(b.id :: string)
    if err then return nil, err end
    return {ok = true}
end

local function invite(b: types.Command): (unknown?, error?)
    return database.transaction(function(tx, config): (unknown?, error?)
        if not config.origin then return nil, failure.conflict("Configure Forms Public before issuing invitations.", "public_disabled") end
        local form, err = forms.lock(tx, b.id :: string)
        if err or not form then return nil, err end
        local live
        if form.live > 0 then
            local live_err
            live, live_err = forms.revision(tx, form.id, form.live)
            if live_err then return nil, live_err end
        end
        if not live or live.audience ~= "invite" then return nil, failure.conflict("Publish with invitation access first.", "audience_mismatch") end
        local token, issue_err = invitations.issue(tx, form.id, now())
        if issue_err or not token then return nil, issue_err end
        return {url = config.origin .. "/f/" .. form.id .. "#invite=" .. token}
    end)
end

local function revoke(b: types.Command): (unknown?, error?)
    if type(b.invitation) ~= "string" then return nil, failure.invalid("Select an invitation.") end
    return database.transaction(function(tx): (unknown?, error?)
        local _, err = invitations.remove(tx, b.id :: string, b.invitation :: string)
        if err then return nil, err end
        return {ok = true}
    end)
end

-- stored reads one published revision by its exact number.
function M.stored(ref: types.Reference): (unknown?, error?)
    if type(ref.revision) ~= "string" or not ref.revision:match("^[1-9]%d*$") then
        return nil, failure.invalid("Name the revision by its number.", "invalid_revision")
    end
    local _, denied = access.require(ref.id, access.ACCESS.READ)
    if denied then return nil, denied end
    return database.transaction(function(tx): (unknown?, error?)
        local definition, err = forms.revision(tx, ref.id, tonumber(ref.revision) :: integer)
        if err or not definition then return nil, err end
        return {id = ref.id, revision = ref.revision, definition = definition}
    end)
end

type Run = (types.Command, integer) -> (unknown?, error?)
type Action = {right: integer?, run: Run, changes: boolean?}
local ACTIONS = {
    list = {run = list},
    resolve = {run = function(b): (unknown?, error?) return definitions.resolve(b.ref) end},
    save = {run = save, changes = true},
    publish = {run = save, changes = true},
    get = {right = access.ACCESS.READ, run = get},
    status = {right = access.ACCESS.READ, run = status},
    responses = {right = access.ACCESS.READ, run = read},
    erase = {right = access.ACCESS.WRITE, run = erase, changes = true},
    delete = {right = access.ACCESS.DELETE, run = delete, changes = true},
    withdraw = {right = access.ACCESS.WRITE, run = withdraw, changes = true},
    invite = {right = access.ACCESS.WRITE, run = invite, changes = true},
    revoke = {right = access.ACCESS.WRITE, run = revoke, changes = true},
}

-- run answers with the result, and with whether open views of the form are outdated.
function M.run(b: types.Command): (unknown?, error?, boolean?)
    local action = (ACTIONS :: {[string]: Action})[tostring(b.action)]
    if not action then return nil, failure.invalid("Unknown operation.") end
    local held = 0
    if action.right then
        local level, denied = access.require(b.id, action.right :: integer)
        if denied then return nil, denied end
        held = level :: integer
    end
    local result, err = action.run(b, held)
    return result, err, action.changes and not err
end

return M
