-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local flow = require("flow")
local compiler = require("compiler")
local client = require("client")
local nodes = require("nodes")
local data_reader = require("data_reader")
local check = require("check")
local access = require("access")
local page_store = require("page_store")
local read = require("read")
local store = require("store")
local summary = require("summary")

local function limit(point)
    local args = type(point) == "table" and type(point.args) == "table" and point.args or {}
    return tonumber(type(args.query) == "table" and args.query.limit or args.limit)
end

-- The length of the periods of a tile, when its mapper or its query names it. A date of a table is one day.
local lengths = { day = true, week = true, month = true, quarter = true, year = true }
local function length(point)
    if type(point) ~= "table" then return nil end
    local params = type(point.mapper) == "table" and type(point.mapper.params) == "table" and point.mapper.params or {}
    if lengths[params.bucket] then return params.bucket end
    local args = type(point.args) == "table" and point.args or {}
    local group = type(args.query) == "table" and args.query.group_by or nil
    if type(group) == "table" and lengths[group.bucket] then return group.bucket end
    return args.source == "kickside.dashboards.data:readable" and "day" or nil
end

local function tiles(id)
    if not access.can("view", id) then return nil end
    local page = page_store.get(id)
    if not page then return nil end
    local result = {}
    for key, tile in pairs(page.spec.tiles or {}) do
        local limits, periods = {}, {}
        for _, name in pairs(tile.data or {}) do
            local point = page.spec.data and page.spec.data[name]
            limits[name], periods[name] = limit(point), length(point)
        end
        local options = tile.options or {}
        result[key] = { data = tile.data, limits = limits, lengths = periods,
            label = type(options.label) == "string" and options.label ~= "" and options.label or nil,
            currency = type(options.currency) == "string" and options.currency:match("^%u%u%u$") or nil }
    end
    return result
end

local function usage(id)
    local rows = nodes.with_dataflow(id):fetch_options({ config = false }):all()
    for _, row in ipairs(rows or {}) do
        local state = row.metadata and row.metadata.state
        if state and state.total_tokens then return state.total_tokens.total_tokens end
    end
end

-- The workflow marks the answer as JSON but stores plain text. Its own reader then takes only the number at the start
-- of "6 requests were opened", so the stored text is read here.
local function answer(id)
    local row = data_reader.with_dataflow(id):with_data_types("dataflow.output"):one()
    return row and check.sentence(row.content) or nil
end

local function agent(input, run)
    local builder = flow.create():with_input(input):agent("kickside.dashboards.line:summary_writer",
        { arena = { max_iterations = 2, tool_calling = "none" } })
    -- The flow shortcut drops the workflow id. Token counts are on the agent node.
    local compiled = compiler.compile(builder.operations, {})
    local c = client.new()
    if not compiled or not c then return nil end
    local id = c:create_workflow(compiled.commands, { metadata = { title = "Data summary" } })
    if not id then return nil end
    -- After the time limit nobody needs the answer, so the model must not go on.
    run.cancel = function() return c:cancel(id, "2s") end
    local _, err = c:execute(id, { init_func_id = "userspace.dataflow.session:artifact" })
    local ok, tokens = pcall(usage, id)
    if not ok then tokens = nil end
    return not err and answer(id) or nil, tokens
end

local function run(args)
    return summary.write(args, { tiles = tiles, read = read.read, snapshot = store.snapshot,
        replace = store.replace, agent = agent })
end

return { run = run }
