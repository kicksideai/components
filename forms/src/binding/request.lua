-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Workflow delivery uses the runner's own Inbox and the public writable ABI.
local answering = require("answering")
local contract = require("contract")
local security = require("security")
local requests = require("requests")
local schema = require("schema")
local uuid = require("uuid")
type Opened = {definition: {title: string}}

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
    local revision=schema.revision(config.revision)
    local request=input.request_id
    if type(id)~="string" or not revision then return invalid("Choose a published form and revision.") end
    if type(request)~="string" or not uuid.validate(request) then
        return invalid("Name this request by a UUID and keep it on a retry.")
    end
    local opened,err=answering.run({action="open",id=id,revision=revision},{actor=actor:id()})
    if err then return nil,err end
    local sink,open_err=contract.open("kickside.inbox.sink:inbox_sink")
    if open_err then return nil,open_err end
    if not sink or not contract.is(sink,"kickside.data:writable") then
        return invalid("Install Inbox to request a form.")
    end
    local item,reference_err=requests.reference(actor:id(),id,revision,request)
    if reference_err then return nil,reference_err end
    local title=(opened :: Opened).definition.title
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
