-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Workflow delivery uses the runner's own Inbox and the public writable ABI.
local client = require("client")
local contract = require("contract")
local security = require("security")
local requests = require("requests")

local function invalid(message)
    return nil,errors.new({kind=errors.INVALID,message=message})
end

local function run(args)
    local actor=security.actor()
    if not actor or not security.can("access","kickside.forms:respond.endpoint") then
        return nil,errors.new({kind=errors.PERMISSION_DENIED,message="Answer workspace forms permission required."})
    end
    if type(args)~="table" or type(args.config)~="table" or type(args.input)~="table" then
        return invalid("Provide a request input and a form configuration.")
    end
    local config=args.config
    local input=args.input
    local id=config.form_id
    local revision=config.revision
    local request=input.request_id
    if type(id)~="string" or #id>96 or not id:match("^[%w_%-]+$") or type(revision)~="number"
        or revision<1 or revision%1~=0 then return invalid("Choose a published form and revision.") end
    if type(request)~="string" or #request<24 or #request>96 or not request:match("^[%w_%-]+$") then
        return invalid("Supply a stable request ID for this submission.")
    end
    local service,err=client.open()
    if err then return nil,err end
    local opened,read_err=service:respond({action="open",id=id})
    if read_err then return nil,read_err end
    if opened.status~=200 or opened.body.revision~=revision or not opened.body.definition then
        return invalid("Form revision unavailable.")
    end
    local sink,open_err=contract.open("kickside.inbox.sink:inbox_sink")
    if open_err then return nil,open_err end
    if not sink or not contract.is(sink,"kickside.data:writable") then
        return invalid("Install Inbox to request a form.")
    end
    local item=requests.reference(actor:id(),id,revision,request)
    local title=opened.body.definition.title
    local receipt,write_err=sink:write({
        origin="kickside.forms:request_form",config={},sink_op="upsert",
        identity_key=item,idempotency_key=item,
        input={item_type="form_request",title=title,content=title,
            metadata={form_id=id,revision=revision,request_id=request}}
    })
    if write_err then return nil,write_err end
    if not receipt or not receipt.success or not receipt.dest_ref or receipt.dest_ref.item_id~=item then
        return nil,errors.new({kind=errors.UNAVAILABLE,message="Inbox did not confirm the request."})
    end
    return {item_id=item,form_id=id,revision=revision,request_id=request}
end
return {run=run}
