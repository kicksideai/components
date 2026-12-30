-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Single-use links to the live revision. Only the digest of a link is kept, and
-- a link that is used, revoked or outdated leaves no row.
local hash = require("hash")
local uuid = require("uuid")
local database = require("database")
local types = require("types")
local M = {}
local PAGE = 50

-- issue returns the token that the link carries.
function M.issue(tx: database.Tx, form_id: string, now: integer): (string?, error?)
    local id = uuid.v4()
    local token = id .. "." .. hash.sha256(uuid.v4() .. uuid.v4())
    local _, err = database.write(tx, "INSERT INTO kickside_forms_invitations(id,form_id,digest,created) VALUES($1,$2,$3,$4)",
        {id, form_id, hash.sha256(token), now})
    if err then return nil, err end
    return token
end

function M.find(tx: database.Tx, form_id: string, token: string): (boolean?, error?)
    local row, err = database.first(tx, "SELECT id FROM kickside_forms_invitations WHERE form_id=$1 AND digest=$2", {form_id, hash.sha256(token)})
    if err then return nil, err end
    return row ~= nil
end

-- holder names the respondent of a link. The part before the dot identifies the link.
function M.holder(token: string): string
    return "invite:" .. (token:match("^([^.]+)") or "")
end

function M.remove(tx: database.Tx, form_id: string, id: string): (boolean?, error?)
    local removed, err = database.write(tx, "DELETE FROM kickside_forms_invitations WHERE form_id=$1 AND id=$2", {form_id, id})
    if err then return nil, err end
    return removed == 1
end

function M.clear(tx: database.Tx, form_id: string): error?
    local _, err = database.write(tx, "DELETE FROM kickside_forms_invitations WHERE form_id=$1", {form_id})
    return err
end

function M.list(tx: database.Tx, form_id: string, offset: integer): ({types.Row}?, error?, boolean?)
    local rows, err = database.rows(tx, "SELECT id,created FROM kickside_forms_invitations WHERE form_id=$1 ORDER BY created DESC,id LIMIT $2 OFFSET $3",
        {form_id, PAGE + 1, offset})
    if err or not rows then return nil, err end
    local more = #rows > PAGE
    rows[PAGE + 1] = nil
    return rows, nil, more
end

return M
