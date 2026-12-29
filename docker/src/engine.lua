-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local docker = require("docker")
local deploy = require("deploy")
local json = require("json")
local M = {}
local permissions = {
    logs = "logs", exec = "exec", Start = "operate", Stop = "operate", Restart = "operate",
    Pause = "operate", Resume = "operate", Remove = "manage", pull = "manage", create = "manage",
    removeImage = "manage", removeVolume = "manage", removeNetwork = "manage",
    createVolume = "manage", createNetwork = "manage", compose = "manage",
}
function M.permission(action)
    return permissions[action]
end
function M.name(value)
    return type(value) == "string" and #value <= 128 and value:match("^[%w][%w_.-]*$") ~= nil
end
local function valid_id(value)
    return type(value) == "string" and #value == 64 and value:match("^[a-f0-9]+$") ~= nil
end
local function format_container(c)
    local ports, volumes, networks = {}, {}, {}
    for _, port in ipairs(c.Ports or {}) do
        if port.PublicPort then
            table.insert(ports, tostring(port.PublicPort) .. ":" .. tostring(port.PrivatePort) .. "/" .. tostring(port.Type))
        end
    end
    for _, mount in ipairs(c.Mounts or {}) do
        if mount.Type == "volume" and mount.Name then table.insert(volumes, mount.Name) end
    end
    for key in pairs((c.NetworkSettings or {}).Networks or {}) do table.insert(networks, key) end
    table.sort(networks)
    local state = ({running="Running", paused="Paused", exited="Stopped", created="Created",
        restarting="Restarting", dead="Dead", removing="Removing"})[c.State] or "Unknown"
    return {
        id = c.Id, name = ((c.Names or {})[1] or c.Id):gsub("^/", ""), state = state,
        stack = (c.Labels or {})["com.docker.compose.project"] or "", image = c.Image, imageID = c.ImageID,
        ports = table.concat(ports, ", "), volumes = volumes, networks = networks,
        network = table.concat(networks, ", "), volume = table.concat(volumes, ", "), age = c.Status,
    }
end
local function snapshot(client)
    local info = client:system_info()
    local containers = client:list_containers()
    local images = client:list_images()
    local volumes = client:list_volumes()
    local networks = client:list_networks()
    if not info or not containers or not images or not networks or not volumes then return nil end
    local data = {
        info = {Engine = info.ServerVersion, System = info.OperatingSystem, Architecture = info.Architecture,
            Storage = info.Driver, CPUs = info.NCPU, Memory = info.MemTotal},
        rows = {}, Images = {}, Volumes = {}, Networks = {},
    }
    for _, c in ipairs(containers) do table.insert(data.rows, format_container(c)) end
    for _, image in ipairs(images) do
        local tags = image.RepoTags or {}
        table.insert(data.Images, {id = image.Id, name = tags[1] or image.Id, tags = tags, size = image.Size})
    end
    for _, v in ipairs(volumes.Volumes or {}) do
        table.insert(data.Volumes, {id = v.Name, name = v.Name, driver = v.Driver, scope = v.Scope})
    end
    for _, n in ipairs(networks) do
        local subnet = ((n.IPAM or {}).Config or {})[1]
        table.insert(data.Networks, {id = n.Id, name = n.Name, driver = n.Driver, subnet = subnet and subnet.Subnet or ""})
    end
    return data
end
local function stats(c, id)
    local v = c:container_stats(id)
    if not v then return nil end
    local cpu, prev = v.cpu_stats or {}, v.precpu_stats or {}
    local elapsed = (cpu.system_cpu_usage or 0) - (prev.system_cpu_usage or 0)
    local used = ((cpu.cpu_usage or {}).total_usage or 0) - ((prev.cpu_usage or {}).total_usage or 0)
    local mem = v.memory_stats or {}
    local cpu_percent = nil
    if elapsed > 0 and used >= 0 then cpu_percent = used * 100 * (cpu.online_cpus or 1) / elapsed end
    return {cpu = cpu_percent, mem = mem.usage, limit = mem.limit}
end
local function log_tail(c, id)
    local raw = c:get_logs(id, {tail="200", timestamps=true})
    if not raw then return nil end
    local lines = {}
    if raw:sub(2,4) == "\0\0\0" then
        for _, entry in ipairs(docker.parse_logs(raw)) do table.insert(lines, entry.line) end
        raw = table.concat(lines, "\n")
    end
    return {text = raw:sub(-131072)}
end
local function operate(c, b)
    local a, id = b.action, b.id
    if a == "inventory" then return snapshot(c) end
    if a == "create" or a == "compose" then return deploy.run(c, b) end
    if a == "pull" then return deploy.pull(c, b.name) end
    if a == "createNetwork" and M.name(b.name) then return c:create_network(b.name, "bridge") end
    if a == "createVolume" and M.name(b.name) then return c:create_volume(b.name, "local") end
    if a == "removeVolume" and M.name(id) then return c:remove_volume(id, false) end
    if a == "removeImage" and type(id) == "string" and id:sub(1,7) == "sha256:" and valid_id(id:sub(8)) then
        return c:remove_image(id, false)
    end
    if not valid_id(id) then return nil, "invalid" end
    if a == "removeNetwork" then return c:remove_network(id) end
    if a == "stats" then return stats(c, id) end
    if a == "logs" then return log_tail(c, id) end
    if a == "exec" and type(b.command) == "string" and #b.command > 0 and #b.command <= 4096 then
        local out = c:exec_container(id, b.command, {timeout="20s"})
        if not out then return nil end
        return {text = (out.stdout .. "\n" .. out.stderr):sub(1, 65536), code = out.exit_code}
    end
    if a == "Start" then return c:start_container(id) end
    if a == "Stop" then return c:stop_container(id, 10) end
    if a == "Restart" then return c:restart_container(id, 10) end
    if a == "Pause" then return c:pause_container(id) end
    if a == "Resume" then return c:unpause_container(id) end
    if a == "Remove" then return c:remove_container(id, false) end
    return nil, "invalid"
end
function M.dispatch(b, rights, config)
    local key = permissions[b.action]
    if key then
        if rights[key] ~= true then return 403, {message="Missing Docker permission: " .. key} end
    elseif b.action ~= "hosts" and b.action ~= "inventory" and b.action ~= "stats" then
        return 400, {message="Unknown Docker operation"}
    end
    local hosts = json.decode(config or "{}")
    if type(hosts) ~= "table" then return 503, {message="Invalid engine configuration"} end
    local names = {}
    for name, socket in pairs(hosts) do
        if not M.name(name) or type(socket) ~= "string" or not socket:match("^/[^%c]+$") then
            return 503, {message="Invalid engine configuration"}
        end
        table.insert(names, name)
    end
    if b.action == "hosts" then
        table.sort(names)
        return 200, {hosts=names, rights=rights}
    end
    if not M.name(b.host) or not hosts[b.host] then return 404, {message="Engine not configured"} end
    local client = docker.new(hosts[b.host])
    if not client then return 503, {message="Cannot reach the selected Docker Engine"} end
    local result, err = operate(client, b)
    if err == "invalid" then return 400, {message="Invalid Docker request"} end
    if not result then
        return 502, {message = "Docker could not complete " .. b.action .. ". Refresh inventory and check the engine."}
    end
    if key == "manage" or key == "operate" then return 200, {success=true} end
    return 200, result
end
return M
