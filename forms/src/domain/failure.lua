-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Native errors of Forms. The kind decides the HTTP status and the pull code.
local M = {}

local function make(kind: string, message: string, code: string?, retryable: boolean?, issue: unknown?): error
    return errors.new({kind = kind, message = message, retryable = retryable == true, details = {code = code, issue = issue}}) :: error
end

function M.invalid(message: string, code: string?, issue: unknown?): error
    return make(errors.INVALID, message, code or "invalid_request", false, issue)
end
function M.absent(message: string?): error
    return make(errors.NOT_FOUND, message or "Form unavailable.", "form_unavailable")
end
function M.denied(message: string, code: string?): error
    return make(errors.PERMISSION_DENIED, message, code or "permission_denied")
end
function M.conflict(message: string, code: string): error
    return make(errors.CONFLICT, message, code)
end
function M.unreadable(what: string): error
    return make(errors.INTERNAL, "Stored " .. what .. " cannot be read", "stored_value_unreadable")
end
function M.storage(cause: unknown): error
    return errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "Forms storage failed: " .. tostring(cause),
        details = {code = "storage_unavailable"}}) :: error
end

return M
