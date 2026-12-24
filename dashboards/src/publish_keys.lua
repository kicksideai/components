-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Idempotency keys of publish (RC2-02, interfaces.md section a.4).
--
--   publish_keys.WINDOW                 seconds a key stays in use (86400)
--   publish_keys.DEAD_AFTER             seconds after which an applying key without an intent is dead (130)
--   publish_keys.valid_key(key)         true for 1 to 128 characters of [A-Za-z0-9_.:~-]
--   publish_keys.canonical(text, drop)  lossless canonical JSON of JSON text: a lexical pass that sorts object
--                                       keys and removes white space, keeps [] apart from {}, keeps null, and has
--                                       no depth cap; drop lists top-level members to leave out.
--                                       An object with duplicate member names after unescaping gives
--                                       nil, { code = "bad_request" } (publish answers 400 before it hashes).
--   publish_keys.request_hash(raw)      SHA-256 hex of canonical(raw, { "idempotency_key" })
--   publish_keys.hash_text(text)        SHA-256 hex of a text (for staging.request_hash)
--   publish_keys.new_key()              a key that the server makes: srv_<uuid>
--   publish_keys.claim(db, viewer, key, hash, opts)
--                                       -> { state = "new" | "applying" | "done", status?, answer? } | nil, { code, message }
--   publish_keys.finish(db, viewer, key, status, answer)   store the final answer (state done)
--   publish_keys.release(db, viewer, key)                  delete an applying row (a refusal that is not final)
--   publish_keys.delete(db, viewer, key)                   delete a row of any state (a server-made key that answered in time)
--   publish_keys.status_for(code)       HTTP status of a refusal code (one table for publish.lua and the service)
--   publish_keys.sweep(db, now)         delete dead applying rows and rows older than WINDOW
--
-- The key is the first use of (viewer, key): created_at is set once and never moved. A key is free again
-- when now - created_at >= WINDOW (86399 seconds is still in use, 86400 is free).
local json = require("json")
local hash = require("hash")
local uuid = require("uuid")
local clock = require("clock")

local M = {}

M.WINDOW = 86400

-- An applying key that has no intent row and is older than this is dead: the intent lives
-- reconcile.INTENT_TTL (120) seconds, and the service has had ten more to write the answer.
M.DEAD_AFTER = 130

local function fail(code, message)
    return nil, { code = code, message = message }
end

function M.valid_key(key)
    return type(key) == "string" and #key >= 1 and #key <= 128 and key:match("^[A-Za-z0-9_.:~-]+$") ~= nil
end

-- ── lossless canonical text ──────────────────────────────────────────

local ESCAPES = { ['"'] = '"', ["\\"] = "\\", ["/"] = "/", b = "\b", f = "\f", n = "\n", r = "\r", t = "\t" }

local function utf8_char(cp)
    if cp < 0x80 then
        return string.char(cp)
    elseif cp < 0x800 then
        return string.char(0xC0 + math.floor(cp / 64), 0x80 + cp % 64)
    elseif cp < 0x10000 then
        return string.char(0xE0 + math.floor(cp / 4096), 0x80 + math.floor(cp / 64) % 64, 0x80 + cp % 64)
    end
    return string.char(0xF0 + math.floor(cp / 262144), 0x80 + math.floor(cp / 4096) % 64,
        0x80 + math.floor(cp / 64) % 64, 0x80 + cp % 64)
end

