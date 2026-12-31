-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a respondent can do: read a form, attach files and submit answers.
local funcs = require("funcs")
local logger = require("logger"):named("kickside.forms")
local time = require("time")
local uuid = require("uuid")
local activity = require("activity")
local canonical_json = require("canonical_json")
local database = require("database")
local expiry = require("expiry")
local failure = require("failure")
local files = require("files")
local forms = require("forms")
local invitations = require("invitations")
local responses = require("responses")
local schema = require("schema")
local types = require("types")
local M = {}
type Opened = {
    form: types.FormRow, definition: types.Definition, revision: integer, actor: string,
    invite: string?, used: boolean?, wakes: boolean?,
}

local function reopen(): error
    return failure.conflict("Reopen this form to get its current revision.", "revision_mismatch")
end

-- pinned finds the revision an answer refers to. A signed-in request keeps the
-- revision it names until the form is withdrawn; a visitor always answers the live one.
local function pinned(tx: database.Tx, form: types.FormRow, live: types.Definition, named: unknown,
    who: types.Respondent): (types.Definition?, error?, integer?)
    if named == nil then return live, nil, form.live end
    local revision = schema.revision(named)
    if not revision then return nil, failure.invalid("Invalid revision.", "invalid_revision") end
    if revision == form.live then return live, nil, revision end
    if not who.actor then return nil, reopen() end
    if revision < form.withdrawn then return nil, failure.absent() end
    local definition, err = forms.revision(tx, form.id, revision)
    return definition, err, revision
end

-- reached tells whether this caller may name forms at all.
local function reached(config: types.Config, b: types.Command, who: types.Respondent): error?
    if who.actor then return nil end
    if not config.origin then return failure.absent() end
    if b.action ~= "shell" and who.origin ~= config.origin then return failure.denied("Origin unavailable.", "origin_mismatch") end
    return nil
end

local function enter(tx: database.Tx, form: types.FormRow, b: types.Command, who: types.Respondent): (Opened?, error?)
    if form.live == 0 then return nil, failure.absent() end
    local live, live_err = forms.revision(tx, form.id, form.live)
    if live_err or not live then return nil, live_err end
    if not who.actor and (live.audience or "internal") == "internal" then return nil, failure.absent() end
    local definition, pin_err, revision = pinned(tx, form, live, b.revision, who)
    if pin_err or not definition or not revision then return nil, pin_err end
    local opened: Opened = {form = form, definition = definition, revision = revision, actor = who.actor or "visitor"}
    if definition.audience ~= "invite" or b.action == "shell" or b.action == "activity" then return opened end
    if type(b.token) ~= "string" then return nil, failure.denied("Invitation required.", "invitation_required") end
    local token = b.token :: string
    opened.actor = invitations.holder(token)
    local valid, invite_err = invitations.find(tx, form.id, token)
    if invite_err then return nil, invite_err end
    if valid then
        opened.invite = token:match("^([^.]+)")
        return opened
    end
    local answered, answered_err = responses.answered(tx, form.id, opened.actor)
    if answered_err then return nil, answered_err end
    if not answered then return nil, failure.denied("Invitation unavailable.", "invitation_unavailable") end
    opened.used = true
    return opened
end

local function complete(): error
    return failure.conflict("This invitation is complete.", "invitation_used")
end

local function open(at: Opened): (unknown?, error?)
    if at.used then return nil, complete() end
    local d = at.definition
    return {definition = schema.project(d), revision = at.revision, frame = d.audience == "open" and schema.origin(d.frame) or nil}
end

local function shell(at: Opened): unknown
    local d = at.definition
    if d.audience ~= "open" then return {template = "shell", title = "Invitation", frame = ""} end
    return {template = d.template or "shell", title = d.title, frame = schema.origin(d.frame) or ""}
end

local function visit(tx: database.Tx, b: types.Command, who: types.Respondent, at: Opened): (unknown?, error?)
    if who.actor or schema.revision(b.revision) ~= at.form.live or type(b.event) ~= "string" or not activity.allowed(at.definition, b.event) then
        return nil, failure.invalid("Invalid activity.")
    end
    local err = activity.increment(tx, at.form.id, at.form.live, b.event)
    if err then return nil, err end
    return {ok = true}
