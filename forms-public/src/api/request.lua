-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local logger = require("logger"):named("kickside.forms")
local templates = require("templates")
local client = require("client")
local request = require("request")
type Shell = {template: string, title: string, frame: string}

-- page renders the hosted form around the shared runtime.
local function page(res: http.Response, shell: Shell): error?
    local set, err = templates.get("kickside.forms.public:templates")
    if err or not set then return err end
    local html, render_err = set:render(shell.template == "split" and "split" or "shell", shell)
    set:release()
    if render_err or not html then return render_err end
    local frame = shell.frame ~= "" and shell.frame or "'none'"
    res:set_header("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors " .. frame)
    res:set_header("Content-Type", "text/html; charset=utf-8")
    res:set_status(200)
    res:write(html)
    return nil
end

local function handle()
    local req, res = http.request(), http.response()
    if not req or not res then return end
    request.guard(res)
    if req:method() == "GET" then
        local shell, err = client.visit({action = "shell", id = req:param("id")})
        local page_err = err or page(res, shell :: Shell)
        if page_err then
            if not err then logger:error("Form page was not rendered", {error = tostring(page_err)}) end
            request.send(res, nil, page_err)
        end
        return
    end
    local body, err = request.read(req)
    local result
    if body then
        body.id = req:param("id")
        result, err = client.visit(body, req:header("Origin"))
    end
    request.send(res, result, err)
end

return {public = handle}
