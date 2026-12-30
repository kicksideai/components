-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local hash = require("hash")
local json = require("json")
local time = require("time")
local M = {}

function M.marker(id, actor, request)
    local encoded=json.encode({id,actor,request})
    return hash.sha256(encoded)
end

-- Keep the sequence position and reject delayed retries without retaining the
-- actor, the original request identifier or a digest of the answers.
function M.erase(tx, row)
    local marker=M.marker(row.form_id,row.actor_id,row.request_id)
    local updated,err=tx:execute([[UPDATE kickside_forms_responses SET erased=1,answers='{}',
        actor_id='',request_id=$3,fingerprint='',score=NULL WHERE id=$1 AND form_id=$2 AND erased=0]],
        {row.id,row.form_id,marker})
    if err then return nil,err end
    if updated.rows_affected~=1 then return false end
    local _,files_err=tx:execute("DELETE FROM kickside_forms_files WHERE form_id=$1 AND receipt=$2",{row.form_id,row.id})
    if files_err then return nil,files_err end
    local _,count_err=tx:execute("UPDATE kickside_forms_catalog SET removals=removals+1 WHERE id=$1",{row.form_id})
    if count_err then return nil,count_err end
    return true
end

function M.expire_files(tx, now)
    local result,err=tx:execute([[DELETE FROM kickside_forms_files WHERE receipt='' AND id IN (
        SELECT id FROM kickside_forms_files WHERE receipt='' AND expires<=$1 ORDER BY expires LIMIT 64)]],{now})
    if err then return nil,err end
    return result.rows_affected
end

function M.sweep(tx, now: integer, days: integer)
    local files,err=M.expire_files(tx,now)
    if err then return nil,err end
    local result={success=true,deleted=files,needs_continue=files==64,deadline_ms=(now+3600)*1000}
    if days==0 then return result end
    local cutoff=time.unix(now-days*86400,0):utc():format(time.RFC3339)
    local rows,read_err=tx:query([[SELECT id,form_id,actor_id,request_id FROM kickside_forms_responses
        WHERE erased=0 AND created<=$1 ORDER BY created,id LIMIT 32]],{cutoff})
    if read_err then return nil,read_err end
    for _,row in ipairs(rows) do
        local removed,erase_err=M.erase(tx,row)
        if erase_err then return nil,erase_err end
        if removed then result.deleted=result.deleted+1 end
    end
    result.needs_continue=result.needs_continue or #rows==32
    return result
end
return M
