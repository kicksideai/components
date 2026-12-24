-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The one sentence that a source may give an agent when it refuses a wrong query. The rule:
--   - the error is an error value of the kind INVALID with details.code "invalid_query";
--   - its message is valid UTF-8 (the first 8 KiB are checked), with every control character and line
--     break turned into a space, and it is cut at 300 characters, at the border of a character.
-- Every other error, and a message that breaks the rule, gives nil, and the caller keeps its fixed text.
-- The text comes from a source, so it is data, not a statement of the core. Only a call that the
-- author of a page makes shows it (the preview and the first read of a build). The read of a viewer never does.
--
--   of(err, ids?)      -> sentence, or nil
--   scrub(text, ids)   -> text with each function id replaced by "<function>"
--
-- This runtime has no utf8 library everywhere, so the text is checked and cut by hand.
local M = {}

M.CODE = "invalid_query"
M.MAX_CHARS = 300
-- A longer message is cut first, so that a huge text costs no time.
local MAX_BYTES = 8192

local function replace_plain(text: string, needle: any, repl: string): string
    if type(needle) ~= "string" or needle == "" then
        return text
    end
    local out, from = {}, 1
    while true do
        local a, b = text:find(needle, from, true)
        if not a or not b then
            break
        end
        out[#out + 1] = text:sub(from, a - 1)
        out[#out + 1] = repl
        from = b + 1
    end
    out[#out + 1] = text:sub(from)
    return table.concat(out)
end

-- A message without the ids of the functions that a call used: a function id is never shown.
function M.scrub(message: any, ids: any): string
    local text = tostring(message)
    for _, id in ipairs(type(ids) == "table" and ids or {}) do
        text = replace_plain(text, id, "<function>")
    end
    return text
end

-- The number of bytes of the character that starts with the byte b, or nil when b cannot start one.
local function width_of(b: number): number?
    if b < 0x80 then return 1
    elseif b >= 0xC2 and b <= 0xDF then return 2
    elseif b >= 0xE0 and b <= 0xEF then return 3
    elseif b >= 0xF0 and b <= 0xF4 then return 4 end
    return nil
end

-- True when the bytes are valid UTF-8: no stray or missing continuation, no overlong form, no UTF-16
-- surrogate, nothing above U+10FFFF.
local function valid_utf8(s: string): boolean
    local i, n = 1, #s
    while i <= n do
        local b = s:byte(i)
        local width = width_of(b)
        if width == nil or i + width - 1 > n then
            return false
        end
        for j = i + 1, i + width - 1 do
            local c = s:byte(j)
            if c < 0x80 or c > 0xBF then
                return false
            end
        end
        local second = s:byte(i + 1)
        if (b == 0xE0 and second < 0xA0) or (b == 0xED and second > 0x9F)
            or (b == 0xF0 and second < 0x90) or (b == 0xF4 and second > 0x8F) then
            return false
        end
        i = i + width
    end
    return true
end

-- The first `chars` characters of valid UTF-8 text.
local function first_chars(s: string, chars: number): string
    local i, count, n = 1, 0, #s
    while i <= n and count < chars do
        i = i + (width_of(s:byte(i)) or 1)
        count = count + 1
    end
    return s:sub(1, i - 1)
end

-- The text of a message as one line, or nil when it is not a text that the rule allows.
local function one_line(message: any, ids: any?): string?
    if type(message) ~= "string" then
        return nil
    end
    if #message > MAX_BYTES then
        local cut = MAX_BYTES
        -- Back to the start of a character, so that the cut makes no broken character.
        while cut > 0 do
            local b = message:byte(cut + 1)
            if b < 0x80 or b > 0xBF then break end
            cut = cut - 1
        end
        message = message:sub(1, cut)
    end
    if not valid_utf8(message) then
        return nil
    end
    local text = message:gsub("%c", " ")
    -- The controls of Latin-1 (U+0080 to U+009F), and the separators of line and paragraph (U+2028, U+2029).
    text = text:gsub("\194[\128-\159]", " "):gsub("\226\128[\168\169]", " ")
    text = text:gsub("%s+", " "):gsub("^ ", ""):gsub(" $", "")
    text = M.scrub(text, ids)
    text = first_chars(text, M.MAX_CHARS):gsub(" $", "")
    if text == "" then
        return nil
    end
    return text
end

-- The message of an error that says "this query is wrong": true and the message, or false.
local function wrong_query(err: any): (boolean, any)
    if type(err) ~= "userdata" then
        return false, nil
    end
    local ok, kind, details, message = pcall(function()
        return err:kind(), err:details(), err:message()
    end)
    if not ok or kind ~= errors.INVALID or type(details) ~= "table" or details.code ~= M.CODE then
        return false, nil
    end
    return true, message
end

-- True when the source refused a wrong query, also when its message is no text that the rule allows.
function M.refused(err: any): boolean
    local refused = wrong_query(err)
    return refused
end

-- The sentence of an error that a call returned, or nil. `ids` are the ids of the functions of the call.
function M.of(err: any, ids: any?): string?
    local refused, message = wrong_query(err)
    if not refused then
        return nil
    end
    return one_line(message, ids)
end

return M
