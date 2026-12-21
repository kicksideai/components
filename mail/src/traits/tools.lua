-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local types = require("types")
local client = require("client")
local ctx = require("ctx")
local contract = require("contract")

local AGENT_RESOLVER = "wippy.agent:resolver"

-- The agent's title now; an agent the resolver does not know has none.
local function agent_title(agent_id: string): (string?, error?)
    local definition, contract_err = contract.get(AGENT_RESOLVER)
    if contract_err then return nil, contract_err end
    local resolver, open_err = definition:open()
    if open_err then return nil, open_err end
    local spec, resolve_err = resolver:resolve({agent_id = agent_id})
    if resolve_err and resolve_err:kind() ~= errors.NOT_FOUND then return nil, resolve_err end
    local name = type(spec) == "table" and spec.name or nil
    return types.origin_text(name) and name :: string or "", nil
end

-- Who is sending, as the call context states it. A workflow run names itself over the agent inside it.
local function call_origin(): (types.Origin?, error?)
    local run = ctx.get("run_context")
    if type(run) == "table" and type(run.run_id) == "string" and run.run_id ~= "" then
        local ref = run.flow_ref
        local title = type(ref) == "table" and ref.title or nil
        return {kind = "workflow", id = run.run_id, label = types.origin_text(title) and title :: string or ""}, nil
    end
    local agent_id = ctx.get("agent_id")
    if type(agent_id) ~= "string" or agent_id == "" then return nil, nil end
    local title, err = agent_title(agent_id)
    if err then return nil, err end
    return {kind = "agent", id = agent_id, label = title :: string}, nil
end

local function list_templates(): (types.ToolTemplateList?, error?)
    local mailer, err = client.mailer()
    if not mailer then return nil, err end
    local result, list_err = mailer:list_templates()
    if list_err then return nil, list_err end
    local rows = {}
    for i, template in ipairs(result.templates) do
        rows[i] = {name = template.name, title = template.title, description = template.description}
    end
    return {templates = rows}, nil
end

local function send(input: types.SendRequest): (types.SendResult?, error?)
    if type(input) == "table" then
        local origin, origin_err = call_origin()
        if origin_err then return nil, origin_err end
        input.origin = origin
    end
    local mailer, err = client.mailer()
    if not mailer then return nil, err end
    return mailer:send(input)
end

local function get_template(input: types.TemplateRequest): (types.Template?, error?)
    local mailer, err = client.mailer()
    if not mailer then return nil, err end
    return mailer:get_template(input)
end

local function preview(input: types.PreviewRequest): (types.PreviewResult?, error?)
    local mailer, err = client.mailer()
    if not mailer then return nil, err end
    return mailer:preview(input)
end

return {send = send, list_templates = list_templates, get_template = get_template, preview = preview}
