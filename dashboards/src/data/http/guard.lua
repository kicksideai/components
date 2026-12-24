-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function public_ipv4(host)
    local a, b, c, d = host:match("^(%d+)%.(%d+)%.(%d+)%.(%d+)$")
    if not a then return false end
    for _, part in ipairs({ a, b, c, d }) do
        if #part > 3 or (#part > 1 and part:sub(1, 1) == "0") or tonumber(part) > 255 then
            return false
        end
    end
    a, b, c = tonumber(a), tonumber(b), tonumber(c)
    return a > 0 and a < 224 and a ~= 10 and a ~= 127
        and not (a == 100 and b >= 64 and b <= 127)
        and not (a == 169 and b == 254)
        and not (a == 172 and b >= 16 and b <= 31)
        and not (a == 192 and (b == 168 or (b == 0 and (c == 0 or c == 2)) or (b == 88 and c == 99)))
        and not (a == 198 and (b == 18 or b == 19 or (b == 51 and c == 100)))
        and not (a == 203 and b == 0 and c == 113)
end

local function public_ipv6(host)
    local first, second = host:match("^(%x+):(%x*)")
    if not first then return false end
    first = tonumber(first, 16)
    second = tonumber(second, 16) or 0
    if not first or first < 0x2000 or first >= 0x4000 then return false end
    if first == 0x2002 or first == 0x3fff
        or (first == 0x2001 and (second < 0x200 or second == 0xdb8)) then
        return false
    end
    if host:find(":::", 1, true) or host:find("[^:%x]") then return false end
    local compressed = host:find("::", 1, true)
    if compressed and host:find("::", compressed + 2, true) then return false end
    if host:sub(-1) == ":" and host:sub(-2) ~= "::" then return false end
    local groups = 0
    for group in host:gmatch("%x+") do
        if #group > 4 then return false end
        groups = groups + 1
    end
    return (compressed and groups < 8) or groups == 8 and not compressed
end

local function public_name(host)
    if not host:find(".", 1, true) or host:find("%.%.") or host:sub(1, 1) == "."
        or host:sub(-1) == "." or #host > 253 then return false end
    local last
    for label in host:gmatch("[^.]+") do
        if #label > 63 or not label:match("^[a-z0-9-]+$")
            or label:sub(1, 1) == "-" or label:sub(-1) == "-" then return false end
        last = label
    end
    -- A last label of digits only, or one that starts with 0x, is an IP address in a short form.
    -- A real top-level domain is never like that. Letters a to f alone (cbc.ca, abc.de) are fine.
    if last:match("^%d+$") or last:sub(1, 2) == "0x" then return false end
    local suffix = host:match("%.([^.]+)$")
    return suffix ~= "local" and suffix ~= "localhost" and suffix ~= "internal"
end

local function has_unsafe_text(url)
    if url:find("[%s%c\\]") or not utf8.len(url) then return true end
    for _, code in utf8.codes(url) do
        if (code >= 0x80 and code <= 0xa0) or code == 0x1680
            or (code >= 0x2000 and code <= 0x200a) or code == 0x2028 or code == 0x2029
            or code == 0x202f or code == 0x205f or code == 0x3000 then return true end
    end
    return false
end

local function validate(url, max_bytes)
    if type(url) ~= "string" or #url > max_bytes or has_unsafe_text(url) then return nil end
    local authority, tail = url:match("^https://([^/?#]+)(.*)$")
    if not authority then return nil end
    authority = authority:lower()
    local ipv6, port = authority:match("^%[([^%]]+)%](:?%d*)$")
    if ipv6 then
        if (port ~= "" and port ~= ":443") or not public_ipv6(ipv6) then return nil end
        return "https://[" .. ipv6 .. "]" .. port .. tail
    end
    local host
    host, port = authority:match("^([^:]+)(:?%d*)$")
    if not host or (port ~= "" and port ~= ":443") then return nil end
    host = host:gsub("%.$", "")
    if not public_ipv4(host) and not public_name(host) then return nil end
    return "https://" .. host .. port .. tail
end

return { validate = validate }
