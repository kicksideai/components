-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local types = require("types")
local client = require("client")
local ctx = require("ctx")

-- Who is sending, as the call context states it. A workflow run names itself over the agent inside it. The context
-- names an agent by id alone; its title is read where history is shown.
local function call_origin(): types.Origin?
    local run = ctx.get("run_context")
    if type(run) == "table" and type(run.run_id) == "string" and run.run_id ~= "" then
        local ref = run.flow_ref
        local title = type(ref) == "table" and ref.title or nil
        return {kind = "workflow", id = run.run_id, label = types.origin_text(title) and title :: string or ""}
    end
    local agent_id = ctx.get("agent_id")
    if type(agent_id) ~= "string" or agent_id == "" then return nil end
    return {kind = "agent", id = agent_id, label = "Agent"}
end

local function send(input: types.SendRequest): (types.SendResult?, error?)
    if type(input) == "table" then input.origin = call_origin() end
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
