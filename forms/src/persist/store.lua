-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local registry = require("registry")
local json = require("json")
local time = require("time")
local uuid = require("uuid")
local hash = require("hash")
local crypto = require("crypto")
local base64 = require("base64")
local activity = require("activity")
local schema = require("schema")
local requests = require("requests")
local retention = require("retention")
local catalog = require("catalog")
local M = {}

local function unavailable()
    return 503, {message="Storage unavailable. Retry with the same request."}
end

local function query(tx, statement, args)
    return tx:query(statement, args or {})
end

local function first(tx, statement, args)
    local rows, err = query(tx, statement, args)
    if err then return nil, err end
    return rows[1], nil
end

local function write(tx, statement, args)
    local result, err = tx:execute(statement, args)
    if err then return nil, err end
    return result.rows_affected, nil
end

local function transaction(work)
    local config, err = registry.get("kickside.forms:config")
    if err or not config then return unavailable() end
    local id = config.meta.db_id
    if type(id) ~= "string" or id == "" then return unavailable() end
    local db, open_err = sql.get(id)
    if open_err or not db then return unavailable() end
    local tx, tx_err = db:begin()
    if tx_err or not tx then
        db:release()
        return unavailable()
    end
    local code, value = work(tx, schema.origin(config.meta.origin) or "disabled",config.meta.retention_days)
    local done_err
    if code < 400 then
        local _, commit_err = tx:commit()
        done_err = commit_err
    else
        local _, rollback_err = tx:rollback()
        done_err = rollback_err
    end
    local _, release_err = db:release()
    if done_err or release_err then return unavailable() end
    return code, value
end

local function fail(code, message)
    return code, {message=message}
end
local function identifier(v)
    return type(v)=="string" and #v>0 and #v<=96 and v:match("^[%w_%-]+$")
end
local function revision(tx,id,rev)
    local row, err = first(tx,"SELECT body FROM kickside_forms_revisions WHERE form_id=$1 AND revision=$2",{id,rev})
    if err or not row then return nil, err end
    local body = row.body
    if type(body) ~= "string" then return nil, errors.new({kind=errors.INTERNAL,message="Invalid revision"}) end
    return json.decode(body)
end
local function owns(tx,id,actor)
    local row,err = first(tx,"SELECT id FROM kickside_forms_catalog WHERE id=$1 AND owner_id=$2",{id,actor})
    return row~=nil,err
end
function M.stored(ref,actor,all)
    return transaction(function(tx,_origin,_setting)
        if not all then
            local allowed,err = owns(tx,ref.id,actor)
            if err then return unavailable() end
            if not allowed then return fail(404,"Revision unavailable.") end
        end
        local d, d_err = revision(tx,ref.id,tonumber(ref.revision) or -1)
        if d_err then return unavailable() end
        if not d then return fail(404,"Revision unavailable.") end
        return 200,{id=ref.id,revision=ref.revision,definition=d}
    end)
end
local function save(tx,body,actor,now)
    local d=body.definition
    local invalid=schema.check(d)
    if invalid then return fail(422,invalid) end
    local encoded=json.encode(d)
    if not encoded or #encoded>131072 then return fail(413,"Form is too large.") end
    local id=body.id or uuid.v4()
    local version=body.version or 0
    if not identifier(id) or type(version)~="number" or version<0 or version%1~=0 then return fail(400,"Invalid version.") end
    local changed, change_err
    if version==0 then
        changed, change_err = write(tx,[[INSERT INTO kickside_forms_catalog(id,title,version,live,draft,changed,owner_id)
            VALUES($1,$2,1,0,$3,$4,$5) ON CONFLICT(id) DO NOTHING]],{id,d.title,encoded,now,actor})
    else
        changed, change_err = write(tx,[[UPDATE kickside_forms_catalog SET title=$1,draft=$2,changed=$3,version=version+1
            WHERE id=$4 AND version=$5]],{d.title,encoded,now,id,version})
    end
    if change_err then return unavailable() end
    if changed~=1 then return fail(409,"Another editor saved this form. Your draft is still here.") end
    version=version+1
    if body.action=="publish" then
        if not write(tx,"INSERT INTO kickside_forms_revisions(form_id,revision,body,created) VALUES($1,$2,$3,$4)",{id,version,encoded,now}) then return unavailable() end
        if not write(tx,"UPDATE kickside_forms_catalog SET live=$1 WHERE id=$2",{version,id}) then return unavailable() end
        if not write(tx,"UPDATE kickside_forms_invites SET state='revoked' WHERE form_id=$1 AND state='active'",{id}) then return unavailable() end
    end
    return 200,{id=id,version=version}
