-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Drafts, published revisions and the response counter of a form.
local json = require("json")
local database = require("database")
local failure = require("failure")
local types = require("types")
local M = {}
local PAGE = 50

function M.get(tx: database.Tx, id: string): (types.FormRow?, error?)
    local row, err = database.first(tx, "SELECT id,version,live,seq,responses,changed,draft FROM kickside_forms_catalog WHERE id=$1", {id})
    if err then return nil, err end
    if not row then return nil, failure.absent() end
    return row :: types.FormRow
end

-- lock serializes changes of one form: publication, acceptance and the order of its responses.
function M.lock(tx: database.Tx, id: string): (types.FormRow?, error?)
    local _, err = database.write(tx, "UPDATE kickside_forms_catalog SET seq=seq WHERE id=$1", {id})
    if err then return nil, err end
    return M.get(tx, id)
end

function M.summaries(tx: database.Tx, ids: {string}): ({[string]: types.Summary}?, error?)
    local found: {[string]: types.Summary} = {}
    if #ids == 0 then return found end
    local marks = {}
    for i in ipairs(ids) do marks[i] = "$" .. i end
    local rows, err = database.rows(tx, "SELECT id,version,live,responses,changed FROM kickside_forms_catalog WHERE id IN ("
        .. table.concat(marks, ",") .. ")", ids)
    if err or not rows then return nil, err end
    for _, row in ipairs(rows) do found[row.id :: string] = row :: types.Summary end
    return found
end

function M.create(tx: database.Tx, id: string, draft: string, now: integer): (boolean?, error?)
    local made, err = database.write(tx, [[INSERT INTO kickside_forms_catalog(id,version,live,draft,changed)
        VALUES($1,1,0,$2,$3) ON CONFLICT(id) DO NOTHING]], {id, draft, now})
    if err then return nil, err end
    return made == 1
end

function M.edit(tx: database.Tx, id: string, version: integer, draft: string, now: integer): (boolean?, error?)
    local edited, err = database.write(tx, "UPDATE kickside_forms_catalog SET draft=$1,changed=$2,version=version+1 WHERE id=$3 AND version=$4",
        {draft, now, id, version})
    if err then return nil, err end
    return edited == 1
end

function M.publish(tx: database.Tx, id: string, revision: integer, body: string, now: integer): error?
    local _, err = database.write(tx, "INSERT INTO kickside_forms_revisions(form_id,revision,body,created) VALUES($1,$2,$3,$4)",
        {id, revision, body, now})
    if err then return err end
    local _, live_err = database.write(tx, "UPDATE kickside_forms_catalog SET live=$1 WHERE id=$2", {revision, id})
    return live_err
end

function M.withdraw(tx: database.Tx, id: string, version: integer): (boolean?, error?)
    local updated, err = database.write(tx, "UPDATE kickside_forms_catalog SET live=0,version=version+1 WHERE id=$1 AND version=$2", {id, version})
    if err then return nil, err end
    return updated == 1
end

function M.revision(tx: database.Tx, id: string, revision: integer): (types.Definition?, error?)
    local row, err = database.first(tx, "SELECT body FROM kickside_forms_revisions WHERE form_id=$1 AND revision=$2", {id, revision})
    if err then return nil, err end
    if not row then return nil, failure.absent("Form revision unavailable.") end
    local body, decode_err = database.decode(row.body, "form revision")
    if decode_err then return nil, decode_err end
    return body :: types.Definition
end

function M.history(tx: database.Tx, id: string, offset: integer): ({types.Row}?, error?, boolean?)
    local rows, err = database.rows(tx, "SELECT revision,created FROM kickside_forms_revisions WHERE form_id=$1 ORDER BY revision DESC LIMIT $2 OFFSET $3",
        {id, PAGE + 1, offset})
    if err or not rows then return nil, err end
    local more = #rows > PAGE
    rows[PAGE + 1] = nil
    return rows, nil, more
end

-- remove deletes the form itself once its files and responses are gone.
function M.remove(tx: database.Tx, id: string): error?
    for _, statement in ipairs({
        "DELETE FROM kickside_forms_activity WHERE form_id=$1",
        "DELETE FROM kickside_forms_revisions WHERE form_id=$1",
        "DELETE FROM kickside_forms_catalog WHERE id=$1",
    }) do
        local _, err = database.write(tx, statement, {id})
        if err then return err end
    end
    return nil
end

function M.close(tx: database.Tx, id: string): error?
    local _, err = database.write(tx, "UPDATE kickside_forms_catalog SET live=0 WHERE id=$1", {id})
    return err
end

function M.encode(definition: types.Definition): string
    return json.encode(definition) :: string
end

return M