end

local function fingerprint(b: types.Command): (string?, error?)
    return canonical_json.hash({revision = schema.revision(b.revision), answers = b.answers})
end

-- repeated answers a request that this respondent has completed. The accepted
-- answer stands whatever became of the form since.
local function repeated(tx: database.Tx, b: types.Command, who: types.Respondent): (unknown?, error?)
    if type(b.request) ~= "string" then return nil end
    local holder = type(b.token) == "string" and invitations.holder(b.token :: string) or ""
    local prior, err = responses.find(tx, b.id :: string, who.actor or "visitor", holder, b.request :: string)
    if err or not prior then return nil, err end
    if b.action == "open" then return {receipt = prior.id} end
    local digest, digest_err = fingerprint(b)
    if digest_err then return nil, digest_err end
    if digest ~= prior.fingerprint then return nil, failure.conflict("This request has already been accepted.", "request_accepted") end
    local definition, read_err = forms.revision(tx, b.id :: string, prior.revision)
    if read_err or not definition then return nil, read_err end
    local score, ending = schema.outcome(definition, b.answers)
    return {receipt = prior.id, score = score, ending = ending}
end

local function submit(tx: database.Tx, config: types.Config, b: types.Command, who: types.Respondent, at: Opened): (unknown?, error?)
    local d, form = at.definition, at.form
    if b.revision == nil then return nil, reopen() end
    if type(b.request) ~= "string" or not uuid.validate(b.request) then return nil, failure.invalid("Name this request by a UUID.") end
    local problem, attached = schema.validate(d, b.answers, b.size)
    if problem then return nil, failure.invalid(problem.message, "invalid_answers", problem) end
    local answers, request, received = b.answers :: types.Answers, b.request :: string, time.now()
    local now = received:unix()
    local total, ending = schema.outcome(d, answers)
    local score = total :: integer
    local digest, digest_err = fingerprint(b)
    if digest_err or not digest then return nil, digest_err end
    if at.used then return nil, complete() end
    if at.invite then
        local consumed, consume_err = invitations.remove(tx, form.id, at.invite :: string)
        if consume_err then return nil, consume_err end
        if not consumed then return nil, complete() end
    end
    if config.retention_days > 0 then
        local first, first_err = expiry.precedes(tx, config, now, now + config.retention_days * 86400)
        if first_err then return nil, first_err end
        at.wakes = first
    end
    local id, add_err = responses.add(tx, {form_id = form.id, revision = at.revision, seq = form.seq + 1, request = request,
        actor = at.actor, fingerprint = digest, answers = answers, placement = d.placement or "", score = score}, received)
    if add_err or not id then return nil, add_err end
    for _, file in ipairs((attached or {}) :: {types.FileAnswer}) do
        local bound, bind_err = files.accept(tx, id, {version_id = file.id, form_id = form.id, revision = at.revision, actor = at.actor,
            request = request, field = file.field, label = "", size = 0, due = 0}, now)
        if bind_err then return nil, bind_err end
        if not bound then
            local issue: types.Issue = {section = file.section, rowId = file.rowId, field = file.field, message = "Attach the file again."}
            return nil, failure.invalid(issue.message, "file_unavailable", issue)
        end
    end
    if not who.actor and d.audience == "open" and d.insights then
        local count_err = activity.increment(tx, form.id, form.live, "completed")
        if count_err then return nil, count_err end
    end
    return {receipt = id, score = score, ending = ending, created = true}
end

local function file_field(d: types.Definition, id: unknown): boolean
    for _, section in ipairs(d.sections) do
        for _, field in ipairs(section.fields) do
            if field.id == id and field.type == "file" then return true end
        end
    end
    return false
end

