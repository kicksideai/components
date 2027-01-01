-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local actors = require("actors")
local funcs = require("funcs")
local security = require("security")
local uuid = require("uuid")
local time = require("time")
local channel = require("channel")
local jobs = require("jobs")
local gateway = require("gateway")
local http_client = require("http_client")
local sql = require("sql")
local json = require("json")

type Map = { [string]: unknown }
type Call = (string, Map, string?) -> (unknown, error?)
local PLUGIN = "kickside.work.knowledge:plugin"
local PROJECTION = "kickside.work.knowledge:documents"
local PROJECTION_KEY = "kickside.work.plugin:" .. PLUGIN
local SEMANTIC = "kickside.work.knowledge:semantic"
local PANEL = "kickside.work.knowledge:related_panel"

local function session(admin: boolean): (Call, string, security.Actor, security.Scope)
    local actor, scope = actors.user(admin)
    local executor = funcs.new():with_actor(actor):with_scope(scope:with(assert(security.policy("app:caller_only"))))
    return function(op: string, request: Map, board_id: string?): (unknown, error?)
        local entry = op == "admitted_resolve" and "app:admitted_resolve" or "app:work_call"
        return executor:call(entry, { op = op, board_id = board_id, request = request })
    end, actor:id(), actor, scope
end

local function probe(op: string, name: string?): unknown
    return assert(funcs.call("app:knowledge_probe", { op = op, name = name }))
end

local function declaration(enabled: boolean): Map
    return {
        key_prefix = "KN" .. (uuid.v4()):sub(1, 6):upper(),
        fields = {
            { code = "title", form = "text", index = "none" },
            { code = "description", form = "text", index = "none" },
        },
        item_types = { { id = "issue", process = "issue", fields = { "title", "description" } } },
        processes = { { id = "issue", initial = "open", states = { { id = "open", category = "started" } } } },
        scopes = enabled and { SEMANTIC } or {},
        plugins = enabled and { { use = PLUGIN } } or {},
    }
end

local function checked(value: unknown, err: error?): Map
    assert(value, err and (tostring(err) .. " " .. json.encode(err:details() or {})) or "missing response")
    return value :: Map
end

local function create(call: Call, schema: Map): string
    return checked(call("create", { title = "Work Knowledge", declaration = schema, idempotency_key = (uuid.v4()) })).board_id :: string
end

local function apply(call: Call, id: string, op: Map): Map
    local result = checked(call("apply", { ops = { op } }, id))
    local outcome = result.outcomes[1] :: Map
    assert(outcome.status == "applied", json.encode(outcome))
    return outcome
end

local function await_job(id: string)
    local deadline = time.after("60s")
    local ticker = time.ticker("100ms")
    local ticks = ticker:channel()
    local job, err
    repeat
        job, err = jobs.get_job(id)
        if err or not job then break end
        if job.status == "done" or job.status == "dead" or job.status == "cancelled"
            or (job.slot and job.status == "pending" and job.scheduled_at == nil) then
            ticker:stop()
            assert(not job.last_error, tostring(job.last_error))
            return
        end
    until channel.select({ ticks:case_receive(), deadline:case_receive() }).channel == deadline
    ticker:stop()
    error("job " .. id .. " did not settle: " .. (err and tostring(err) or json.encode(job)), 0)
end

local function await_attachment(id: string)
    local slots = assert(jobs.list_owner_jobs({ kind = "component", id = id }, nil, 1))
    await_job(assert(slots[1], "missing board attachment lifecycle job").id)
end

