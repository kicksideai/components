-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local test = require("test")
local engine = require("engine")
local deploy = require("deploy")
local config = '{"beta":"/example/b.sock","alpha":"/example/a.sock"}'

local function define()
    test.describe("Docker permissions", function()
        test.it("lists only configured names in stable order", function()
            local status, data = engine.dispatch({action="hosts"}, {}, config)
            test.eq(status, 200)
            test.eq(data.hosts[1], "alpha")
            test.eq(data.hosts[2], "beta")
            test.is_nil(data.hosts.alpha)
        end)
        test.it("rejects a missing host and does not auto-select a socket", function()
            local status = engine.dispatch({action="inventory"}, {}, config)
            test.eq(status, 404)
            status = engine.dispatch({action="inventory", host="not-configured"}, {}, config)
            test.eq(status, 404)
            status = engine.dispatch({action="inventory", host="alpha"}, {}, '{"alpha":""}')
            test.eq(status, 503)
        end)
        test.it("fails closed for unknown operations", function()
            local status = engine.dispatch({action="other"}, {manage=true}, config)
            test.eq(status, 400)
        end)
        test.it("checks the specific grant before contacting an engine", function()
            local operations = {
                logs={"logs"}, exec={"exec"}, operate={"Start","Stop","Pause","Resume","Restart"},
                manage={"Remove","create","compose","pull","removeImage","createNetwork","removeNetwork","createVolume","removeVolume"}
            }
            for right, actions in pairs(operations) do
                local others = {operate=true, manage=true, exec=true, logs=true}
                others[right] = nil
                for _, action in ipairs(actions) do
                    local status = engine.dispatch({action=action}, others, config)
                    test.eq(status, 403, action)
                    status = engine.dispatch({action=action}, {[right]=true}, config)
                    test.eq(status, 404, action)
                end
            end
        end)
    end)
    test.describe("Engine responses", function()
        test.it("exposes health without private configuration, paths or process output", function()
            local info = engine.inspection({Config={Image="api",Env={"SECRET"},Cmd={"SECRET"}},
                HostConfig={Binds={"SECRET"}},Mounts={{Source="SECRET"}},
                State={Health={Status="healthy",Log={"SECRET"}},Error="SECRET"}})
            test.eq(info.state.health, "healthy")
            test.eq(info.image, "api")
            test.is_nil(json.encode(info):find("SECRET", 1, true))
        end)
        test.it("classifies failures without leaking daemon details", function()
            for reason, code in pairs({["HTTP 409"]=409,["HTTP 404"]=404,["HTTP 400"]=400,
                    ["HTTP 500: bind: address already in use"]=409,["deadline exceeded"]=504,["other"]=502}) do
                local status, data = engine.failure(reason .. ": PRIVATE", "create")
                test.eq(status, code)
                test.is_nil(data.message:find("PRIVATE", 1, true))
            end
        end)
        test.it("reports incomplete cleanup after a failed start", function()
            local client = {}
            function client:create_container() return {Id="new"} end
            function client:start_container() return nil, "HTTP 409" end
            function client:remove_container() return nil, "error" end
            local _, err = deploy.run(client,{action="create",name="api",image="app:v1"})
            test.eq(err,"cleanup")
        end)
    end)
    test.describe("Docker deployments", function()
        test.it("validates the entire plan before creating resources", function()
            local result, err = deploy.run({}, {action="compose", name="site", services={
                {name="api",image="app:v1"}, {name="db",image="db:v1",ports="65536:80"}
            }})
            test.is_nil(result)
            test.eq(err, "invalid")
        end)
        test.it("only sends supported configuration and binds ports on loopback", function()
            local client = {}
            function client:create_container(spec, opts)
                test.eq(opts.name, "api")
                test.eq(json.encode(spec.ExposedPorts), [[{"80/tcp":{}}]])
                test.eq(spec.HostConfig.PortBindings["80/tcp"][1].HostIp, "127.0.0.1")
                test.eq(spec.HostConfig.PortBindings["80/tcp"][1].HostPort, "8080")
                test.is_nil(spec.HostConfig.Extra)
                test.is_nil(spec.Extra)
                return {Id="new"}
            end
            function client:start_container(id) return id == "new" end
            test.is_true(deploy.run(client, {action="create",name="api",image="app:v1",ports="8080:80",Extra="ignored",HostConfig={Extra=true}}))
        end)
        test.it("rejects missing services and conflicting stack networks before creation", function()
            local client = {}
            function client:list_networks() return {{Name="site-net"}} end
            local request = {action="compose",name="site",image="app:v1"}
            local _, err = deploy.run(client, request)
            test.eq(err, "invalid")
            request.services = {{name="api",image="app:v1"}}
            _, err = deploy.run(client, request)
            test.eq(err, "network_exists")
        end)
        test.it("rolls back only newly created IDs on start failure", function()
            local removed, client = {}, {}
            function client:list_networks() return {} end
            function client:create_network() return {Id="new-network"} end
            function client:create_container(spec, opts) return {Id=opts.name} end
            function client:start_container(id) return id ~= "site-db" end
            function client:remove_container(id) table.insert(removed,id) end
            function client:remove_network(id) table.insert(removed,id) end
            local result = deploy.run(client,{action="compose",name="site",services={
                {name="api",image="app:v1"}, {name="db",image="db:v1"}
            }})
            test.is_nil(result)
            test.eq(table.concat(removed,","), "site-db,site-api,new-network")
        end)
        test.it("recognizes registry errors inside successful HTTP streams", function()
            local client = {}
            function client:pull_image(repo, tag)
                test.eq(repo, "registry:5000/api")
                test.eq(tag, "v1")
                return {{status="pulling"},{error="failed"}}
            end
            test.is_nil(deploy.pull(client, "registry:5000/api:v1"))
        end)
    end)
end
return {run=test.run_cases(define)}
