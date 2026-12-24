-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Only this function holds store rights. Its single worker serializes the token
-- check and delete, since the store API has conditional put but no conditional delete.
local store = require("store")
local hash = require("hash")
local json = require("json")
local security = require("security")
local uuid = require("uuid")

local ID = "kickside.dashboards:kept_results"
local TTL = 3600
local MAX_BYTES = 1024 * 1024
local PROBE = "capacity"

local function get(cache, key)
    local value, err = cache:get(key)
    if err and err:kind() == errors.NOT_FOUND then return nil end
    return value, err
end

local function hit(cache, request)
    local value, err = get(cache, request.key)
    if err then return nil, err end
    if type(value) ~= "table" or value.version ~= request.version then return nil end
    -- The store refuses a new key at capacity. Check for room before serving
    -- any hit, without enumerating and decoding all the stored results.
    local probe, probe_err = cache:put(PROBE, true, { ttl = 1, only_if_absent = true })
    if not probe then return nil, probe_err end
    local deleted, delete_err = cache:delete(PROBE)
    if deleted then return { value = value } end
    return nil, delete_err
end

local function operate(cache, request)
    local op = request.op
    if op == "drop" then
        return cache:delete(request.key)
    end
    if op == "begin" or op == "poll" then
        local found, err = hit(cache, request)
        if found or err then return found end
        if op == "poll" then
            local claim, claim_err = get(cache, request.claim)
            if claim and not claim_err then return { waiting = true } end
            return nil
        end
        local token = uuid.v4()
        if not token then return nil end
        local entry, put_err = cache:put(request.claim, token, { ttl = request.ttl, only_if_absent = true })
        if entry then return { token = token } end
        if put_err and put_err:kind() == errors.ALREADY_EXISTS then return { waiting = true } end
        return nil
    end
    if op == "finish" then
        local held, err = get(cache, request.claim)
        if err or held ~= request.token then return nil end
        local deleted = cache:delete(request.claim)
        if not deleted or request.value == nil then return nil end
        local encoded = json.encode(request.value)
        if type(encoded) ~= "string" or #encoded > MAX_BYTES then return nil end
        local current, read_err = get(cache, request.key)
        if read_err or (type(current) == "table" and current.started_at > request.value.started_at) then return nil end
        return cache:set(request.key, request.value, TTL)
    end
end

local function run(request)
    if not security.can("dashboards.kept", "kickside.dashboards:kept_store") or type(request) ~= "table"
        or type(request.key) ~= "string" or not request.key:match("^result:[0-9a-f]+$") then
        return nil
    end
    if request.op ~= "drop" and (type(request.claim) ~= "string" or not request.claim:match("^claim:[0-9a-f]+$")) then
        return nil
    end
    if request.op == "finish" and type(request.token) ~= "string" then return nil end
    -- A private key belongs to the viewer who calls: the viewer part comes from this call's
    -- actor, never from the request.
    if request.private then
        local actor = security.actor()
        local viewer = actor and actor:id()
        if type(viewer) ~= "string" or viewer == "" then return nil end
        request.key = "result:" .. hash.sha256(request.key .. "\n" .. viewer)
        if request.claim then
            request.claim = "claim:" .. hash.sha256(request.claim .. "\n" .. viewer)
        end
    end
    local cache = store.get(ID)
    if not cache then return nil end
    local ok, value = pcall(operate, cache, request)
    cache:release()
    if ok then return value end
end

return { run = run, operate = operate }
