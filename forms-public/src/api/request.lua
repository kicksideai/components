-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local json = require("json")
local logger = require("logger"):named("kickside.forms")
local templates = require("templates")
local client = require("client")

local function handle()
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
    local shell=req:method()=="GET"
    local b
    if shell then
        b={action="shell"}
    else
        local content=req:header("Content-Type") or ""
        if (content:lower() .. ";"):match("^%s*([^;]-)%s*;") ~= "application/json" then return send(415,{message="Expected JSON."}) end
        local raw,err=req:body()
        if err or not raw or #raw>1450000 then return send(413,{message="Request too large."}) end
        b=json.decode(raw)
        if type(b)~="table" or b.action=="shell" or (#raw>262144 and b.action~="upload") then
            return send(400,{message="Invalid request."})
        end
    end
    b.id=req:param("id")
    local service, open_err = client.open()
    if open_err or not service then
        logger:error("Cannot open Forms service", {reason=tostring(open_err)})
        return send(503,{message="Forms unavailable."})
    end
    local result, operation_err = service:public({body=b,origin=req:header("Origin")})
    if operation_err or not result then
        logger:error("Forms request failed", {mode="public",reason=tostring(operation_err)})
        return send(503,{message="Forms unavailable. Retry with the same request."})
    end
    local code, data = result.status, result.body
    if shell and code==200 then
        local set,err=templates.get("kickside.forms.public:templates")
        if err or not set then return send(503,{message="Template unavailable."}) end
        local html,render_err=set:render(data.template == "split" and "split" or "shell",data)
        set:release()
        if render_err then logger:error("Form template render failed",{reason=tostring(render_err)}) end
        if render_err or not html then return send(503,{message="Form could not be rendered."}) end
        local frame=type(data.frame)=="string" and data.frame~="" and data.frame or "'none'"
        res:set_header("Content-Security-Policy","default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors "..frame)
        res:set_header("Content-Type","text/html; charset=utf-8")
        return res:write(html)
    end
    send(code,data)
end
return {public=handle}
