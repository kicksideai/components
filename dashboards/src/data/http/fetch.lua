-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local compress = require("compress")
local http_client = require("http_client")
local registry = require("registry")
local guard = require("guard")

local function check_response(response, settings, host_guard)
    local status = response.status_code
    if type(response.url) ~= "string" or (host_guard and not guard.validate(response.url, settings.max_url_bytes))
        or (status >= 300 and status < 400) then
        return { failure = "Redirect target was refused" }
    end
    if status < 200 or status >= 300 then return { failure = "HTTP status was unsuccessful", cause = "bad_status", status = status } end

    local headers = {}
    for key, value in pairs(response.headers or {}) do
        headers[key:lower()] = type(value) == "table" and value[1] or value
    end
    local encoding = headers["content-encoding"]
    local body = response.body
    if type(body) ~= "string" or response.truncated or #body > settings.max_body_bytes
        or (tonumber(response.body_size) or 0) > settings.max_body_bytes
        or (tonumber(headers["content-length"]) or 0) > settings.max_body_bytes then
        return { failure = "HTTP body exceeds the size limit", cause = "too_large" }
    end
    if encoding then
        encoding = encoding:lower()
        if encoding == "gzip" then
            body = compress.gzip.decode(body, { max_size = settings.max_body_bytes })
            if not body or #body > settings.max_body_bytes then
                return { failure = "Gzip body is invalid or exceeds the size limit", cause = "too_large" }
            end
        elseif encoding ~= "identity" then
            return { failure = "Unsupported HTTP content encoding" }
        end
    end
    return { body = body, etag = headers.etag, modified = headers["last-modified"] }
end

local function request_options(settings)
    return {
        timeout = settings.timeout_seconds,
        max_response_body = settings.max_body_bytes + 1,
        -- An explicit encoding keeps the client from decompressing before the wire size check.
        headers = { ["Accept"] = "application/json", ["Accept-Encoding"] = "gzip, identity" },
    }
end

local function get(url, host_guard)
    local entry = registry.get("kickside.dashboards.data:http_settings")
    if not entry then return { failure = "HTTP settings are unavailable" } end
    local settings = entry.meta
    if host_guard == nil then host_guard = settings.host_guard end

    local response, err = http_client.get(url, request_options(settings))
    if err or not response then
        if errors.is(err, errors.PERMISSION_DENIED) then
            local message = err:message():lower()
            local details = err:details()
            local denied_url = type(details) == "table" and details.url
            if message:find("redirect target", 1, true)
                or (type(denied_url) == "string" and denied_url:match("^https?://") and denied_url ~= url) then
                return { failure = "Redirect target was refused" }
            end
            return { failure = "Address was refused", refused = true }
        end
        -- A name that does not exist looks the same as a private one: the user must not learn which.
        local reason = tostring(err):lower()
        if reason:find("no such host", 1, true) or reason:find("server misbehaving", 1, true) then
            return { failure = "Address was refused", refused = true }
        end
        local timed_out = errors.is(err, errors.TIMEOUT) or reason:find("timeout", 1, true) ~= nil
            or reason:find("deadline exceeded", 1, true) ~= nil
        if reason:find("body too large", 1, true) then
            return { failure = "HTTP body exceeds the size limit", cause = "too_large" }
        end
        return { failure = "HTTP request failed", timeout = timed_out or nil, cause = timed_out and "timeout" or nil }
    end
    return check_response(response, settings, host_guard)
end

return { get = get, check_response = check_response, request_options = request_options }
