-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a person who works on a form can do with it.
local uuid = require("uuid")
local time = require("time")
local access = require("access")
local activity = require("activity")
local database = require("database")
local definitions = require("definitions")
local failure = require("failure")
local forms = require("forms")
local invitations = require("invitations")
local persisted_json = require("persisted_json")
local release = require("release")
local responses = require("responses")
local schema = require("schema")
local types = require("types")
local M = {}

local function position(value: unknown, what: string): (integer?, error?)
    if value == nil then return 0 end
    local at = schema.count(value)
    if not at then return nil, failure.invalid("Invalid " .. what .. ".") end
    return at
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
    local offset, offset_err = position(b.offset, "catalog position")
    if offset_err or not offset then return nil, offset_err end
    local listed, err, more = access.list(search, offset)
    if err or not listed then return nil, err end
    local config, config_err = database.config()
    if config_err or not config then return nil, config_err end
    return {origin = config.origin or "disabled", forms = listed, more = more}
end

-- admit registers a new form as a component of its author, or checks the right to change an
-- existing one.
local function admit(id: string, known: boolean, version: integer, title: string): error?
    if known or version > 0 then
        local _, denied = access.require(id, access.ACCESS.WRITE)
        if not denied then return nil end
        local unknown = errors.is(denied, errors.NOT_FOUND) or errors.is(denied, errors.PERMISSION_DENIED)
        if version > 0 or not unknown then return denied end
    end
    return access.register(id, title)
end

local function save(b: types.Command): (unknown?, error?)
    local problem = schema.check(b.definition)
    if problem then return nil, failure.invalid(problem, "invalid_definition") end
    local definition = b.definition :: types.Definition
    local version, version_err = position(b.version, "version")
    if version_err or not version then return nil, version_err end
    if b.id ~= nil and (type(b.id) ~= "string" or not uuid.validate(b.id)) then return nil, failure.invalid("Select a form.") end
    local id, known = (b.id or uuid.v4()) :: string, b.id ~= nil
    local publishing = b.action == "publish"
    if publishing and (definition.audience or "internal") ~= "internal" then
        local config, config_err = database.config()
        if config_err or not config then return nil, config_err end
        if not config.origin then return nil, failure.conflict("Configure Forms Public before publishing external forms.", "public_disabled") end
    end
    local refused = admit(id, known, version, definition.title)
    if refused then return nil, refused end
    local draft, encode_err = forms.encode(definition)
    if encode_err or not draft then return nil, encode_err end
    return database.changing(id, function(tx): (unknown?, error?)
        local at, current = now(), version + 1
        local saved, err
        if version == 0 then saved, err = forms.create(tx, id, definition.title, draft, at)
        else saved, err = forms.edit(tx, id, version, definition.title, draft, at) end
        if err then return nil, err end
        if not saved then
            local form, read_err = forms.get(tx, id)
            if read_err or not form then return nil, read_err end
            if form.version ~= current or form.draft ~= draft or (publishing and form.live ~= current) then return nil, stale() end
            return {id = id, version = current}
        end
        if publishing then
            local publish_err = forms.publish(tx, id, current, draft, at)
            if publish_err then return nil, publish_err end
        end
        return {id = id, version = current}
    end)
end

local function get(b: types.Command, held: integer): (unknown?, error?)
    local revisions_offset, revisions_err = position(b.revisionsOffset, "history position")
    if revisions_err or not revisions_offset then return nil, revisions_err end
    local invites_offset, invites_err = position(b.invitesOffset, "invitation position")
    if invites_err or not invites_offset then return nil, invites_err end
    return database.transaction(function(tx): (unknown?, error?)
        local form, err = forms.get(tx, b.id :: string)
        if err or not form then return nil, err end
        local definition, draft_err = persisted_json.decode_table(form.draft, "form draft")
        if draft_err then return nil, draft_err end
        local revisions, history_err, older = forms.history(tx, form.id, revisions_offset)
        if history_err then return nil, history_err end
        local invited, invited_err, more = invitations.list(tx, form.id, invites_offset)
        if invited_err then return nil, invited_err end
        local audience, frame = "internal", nil :: string?
        if form.live > 0 then
            local live, live_err = forms.revision(tx, form.id, form.live)
            if live_err or not live then return nil, live_err end
            audience, frame = live.audience or "internal", live.frame
        end
        return {id = form.id, version = form.version, live = form.live, audience = audience, frame = frame, access = held,
            definition = definition, revisions = revisions, invitations = invited, older = older, more = more}
    end)
