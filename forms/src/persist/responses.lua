-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Accepted responses. The form counts their positions, so a deleted response leaves no row.
local time = require("time")
local uuid = require("uuid")
local canonical_json = require("canonical_json")
local database = require("database")
local files = require("files")
local persisted_json = require("persisted_json")
local types = require("types")
local M = {}
local PAGE = 100
-- Times are text of one width, so they compare as text.
local PRECISE = "2006-01-02T15:04:05.000000000Z07:00"
type Accepted = {id: string, fingerprint: string, revision: integer}
type New = {form_id: string, revision: integer, seq: integer, request: string, actor: string, fingerprint: string,
    answers: types.Answers, placement: string, score: integer}
type Page = {responses: {types.Row}, sections: {[string]: {types.Section}}, more: boolean}
type Reach = {form_id: string, after: integer, placement: string, since: string, limit: integer}

-- stamp writes an instant the way responses keep it.
function M.stamp(at: time.Time): string
    return at:utc():format(PRECISE) :: string
end

-- find looks a request up by the two names its respondent can have: the account
-- or "visitor", and the holder of an invitation.
function M.find(tx: database.Tx, form_id: string, person: string, holder: string, request: string): (Accepted?, error?)
    local row, err = database.first(tx, [[SELECT id,fingerprint,revision FROM kickside_forms_responses
        WHERE form_id=$1 AND actor_id IN ($2,$3) AND request_id=$4]], {form_id, person, holder, request})
    return row :: Accepted?, err
end

function M.answered(tx: database.Tx, form_id: string, actor: string): (boolean?, error?)
    local row, err = database.first(tx, "SELECT id FROM kickside_forms_responses WHERE form_id=$1 AND actor_id=$2 LIMIT 1", {form_id, actor})
    if err then return nil, err end
    return row ~= nil
end

function M.accepted(tx: database.Tx, id: string, form_id: string, actor: string, request: string): (integer?, error?)
    local row, err = database.first(tx, "SELECT revision FROM kickside_forms_responses WHERE id=$1 AND form_id=$2 AND actor_id=$3 AND request_id=$4",
        {id, form_id, actor, request})
    if err or not row then return nil, err end
    return row.revision :: integer
end

function M.add(tx: database.Tx, response: New, received: time.Time): (string?, error?)
    local id = uuid.v4()
    local answers, encode_err = canonical_json.encode(response.answers)
    if encode_err then return nil, encode_err end
    local _, count_err = database.write(tx, "UPDATE kickside_forms_catalog SET seq=seq+1,responses=responses+1 WHERE id=$1", {response.form_id})
    if count_err then return nil, count_err end
    local _, err = database.write(tx, [[INSERT INTO kickside_forms_responses(id,form_id,revision,seq,request_id,actor_id,fingerprint,answers,placement,created,score)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)]], {id, response.form_id, response.revision, response.seq, response.request, response.actor,
        response.fingerprint, answers, response.placement, M.stamp(received), response.score})
    if err then return nil, err end
    return id
end

-- remove deletes a response and hands its files over for release.
function M.remove(tx: database.Tx, form_id: string, id: string, now: integer): ({files.File}?, error?)
    local removed, err = database.write(tx, "DELETE FROM kickside_forms_responses WHERE id=$1 AND form_id=$2", {id, form_id})
    if err or removed ~= 1 then return nil, err end
    local _, count_err = database.write(tx, "UPDATE kickside_forms_catalog SET responses=responses-1 WHERE id=$1", {form_id})
    if count_err then return nil, count_err end
    return files.release(tx, id, now)
end

-- older answers with the responses of the second in which their time ends, and those before.
function M.older(tx: database.Tx, now: integer, days: integer, limit: integer): ({{id: string, form_id: string}}?, error?)
    local rows, err = database.rows(tx, "SELECT id,form_id FROM kickside_forms_responses WHERE created<$1 ORDER BY created,id LIMIT $2",
        {M.stamp(time.unix(now - days * 86400 + 1, 0)), limit})
    return rows :: {{id: string, form_id: string}}?, err
end

-- oldest answers with the time of the first response, in seconds.
function M.oldest(tx: database.Tx): (integer?, error?)
    local row, err = database.first(tx, "SELECT MIN(created) AS created FROM kickside_forms_responses")
    if err or not row or row.created == nil then return nil, err end
    local at, parse_err = time.parse(time.RFC3339, row.created :: string)
    if parse_err or not at then return nil, parse_err end
    return at:unix()
end

-- page reads answers together with the questions of the revisions they were given in.
function M.page(tx: database.Tx, form_id: string, after: integer): (Page?, error?)
    local rows, err = database.rows(tx, [[SELECT id,seq,revision,created,answers,placement,score FROM kickside_forms_responses
        WHERE form_id=$1 AND seq>$2 ORDER BY seq LIMIT $3]], {form_id, after, PAGE + 1})
    if err or not rows then return nil, err end
    local page: Page = {responses = rows, sections = {}, more = #rows > PAGE}
    rows[PAGE + 1] = nil
    if #rows == 0 then return page end
    local bounds = {form_id, rows[1].seq, rows[#rows].seq}
    local named: {unknown}, places: {string}, seen: {[integer]: boolean} = {form_id}, {}, {}
    for _, row in ipairs(rows) do
        local revision = row.revision :: integer
        if not seen[revision] then
            seen[revision] = true
            named[#named + 1] = revision
            places[#places + 1] = "$" .. #named
        end
    end
    local revisions, revision_err = database.rows(tx, "SELECT revision,body FROM kickside_forms_revisions WHERE form_id=$1 AND revision IN ("
        .. table.concat(places, ",") .. ")", named)
    if revision_err or not revisions then return nil, revision_err end
    local scored: {[string]: boolean} = {}
    for _, item in ipairs(revisions) do
        local body, decode_err = persisted_json.decode_table(item.body, "form revision")
        if decode_err then return nil, decode_err end
        local sections, key = (body :: types.Definition).sections, tostring(item.revision)
        for _, section in ipairs(sections) do
            for _, field in ipairs(section.fields) do
                if field.points then scored[key] = true end
            end
        end
        page.sections[key] = sections
    end
    local attached, files_err = database.rows(tx, [[SELECT version_id,label,size,response_id FROM kickside_forms_files WHERE response_id IN (
        SELECT id FROM kickside_forms_responses WHERE form_id=$1 AND seq>=$2 AND seq<=$3) ORDER BY version_id]], bounds)
    if files_err or not attached then return nil, files_err end
    local by_response: {[string]: {types.Row}} = {}
    for _, file in ipairs(attached) do
        local owner = file.response_id :: string
        by_response[owner] = by_response[owner] or {}
        table.insert(by_response[owner], {id = file.version_id, label = file.label, size = file.size})
    end
    for _, row in ipairs(rows) do
        local answers, decode_err = persisted_json.decode_table(row.answers, "response")
        if decode_err then return nil, decode_err end
        row.answers = answers
        if not scored[tostring(row.revision)] then row.score = nil end
        row.files = by_response[row.id :: string] or {}
    end
    return page
end

function M.after(tx: database.Tx, reach: Reach): ({types.Row}?, error?)
    return database.rows(tx, [[SELECT id,seq,created,revision,placement,answers,score,actor_id,request_id FROM kickside_forms_responses
        WHERE form_id=$1 AND seq>$2 AND ($3='' OR placement=$3) AND created>=$4 ORDER BY seq LIMIT $5]],
        {reach.form_id, reach.after, reach.placement, reach.since, reach.limit})
end

return M
