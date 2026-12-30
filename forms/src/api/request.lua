-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local security = require("security")
local json = require("json")
local logger = require("logger"):named("kickside.forms")
local client = require("client")

local function handle(mode)
    local req,res=http.request(),http.response()
    if not req or not res then return end
    res:set_header("Cache-Control","no-store")
    res:set_header("Referrer-Policy","no-referrer")
    res:set_header("X-Content-Type-Options","nosniff")
    local function send(code,data)
        res:set_status(code)
        res:set_content_type(http.CONTENT.JSON)
        res:write_json(data)
    end
    local current=security.actor()
    if not current or not security.can("access","kickside.forms:"..mode..".endpoint") then
        return send(403,{message="Forms permission required."})
    end
    local content=req:header("Content-Type") or ""
    if (content:lower() .. ";"):match("^%s*([^;]-)%s*;") ~= "application/json" then return send(415,{message="Expected JSON."}) end
    local raw,err=req:body()
    if err or not raw or #raw>1450000 then return send(413,{message="Request too large."}) end
    local b=json.decode(raw)
    if type(b)~="table" or b.action=="shell" or (#raw>262144 and b.action~="upload") then
        return send(400,{message="Invalid request."})
    end
    local service, open_err = client.open()
    if open_err or not service then
        logger:error("Cannot open Forms service", {reason=tostring(open_err)})
        return send(503,{message="Forms unavailable."})
    end
    local result, operation_err
    if mode == "admin" then
        result, operation_err = service:admin(b)
    else
        result, operation_err = service:respond(b)
    end
    if operation_err or not result then
        logger:error("Forms request failed", {mode=mode,reason=tostring(operation_err)})
        return send(503,{message="Forms unavailable. Retry with the same request."})
    end
    local code, data = result.status, result.body
    send(code,data)
end
return {
    admin=function() return handle("admin") end,
    respond=function() return handle("respond") end,
}
