-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local client = require("client")
local request = require("request")
local types = require("types")

local function share_input(body: types.Record): types.ShareRequest
    if type(body.subject) == "table" then return (body :: unknown) :: types.ShareRequest end
    local mask: integer? = type(body.access_mask) == "number" and math.tointeger(body.access_mask) or nil
    return {
        subject = {
            subject_id = tostring(body.subject_id or ""),
            subject_type = tostring(body.subject_type or ""),
        },
        access_mask = mask,
    }
end

local function handler()
    return request.handle(nil, function(req)
        local method, method_err = req:method()
        if method_err then return nil, method_err end
        local sharing, open_err = client.library_sharing()
        if open_err then return nil, open_err end
        local service = sharing :: types.LibrarySharing
        if method == "GET" then return service:list_access() end
        if method ~= "PUT" and method ~= "POST" and method ~= "DELETE" then
            return nil, request.invalid("Unsupported sharing method")
        end
        local body, read_err = request.body(req)
        if read_err then return nil, read_err end
        if method == "POST" then
            local input = share_input(body :: types.Record)
            if (body :: types.Record).action == "revoke" then return service:revoke(input) end
            return service:share(input)
        end
        local input = (body :: unknown) :: types.ShareRequest
        if method == "PUT" then return service:share(input) end
        return service:revoke(input)
    end, nil, function(req, res, result)
        local method = req:method()
        res:set_status(200)
        if method == "GET" and type(result) == "table" then
            local listed = result :: types.LibraryAccess
            res:write_json({success = true, data = listed, access = listed.access})
            return nil
        end
        res:write_json({success = true, data = result})
        return nil
    end)
end

return {handler = handler}
