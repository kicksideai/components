-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local security = require("security")
local json = require("json")
local env = require("env")
local engine = require("engine")
local audit = require("logger"):named("kickside.docker.audit")

local function endpoint(group)
    return "kickside.docker:" .. group .. ".endpoint"
end

local function handle(group)

    local req, res = http.request(), http.response()
    if not req or not res then return end
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")
    local function send(code, data)
        res:set_status(code)
        res:write_json(data)
    end
    local actor = security.actor()
    if not actor or security.can("access", "kickside.docker:page") ~= true or security.can("access", endpoint("inventory")) ~= true then
        return send(403, {message = "View Docker permission required"})
    end
    local body
    if group == "inventory" then
        body = {action=req:query("action"), host=req:query("host"), id=req:query("id")}
    else
        local text, read_err = req:body()
        if read_err or not text or #text > 65536 then return send(400, {message = "Invalid request body"}) end
        body = json.decode(text)
        if type(body) ~= "table" then return send(400, {message = "Expected JSON object"}) end
    end
    if (engine.permission(body.action) or "inventory") ~= group then
        return send(400, {message="Operation does not belong to this endpoint"})
    end
    local rights = {}
    for _, key in ipairs({"logs", "operate", "manage", "exec"}) do
        rights[key] = security.can("access", endpoint(key)) == true
    end
    local config, config_err = env.get("kickside.docker:engines")
    if config_err then return send(503, {message = "Engine configuration unavailable"}) end
    local ok, status, data = pcall(engine.dispatch, body, rights, config)
    if not ok then status, data = 502, {message = "Engine response could not be processed"} end
    if engine.permission(body.action) then
        -- Request bodies, environment variables, socket paths, logs and commands are never audit fields.
        audit:info("Docker operation", {
            actor_id = actor:id(), operation = body.action, status = status,
            engine = engine.name(body.host) and body.host or "", target = engine.name(body.id) and body.id or (engine.name(body.name) and body.name or ""),
        })
    end
    send(status, data)
end
return {
    inventory = function() return handle("inventory") end,
    logs = function() return handle("logs") end,
    operate = function() return handle("operate") end,
    manage = function() return handle("manage") end,
    exec = function() return handle("exec") end,
}
