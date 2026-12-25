-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local security = require("security")
local time = require("time")
local uuid = require("uuid")
local logger = require("logger")
local results = require("results")
local registry_scope = require("registry_scope")

local NS = "kickside.dashboards.server_browser:"
local function valid(id)
    return type(id) == "string" and #id == 36 and id:match("^%x%x%x%x%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x+$")
end

-- True when nobody has this name, and nil when the lookup failed and nobody knows.
local function gone(name)
    local pid, err = registry_scope.lookup_eventual(name)
    if pid then return false end
    if not err or registry_scope.is_not_found(err) then return true end
end

local function request(op, args)
    local actor = security.actor()
    local user = actor and actor:id()
    if not user or user == "" or type(args) ~= "table" or not valid(args.lease_id) then return end
    if op == "open" and args.user_id ~= user then return results.refuse("failed", "Sign in as the owner of the run and try again.") end
    local name = "dashboards.polish." .. args.lease_id
    local pid
    if op ~= "open" then
        pid = registry_scope.lookup_eventual(name)
        if not pid then return gone(name) and { state = "closed" } or nil end
    end
    local started = time.now():unix_nano() / 1e6
    local deadline = time.after(op == "open" and "45s" or "32s")
    local topic = "polish.reply." .. uuid.v4()
    local replies = process.listen(topic)
    if not replies then return end
    if op == "open" then
        local host = registry.get(NS .. "config").meta.host
        pid = process.spawn(NS .. "lease", host, { name = name, owner = user, reply = topic, caller = process.pid(),
            started = started, deadline = started + 44500, lease_id = args.lease_id, first_run_id = args.first_run_id,
            path = args.path, trigger = args.trigger, first_version = args.first_version })
    elseif not process.send(pid, op, { owner = user, reply = topic }) then
        pid = nil
    end
    local picked
    while pid do
        local tick = time.after("1s")
        picked = channel.select({ replies:case_receive(), deadline:case_receive(), tick:case_receive() })
        if picked.channel ~= tick then break end
        -- A lease that ended before it read the message gives no answer.
        if op ~= "open" and gone(name) then
            process.unlisten(replies)
            return { state = "closed" }
        end
    end
    process.unlisten(replies)
    if picked and picked.channel == replies then return picked.value end
    if pid and op == "open" then process.send(pid, "close", { owner = user }) end
end

local function open(args)
    local start = time.now()
    local ok, answer = pcall(request, "open", args)
    if not ok or type(answer) ~= "table" then answer = results.refuse("failed") end
    local lease = type(args) == "table" and valid(args.lease_id) or "invalid"
    logger:info("Dashboard browser", { lease = lease, result = answer.unavailable or "open",
        seconds = time.now():sub(start):milliseconds() / 1000 })
    return answer
end

local function state(args)
    local ok, answer = pcall(request, "state", args)
    if ok and type(answer) == "table" and answer.state then return answer end
    -- The caller can ask again. An answer "failed" would end a page that works.
    return nil, errors.new({ kind = errors.UNAVAILABLE, message = "The state of the page is not known now.", retryable = true })
end

local function close(args)
    local ok, answer = pcall(request, "close", args)
    if ok and type(answer) == "table" then return { closed = answer.closed ~= false } end
    -- Without an answer, an existing lease still ends its page. An id that is no lease has nothing to close.
    return { closed = not (type(args) == "table" and valid(args.lease_id)) }
end

return { open = open, state = state, close = close }
