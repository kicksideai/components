-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The mailbox a call works on: the one selected on the capability, or the one the
-- call names.
local ctx = require("ctx")
local request = require("request")

local M = {}

function M.selected(): string?
    local id = ctx.get("connection_id")
    return type(id) == "string" and id ~= "" and id or nil
end

function M.account(named: unknown): (string?, error?)
    local selected = M.selected()
    if selected then
        if named ~= nil and named ~= selected then
            return nil, errors.new({kind = errors.PERMISSION_DENIED, retryable = false, details = {code = "mailbox_not_selected"},
                message = "This agent reads only the mailbox selected on its capability"})
        end
        return selected, nil
    end
    if named == nil then return nil, request.invalid("account is required; accounts lists the mailboxes") end
    return request.id(named, "account")
end

return M
