-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local json = require("json")
local logger = require("logger")
local values = require("values")
local check = require("check")

local messages = {
    denied = "Cannot access the page or replace the summary row.",
    tile_failed = "A selected tile has no current data.",
    agent_timeout = "The summary took too long.",
    agent_failed = "The writer could not produce a summary.",
    line_refused = "The sentence broke a summary rule.",
    newer_line_exists = "The summary has already changed.",
    one_row = "The line table must have exactly one row with the columns line and written_at.",
}

local function fail(code, rule)
    return { success = false, error = { code = code, message = messages[rule] or messages[code], details = { rule = rule } } }
end

local function valid(args)
    if type(args) ~= "table" or type(args.page_id) ~= "string" or args.page_id == ""
        or type(args.line_target) ~= "table" or type(args.line_target.reader) ~= "string"
        or args.line_target.reader == "" or type(args.line_target.target) ~= "string"
        or not args.line_target.target:match("^[^%s:]+:[^%s:]+$") then return false end
    if args.about ~= nil and (type(args.about) ~= "string" or check.length(args.about) > 200) then return false end
    local ids = args.tile_ids
    if type(ids) ~= "table" or #ids < 1 or #ids > 6 then return false end
    local count = 0
    for i, id in pairs(ids) do
        if type(i) ~= "number" or i < 1 or i > #ids or i % 1 ~= 0 or type(id) ~= "string" or id == "" then
            return false
        end
        count = count + 1
    end
    return count == #ids
end

local function read_tiles(args, api, run)
    local tiles = api.tiles(args.page_id)
    if not tiles then return nil, "denied" end
    local lists, seen = {}, {}
    local function read_tile(id)
        local tile = tiles[id]
        if not tile or not tile.data or not tile.data.main then return "tile_failed" end
        for _, point in pairs(tile.data) do
            if run.expired or run.elapsed() >= 10 then return "tile_failed" end
            local status, body, info = api.read(args.page_id, point, {})
            if info and info.page_refused then return "denied" end
            if status ~= 200 or not body or body.state ~= "ready" or body.stale or not body.data then
                return "tile_failed"
            end
            lists[#lists + 1] = values.collect(body, tile.label or id, tile.limits and tile.limits[point], tile.currency,
                time.now():utc():format("2006-01-02"), tile.lengths and tile.lengths[point])
        end
    end
    for _, id in ipairs(args.tile_ids) do
        if not seen[id] then
            seen[id] = true
            local err = read_tile(id)
            if err then return nil, err end
        end
    end
    local facts = values.merge(lists)
    if #facts == 0 then return nil, "tile_failed" end
    return facts
end

local function execute(args, api, run)
    if not valid(args) then return fail("denied") end
    local snapshot, problem = api.snapshot(args.line_target)
    if not snapshot then return fail("denied", problem) end
    if snapshot.written_at >= run.stamp then return fail("newer_line_exists") end
    local facts, err = read_tiles(args, api, run)
    if not facts then return fail(err) end
    if run.elapsed() >= 10 or run.expired then return fail("tile_failed") end
    run.reading = false
    local input = json.encode({ about = args.about or "", data = facts })
    if not input then return fail("agent_failed") end
    if run.expired or run.elapsed() >= 50 then return fail("agent_timeout") end
    local line, tokens = api.agent(input, run)
    run.tokens = tonumber(tokens) or 0
    if type(line) ~= "string" then return fail("agent_failed") end
    line = check.clean(line)
    local rule = check.rule(line, facts, args.about)
    if rule then return fail("line_refused", rule) end
    local row = { written_at = run.stamp, line = line }
    for attempt = 1, 2 do
        if run.expired or run.elapsed() >= 48 then return fail("agent_timeout") end
        run.saving = true
        local saved, reason = api.replace(args.line_target, snapshot, row, run)
        run.saving = false
        if saved then return { success = true, line = line, written_at = run.stamp } end
        if reason ~= "version_changed" then return fail("denied") end
        if attempt == 2 then return fail("newer_line_exists") end
        snapshot = api.snapshot(args.line_target)
        if not snapshot then return fail("denied") end
        if snapshot.written_at >= run.stamp then return fail("newer_line_exists") end
    end
end

local function write(args, api)
    local start = time.now()
    local function elapsed() return time.now():sub(start):milliseconds() / 1000 end
    local run = { stamp = os.date("!%Y-%m-%dT%H:%M:%S", math.floor(start:unix_nano() / 1e9)),
        elapsed = elapsed, reading = true, tokens = 0 }
    local done = channel.new(1)
    local reads, deadline = time.after("10s"), time.after("50s")
    coroutine.spawn(function()
        local ok, answer = pcall(execute, args, api, run)
        done:send(ok and answer or fail(run.reading and "tile_failed" or "agent_failed"))
    end)
    local selected = channel.select({ done:case_receive(), reads:case_receive(), deadline:case_receive() })
    if selected.channel == reads and not run.reading then
        selected = channel.select({ done:case_receive(), deadline:case_receive() })
    end
    run.expired = true
    if selected.channel ~= done and (run.saving or run.cancel) then
        local rest = time.after("1500ms")
        if run.saving then
            -- A save that has started can still succeed. Its answer decides what the caller hears.
            selected = channel.select({ done:case_receive(), rest:case_receive() })
        else
            local cancelled = channel.new(1)
            coroutine.spawn(function()
                pcall(run.cancel)
                cancelled:send(true)
            end)
            channel.select({ cancelled:case_receive(), rest:case_receive() })
        end
    end
    local result = selected.channel == done and selected.value or fail(run.reading and "tile_failed" or "agent_timeout")
    local seconds = elapsed()
    if result.success then result.seconds = seconds end
    logger:info("summary", { seconds = seconds, tokens = run.tokens })
    return result
end

return { write = write }
