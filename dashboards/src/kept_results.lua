-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local hash = require("hash")
local json = require("json")
local registry = require("registry")
local time = require("time")
local live_topic = require("live_topic")
local publish_keys = require("publish_keys")

local M = {}

local function call(request, invoke, timeout)
    local ok, result = pcall(function()
        local executor = funcs.new()
        local id = "kickside.dashboards:kept_store"
        if invoke then return invoke(executor, id, request, timeout) end
        return executor:call(id, request)
    end)
    if ok then return result end
end

function M.registry_version()
    local ok, version = pcall(registry.current_version)
    if ok and version then return version:id() end
end

-- The store key without the viewer, and whether it is private. The store function adds the
-- viewer of a private key from its own actor (kept_store.lua), so code that runs inside a read
-- can never name another viewer's key.
function M.key(bind, args, decl_id, registry_version, shared)
    if registry_version == nil or (not shared and bind.viewer == "") then return nil end
    local canonical = publish_keys.canonical(json.encode(args))
    if not canonical then return nil end
    local parts = { "kept", decl_id, bind.page_id, bind.revision, bind.point, canonical, registry_version }
    local encoded = json.encode(parts)
    if encoded then return "result:" .. hash.sha256(encoded), not shared end
end

function M.shared(meta, args)
    if meta.source_arg ~= nil then
        local source = args[meta.source_arg]
        if type(source) ~= "string" then return false end
        local ok, result = pcall(function()
            return funcs.new():call("kickside.dashboards:data_lookup", { source_entries = { source } })
        end)
        return ok and type(result) == "table" and type(result.shared) == "table" and result.shared[source] == true
    end
    return meta.shared == true and live_topic.version_of(meta) ~= nil
end

function M.begin(key, private, version, deadline, invoke)
    if deadline < 1 then return nil end
    if version == 0 then version = 0 end -- Normalize signed zero, which compares equal in Lua.
    -- The wait budget starts before the first store call, so a queued call counts against it.
    local budget = math.min(2000, deadline / 2)
    local stop = time.now():unix_nano() + budget * 1e6
    local request = {
        op = "begin",
        key = key,
        private = private == true,
        claim = "claim:" .. hash.sha256(key .. "\n" .. json.encode(version)),
        version = version,
        ttl = deadline / 1000,
    }
    local result = call(request, invoke, math.max(1, math.floor(budget)))
    if not result then return nil end
    if result.token then
        return nil, { key = key, private = request.private, claim = request.claim, token = result.token }
    end
    if result.value then return result.value end

    request.op = "poll"
    while result.waiting do
        local remaining = math.floor((stop - time.now():unix_nano()) / 1e6)
        if remaining < 1 then break end
        time.sleep(math.min(50, remaining) .. "ms")
        remaining = math.floor((stop - time.now():unix_nano()) / 1e6)
        if remaining < 1 then break end
        result = call(request, invoke, remaining)
        if not result or result.value then return result and result.value end
    end
end

function M.finish(claim, value)
    if claim then
        claim.op = "finish"
        claim.value = value
        call(claim)
    end
end

function M.drop(key, private)
    if key then call({ op = "drop", key = key, private = private == true }) end
end

return M
