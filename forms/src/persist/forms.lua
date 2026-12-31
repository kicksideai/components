-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Drafts, published revisions and the response counter of a form.
local canonical_json = require("canonical_json")
local persisted_json = require("persisted_json")
local database = require("database")
local failure = require("failure")
local types = require("types")
local M = {}
local PAGE = 50

function M.get(tx: database.Tx, id: string): (types.FormRow?, error?)
    local row, err = database.first(tx, "SELECT id,title,version,live,seq,responses,changed,draft,withdrawn FROM kickside_forms_catalog WHERE id=$1", {id})
    if err then return nil, err end
    if not row then return nil, failure.absent() end
    return row :: types.FormRow
end

-- hold serializes changes of one form: publication, acceptance and the order of its responses.
function M.hold(tx: database.Tx, id: string): error?
    local _, err = database.write(tx, "UPDATE kickside_forms_catalog SET seq=seq WHERE id=$1", {id})
    return err
end

function M.lock(tx: database.Tx, id: string): (types.FormRow?, error?)
    local err = M.hold(tx, id)
    if err then return nil, err end
    return M.get(tx, id)
end

function M.create(tx: database.Tx, id: string, title: string, draft: string, now: integer): (boolean?, error?)
    local made, err = database.write(tx, [[INSERT INTO kickside_forms_catalog(id,title,version,live,draft,changed)
        VALUES($1,$2,1,0,$3,$4) ON CONFLICT(id) DO NOTHING]], {id, title, draft, now})
    if err then return nil, err end
    return made == 1
end

function M.edit(tx: database.Tx, id: string, version: integer, title: string, draft: string, now: integer): (boolean?, error?)
    local edited, err = database.write(tx, "UPDATE kickside_forms_catalog SET title=$1,draft=$2,changed=$3,version=version+1 WHERE id=$4 AND version=$5",
        {title, draft, now, id, version})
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
    local updated, err = database.write(tx, "UPDATE kickside_forms_catalog SET live=0,version=version+1,withdrawn=version+1 WHERE id=$1 AND version=$2", {id, version})
    if err then return nil, err end
    return updated == 1
end

function M.revision(tx: database.Tx, id: string, revision: integer): (types.Definition?, error?)
    local row, err = database.first(tx, "SELECT body FROM kickside_forms_revisions WHERE form_id=$1 AND revision=$2", {id, revision})
    if err then return nil, err end
    if not row then return nil, failure.absent("Form revision unavailable.") end
    local body, decode_err = persisted_json.decode_table(row.body, "form revision")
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

-- clear deletes one batch of a form's rows, and the form itself once none is left.
function M.clear(tx: database.Tx, id: string, limit: integer): (boolean?, error?)
    local left = limit
    for _, rows in ipairs({{"responses", "id"}, {"invitations", "id"}, {"activity", "revision,event"}, {"revisions", "revision"}}) do
        local name, key = "kickside_forms_" .. rows[1], rows[2]
        local removed, err = database.write(tx, "DELETE FROM " .. name .. " WHERE form_id=$1 AND (" .. key .. ") IN (SELECT " .. key
            .. " FROM " .. name .. " WHERE form_id=$1 LIMIT $2)", {id, left})
        if err or not removed then return nil, err end
        left = left - removed
        if left == 0 then return false end
    end
    local _, err = database.write(tx, "DELETE FROM kickside_forms_catalog WHERE id=$1", {id})
    if err then return nil, err end
    return true
end

-- close takes the form off line. A form that is being deleted stays closed.
function M.close(tx: database.Tx, id: string): error?
    local _, err = database.write(tx, "UPDATE kickside_forms_catalog SET live=0 WHERE id=$1", {id})
    return err
end

function M.encode(definition: types.Definition): (string?, error?)
    return canonical_json.encode(definition)
end

return M
