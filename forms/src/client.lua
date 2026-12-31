-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The entrance of Forms for its own endpoints and for the public listener.
local funcs = require("funcs")
local types = require("types")
local M = {}

function M.admin(body: types.Command): (unknown?, error?)
    return funcs.call("kickside.forms.command:admin", body)
end

function M.respond(body: types.Command): (unknown?, error?)
    return funcs.call("kickside.forms.command:respond", body)
end

function M.visit(body: types.Command, origin: string?): (unknown?, error?)
    return funcs.call("kickside.forms.command:visit", {body = body, origin = origin})
end

return M