end
-- Read one fixed sequence range across all three queries. Concurrent submissions
-- can advance the catalog but cannot change the records on this page.
local function response_page(tx, id, after)
    if after == nil then after = 0 end
    if type(after) ~= "number" or after < 0 or after % 1 ~= 0 then
        return fail(400, "Invalid response cursor.")
    end
    local form, form_err = first(tx, "SELECT seq,removals,live FROM kickside_forms_catalog WHERE id=$1", {id})
    if form_err then return unavailable() end
    if not form then return fail(404, "Form unavailable.") end
    local counts, counts_err = activity.read(tx,id,form.live)
    if counts_err then return unavailable() end
    local page = {responses={}, count=form.seq, labels={}, counts=counts, removals=form.removals, live=form.live}
    if after >= form.seq then return 200, page end
    local bounds = {id, after, math.min(after+100, form.seq)}
    local rows, row_err = query(tx, [[SELECT id,seq,revision,created,answers,placement,erased,score
        FROM kickside_forms_responses WHERE form_id=$1 AND seq>$2 AND seq<=$3 ORDER BY seq]], bounds)
    if row_err then return unavailable() end
    local revisions, rev_err = query(tx, [[SELECT revision,body FROM kickside_forms_revisions
        WHERE form_id=$1 AND revision IN (SELECT revision FROM kickside_forms_responses
        WHERE form_id=$1 AND seq>$2 AND seq<=$3)]], bounds)
    if rev_err then return unavailable() end
    for _, item in ipairs(revisions) do
        if type(item.body) ~= "string" then return unavailable() end
        local pinned, decode_err = json.decode(item.body)
        if decode_err or not pinned then return unavailable() end
        local names = {}
        local scored = false
        for _, section in ipairs(pinned.sections) do
            names[section.id] = section.title
            for _, field in ipairs(section.fields) do
                names[field.id] = field.label
                if field.points then scored = true end
            end
        end
        page.labels[tostring(item.revision)] = names
        if not scored then
            for _,row in ipairs(rows) do
                if row.revision==item.revision then row.score=nil end
            end
        end
    end
    local files, files_err = query(tx, [[SELECT id,label,receipt FROM kickside_forms_files
        WHERE form_id=$1 AND receipt IN (SELECT id FROM kickside_forms_responses
        WHERE form_id=$1 AND seq>$2 AND seq<=$3) ORDER BY id]], bounds)
    if files_err then return unavailable() end
    local by_receipt = {}
    for _, file in ipairs(files) do
        local bucket = by_receipt[file.receipt] or {}
        bucket[#bucket+1] = {id=file.id, label=file.label}
        by_receipt[file.receipt] = bucket
    end
    for _, row in ipairs(rows) do
        if not page.labels[tostring(row.revision)] then return unavailable() end
        if type(row.answers) ~= "string" then return unavailable() end
        local answers, decode_err = json.decode(row.answers)
        if decode_err or not answers then return unavailable() end
        row.answers = answers
        row.files = by_receipt[row.id] or {}
    end
    page.responses = rows
    return 200, page
end

function M.retire(now: integer)
    return transaction(function(tx,_origin,setting)
        local days=tonumber(setting)
        if not days or days<0 or days>36500 or days%1~=0 then
            return fail(400,"Invalid response retention window.")
        end
        local report,err=retention.sweep(tx,now,math.floor(days))
        if err then return unavailable() end
        return 200,report
    end)
end

function M.admin(b,actor,all)
    return transaction(function(tx,origin,_setting)
        local now=time.now():unix()
        local action=b.action
        if action=="publish" and origin=="disabled" and type(b.definition)=="table" and (b.definition.audience or "internal")~="internal" then
            return fail(409,"Configure Forms Public before publishing external forms.")
        end
        if not all and action~="list" and b.id~=nil then
            if not identifier(b.id) then return fail(400,"Select a form.") end
            local allowed,err = owns(tx,b.id,actor)
            if err then return unavailable() end
            if not allowed then return fail(404,"Form unavailable.") end
        end
        if action=="save" or action=="publish" then return save(tx,b,actor,now) end
        if action=="list" then
            local search=b.search
            if search==nil then search="" end
            if type(search)~="string" or #search>1024 or not catalog.valid(b.offset) then
                return fail(400,"Invalid catalog search.")
            end
            local forms,more,err=catalog.list(tx,actor,all,search,b.offset or 0)
            if err then return unavailable() end
            return 200,{origin=origin,forms=forms,more=more}
        end
        local id=b.id
        if not identifier(id) then return fail(400,"Select a form.") end
        if action=="status" then
            local info, err = first(tx,"SELECT seq,version,live,removals FROM kickside_forms_catalog WHERE id=$1",{id})
            if err then return unavailable() end
            if not info then return fail(404,"Form unavailable.") end
            return 200,info
        end
        if action=="erase" and identifier(b.receipt) then
            local row,err=first(tx,[[SELECT id,form_id,actor_id,request_id FROM kickside_forms_responses
                WHERE id=$1 AND form_id=$2 AND erased=0]],{b.receipt,id})
            if err then return unavailable() end
            if not row then return fail(404,"Response unavailable.") end
            local removed,erase_err=retention.erase(tx,row)
            if erase_err then return unavailable() end
            if not removed then return fail(404,"Response unavailable.") end
            return 200,{ok=true}
        end
        if action=="responses" then return response_page(tx,id,b.after) end
        if action=="invite" then
            if origin=="disabled" then return fail(409,"Configure Forms Public before issuing invitations.") end
            if not write(tx,"UPDATE kickside_forms_catalog SET seq=seq WHERE id=$1",{id}) then return unavailable() end
        end
        local row, row_err = first(tx,"SELECT * FROM kickside_forms_catalog WHERE id=$1",{id})
        if row_err then return unavailable() end
        if not row then return fail(404,"Form unavailable.") end
        if action=="get" then
            if not catalog.valid(b.revisionsOffset) or not catalog.valid(b.invitesOffset) then
                return fail(400,"Invalid history position.")
            end
            local history,err=catalog.history(tx,row,b.revisionsOffset or 0,b.invitesOffset or 0)
            if err then return unavailable() end
            return 200,{id=id,version=row.version,live=row.live,seq=row.seq,definition=json.decode(row.draft),
                revisions=history.revisions,invitations=history.invitations,older=history.older,more=history.more}
        elseif action=="download" and identifier(b.file) then
            local file, file_err = first(tx,"SELECT content,label FROM kickside_forms_files WHERE id=$1 AND form_id=$2 AND receipt<>''",{b.file,id})
            if file_err then return unavailable() end
            if file then return 200,file end
            return fail(404,"Attachment unavailable.")
        elseif action=="withdraw" then
            local updated, update_err = write(tx,"UPDATE kickside_forms_catalog SET live=0,version=version+1 WHERE id=$1 AND version=$2",{id,tonumber(b.version) or -1})
            if update_err then return unavailable() end
            if updated~=1 then
                return fail(409,"Refresh this form first.")
            end
            if not write(tx,"UPDATE kickside_forms_invites SET state='revoked' WHERE form_id=$1 AND state='active'",{id}) then return unavailable() end
            return 200,{id=id,version=row.version+1}
        elseif action=="invite" and row.live>0 then
            local d, d_err = revision(tx,id,row.live)
            if d_err then return unavailable() end
            if not d or d.audience~="invite" then return fail(409,"Publish with invitation access first.") end
            local key=uuid.v4()
            local expires=now+86400
            -- A random one-use signing key is discarded. Only the token digest survives.
            local sig=crypto.hmac.sha256(uuid.v4()..uuid.v4(),key..":"..id..":"..row.live..":"..expires)
            local token=key.."."..sig
            if not write(tx,[[INSERT INTO kickside_forms_invites(id,form_id,revision,digest,expires,state)
                VALUES($1,$2,$3,$4,$5,'active')]],{key,id,row.live,hash.sha256(token),expires}) then return unavailable() end
            return 200,{url=origin.."/f/"..id.."#invite="..token,expires=expires}
        elseif action=="revoke" and identifier(b.invitation) then
            if not write(tx,"UPDATE kickside_forms_invites SET state='revoked' WHERE id=$1 AND form_id=$2 AND state='active'",{b.invitation,id}) then return unavailable() end
            return 200,{ok=true}
        end
        return fail(400,"Unknown operation.")
    end)
end

local function upload(tx,b,d,actor,now)
    local found=false
    for _,s in ipairs(d.sections) do
        for _,f in ipairs(s.fields) do if f.id==b.field and f.type=="file" then found=true end end
    end
    if not found or type(b.content)~="string" or #b.content>1400000 or type(b.label)~="string"
        or #b.label>120 or not b.label:match("^[%w_. %-]+$") then return fail(400,"Check the attachment.") end
    local bytes=base64.decode(b.content)
    if not bytes or #bytes<1 or #bytes>1048576 then return fail(413,"Choose a file up to 1 MiB.") end
    local ext=b.label:lower():match("%.([a-z]+)$")
    if not ((ext=="png" and bytes:sub(1,8)=="\137PNG\r\n\26\n") or
        ((ext=="jpg" or ext=="jpeg") and bytes:sub(1,3)=="\255\216\255") or
        (ext=="pdf" and bytes:sub(1,5)=="%PDF-") or
        (ext=="txt" and not bytes:find("[%z\1-\8\11\12\14-\31]"))) then
        return fail(422,"Choose a PNG, JPEG, PDF or plain text file.")
    end
    local _,expiry_err=retention.expire_files(tx,now)
    if expiry_err then return unavailable() end
    local count, count_err = first(tx,[[SELECT COUNT(*) AS n FROM kickside_forms_files WHERE form_id=$1 AND request_id=$2 AND receipt='']],{b.id,b.request})
    if count_err then return unavailable() end
    if tonumber(count.n)>=12 then return fail(429,"Attachment limit reached.") end
    local staged, staged_err = first(tx,"SELECT COUNT(*) AS n FROM kickside_forms_files WHERE form_id=$1 AND receipt=''",{b.id})
    if staged_err then return unavailable() end
    if tonumber(staged.n)>=256 then return fail(429,"Attachment storage is temporarily full.") end
    local file=uuid.v4()
    if not write(tx,[[INSERT INTO kickside_forms_files(id,form_id,revision,actor_id,request_id,field_id,label,content,expires)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)]],{file,b.id,b.revision,actor,b.request,b.field,b.label,b.content,now+3600}) then return unavailable() end
    return 200,{file=file}