local function await_index(call: Call, id: string)
    local context = checked(call("plugin_context", { plugin = PLUGIN }, id))
    if context.lifecycle.state == "pending" then
        await_attachment(id)
        context = checked(call("plugin_context", { plugin = PLUGIN }, id))
    end
    test.eq(context.lifecycle.state, "ready", json.encode(context.lifecycle))
    local observed = checked(call("observe_projection", {
        thread_id = id, kind = PROJECTION, projection_key = PROJECTION_KEY, through = "head",
    }, id))
    local caught, err = call("await_projection", {
        thread_id = id, kind = PROJECTION, projection_key = PROJECTION_KEY, token = observed.token,
        deadline = time.now():utc():add(60 * time.SECOND):format(time.RFC3339NANO),
    }, id)
    if err then
        local current = checked(call("plugin_context", { plugin = PLUGIN }, id))
        error(tostring(err) .. ": " .. json.encode(current.projections[PROJECTION]), 0)
    end
    if not checked(caught).covered then
        local current = checked(call("plugin_context", { plugin = PLUGIN }, id))
        error("index did not catch up: " .. json.encode(current.projections[PROJECTION]), 0)
    end
end

local function ids(items: { Map }): { string }
    local out: { string } = {}
    for _, item in ipairs(items) do out[#out + 1] = item.id :: string end
    return out
end

local function find(call: Call, id: string, text: string): { string }
    return ids(checked(call("query", { where = { match = text }, order = { field = "key", dir = "asc" } }, id)).items :: { Map })
end

local function related(token: string, board: string, item: string): (number, Map)
    local response = assert(http_client.request("GET", gateway.url("/api/v1/work/boards/" .. board .. "/items/" .. item .. "/related"), {
        headers = { Authorization = "Bearer " .. token },
    }))
    return response.status_code, assert(json.decode(response.body)) :: Map
end

local function bearer(actor: security.Actor, scope: security.Scope): string
    local tokens = assert(security.token_store("kickside.users.security:tokens"))
    local token = assert(tokens:create(actor, scope, { expiration = "10m" }))
    tokens:close()
    return token
end

local function define()
    test.describe("Work Knowledge as a Work plugin", function()
        test.it("installs one migration for its attachment state", function()
            local db = assert(sql.get("app:db"))
            local migrations = assert(db:query("SELECT id FROM _migrations WHERE id LIKE $1", { "kickside.work.knowledge%" }))
            assert(db:release())
            test.eq(#migrations, 1)
            test.eq(migrations[1].id, "kickside.work.knowledge.migrations:01_knowledge")
        end)

        test.it("offers the related-items drawer panel and serves its bundle", function()
            local admin = session(true)
            local id = create(admin, declaration(true))
            local schema = checked(admin("get_schema", { include_extensions = true }, id))
            local panel: Map? = nil
            for _, entry in ipairs((schema.extensions or {}) :: { Map }) do
                if entry.id == PANEL then panel = entry end
            end
            assert(panel, "related-items panel placement")
            test.eq(panel.slot, "drawer_panel")
            test.eq(panel.target, "item")
            test.eq(panel.tag, "kickside-work-knowledge-related")
            test.eq(panel.access, "read")
            test.eq(panel.plugin, PLUGIN)
            local bundle, err = http_client.get(gateway.url("/kickside-work-knowledge/related.js"))
            assert(bundle and not err, tostring(err))
            test.eq(bundle.status_code, 200)
        end)

        test.it("finds items by meaning through Work's match filter and follows edits and trash", function()
            local admin = session(true)
            local id = create(admin, declaration(true))
            local deploy = apply(admin, id, { op = "create", type = "issue",
                values = { title = "Deploy pipeline fails", description = "The release pipeline stops at the deploy stage" } }).item :: string
            local login = apply(admin, id, { op = "create", type = "issue",
                values = { title = "Login page", description = "Password reset email never arrives" } }).item :: string
            await_index(admin, id)
            test.eq(find(admin, id, "pipeline release"), { deploy })
            test.eq(find(admin, id, "password email"), { login })

            apply(admin, id, { op = "set", item = login, values = { description = "Reset links expire before the pipeline runs" } })
            await_index(admin, id)
            test.eq(#find(admin, id, "password"), 0)
            local both = find(admin, id, "pipeline")
            table.sort(both)
            local expected = { deploy, login }
            table.sort(expected)
            test.eq(both, expected)

            apply(admin, id, { op = "delete", item = deploy })
            await_index(admin, id)
            test.eq(find(admin, id, "pipeline"), { login })
            apply(admin, id, { op = "restore", item = deploy })
            await_index(admin, id)
            test.eq(#find(admin, id, "deploy"), 1)
        end)

        test.it("returns only items the caller can read", function()
            local owner, owner_id = session(true)
            local reader, reader_id = session(false)
            local schema = declaration(true)
            schema.fields[3] = { code = "audience", form = "text", index = "key" }
            schema.item_types[1].fields[3] = "audience"
            schema.visibility = { field = "audience", levels = { { id = "private", holders = { { user = owner_id } } } } }
            local id = create(owner, schema)
            checked(owner("grant", { subject_id = reader_id, mask = 1 }, id))
            local open = apply(owner, id, { op = "create", type = "issue", values = { title = "Quarterly budget review" } }).item :: string
            local private = apply(owner, id, { op = "create", type = "issue",
                values = { title = "Budget for the reorganisation", audience = "private" } }).item :: string
            await_index(owner, id)
            local owned = find(owner, id, "budget")
            table.sort(owned)
            local expected = { open, private }
            table.sort(expected)
            test.eq(owned, expected)
            test.eq(find(reader, id, "budget"), { open })

            local context = checked(owner("plugin_context", { plugin = PLUGIN }, id))
            local page = checked(reader("admitted_resolve", { binding = SEMANTIC, query = "budget", limit = 10, restricted = true,
                stamp = { as_of = context.as_of, generation = context.generation } }, id))
            test.eq(page.ids, { open })

            checked(owner("revoke", { subject_id = reader_id }, id))
            local denied, err = reader("query", { where = { match = "budget" } }, id)
            test.is_nil(denied)
            test.eq(assert(err):kind(), errors.PERMISSION_DENIED)
        end)

        test.it("lists related items over HTTP under the caller's access", function()
            local admin, _, actor, scope = session(true)
            local stranger, _, stranger_actor, stranger_scope = session(false)
            local id = create(admin, declaration(true))
            local source = apply(admin, id, { op = "create", type = "issue",
                values = { title = "Checkout timeout", description = "Payment gateway times out at checkout" } }).item :: string
            local near = apply(admin, id, { op = "create", type = "issue",
                values = { title = "Payment gateway errors", description = "Gateway returns 502 during checkout" } }).item :: string
            apply(admin, id, { op = "create", type = "issue", values = { title = "Dark mode", description = "Theme toggle" } })
            await_index(admin, id)

            local status, body = related(bearer(actor, scope), id, source)
            test.eq(status, 200, json.encode(body))
            local items = (body.data :: Map).items :: { Map }
            test.eq(#items, 1)
            test.eq(items[1].id, near)
            test.eq(items[1].title, "Payment gateway errors")
            test.not_nil(items[1].key)

            local denied_status = related(bearer(stranger_actor, stranger_scope), id, source)
            test.eq(denied_status, 403)
            local _ = stranger
            local response = assert(http_client.request("GET", gateway.url("/api/v1/work/boards/" .. id .. "/items/" .. source .. "/related")))
            test.eq(response.status_code, 401)
        end)

        test.it("removes its knowledge bases when the plugin is removed", function()
            local admin = session(true)
            local id = create(admin, declaration(true))
            apply(admin, id, { op = "create", type = "issue", values = { title = "Archive cleanup" } })
            await_index(admin, id)
            local before = #(probe("list") :: { string })
            test.is_true(before > 0)

            checked(admin("apply_schema", { declaration = { scopes = {}, plugins = {} } }, id))
            await_attachment(id)
            local detached, detach_err = admin("plugin_context", { plugin = PLUGIN }, id)
            test.is_nil(detached)
            test.eq(assert(detach_err):details().code, "plugin_inactive")
            local deadline = time.now():add(30 * time.SECOND)
            while #(probe("list") :: { string }) >= before and time.now():before(deadline) do time.sleep("200ms") end
            test.eq(#(probe("list") :: { string }), before - 1)
        end)
    end)
end

return { run = test.run_cases(define) }
