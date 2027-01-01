-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- StartPolish with continue_run_id: the workflow of each continuation names the first run in its metadata,
-- which the cleanup reads to keep the whole run.
local test = require("test")
local funcs = require("funcs")
local json = require("json")
local registry = require("registry")
local security = require("security")
local time = require("time")
local uuid = require("uuid")
local client = require("df_client")
local consts = require("consts")
local database = require("database")
local kickside_access = require("kickside_access")
local component_binding = require("component_binding")

local ROUND = "kickside.dashboards.agent:polish_round"
local CYCLE = "userspace.dataflow.node.cycle:cycle"
local MODEL = "app.tests.dashboards_agent:polish_model"

-- A workflow of the calling actor that holds one polish cycle and is not started.
local function seed(input)
    local c = assert(client.new())
    return assert(c:create_workflow({ {
        type = consts.COMMAND_TYPES.CREATE_NODE,
        payload = { node_id = uuid.v7(), node_type = CYCLE, config = { func_id = ROUND, initial_state = input.state } },
    } }, { metadata = {} }))
end

-- Cancels a run and waits until its process is gone.
local function cancel(input)
    local c = assert(client.new())
    c:cancel(input.run_id)
    local deadline = time.now():add(30 * time.SECOND)
    while true do
        local pid, lookup_err = process.registry.lookup("dataflow." .. input.run_id)
        if not pid then
            assert(lookup_err == nil or errors.is(lookup_err, errors.NOT_FOUND), tostring(lookup_err))
            break
        end
        assert(time.now():before(deadline), "the process of run " .. input.run_id .. " does not end")
        time.sleep("20ms")
    end
    return c:get_status(input.run_id)
end

local function query(statement: string, params): any
    local db = assert(database.get())
    local rows, err = db:query(statement, params)
    db:release()
    assert(rows, tostring(err))
    return rows
end

local function execute(statement: string, params)
    local db = assert(database.get())
    local _, err = db:execute(statement, params)
    db:release()
    assert(not err, tostring(err))
end

local function decoded(value): any
    if type(value) == "string" then return assert(json.decode(value)) end
    return value
end

local function metadata_of(run_id): any
    return decoded(query("SELECT metadata FROM dataflows WHERE dataflow_id = ?", { run_id })[1].metadata)
end

-- The host of the test has the two models of a polish run while the test works.
local function models(present: boolean)
    local changes = registry.snapshot():changes()
    if present then
        changes:create({ id = MODEL, kind = "registry.entry", data = {}, meta = {
            type = "llm.model", name = "dashboards-polish-test", class = { "smart" }, capabilities = { "generate", "vision" },
        } })
    else
        changes:delete(MODEL)
    end
    assert(changes:apply())
end

local function page_spec(page_id: string)
    return {
        spec = "kickside.dashboard_page",
        publish = true,
        id = page_id,
        title = "Polish continuation",
        route = "/dash/" .. page_id:gsub("_", "-"),
        params = {},
        data = {
            kpi = {
                kind = "function",
                ref = "kickside.dashboards.data:rows",
                args = { source = "kickside.dashboards.data:readable", target = { reader = "app:workflow_readable_fixture", target = "workflow:wf_aqa_monitor.summary" } },
                mapper = { ref = "kickside.dashboards.data:rows_to_frame", params = { fields = { { from = "pass_rate", type = "number", role = "measure", unit = "%" } } } },
                output = { shape = "scalar", fields = { { name = "pass_rate", type = "number", role = "measure", unit = "%", nullable = false } } },
            },
        },
        tiles = { rate = { type = "kpi", data = { main = "kpi" }, fields = { value = "pass_rate" }, options = { label = "Pass rate" } } },
        layout = {
            breakpoints = {},
            layouts = { default = { direction = "vertical", children = {
                { direction = "horizontal", size = "160px", children = { { panel = "rate", size = "1fr" } } },
            } } },
        },
    }
end