end
-- Field order is fixed by the pinned revision. Row order remains meaningful.
local function fingerprint(d,answers,rev)
    local parts={tostring(rev)}
    for _,s in ipairs(d.sections) do
        for _,r in ipairs(answers[s.id] or {}) do
            parts[#parts+1]=json.encode({s.id,r.id})
            for _,f in ipairs(s.fields) do
                local v=r.values[f.id]
                if v~=nil then parts[#parts+1]=json.encode({f.id,v}) end
            end
        end
    end
    return hash.sha256(table.concat(parts,"|"))
end
function M.respond(b,actor,origin)
    if not identifier(b.id) then return fail(404,"Form unavailable.") end
    return transaction(function(tx,allowed,_setting)
        local id=b.id
        local now=time.now():unix()
        if not actor and allowed=="disabled" then return fail(404,"Form unavailable.") end
        if not actor and b.action~="shell" and origin~=allowed then return fail(403,"Origin unavailable.") end
        -- Serialize final writes per form, including access changes and the pull cursor.
        if b.action=="submit" or b.action=="upload" then
            if not write(tx,"UPDATE kickside_forms_catalog SET seq=seq WHERE id=$1",{id}) then return unavailable() end
        end
        local row, row_err = first(tx,"SELECT live,seq FROM kickside_forms_catalog WHERE id=$1",{id})
        if row_err then return unavailable() end
        if not row or row.live==0 then return fail(404,"Form unavailable.") end
        local d, d_err = revision(tx,id,row.live)
        if d_err then return unavailable() end
        if not d or (not actor and (d.audience or "internal")=="internal") then return fail(404,"Form unavailable.") end
        if b.action=="activity" then
            if actor or b.revision~=row.live or not activity.allowed(d,b.event) then return fail(400,"Invalid activity.") end
            local err=activity.increment(tx,id,row.live,b.event)
            if err then return unavailable() end
            return 200,{ok=true}
        end
        if b.action=="shell" then
            return 200,{template=d.audience=="open" and d.template or "shell",title=d.audience=="open" and d.title or "Invitation", frame=d.audience=="open" and schema.origin(d.frame) or ""}
        end
        if actor and b.action=="open" and identifier(b.request) then
            local existing, existing_err = first(tx,[[SELECT id FROM kickside_forms_responses WHERE form_id=$1
                AND actor_id=$2 AND request_id=$3]],{id,actor,b.request})
            if existing_err then return unavailable() end
            if existing then return 200,{receipt=existing.id} end
        end
        local invite
        if d.audience=="invite" then
            if type(b.token)~="string" then return fail(403,"Invitation required.") end
            local invite_err
            invite, invite_err = first(tx,[[SELECT id,state FROM kickside_forms_invites WHERE form_id=$1 AND revision=$2 AND digest=$3 AND expires>$4]],
                {id,row.live,hash.sha256(b.token),now})
            if invite_err then return unavailable() end
            if not invite or invite.state=="revoked" then return fail(403,"Invitation unavailable.") end
            actor="invite:"..invite.id
        end
        actor=actor or "visitor"
        if b.action=="open" and (not invite or invite.state=="active") then
            return 200,{definition=schema.project(d),revision=row.live,frame=d.audience=="open" and schema.origin(d.frame) or nil}
        end
        if not identifier(b.request) or #b.request<24 or b.revision~=row.live then return fail(409,"Reopen this form to get its current revision.") end
        if b.action=="upload" and (not invite or invite.state=="active") then return upload(tx,b,d,actor,now) end
        if b.action~="submit" then return fail(403,"Request unavailable.") end
        local issue,files=schema.validate(d,b.answers)
        if issue then return 422,{issue=issue,message=issue.message} end
        local score,ending=schema.outcome(d,b.answers)
        local digest=fingerprint(d,b.answers,b.revision)
        local prior, prior_err = first(tx,[[SELECT id,fingerprint FROM kickside_forms_responses
            WHERE form_id=$1 AND ((actor_id=$2 AND request_id=$3) OR (actor_id='' AND request_id=$4))]],
            {id,actor,b.request,retention.marker(id,actor,b.request)})
        if prior_err then return unavailable() end
        if prior then
            if prior.fingerprint~=digest then return fail(409,"This request has already been accepted.") end
            return 200,{receipt=prior.id,score=score,ending=ending}
        end
        if invite then
            local consumed, consume_err = write(tx,"UPDATE kickside_forms_invites SET state='used' WHERE id=$1 AND state='active'",{invite.id})
            if consume_err then return unavailable() end
            if consumed~=1 then return fail(409,"This invitation is complete.") end
        end
        local receipt=uuid.v4()
        for _,file in ipairs(files) do
            local updated, update_err = write(tx,[[UPDATE kickside_forms_files SET receipt=$1 WHERE id=$2 AND form_id=$3 AND revision=$4
                AND actor_id=$5 AND request_id=$6 AND field_id=$7 AND expires>$8 AND receipt='']],
                {receipt,file.id,id,row.live,actor,b.request,file.field,now})
            if update_err then return unavailable() end
            if updated~=1 then
                return fail(422,"Reattach the file and try again.")
            end
        end
        if not write(tx,"UPDATE kickside_forms_catalog SET seq=seq+1 WHERE id=$1",{id}) then return unavailable() end
        if not write(tx,[[INSERT INTO kickside_forms_responses(id,form_id,revision,seq,request_id,actor_id,fingerprint,answers,placement,created,score)
            VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)]],{receipt,id,row.live,row.seq+1,b.request,actor,digest,
            json.encode(b.answers),d.placement or "",time.now():utc():format(time.RFC3339),score}) then return unavailable() end
        if actor=="visitor" and d.insights then
            local err=activity.increment(tx,id,row.live,"completed")
            if err then return unavailable() end
        end
        return 201,{receipt=receipt,score=score,ending=ending}
    end)
end

function M.pull(req)
    local config=req.config or {}
    local function invalid(message)
        return {success=false,error={code="invalid",message=message}}
    end
    if type(config) ~= "table" or not identifier(config.form_id) then return invalid("Select a form.") end
    local start = nil
    if config.after_seq ~= nil and config.after_seq ~= "" then
        if type(config.after_seq) ~= "string" or not config.after_seq:match("^%d+$") or #config.after_seq > 15 then
            return invalid("Start after must be a nonnegative response number.")
        end
        start = tonumber(config.after_seq)
    end
    local since = ""
    if config.backfill_since ~= nil and config.backfill_since ~= "" then
        if type(config.backfill_since) ~= "string" then return invalid("Expected an RFC3339 timestamp.") end
        local parsed, parse_err = time.parse(time.RFC3339, config.backfill_since)
        if parse_err or not parsed then return invalid("Expected an RFC3339 timestamp.") end
        since = parsed:utc():format(time.RFC3339)
    end
    local status,result=transaction(function(tx,_origin,_setting)
        local cursor=req.cursor or {}
        local after=math.max(tonumber(cursor.seq) or 0,start or 0)
        if cursor.phase=="live" and not cursor.seq and not start and since == "" then
            local row, row_err = first(tx,"SELECT seq FROM kickside_forms_catalog WHERE id=$1",{config.form_id})
            if row_err then return unavailable() end
            after=row and row.seq or 0
        end
        local limit=math.min(200,math.max(1,math.floor(tonumber(req.limit) or 100)))
        local rows, rows_err = query(tx,[[SELECT id,seq,created,revision,placement,answers,score,actor_id,request_id FROM kickside_forms_responses
            WHERE form_id=$1 AND erased=0 AND seq>$2 AND ($3='' OR placement=$3) AND created>=$5 ORDER BY seq LIMIT $4]],
            {config.form_id,after,config.placement or "",limit,since})
        if rows_err then return unavailable() end
        local items={}
        for _,r in ipairs(rows) do
            local ref=requests.reference(r.actor_id,config.form_id,r.revision,r.request_id)
            items[#items+1]={item_key=r.id,dedup_key=r.id,op="upsert",occurred_at=r.created,
                payload={form_id=config.form_id,revision=r.revision,submission_id=r.id,request_ref=ref,
                    score=r.score,placement=r.placement,fields=json.decode(r.answers)}}
            after=r.seq
        end
        return 200,{success=true,items=items,next_cursor={seq=after},has_more=#items>=limit}
    end)
    if status~=200 then return {success=false,error={code="storage",message="Storage unavailable."}} end
    return result
end
function M.accepted(actor,id,request,rev,receipt)
    if not identifier(id) or not identifier(request) or not identifier(receipt) then return false end
    local status,ok=transaction(function(tx,_origin,_setting)
        local row, row_err = first(tx,[[SELECT revision FROM kickside_forms_responses WHERE id=$1 AND actor_id=$2
            AND form_id=$3 AND request_id=$4]],{receipt,actor,id,request})
        if row_err then return unavailable() end
        return 200,row~=nil and (not rev or row.revision==tonumber(rev))
    end)
    return status==200 and ok==true
end
return M
