-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Construct an allowlisted Engine request. Never forward caller-supplied HostConfig.
local M = {}
-- Docker requires an empty object. Match userspace/docker lib/spec.lua.
local function empty_object()
    local obj = {}
    obj.placeholder = true
    obj.placeholder = nil
    return obj
end
local function image_ref(value)
    return type(value) == "string" and #value <= 255 and value:match("^[%w][%w_./:@-]*$") and not value:find("..", 1, true)
end
local function name(value)
    return type(value) == "string" and #value <= 128 and value:match("^[%w][%w_.-]*$") ~= nil
end
function M.pull(client, image)
    if not image_ref(image) or image:find("@", 1, true) then return nil, "invalid" end
    local repo, tag = image:match("^(.+):([^/:]+)$")
    local events, err = client:pull_image(repo or image, tag or "latest")
    if not events or #events == 0 then return nil, err end
    for _, event in ipairs(events) do
        if event.error or event.errorDetail then return nil, "registry" end
    end
    return true
end
local function spec(s, stack)
    if type(s) ~= "table" or not name(s.name) or not image_ref(s.image) then return nil end
    local policy = s.policy or "no"
    if policy ~= "always" and policy ~= "no" and policy ~= "unless-stopped" and policy ~= "on-failure" then return nil end
    local host = {RestartPolicy={Name=policy}}
    local config = {Image=s.image, HostConfig=host}
    if stack then
        config.Labels = {["com.docker.compose.project"]=stack, ["com.docker.compose.service"]=s.name}
    end
    if s.env and s.env ~= "" then
        if type(s.env) ~= "string" then return nil end
        local vars = {}
        for line in s.env:gmatch("[^\r\n]+") do
            if not line:match("^[%a_][%w_]*=") then return nil end
            table.insert(vars, line)
        end
        config.Env = vars
    end
    if s.volume and s.volume ~= "" then
        if not name(s.volume) or type(s.mount) ~= "string" or not s.mount:match("^/[%w_./-]+$") then return nil end
        host.Mounts = {{Type="volume", Source=s.volume, Target=s.mount}}
    end
    if s.network and s.network ~= "" then
        if not name(s.network) or s.network == "host" then return nil end
        host.NetworkMode = s.network
    end
    if s.ports and s.ports ~= "" then
        if type(s.ports) ~= "string" then return nil end
        local exposed, bindings = {}, {}
        for pair in (s.ports .. ","):gmatch("(.-),") do
            local a, b = pair:match("^%s*(%d+):(%d+)%s*$")
            local x, y = tonumber(a), tonumber(b)
            if not x or not y or x < 1 or y < 1 or x > 65535 or y > 65535 then return nil end
            local target = tostring(y) .. "/tcp"
            if bindings[target] then return nil end
            exposed[target] = empty_object()
            bindings[target] = {{HostIp="127.0.0.1", HostPort=tostring(x)}}
        end
        config.ExposedPorts, host.PortBindings = exposed, bindings
    end
    return config
end

function M.run(client, body)
    local project = body.action == "compose"
    local services = body.services
    if not project then services = {body} end
    if not name(body.name) or type(services) ~= "table" or #services < 1 or #services > 20 then return nil, "invalid" end
    local plans, seen = {}, {}
    for _, service in ipairs(services) do
        local config = spec(service, project and body.name or nil)
        if not config or seen[service.name] then return nil, "invalid" end
        seen[service.name] = true
        local container = project and (body.name .. "-" .. service.name) or service.name
        table.insert(plans, {config=config, name=container, alias=service.name})
    end
    local created, network = {}, nil
    if project then
        local networks, err = client:list_networks()
        if not networks then return nil, err end
        for _, existing in ipairs(networks) do
            if existing.Name == body.name .. "-net" then return nil, "network_exists" end
        end
        local net, net_err = client:create_network(body.name .. "-net", "bridge")
        if not net or not net.Id then return nil, net_err end
        network = net.Id
    end
    local function rollback(cause)
        local complete = true
        for i = #created, 1, -1 do
            local ok, removed = pcall(client.remove_container, client, created[i], true)
            if not ok or not removed then complete = false end
        end
        if network then
            local ok, removed = pcall(client.remove_network, client, network)
            if not ok or not removed then complete = false end
        end
        if not complete then return nil, "cleanup" end
        return nil, cause
    end
    for _, plan in ipairs(plans) do
        if network then
            plan.config.HostConfig.NetworkMode = network
            plan.config.NetworkingConfig = {EndpointsConfig={[network]={Aliases={plan.alias}}}}
        end
        local ok, result, err = pcall(client.create_container, client, plan.config, {name=plan.name})
        if not ok or not result or not result.Id then return rollback(err) end
        table.insert(created, result.Id)
    end
    for _, id in ipairs(created) do
        local ok, started, err = pcall(client.start_container, client, id)
        if not ok or not started then return rollback(err) end
    end
    return true
end
return M
