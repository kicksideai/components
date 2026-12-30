-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test=require("test")
local repository=require("repository")
local definitions=require("definitions")
local schema=require("schema")
local uuid=require("uuid")
local function document()
    return {title="Intake",audience="open",sections={{id="contact",title="Contact",
        fields={{id="name",type="text",label="Name",required=true}}}}}
end
local origin="http://127.0.0.1:8097"
local function publish(d)
    local code,f=repository.admin({action="publish",definition=d or document()},"owner")
    test.eq(code,200)
    return f
end
local function answer(f)
    return {action="submit",id=f.id,request=uuid.v4(),revision=f.version,answers={contact={{id="a",values={name="Alex"}}}}}
end
local function status(req,expected)
    local code,value=repository.respond(req,nil,origin)
    test.eq(code,expected)
    return value
end
local function define()
    test.describe("Forms",function()
        test.it("uses one origin policy for hosted pages and embedding",function()
            test.eq(schema.origin("https://Forms.Example.org:443"),"https://forms.example.org")
            test.eq(schema.origin(origin),origin)
            test.eq(schema.origin("https://pages.example.org:8443"),"https://pages.example.org:8443")
            for _,value in ipairs({"disabled","http://forms.example.org","https://pages.example.org/path","https://pages.example.org:65536"}) do
                test.is_nil(schema.origin(value))
            end
        end)
        test.it("rejects unknown attributes, controls and duplicate IDs",function()
            local d=document()
            local f=d.sections[1].fields[1]
            f.script="no"
            test.eq(type(schema.check(d)),"string")
            f.script=nil
            f.control="unregistered"
            test.eq(type(schema.check(d)),"string")
            f.control=nil
            f.id="contact"
            test.eq(type(schema.check(d)),"string")
        end)
        test.it("loads custom definitions by binding and exact revision",function()
            local ref={provider="app:custom_provider",id="review",revision="stable"}
            local code,value=definitions.resolve(ref)
            test.eq(code,200)
            test.eq(value.definition.title,"Review")
            ref.revision="unknown"
            local absent=definitions.resolve(ref)
            test.eq(absent,404)
        end)
        test.it("keeps a published snapshot while editing and rejects stale writes",function()
            local f=publish()
            local d=document()
            d.title="Updated"
            local edit={action="save",id=f.id,definition=d,version=1}
            local code=repository.admin(edit,"editor")
            test.eq(code,200)
            local stale=repository.admin(edit,"editor")
            test.eq(stale,409)
            local opened=status({action="open",id=f.id},200)
            test.eq(opened.definition.title,"Intake")
            edit.version=2
            edit.action="publish"
            local published=repository.admin(edit,"editor")
            test.eq(published,200)
            status(answer(f),409)
            local _,old=repository.stored({id=f.id,revision="1"})
            test.eq(old.definition.title,"Intake")
        end)
        test.it("requires the configured origin and hides internal forms",function()
            local d=document()
            d.audience="internal"
            local f=publish(d)
            local open={action="open",id=f.id}
            status(open,404)
            local code=repository.respond(open,"member")
            test.eq(code,200)
            local other=repository.respond(open,nil,"https://other.example")
            test.eq(other,403)
        end)
        test.it("returns only a receipt on reopening an accepted member request",function()
            local f=publish()
            local b=answer(f)
            local code,data=repository.respond(b,"member")
            test.eq(code,201)
            b.action="open"
            local _,reopened=repository.respond(b,"member")
            test.eq(reopened.receipt,data.receipt)
            test.is_nil(reopened.definition)
            local _,different=repository.respond(b,"another")
            test.is_nil(different.receipt)
        end)
        test.it("checks typed fields, false, exact decimals and dates",function()
            local d=document()
            d.sections[1].fields={
                {id="amount",label="Amount",type="decimal",required=true},
                {id="enabled",label="Enabled",type="toggle",required=true},
                {id="date",label="Date",type="date",required=true}}
            local b=answer(publish(d))
            local v={amount="0.00",enabled=false,date="2025-02-29"}
            b.answers.contact[1].values=v
            test.eq(status(b,422).issue.field,"date")
            v.date="2024-02-29"
            v.amount=1
            test.eq(status(b,422).issue.field,"amount")
            v.amount="9007199254740993.01"
            status(b,201)
        end)
        test.it("rejects inactive and extra values and points at a failing row",function()
            local d=document()
            d.sections[1].repeated=true
            d.sections[1].fields[2]={id="company",label="Company",type="text",required=true,when={field="name",equals="Business"}}
            local b=answer(publish(d))
            local rows=b.answers.contact
            rows[1].values.company="hidden"
            status(b,422)
            rows[1].values.company=nil
            rows[2]={id="b",values={name="Business"}}
            test.eq(status(b,422).issue.rowId,"b")
            rows[2].values.company="Example"
            rows[2].values.extra=true
            status(b,422)
            rows[2].values.extra=nil
            rows[2].id="a"
            status(b,422)
            rows[2].id="b"
            status(b,201)
        end)
        test.it("keeps retries idempotent and rejects changed answers",function()
            local b=answer(publish())
            local data=status(b,201)
            test.eq(status(b,200).receipt,data.receipt)
            b.answers.contact[1].values.name="Different"
            status(b,409)
        end)
        test.it("revokes invitations and permits one accepted submission",function()
            local d=document()
            d.audience="invite"
            local f=publish(d)
            local function create()
                local _,item=repository.admin({action="invite",id=f.id},"owner")
                return item.url:match("#invite=(.+)$")
            end
            local b=answer(f)
            status(b,403)
            b.token=create()
            local invite_id=b.token:match("^([^.]+)")
            repository.admin({action="revoke",id=f.id,invitation=invite_id},"owner")
            status(b,403)
            b.token=create()
            local result=status(b,201)
            test.eq(status(b,200).receipt,result.receipt)
            b.request=uuid.v4()
            status(b,409)
        end)
        test.it("stages scoped attachments and rolls back an invalid reference",function()
            local d=document()
            d.sections[1].fields[2]={id="proof",type="file",label="Proof",required=true}
            local f=publish(d)
            local b=answer(f)
            local file={action="upload",request=b.request,id=f.id,revision=1,field="proof",content="SGVsbG8=",label="wrong.pdf"}
            status(file,422)
            file.label="notes.txt"
            local attached=status(file,200)
            b.answers.contact[1].values.proof=attached.file
            b.request=uuid.v4()
            status(b,422)
            b.request=file.request
            status(b,201)
            local _,download=repository.admin({action="download",id=f.id,file=attached.file},"owner")
            test.eq(download.content,file.content)
            local code,page=repository.admin({action="responses",id=f.id},"owner")
            test.eq(code,200)
            local metadata=page.responses[1].files[1]
            test.eq(metadata.id,attached.file)
            test.eq(metadata.label,file.label)
            test.eq(metadata.content,nil)
            test.eq(metadata.receipt,nil)
        end)
        test.it("pages responses with the labels of only the revisions in range",function()
            local f=publish()
            local other=publish()
            status(answer(other),201)
            for _=1,99 do status(answer(f),201) end
            local d=document()
            d.sections[1].fields[1].label="Updated name"
            local code,updated=repository.admin({action="publish",id=f.id,version=1,definition=d},"owner")
            test.eq(code,200)
            status(answer(updated),201)
            local last=status(answer(updated),201)
            local request={id=f.id,action="responses"}
            local _,page=repository.admin(request,"owner")
            test.eq(page.count,101)
            test.eq(#page.responses,100)
            test.eq(page.labels["1"].name,"Name")
            test.eq(page.labels["2"].name,"Updated name")
            request.after=page.responses[100].seq
            local _,tail=repository.admin(request,"owner")
            test.eq(#tail.responses,1)
            test.eq(tail.responses[1].id,last.receipt)
            test.eq(tail.labels["1"],nil)
            test.eq(tail.labels["2"].name,"Updated name")
            request.after=101
            local _,empty=repository.admin(request,"owner")
            test.eq(#empty.responses,0)
            request.after=-1
            local invalid=repository.admin(request,"owner")
            test.eq(invalid,400)
        end)
        test.it("rejects invalid workflow boundaries instead of replaying history",function()
            local f = publish()
            status(answer(f),201)
            for _,value in ipairs({"-1","1.2","first","1e3",true}) do
                local batch = repository.pull({config={form_id=f.id,after_seq=value}})
                test.eq(batch.error.code,"invalid")
            end
            local batch = repository.pull({config={form_id=f.id,backfill_since="yesterday"}})
            test.eq(batch.error.code,"invalid")
        end)
        test.it("pins workflow activation before the first poll",function()
            local f=publish()
            status(answer(f),201)
            local _,current=repository.admin({action="get",id=f.id},"editor")
            local second=status(answer(f),201)
            local req={config={form_id=f.id,after_seq=tostring(current.seq)},cursor={phase="live"}}
            local batch=repository.pull(req)
            test.eq(#batch.items,1)
            test.eq(batch.items[1].item_key,second.receipt)
            req.config.backfill_since="2099-01-01T00:00:00Z"
            test.eq(#repository.pull(req).items,0)
        end)
        test.it("advances workflow cursors once and scopes by placement",function()
            local d=document()
            d.placement="siteA"
            local f=publish(d)
            local req={config={form_id=f.id,placement="siteA"},cursor={phase="live"}}
            status(answer(f),201)
            local first=repository.pull(req)
            test.eq(#first.items,0)
            req.cursor=first.next_cursor
            local response=status(answer(f),201)
            local batch=repository.pull(req)
            test.eq(#batch.items,1)
            test.eq(batch.items[1].dedup_key,response.receipt)
            req.cursor=batch.next_cursor
            test.eq(#repository.pull(req).items,0)
            req.cursor=nil
            req.config.placement="siteB"
            test.eq(#repository.pull(req).items,0)
        end)
    end)
end
return {run=test.run_cases(define)}
