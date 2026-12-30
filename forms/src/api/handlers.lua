-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local client = require("client")
local request = require("request")
type Operation = (request.Body) -> (unknown?, error?)

local function handle(run: Operation)
    local req, res = http.request(), http.response()
    if not req or not res then return end
    request.guard(res)
    local body, err = request.read(req)
    local result
    if body then result, err = run(body) end
    request.send(res, result, err)
end

return {
    admin = function() return handle(client.admin) end,
    respond = function() return handle(client.respond) end,
}
