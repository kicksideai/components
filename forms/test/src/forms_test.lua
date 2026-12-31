-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local forms=require("forms_client")
local people=require("people")
local requests=require("requests")
local schema=require("schema")
local test=require("test")
local uuid=require("uuid")
local document,publish,answer,status,admin=forms.document,forms.publish,forms.answer,forms.visit,forms.admin
local origin=forms.ORIGIN

local function pull(person,config,cursor)
    local page=assert(forms.pull(person,{config=config,cursor=cursor}))
    test.is_true(page.success,page.error and page.error.message)
    return page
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
            local owner=people.person()
            local ref={provider="app:custom_provider",id="review",revision="stable"}
            local value=admin(owner,{action="resolve",ref=ref},200)
            test.eq(value.definition.title,"Review")
            ref.revision="unknown"
            admin(owner,{action="resolve",ref=ref},404)
            local packaged=admin(owner,{action="resolve",ref={provider="kickside.forms:registry_provider",id="kickside.forms:contact",revision="1"}},200)
            test.eq(packaged.definition.title,"Contact us")
        end)
        test.it("keeps a published snapshot while editing and rejects stale writes",function()
            local owner=people.person()
            local f=publish(owner)
            local d=document()
            d.title="Updated"
            local edit={action="save",id=f.id,definition=d,version=1}
            admin(owner,edit,200)
            edit.definition.title="Refused"
            admin(owner,edit,409)
            edit.definition.title="Updated"
            local opened=status({action="open",id=f.id},200)
            test.eq(opened.definition.title,"Intake")
            edit.version=2
            edit.action="publish"
            admin(owner,edit,200)
            status(answer(f),409)
            local old=admin(owner,{action="resolve",ref={provider="kickside.forms:database_provider",id=f.id,revision="1"}},200)
            test.eq(old.definition.title,"Intake")
        end)
        test.it("keeps owner editors separate across reads, writes and provider resolution",function()
            local owner,other=people.person(),people.person()
            local f=publish(owner)
            for _,action in ipairs({"get","responses","save","publish","withdraw","erase","invite","revoke","delete"}) do
                admin(other,{action=action,id=f.id,version=1,definition=document(),receipt=f.id,invitation=f.id},403)
            end
            admin(other,{action="resolve",ref={provider="kickside.forms:database_provider",id=f.id,revision="1"}},403)
            test.eq(#admin(other,{action="list"},200).forms,0)
            local listed=admin(owner,{action="list"},200).forms
            test.eq(#listed,1)
            test.eq(listed[1].id,f.id)
            test.eq(listed[1].access,15)
        end)
        test.it("deletes expired answers and keeps fresh responses with their position",function()
            local owner=people.person()
            local f=publish(owner)
            local expired=status(answer(f),201).receipt
            local kept=status(answer(f),201).receipt
            forms.sql("UPDATE kickside_forms_responses SET created='2000-01-01T00:00:00Z' WHERE id=$1",{expired})
            local report=assert(owner.call("kickside.forms.command:retire",nil,"app:probe_calls"))
            test.is_true(report.success,report.error)
            test.is_true(report.deadline_ms>0)
            local page=admin(owner,{action="responses",id=f.id},200)
            test.eq(page.count,1)
            test.eq(#page.responses,1)
            test.eq(page.responses[1].id,kept)
            test.eq(page.responses[1].seq,2)
        end)
        test.it("pages the catalog and publication history with literal searches",function()
            local owner=people.person()
            local d=document()
            local name="Intake %_!"..uuid.v4()
            d.title=name
            local f=publish(owner,d)
            for i=2,51 do
                publish(owner,d)
                admin(owner,{action="publish",id=f.id,version=i-1,definition=d},200)
            end
            publish(owner,document())
            local req={action="list",search=name:lower()}
            local first=admin(owner,req,200)
            test.eq(#first.forms,50)
            test.is_true(first.more)
            req.offset=50
            local last=admin(owner,req,200)
            test.eq(#last.forms,1)
            test.eq(last.more,false)
            for _,item in ipairs(first.forms) do test.is_true(item.id~=last.forms[1].id) end
            req.offset=-1
            admin(owner,req,400)
            local page=admin(owner,{action="get",id=f.id},200)
            test.eq(#page.revisions,50)
            test.is_true(page.older)
            local tail=admin(owner,{action="get",id=f.id,revisionsOffset=50},200)
            test.eq(#tail.revisions,1)
            test.eq(tail.revisions[1].revision,1)
        end)
        test.it("checks branches, multi-select, ordered ranking and pinned scores",function()
            local d=document()
            d.layout="steps"
            d.sections[1].fields={{id="name",type="rating",label="Interest",options={"Low","High"},points={0,5}}}
            d.sections[2]={id="topics",title="More",when={field="name",equals="High"},fields={
                {id="areas",type="multi",label="Areas",options={"A","B"},required=true},
                {id="rank",type="ranking",label="Order",options={"A","B"},required=true}
            }}
            d.outcomes={{minimum=5,message="Welcome"}}
            local owner=people.person()
            local f=publish(owner,d)
            local b=answer(f)
            b.answers.contact[1].values.name="High"
            status(b,400)
            local values={areas={"A","A"},rank={"B"}}
            b.answers.topics={{id="first",values=values}}
            status(b,400)
            values.areas={"A"}
            status(b,400)
            values.rank={"B","A"}
            local accepted=status(b,201)
            test.eq(accepted.ending,"Welcome")
            test.eq(accepted.score,5)
            test.eq(status(b,200).score,5)
            b.request=uuid.v4()
            b.answers.contact[1].values.name="Low"
            status(b,400)
            b.answers.topics=nil
            test.eq(status(b,201).score,0)
            d.sections[1].repeated=true
            test.eq(type(schema.check(d)),"string")
        end)
        test.it("counts enabled public activity without counting retries as new submissions",function()
            local d=document()
            d.insights=true
            local owner=people.person()
            local f=publish(owner,d)
            local event={action="activity",event="view",revision=1,id=f.id}
            status(event,200)
            event.event="completed"
            status(event,400)
            local b=answer(f)
            status(b,201)
            status(b,200)
            local page=admin(owner,{id=f.id,action="responses"},200)
            test.eq(page.counts.view,1)
            test.eq(page.counts.completed,1)
            event.id=publish(owner).id
            event.event="view"
            status(event,400)
        end)
        test.it("requires the configured origin and hides internal forms",function()
            local d=document()
            d.audience="internal"
            local owner=people.person()
            local f=publish(owner,d)
            local open={action="open",id=f.id}
            status(open,404)
            forms.respond(people.person(),open,200)
            status(open,403,"https://other.example")
        end)
        test.it("returns only a receipt on reopening an accepted member request",function()
            local owner,member,another=people.person(),people.person(),people.person()
            local f=publish(owner)
            local b=answer(f)
            local data=forms.respond(member,b,201)
            local open={action="open",id=f.id,revision=f.version,request=b.request}
            local reopened=forms.respond(member,open,200)
            test.eq(reopened.receipt,data.receipt)
            test.is_nil(reopened.definition)
            test.is_nil(forms.respond(another,open,200).receipt)
            local payload=pull(owner,{form_id=f.id}).items[1].payload
            test.eq(payload.request_ref,requests.reference(member.id,f.id,f.version,b.request))
            test.is_true(payload.request_ref~=requests.reference(another.id,f.id,f.version,b.request))
            test.is_true(payload.request_ref~=requests.reference(member.id,f.id,f.version+1,b.request))
            test.is_nil(payload.actor_id)
            test.is_nil(payload.request_id)
        end)
        test.it("checks typed fields, false, exact decimals and dates",function()
            local d=document()
            d.sections[1].fields={
                {id="amount",label="Amount",type="decimal",required=true},
                {id="enabled",label="Enabled",type="toggle",required=true},
                {id="date",label="Date",type="date",required=true}}
            local b=answer(publish(people.person(),d))
            local v={amount="0.00",enabled=false,date="2025-02-29"}
            b.answers.contact[1].values=v
            test.eq(status(b,400).details.issue.field,"date")
            v.date="2024-02-29"
            v.amount=1
            test.eq(status(b,400).details.issue.field,"amount")
            v.amount="9007199254740993.01"
            status(b,201)
        end)
        test.it("rejects inactive and extra values and points at a failing row",function()
            local d=document()
            d.sections[1].repeated=true
            d.sections[1].fields[2]={id="company",label="Company",type="text",required=true,when={field="name",equals="Business"}}
            local b=answer(publish(people.person(),d))
            local rows=b.answers.contact
            rows[1].values.company="hidden"
            status(b,400)
            rows[1].values.company=nil
            rows[2]={id="b",values={name="Business"}}
            test.eq(status(b,400).details.issue.rowId,"b")
            rows[2].values.company="Example"
            rows[2].values.extra=true
            status(b,400)
            rows[2].values.extra=nil
            rows[2].id="a"
            status(b,400)
            rows[2].id="b"
            status(b,201)
        end)
        test.it("keeps retries idempotent and rejects changed answers",function()
            local b=answer(publish(people.person()))
            local data=status(b,201)
            test.eq(status(b,200).receipt,data.receipt)
            b.answers.contact[1].values.name="Different"
            status(b,409)
        end)
        test.it("revokes invitations and permits one accepted submission",function()
            local d=document()
            d.audience="invite"
            local owner=people.person()
            local f=publish(owner,d)
            local function create()
                local item=admin(owner,{action="invite",id=f.id},200)
                return item.url:match("#invite=(.+)$")
            end
            local b=answer(f)
            status(b,403)
            b.token=create()
            local invite_id=b.token:match("^([^.]+)")
            test.eq(admin(owner,{action="get",id=f.id},200).invitations[1].id,invite_id)
            admin(owner,{action="revoke",id=f.id,invitation=invite_id},200)
            test.eq(#admin(owner,{action="get",id=f.id},200).invitations,0)
            status(b,403)
            b.token=create()
            local result=status(b,201)
            test.eq(status(b,200).receipt,result.receipt)
            b.request=uuid.v4()
            status(b,409)
        end)
        test.it("names the questions of an answered revision in the order of its form",function()
            local owner=people.person()
            local d=document()
            d.sections={{id="visit",title="Visit",fields={{id="zone",type="text",label="Zone"},{id="arrival",type="text",label="Arrival"}}},
                {id="contact",title="Contact",fields={{id="name",type="text",label="Name"}}}}
            local form=publish(owner,d)
            local sent=answer(form)
            sent.answers={visit={{id="a",values={arrival="Noon",zone="North"}}},contact={{id="a",values={name="Mira"}}}}
            status(sent,201)
            d.sections={d.sections[2],d.sections[1]}
            admin(owner,{action="publish",id=form.id,version=1,definition=d},200)
            local page=admin(owner,{id=form.id,action="responses"},200)
            local order={}
            for _,section in ipairs(page.sections["1"]) do
                table.insert(order,section.id..":"..section.title)
                for _,field in ipairs(section.fields) do table.insert(order,field.id..":"..field.label) end
            end
            test.eq(table.concat(order," "),"visit:Visit zone:Zone arrival:Arrival contact:Contact name:Name")
        end)
        test.it("pages responses with the labels of only the revisions in range",function()
            local owner=people.person()
            local f=publish(owner)
            status(answer(publish(owner)),201)
            for _=1,99 do status(answer(f),201) end
            local d=document()
            d.sections[1].fields[1].label="Updated name"
            local updated=admin(owner,{action="publish",id=f.id,version=1,definition=d},200)
            status(answer(updated),201)
            local last=status(answer(updated),201)
            local request={id=f.id,action="responses"}
            local page=admin(owner,request,200)
            test.eq(page.count,101)
            test.eq(#page.responses,100)
            test.is_true(page.more)
            test.eq(page.sections["1"][1].fields[1].label,"Name")
            test.eq(page.sections["2"][1].fields[1].label,"Updated name")
            request.after=page.responses[100].seq
            local tail=admin(owner,request,200)
            test.eq(#tail.responses,1)
            test.is_false(tail.more)
            test.eq(tail.responses[1].id,last.receipt)
            test.eq(tail.sections["1"],nil)
            test.eq(tail.sections["2"][1].fields[1].label,"Updated name")
            request.after=101
            test.eq(#admin(owner,request,200).responses,0)
            request.after=-1
            admin(owner,request,400)
        end)
        test.it("rejects invalid workflow boundaries instead of replaying history",function()
            local owner=people.person()
            local f=publish(owner)
            status(answer(f),201)
            for _,value in ipairs({"-1","yesterday","2026-13-01T00:00:00Z",true}) do
                local batch=assert(forms.pull(owner,{config={form_id=f.id,backfill_since=value}}))
                test.eq(batch.error.code,"invalid_config")
            end
        end)
        test.it("pins workflow activation before the first poll",function()
            local owner=people.person()
            local f=publish(owner)
            local first=status(answer(f),201)
            forms.sql("UPDATE kickside_forms_responses SET created='2000-01-01T00:00:00Z' WHERE id=$1",{first.receipt})
            local second=status(answer(f),201)
            local config={form_id=f.id,backfill_since="2020-01-01T02:00:00+02:00"}
            local batch=pull(owner,config)
            test.eq(#batch.items,1)
            test.eq(batch.items[1].item_key,second.receipt)
            config.backfill_since="2099-01-01T00:00:00Z"
            test.eq(#pull(owner,config).items,0)
        end)
        test.it("advances workflow cursors once and scopes by placement",function()
            local d=document()
            d.placement="siteA"
            local owner=people.person()
            local f=publish(owner,d)
            local config={form_id=f.id,placement="siteA"}
            local first=status(answer(f),201)
            local batch=pull(owner,config)
            test.eq(#batch.items,1)
            test.eq(batch.items[1].dedup_key,first.receipt)
            local second=status(answer(f),201)
            local rest=pull(owner,config,batch.next_cursor)
            test.eq(#rest.items,1)
            test.eq(rest.items[1].dedup_key,second.receipt)
            test.eq(#pull(owner,config,rest.next_cursor).items,0)
            config.placement="siteB"
            test.eq(#pull(owner,config).items,0)
        end)
    end)
end
return {run=test.run_cases(define)}