-- upload reserves the reference first, so a file without an answer is always released.
local function upload(b: types.Command, who: types.Respondent): (unknown?, error?)
    if type(b.content) ~= "string" or type(b.label) ~= "string" or not b.label:find("%S") then return nil, failure.invalid("Choose a file.") end
    local content, label = b.content :: string, b.label :: string
    if #content == 0 then return nil, failure.invalid("This file is empty. Choose another file.", "file_empty") end
    if type(b.request) ~= "string" or not uuid.validate(b.request) then return nil, failure.invalid("Name this request by a UUID.") end
    local version, staged, wakes = uuid.v7(), time.now(), false
    local _, err = database.changing(b.id :: string, function(tx, config): (boolean?, error?)
        local refused = reached(config, b, who)
        if refused then return nil, refused end
        local form, lock_err = forms.lock(tx, b.id :: string)
        if lock_err or not form then return nil, lock_err end
        local at, enter_err = enter(tx, form, b, who)
        if enter_err or not at then return nil, enter_err end
        if b.revision == nil then return nil, reopen() end
        if at.used then return nil, complete() end
        if not file_field(at.definition, b.field) then return nil, failure.invalid("Check the attachment.") end
        local due = staged:unix() + files.STAGED
        local first, first_err = expiry.precedes(tx, config, staged:unix(), due)
        if first_err then return nil, first_err end
        wakes = first == true
        local stage_err = files.stage(tx, {version_id = version, form_id = form.id, revision = at.revision, actor = at.actor,
            request = b.request :: string, field = b.field :: string, label = label, size = #content, due = due})
        if stage_err then return nil, stage_err end
        return true
    end)
    if err then return nil, err end
    if wakes then expiry.wake(b.id :: string) end
    local _, place_err = funcs.call("kickside.forms.command:place_attachment", {form_id = b.id, version_id = version, filename = label,
        mime_type = type(b.mime_type) == "string" and b.mime_type or "application/octet-stream", content = content,
        lease_until = staged:utc():add(files.LEASE * time.SECOND):format(time.RFC3339)})
    if place_err then
        logger:error("Attachment was not stored", {form_id = b.id, error = tostring(place_err)})
        return nil, errors.new({kind = place_err:kind(), retryable = place_err:retryable(), details = place_err:details(),
            message = "The file could not be stored." .. (place_err:retryable() and " Try again." or "")})
    end
    return {file = version}
end

function M.run(b: types.Command, who: types.Respondent): (unknown?, error?)
    if type(b.id) ~= "string" then return nil, failure.absent() end
    if b.action == "upload" then return upload(b, who) end
    local writes, wakes = b.action == "submit" or b.action == "activity", false
    local function work(tx: database.Tx, config: types.Config): (unknown?, error?)
        local refused = reached(config, b, who)
        if refused then return nil, refused end
        local form, read_err
        if writes then form, read_err = forms.lock(tx, b.id :: string) else form, read_err = forms.get(tx, b.id :: string) end
        if read_err or not form then return nil, read_err end
        if b.action == "open" or b.action == "submit" then
            local answer, repeat_err = repeated(tx, b, who)
            if repeat_err or answer then return answer, repeat_err end
        end
        local at, err = enter(tx, form, b, who)
        if err or not at then return nil, err end
        if b.action == "open" then return open(at) end
        if b.action == "submit" then
            local result, submit_err = submit(tx, config, b, who, at)
            wakes = at.wakes == true
            return result, submit_err
        end
        if b.action == "activity" then return visit(tx, b, who, at) end
        if b.action == "shell" then return shell(at) end
        return nil, failure.invalid("Unknown operation.")
    end
    local result, err
    if writes then result, err = database.changing(b.id :: string, work) else result, err = database.transaction(work) end
    if err then return nil, err end
    if wakes then expiry.wake(b.id :: string) end
    return result
end

-- accepted tells whether this person's request holds the named receipt.
function M.accepted(actor: string, id: unknown, request: unknown, revision: unknown, receipt: unknown): (boolean?, error?)
    if type(id) ~= "string" or type(request) ~= "string" or type(receipt) ~= "string" then return false end
    return database.transaction(function(tx): (boolean?, error?)
        local answered, err = responses.accepted(tx, receipt, id, actor, request)
        if err then return nil, err end
        return answered ~= nil and (revision == nil or answered == schema.revision(revision))
    end)
end

return M