end

local function read(b: types.Command): (unknown?, error?)
    local after, after_err = position(b.after, "response position")
    if after_err or not after then return nil, after_err end
    return database.transaction(function(tx): (unknown?, error?)
        local form, err = forms.get(tx, b.id :: string)
        if err or not form then return nil, err end
        local counts, counts_err = activity.read(tx, form.id, form.live)
        if counts_err then return nil, counts_err end
        local page, page_err = responses.page(tx, form.id, after)
        if page_err or not page then return nil, page_err end
        local shown = tostring(form.live)
        if form.live > 0 and not page.sections[shown] then
            local live, live_err = forms.revision(tx, form.id, form.live)
            if live_err or not live then return nil, live_err end
            page.sections[shown] = live.sections
        end
        return {responses = page.responses, sections = page.sections, more = page.more, count = form.responses, counts = counts, live = form.live}
    end)
end

local function erase(b: types.Command): (unknown?, error?)
    if type(b.receipt) ~= "string" then return nil, failure.invalid("Select a response.") end
    local freed, err = database.changing(b.id :: string, function(tx): (unknown?, error?)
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
    local version, version_err = position(b.version, "version")
    if version_err or not version then return nil, version_err end
    return database.changing(b.id :: string, function(tx): (unknown?, error?)
        local done, err = forms.withdraw(tx, b.id :: string, version)
        if err then return nil, err end
        if not done then return nil, failure.conflict("Refresh this form first.", "version_mismatch") end
        local clear_err = invitations.clear(tx, b.id :: string)
        if clear_err then return nil, clear_err end
        return {id = b.id, version = version + 1}
    end)
end

local function delete(b: types.Command): (unknown?, error?)
    local job, err = access.delete(b.id :: string)
    if err then return nil, err end
    return {ok = true, job_id = job}
end

local function invite(b: types.Command): (unknown?, error?)
    return database.changing(b.id :: string, function(tx, config): (unknown?, error?)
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
    return database.changing(b.id :: string, function(tx): (unknown?, error?)
        local _, err = invitations.remove(tx, b.id :: string, b.invitation :: string)
        if err then return nil, err end
        return {ok = true}
    end)
end

-- stored reads one published revision by its exact number.
function M.stored(ref: types.Reference): (unknown?, error?)
    local revision = schema.revision(ref.revision)
    if not revision then
        return nil, failure.invalid("Name the revision by its number.", "invalid_revision")
    end
    local _, denied = access.require(ref.id, access.ACCESS.READ)
    if denied then return nil, denied end
    return database.transaction(function(tx): (unknown?, error?)
        local definition, err = forms.revision(tx, ref.id, revision)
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
    responses = {right = access.ACCESS.READ, run = read},
    erase = {right = access.ACCESS.WRITE, run = erase, changes = true},
    delete = {right = access.ACCESS.DELETE, run = delete},
    withdraw = {right = access.ACCESS.WRITE, run = withdraw, changes = true},
    invite = {right = access.ACCESS.WRITE, run = invite},
    revoke = {right = access.ACCESS.WRITE, run = revoke},
}

-- run answers with the result, and with the form whose summary changed.
function M.run(b: types.Command): (unknown?, error?, string?)
    local action = (ACTIONS :: {[string]: Action})[tostring(b.action)]
    if not action then return nil, failure.invalid("Unknown operation.") end
    local held = 0
    if action.right then
        local level, denied = access.require(b.id, action.right :: integer)
        if denied then return nil, denied end
        held = level :: integer
    end
    local result, err = action.run(b, held)
    if err or not action.changes then return result, err end
    return result, nil, tostring((result :: {id: string?}).id or b.id)
end

return M
