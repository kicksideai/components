-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Use the same page size and stable tie-breakers on both databases.
local M = {}

function M.valid(offset)
    return offset==nil or (type(offset)=="number" and offset>=0 and offset<=2147483647 and offset%1==0)
end

local function page(tx,statement,args)
    local rows,err=tx:query(statement,args)
    if err then return nil,nil,err end
    local more=#rows>50
    if more then rows[51]=nil end
    return rows,more
end

function M.list(tx,actor,all,search,offset)
    local pattern="%"..search:gsub("([!%%_])","!%1").."%"
    local columns=[[SELECT id,title,version,live,changed,seq-removals AS seq FROM kickside_forms_catalog
        WHERE LOWER(title) LIKE LOWER($1) ESCAPE '!' ]]
    if all then
        return page(tx,columns.."ORDER BY changed DESC,id LIMIT 51 OFFSET $2",{pattern,offset})
    end
    return page(tx,columns.."AND owner_id=$2 ORDER BY changed DESC,id LIMIT 51 OFFSET $3",{pattern,actor,offset})
end

function M.history(tx,row,revisions_offset,invites_offset)
    local revisions,older,err=page(tx,[[SELECT revision,created FROM kickside_forms_revisions
        WHERE form_id=$1 ORDER BY revision DESC LIMIT 51 OFFSET $2]],{row.id,revisions_offset})
    if err then return nil,err end
    local invitations,more,inv_err=page(tx,[[SELECT id,expires,state FROM kickside_forms_invites
        WHERE form_id=$1 AND revision=$2 ORDER BY expires DESC,id LIMIT 51 OFFSET $3]],{row.id,row.live,invites_offset})
    if inv_err then return nil,inv_err end
    return {revisions=revisions,invitations=invitations,older=older,more=more}
end
return M