local function define_tests()
    test.describe("polish continuation", function()
        test.it("names the first run in the workflow of each continuation", function()
            local page_id = "t_cont_" .. uuid.v4():sub(1, 8)
            local owner = "polish-cont-" .. page_id
            local exec = funcs.new():with_actor(security.new_actor(owner, {})):with_scope(assert(security.scope()))
            local started = {}
            -- The process of a run writes the status "running" once when it starts.
            local function await_start(run_id)
                local deadline = time.now():add(30 * time.SECOND)
                while query("SELECT status FROM dataflows WHERE dataflow_id = ?", { run_id })[1].status == "pending" do
                    assert(time.now():before(deadline), "run " .. run_id .. " does not start")
                    time.sleep("20ms")
                end
            end
            local function stop(run_id)
                local status = assert(exec:call("app.tests.dashboards_agent:polish_cancel", { run_id = run_id }))
                test.eq(status, "cancelled", "status of " .. run_id)
            end
            local function continued(run_id): string
                local result = assert(exec:call("kickside.dashboards.agent:start_polish", { continue_run_id = run_id }))
                test.not_nil(result.run_id, assert(json.encode(result)))
                started[#started + 1] = result.run_id
                return result.run_id
            end

            models(true)
            local ok, test_err = pcall(function()
                local published = assert(exec:call("app:core_sec_publish", { raw = assert(json.encode(page_spec(page_id))) }))
                test.is_nil(published.err)
                local revision = published.result.revision
                local first = assert(exec:call("app.tests.dashboards_agent:polish_seed", { state = {
                    page_id = page_id, goal = "Improve the layout", state = "paused", pause_reason = "round_failed",
                    start_revision = revision, snapshots = {}, round = 0, log = {},
                    limits = { rounds = 5, minutes = 30, tokens = 2000000 },
                    widths = { 1160 }, themes = { "light" }, min_scores = { beauty = 70, task_fit = 70, impact = 70 },
                    used = { rounds = 0, active_seconds = 0, tokens = 0, tokens_unknown_calls = 0 },
                } }))
                execute("UPDATE dataflows SET status = 'completed' WHERE dataflow_id = ?", { first })

                local second = continued(first)
                test.eq(metadata_of(second).polish_first_run_id, first)

                -- The second run pauses with the state that it started with.
                await_start(second)
                stop(second)
                local node = query("SELECT node_id, config FROM dataflow_nodes WHERE dataflow_id = ? AND type = ?", { second, CYCLE })[1]
                local state = decoded(node.config).initial_state
                state.state, state.step, state.pause_reason = "paused", nil, "round_failed"
                execute([[INSERT INTO dataflow_data (data_id, dataflow_id, node_id, type, "key", content, content_type, metadata, created_at)
                    VALUES (?, ?, ?, 'cycle.state', 'cycle_state', ?, 'application/json', '{"iteration":100}', ?)]],
                    { uuid.v7(), second, node.node_id, assert(json.encode({ state = state })), time.now():utc():format(time.RFC3339) })
                execute("UPDATE dataflows SET status = 'completed' WHERE dataflow_id = ?", { second })

                local third = continued(second)
                test.eq(metadata_of(third).polish_first_run_id, first)
                await_start(third)
                stop(third)
            end)

            -- A failed assertion leaves runs open.
            for _, run_id in ipairs(started) do
                local status = query("SELECT status FROM dataflows WHERE dataflow_id = ?", { run_id })[1].status
                if status == "pending" or status == "running" then stop(run_id) end
            end
            models(false)
            execute("DELETE FROM dash_polish_runs WHERE page_id = ?", { page_id })
            local worker = funcs.new():with_actor(security.new_actor(component_binding.WORKER, {})):with_scope(assert(security.scope()))
            local page = kickside_access.real_ports().page(page_id)
            if type(page) == "table" and page.creation_id then
                worker:call("app:core_sec_remove", { page_id = page_id, opts = { cleanup = { creation_id = page.creation_id } } })
            end
            if not ok then error(test_err, 0) end
        end)
    end)
end

return { run = test.run_cases(define_tests), seed = seed, cancel = cancel }
