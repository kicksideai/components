-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- References to the Uploads versions a form owns. A row with a due time is
-- waiting for its release: a file nobody submitted, or one of a deleted response.
local database = require("database")
local types = require("types")
local M = {}
-- A file waits a day for its answer. Uploads may write its bytes during the first minutes of it.
M.STAGED, M.LEASE = 86400, 300
type File = {version_id: string, form_id: string, due: integer?}
type Staged = {
    version_id: string, form_id: string, revision: integer, actor: string, request: string, field: string,
    label: string, size: integer, due: integer,
}

function M.stage(tx: database.Tx, file: Staged): error?
    local _, err = database.write(tx, [[INSERT INTO kickside_forms_files(version_id,form_id,revision,actor_id,request_id,field_id,label,size,response_id,due)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,'',$9)]],
        {file.version_id, file.form_id, file.revision, file.actor, file.request, file.field, file.label, file.size, file.due})
    return err
end

-- accept binds a staged file to a response when the same respondent sent it for the same field.
function M.accept(tx: database.Tx, response_id: string, file: Staged, now: integer): (boolean?, error?)
    local bound, err = database.write(tx, [[UPDATE kickside_forms_files SET response_id=$1,due=NULL
        WHERE version_id=$2 AND form_id=$3 AND revision=$4 AND actor_id=$5 AND request_id=$6 AND field_id=$7 AND response_id='' AND due>$8]],
        {response_id, file.version_id, file.form_id, file.revision, file.actor, file.request, file.field, now})
    if err then return nil, err end
    return bound == 1
end

function M.release(tx: database.Tx, response_id: string, now: integer): ({File}?, error?)
    local rows, err = database.rows(tx, "SELECT version_id,form_id,due FROM kickside_forms_files WHERE response_id=$1", {response_id})
    if err or not rows then return nil, err end
    local _, update_err = database.write(tx, "UPDATE kickside_forms_files SET response_id='',due=$2 WHERE response_id=$1", {response_id, now})
    if update_err then return nil, update_err end
    return rows :: {File}
end

-- lease_end is when Uploads stops writing a file. The bytes of an accepted one are stored.
function M.lease_end(file: File): integer
    return file.due and file.due - M.STAGED + M.LEASE or 0
end

function M.next_due(tx: database.Tx, now: integer): (integer?, error?)
    local row, err = database.first(tx, "SELECT MIN(due) AS due FROM kickside_forms_files WHERE due>$1", {now})
    if err or not row then return nil, err end
    return row.due :: integer?
end

function M.due(tx: database.Tx, now: integer, after: File?, limit: integer): ({File}?, error?)
    local rows, err = database.rows(tx, [[SELECT version_id,form_id,due FROM kickside_forms_files
        WHERE due<=$1 AND (due>$2 OR (due=$2 AND version_id>$3)) ORDER BY due,version_id LIMIT $4]],
        {now, after and after.due or 0, after and after.version_id or "", limit})
    return rows :: {File}?, err
end

function M.of_form(tx: database.Tx, form_id: string, after: File?, limit: integer): ({File}?, error?)
    local rows, err = database.rows(tx, [[SELECT version_id,form_id,due FROM kickside_forms_files
        WHERE form_id=$1 AND version_id>$2 ORDER BY version_id LIMIT $3]], {form_id, after and after.version_id or "", limit})
    return rows :: {File}?, err
end

function M.forget(tx: database.Tx, version_id: string): error?
    local _, err = database.write(tx, "DELETE FROM kickside_forms_files WHERE version_id=$1", {version_id})
    return err
end

return M
