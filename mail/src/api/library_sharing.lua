-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local client = require("client")
local request = require("request")
local types = require("types")

local function handler()
    return request.handle(client.require_sharing, function(req)
        local method, method_err = req:method()
        if method_err then return nil, method_err end
        local sharing, open_err = client.library_sharing()
        if open_err then return nil, open_err end
        local service = sharing :: types.LibrarySharing
        if method == "GET" then return service:list_access() end
        if method ~= "PUT" and method ~= "DELETE" then return nil, request.invalid("Unsupported sharing method") end
        local body, read_err = request.body(req)
        if read_err then return nil, read_err end
        local input = (body :: unknown) :: types.ShareRequest
        if method == "PUT" then return service:share(input) end
        return service:revoke(input)
    end)
end

return {handler = handler}
