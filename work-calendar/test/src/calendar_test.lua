-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local actors = require("actors")
local funcs = require("funcs")
local security = require("security")
local uuid = require("uuid")
local time = require("time")
local json = require("json")

type Map = { [string]: unknown }
type Call = (string, Map, string?) -> (unknown, error?)
local PLUGIN = "kickside.work.calendar:plugin"

local function session(): Call
    local actor, scope = actors.user(true)
    local executor = funcs.new():with_actor(actor):with_scope(scope:with(assert(security.policy("app:caller_only"))))
    return function(op: string, request: Map, board_id: string?): (unknown, error?)
        return executor:call("app:work_call", { op = op, board_id = board_id, request = request })
    end
end

local function checked(value: unknown, err: error?): Map
    assert(value, err and (tostring(err) .. " " .. json.encode(err:details() or {})) or "missing response")
    return value :: Map
end

local function declaration(): Map
    return {
        key_prefix = "CA" .. (uuid.v4()):sub(1, 6):upper(),
        fields = {
            { code = "title", form = "text" },
            { code = "due_date", form = "time", index = "key", config = { format = "date" } },
            { code = "start_date", form = "time", index = "key", config = { format = "date" } },
        },
        item_types = { { id = "task", process = "task", fields = { "title", "due_date", "start_date" } } },
        processes = { { id = "task", initial = "open", states = { { id = "open", category = "started" } } } },
        plugins = { { use = PLUGIN } },
    }
end

local function create(call: Call, config: Map?): (unknown, error?)
    return call("create", { title = "Release plan", declaration = declaration(), idempotency_key = uuid.v4(),
        plugin_configs = config and { [PLUGIN] = config } or nil })
end

local function calendar(call: Call, board: string): (Map, Map?)
    local schema = checked(call("get_schema", { include_extensions = true }, board))
    local plugin, placement
    for _, entry in ipairs(schema.plugins) do if entry.plugin == PLUGIN then plugin = entry end end
    for _, entry in ipairs(schema.extensions) do if entry.plugin == PLUGIN then placement = entry end end
    return assert(plugin), placement
end

local function await_ready(call: Call, board: string)
    local deadline = time.now():unix() + 30
    while calendar(call, board).lifecycle.state ~= "ready" do
        assert(time.now():unix() < deadline, "the calendar did not become ready")
        time.sleep("100ms")
    end
end

local function titles(call: Call, board: string, where: Map): { string }
    local page = checked(call("query", { where = where, order = { { field = "due_date" } }, limit = 200 }, board))
    local out = {}
    for _, item in ipairs(page.items) do out[#out + 1] = item.values.title end
    return out
end

return { run = test.run_cases(function()
    test.describe("Work Calendar", function()
        test.it("offers a board panel and its settings to a reader of the board", function()
            local call = session()
            local board = checked(create(call, { due_field = "due_date", start_field = "start_date" })).board_id :: string
            await_ready(call, board)
            local plugin, placement = calendar(call, board)
            test.eq("due_date", plugin.config.due_field)
            test.eq("start_date", plugin.config.start_field)
            test.eq("board:calendar", assert(placement).target)
            test.eq("kickside-work-calendar-panel", placement.tag)
        end)

        test.it("refuses one field for both dates", function()
            local call = session()
            local board = checked(create(call)).board_id :: string
            await_ready(call, board)
            for _, config in ipairs({ { due_field = "due_date", start_field = "due_date" }, { start_field = "due_date" } }) do
                local saved, err = call("configure_plugin", { plugin = PLUGIN, config = config }, board)
                test.is_nil(saved)
                test.eq((err:details() or {}).code, "calendar_same_field")
            end
        end)

        test.it("reads one month, items that reach into it and items without a date", function()
            local call = session()
            local board = checked(create(call)).board_id :: string
            local ops = {}
            for _, item in ipairs({
                { title = "Before", due_date = "2026-11-29" },
                { title = "First day", due_date = "2026-11-30" },
                { title = "Reaches in", start_date = "2026-11-20", due_date = "2026-12-02" },
                { title = "Last day", due_date = "2027-01-03" },
                { title = "Reaches out", start_date = "2027-01-03", due_date = "2027-01-09" },
                { title = "After", start_date = "2027-01-04", due_date = "2027-01-05" },
                { title = "Without a date" },
            }) do ops[#ops + 1] = { op = "create", type = "task", values = item } end
            checked(call("apply", { key = uuid.v4(), mode = "atomic", ops = ops }, board))
            test.eq("First day, Reaches in, Last day, Reaches out", table.concat(titles(call, board, { ["and"] = {
                { field = "due_date", op = "gte", value = "2026-11-30" },
                { ["or"] = {
                    { field = "due_date", op = "lt", value = "2027-01-04" },
                    { field = "start_date", op = "lt", value = "2027-01-04" },
                } },
            } }), ", "))
            test.eq("Without a date", table.concat(titles(call, board,
                { field = "due_date", op = "is_null", value = true }), ", "))
        end)
    end)
end) }
