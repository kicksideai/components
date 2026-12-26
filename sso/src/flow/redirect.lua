-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Open-redirect guard for the post-login target. A same-origin absolute path is
-- always allowed; an absolute URL is allowed only when it starts with an
-- allowlisted origin. Anything else falls back to "/". Also appends the session
-- handoff as a URL fragment (fragments are not sent to servers, so the token does
-- not land in access logs).

local util = require("sso_util")

local M = {}

-- safe returns a vetted redirect target.
function M.safe(target: unknown, allowlist: { string }?): string
    if type(target) ~= "string" or target == "" then return "/" end
    local t = target :: string
    -- Reject backslashes (browsers normalize "/\host" to "//host"), control
    -- characters (CR/LF/TAB/NUL/DEL), and leading whitespace.
    if t:find("\\", 1, true) or t:find("[%z\1-\31\127]") or t:match("^%s") then
        return "/"
    end
    -- Same-origin absolute path: must start with "/" and not "//" or "/\".
    if t == "/" or t:match("^/[^/\\]") then
        return t
    end
    for _, raw_allowed in ipairs(allowlist or {}) do
        -- Match an allowlisted http(s) origin only at a path/query/fragment boundary,
        -- so a prefix like "https://app.example.com" cannot be over-matched by
        -- "https://app.example.com.evil.com/...".
        if type(raw_allowed) == "string" and raw_allowed:match("^https?://") then
            local allowed = raw_allowed:gsub("/+$", "")
            if allowed ~= "" and t:sub(1, #allowed) == allowed then
                local boundary = t:sub(#allowed + 1, #allowed + 1)
                if boundary == "" or boundary == "/" or boundary == "?" or boundary == "#" then
                    return t
                end
            end
        end
    end
    return "/"
end

-- with_fragment appends "#key=value" to a target, url-encoding the value.
function M.with_fragment(target: string, key: string, value: string): string
    return target .. "#" .. key .. "=" .. util.url_encode(value)
end

return M