-- The name that a string token stands for: escapes resolved, a surrogate pair joined. A lone surrogate
-- keeps a marker that no valid text holds, so it never equals another name.
local function name_of(raw)
    local body = raw:sub(2, -2)
    if not body:find("\\", 1, true) then
        return body
    end
    local out, i, n = {}, 1, #body
    while i <= n do
        if body:sub(i, i) ~= "\\" then
            local k = body:find("\\", i, true) or (n + 1)
            out[#out + 1] = body:sub(i, k - 1)
            i = k
        else
            local e = body:sub(i + 1, i + 1)
            if e == "u" then
                local code = tonumber(body:sub(i + 2, i + 5), 16) or 0
                i = i + 6
                if code >= 0xD800 and code <= 0xDBFF and body:sub(i, i + 1) == "\\u" then
                    local low = tonumber(body:sub(i + 2, i + 5), 16)
                    if low and low >= 0xDC00 and low <= 0xDFFF then
                        code = 0x10000 + (code - 0xD800) * 1024 + (low - 0xDC00)
                        i = i + 6
                    end
                end
                if code >= 0xD800 and code <= 0xDFFF then
                    out[#out + 1] = "\255" .. string.format("%04x", code)
                else
                    out[#out + 1] = utf8_char(code)
                end
            else
                out[#out + 1] = ESCAPES[e] or e
                i = i + 2
            end
        end
    end
    return table.concat(out)
end

-- The string token that starts at i (a quote). Returns the token and the index after it, or nil, text.
local function scan_string(text, i)
    local j = i + 1
    while true do
        local k = text:find('["\\]', j)
        if not k then
            return nil, "a string is not closed"
        end
        if text:sub(k, k) == '"' then
            local raw = text:sub(i, k)
            if raw:find("[\1-\31]") then
                return nil, "a string holds a control character"
            end
            return raw, k + 1
        end
        local e = text:sub(k + 1, k + 1)
        if e == "u" then
            if not text:sub(k + 2, k + 5):match("^%x%x%x%x$") then
                return nil, "a string has a bad unicode escape"
            end
            j = k + 6
        elseif e ~= "" and ESCAPES[e] ~= nil then
            j = k + 2
        else
            return nil, "a string has a bad escape"
        end
    end
end

-- The number token that starts at i. Returns the token and the index after it, or nil.
local function scan_number(text, i)
    local s, e = text:find("^%-?%d+", i)
    if not s or not e then
        return nil
    end
    if not s then
        return nil
    end
    local digits = (text:sub(s, e):gsub("^%-", ""))
    if #digits > 1 and digits:sub(1, 1) == "0" then
        return nil
    end
    local j = e + 1
    if text:sub(j, j) == "." then
        local _, fe = text:find("^%.%d+", j)
        if not fe then
            return nil
        end
        j = fe + 1
    end
    local c = text:sub(j, j)
    if c == "e" or c == "E" then
        local _, ee = text:find("^[eE][+-]?%d+", j)
        if not ee then
            return nil
        end
        j = ee + 1
    end
    return text:sub(i, j - 1), j
end

local function close_object(frame)
    table.sort(frame.members, function(a, b)
        return a[1] < b[1]
    end)
    local parts = {}
    for n, member in ipairs(frame.members) do
        parts[n] = member[1] .. ":" .. member[2]
    end
    return "{" .. table.concat(parts, ",") .. "}"
end

-- The lossless canonical text of JSON text (see the header). Returns the text, or nil, { code, message }:
-- bad_request for an object with duplicate member names, invalid_spec for text that is not JSON.
-- Iterative: the depth of the text is not limited by the stack of this function.
function M.canonical(text, drop)
    if type(text) ~= "string" then
        return fail("invalid_spec", "the text is not a string")
    end
    local dropped = {}
    for _, name in ipairs(drop or {}) do
        dropped[name] = true
    end
    local n, i = #text, 1
    local stack = {}
    local result
    -- value: a value is expected. value_or_end: the same, or the end of an empty array. key: a member name
    -- is expected. key_or_end: the same, or the end of an empty object. after: a value has just ended.
    local expect = "value"

    local function not_json(message)
        return fail("invalid_spec", "the text is not JSON: " .. message)
    end

    while true do
        i = text:find("[^ \t\r\n]", i) or (n + 1)
        local c = text:sub(i, i)
        local top = stack[#stack]
        local value

        if expect == "after" then
            if not top then
                if i <= n then
                    return not_json("text after the value")
                end
                return result
            elseif top.kind == "arr" then
                if c == "," then
                    i = i + 1
                    expect = "value"
                elseif c == "]" then
                    i = i + 1
                    value = "[" .. table.concat(top.items, ",") .. "]"
                    stack[#stack] = nil
                else
                    return not_json("an array is not closed")
                end
            else
                if c == "," then
                    i = i + 1
                    expect = "key"
                elseif c == "}" then
                    i = i + 1
                    value = close_object(top)
                    stack[#stack] = nil
                else
                    return not_json("an object is not closed")
                end
            end
        elseif expect == "key" or expect == "key_or_end" then
            if c == "}" and expect == "key_or_end" then
                i = i + 1
                value = "{}"
                stack[#stack] = nil
            elseif c == '"' then
                local raw, nexti = scan_string(text, i)
                if not raw then
                    return not_json(nexti)
                end
                i = text:find("[^ \t\r\n]", nexti) or (n + 1)
                if text:sub(i, i) ~= ":" then
                    return not_json("a member name has no colon")
                end
                i = i + 1
                local name = name_of(raw)
                if top.seen[name] then
                    return fail("bad_request", "an object has the member name " .. json.encode(name) .. " more than once")
                end
                top.seen[name] = true
                top.raw, top.name = raw, name
                expect = "value"
            else
                return not_json("an object member is expected")
            end
        else
            if c == "]" and expect == "value_or_end" then
                i = i + 1
                value = "[]"
                stack[#stack] = nil
            elseif c == "{" then
                stack[#stack + 1] = { kind = "obj", members = {}, seen = {} }
                i = i + 1
                expect = "key_or_end"
            elseif c == "[" then
                stack[#stack + 1] = { kind = "arr", items = {} }
                i = i + 1
                expect = "value_or_end"
            elseif c == '"' then
                local raw, nexti = scan_string(text, i)
                if not raw then
                    return not_json(nexti)
                end
                value, i = raw, nexti
            elseif c == "-" or c:match("%d") then
                local token, nexti = scan_number(text, i)
                if not token then
                    return not_json("a number is not valid")
                end
                value, i = token, nexti
            elseif text:sub(i, i + 3) == "true" or text:sub(i, i + 3) == "null" then
                value = text:sub(i, i + 3)
                i = i + 4
            elseif text:sub(i, i + 4) == "false" then
                value = "false"
                i = i + 5
            else
                return not_json("a value is expected")
            end
        end

        if value ~= nil then
            local parent = stack[#stack]
            if not parent then
                result = value
            elseif parent.kind == "arr" then
                parent.items[#parent.items + 1] = value
            elseif not (#stack == 1 and dropped[parent.name]) then
                parent.members[#parent.members + 1] = { parent.raw, value }
            end
            expect = "after"
        end
    end
end

function M.hash_text(text)
    return hash.sha256(text)
end

-- The hash of a request: its canonical text without the member idempotency_key.
function M.request_hash(raw)
    local text, err = M.canonical(raw, { "idempotency_key" })
    if not text then
        return nil, err
    end
    return M.hash_text(text)
end

function M.new_key()
    local id, err = uuid.v4()
    if err or type(id) ~= "string" then
        return nil
    end
    return "srv_" .. id
end

-- ── the key table ────────────────────────────────────────────────────

-- The status of the final answer of a refusal. The codes that are not final (the service failed, or could not
-- be reached) never reach a stored answer; any other code is a refusal of the request, a 400 unless listed.
local STATUS = {
    denied = 403, build_forbidden = 403,
    not_found = 404,
    page_exists = 409, revision_conflict = 409, idempotency_conflict = 409, build_incomplete = 409,
    internal = 500, unavailable = 500, commit_failed = 500, timeout = 500,
}

function M.status_for(code)
    return STATUS[code] or 400
end

-- Claims (viewer, key) for a request with this hash. Returns:
--   { state = "new" }                    the key was free and now belongs to this request, state applying
--   { state = "applying" }               the same request is being applied
--   { state = "done", status, answer }   the same request finished; answer is the body (a table)
--   nil, { code = "idempotency_conflict" }  another request holds the key
-- opts.server_made marks a key that the server made.
function M.claim(db, viewer, key, request_hash, opts)
    local now = clock.now()
    local _, derr = db:execute(
        "DELETE FROM dash_publish_keys WHERE viewer = ? AND idem_key = ? AND created_at <= ?",
        { viewer, key, now - M.WINDOW })
    if derr then
        return fail("internal", "Cannot read the idempotency key")
    end
    -- A key whose publication is gone without an answer is dead: the retry takes it over.
    local _, kerr = db:execute([[
        DELETE FROM dash_publish_keys
        WHERE viewer = ? AND idem_key = ? AND state = 'applying' AND created_at < ?
          AND NOT EXISTS (
              SELECT 1 FROM dash_page_intents i WHERE i.idem_viewer = dash_publish_keys.viewer AND i.idem_key = dash_publish_keys.idem_key)
    ]], { viewer, key, now - M.DEAD_AFTER })
    if kerr then
        return fail("internal", "Cannot read the idempotency key")
    end
    local made = (type(opts) == "table" and opts.server_made) and 1 or 0
    local res, ierr = db:execute([[
        INSERT INTO dash_publish_keys (viewer, idem_key, request_hash, state, server_made, created_at)
        VALUES (?, ?, ?, 'applying', ?, ?)
        ON CONFLICT DO NOTHING
    ]], { viewer, key, request_hash, made, now })
    if ierr then
        return fail("internal", "Cannot store the idempotency key")
    end
    if res and res.rows_affected == 1 then
        return { state = "new" }
    end
    local rows, qerr = db:query(
        "SELECT request_hash, state, status, answer FROM dash_publish_keys WHERE viewer = ? AND idem_key = ?",
        { viewer, key })
    if qerr or not rows or not rows[1] then
        return fail("internal", "Cannot read the idempotency key")
    end
    local row = rows[1]
    if row.request_hash ~= request_hash then
        return fail("idempotency_conflict", "The idempotency key was used with another request")
    end
    if row.state ~= "done" then
        return { state = "applying" }
    end
    local answer = json.decode(row.answer or "")
    if type(answer) ~= "table" then
        return fail("internal", "The stored answer of the idempotency key is unreadable")
    end
    return { state = "done", status = tonumber(row.status) or 200, answer = answer }
end

-- A slash keeps server-generated run receipts outside the public key format.
function M.run_key_prefix(run_id)
    return "polish/" .. run_id .. "/"
end

function M.run_revisions(db, viewer, run_id, page_id)
    local rows, err = db:query([[
        SELECT answer FROM dash_publish_keys
        WHERE viewer = ? AND idem_key LIKE ? AND server_made = 1 AND state = 'done' AND status = 200
    ]], { viewer, M.run_key_prefix(run_id) .. "%" })
    if err then return nil, err end
    local revisions = {}
    for _, row in ipairs(rows or {}) do
        local answer = json.decode(row.answer)
        if type(answer) == "table" and answer.id == page_id and type(answer.revision) == "number" then
            revisions[answer.revision] = true
        end
    end
    return revisions
end

-- Stores the final answer of a key. db is a handle or a transaction. answer is a table.
function M.finish(db, viewer, key, status, answer)
    local text, eerr = json.encode(answer)
    if eerr or type(text) ~= "string" then
        return nil, "Cannot encode the answer"
    end
    local _, err = db:execute(
        "UPDATE dash_publish_keys SET state = 'done', status = ?, answer = ? WHERE viewer = ? AND idem_key = ?",
        { status, text, viewer, key })
    if err then
        return nil, tostring(err)
    end
    return true
end

-- Deletes a key that is still applying: the refusal was not final, so a retry may run again.
function M.release(db, viewer, key)
    db:execute("DELETE FROM dash_publish_keys WHERE viewer = ? AND idem_key = ? AND state = 'applying'", { viewer, key })
end

-- Deletes a key of any state.
function M.delete(db, viewer, key)
    db:execute("DELETE FROM dash_publish_keys WHERE viewer = ? AND idem_key = ?", { viewer, key })
end

-- Deletes the keys that are older than the window, and the applying keys that are dead. Returns how many.
function M.sweep(db, now)
    now = now or clock.now()
    local old, oerr = db:execute("DELETE FROM dash_publish_keys WHERE created_at <= ?", { now - M.WINDOW })
    local dead, derr = db:execute([[
        DELETE FROM dash_publish_keys
        WHERE state = 'applying' AND created_at < ?
          AND NOT EXISTS (
              SELECT 1 FROM dash_page_intents i WHERE i.idem_viewer = dash_publish_keys.viewer AND i.idem_key = dash_publish_keys.idem_key)
    ]], { now - M.DEAD_AFTER })
    if oerr or derr then
        return nil, tostring(oerr or derr)
    end
    return (old and old.rows_affected or 0) + (dead and dead.rows_affected or 0)
end

return M
