-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local projection_map = require("projection_map")
local registry = require("registry")
-- Inventory harness helpers: a catalog that adopts the plugin, inventory calls
-- as the catalog's actor, and direct reads of the ledger for invariants.
local sql = require("sql")
local json = require("json")
local http_client = require("http_client")
local funcs = require("funcs")
local security = require("security")
local uuid = require("uuid")
local time = require("time")
local channel = require("channel")
local process = require("process")
local jobs = require("jobs")
local supervisor = require("supervisor")
local fixture = require("fixture")
local actors = require("actors")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")
local component = require("component")

local member_scope = require("member_scope")
local M = {}

M.PLUGIN = "kickside.pim.inventory.binding:plugin"
M.SCOPE = "kickside.pim.inventory.binding:stock"

type Map = { [string]: unknown }
type Call = (string, unknown) -> (unknown, error?)

-- call runs an inventory operation on h's catalog as h's actor.
function M.call(h: fixture.Handle, op: string, request: unknown): (unknown, error?)
    return (h.executor :: funcs.Executor):call("app:inv_call", { op = op, catalog_id = h.id, request = request })
end

-- async starts an inventory operation and answers the command handle.
function M.async(h: fixture.Handle, op: string, request: unknown): (unknown, error?)
    return (h.executor :: funcs.Executor):async("app:inv_call", { op = op, catalog_id = h.id, request = request })
end

-- using answers a call function over h's catalog for another actor of the harness group.
function M.using(h: fixture.Handle, actor: security.Actor): Call
    local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
    local executor = funcs.new():with_actor(actor):with_scope(scope)
    local call = function(op: string, request: unknown): (unknown, error?)
        return executor:call("app:inv_call", { op = op, catalog_id = h.id, request = request })
    end
    return call
end


-- Sessions resolve both members and outsiders through the Users baseline.
function M.session(member: boolean): { actor: security.Actor, executor: funcs.Executor, allows: (string, string) -> boolean, get: (string) -> { status: number, body: Map } }
    local actor = member and actors.member(uuid.v4()) or actors.outsider(uuid.v4())
    local scope = assert(member_scope.resolve(actor))
    local executor = funcs.new():with_actor(actor):with_scope(scope:with(assert(security.policy("app:caller_only"))))
    local tokens = assert(security.token_store("kickside.users.security:tokens"))
    local token = assert(tokens:create(actor, scope, { expiration = "1h" }))
    tokens:close()
    return { actor = actor, executor = executor,
        allows = function(action: string, resource: string): boolean return scope:evaluate(actor, action, resource) == "allow" end,
        get = function(path: string): { status: number, body: Map }
            local reply, err = http_client.request("GET", "http://127.0.0.1" .. assert(registry.get("app:gateway")).data.addr .. "/api" .. path, { headers = { Authorization = "Bearer " .. token } })
            assert(not err and reply, tostring(err))
            return { status = reply.status_code, body = json.decode(reply.body) :: Map }
        end }
end

-- member answers a call function over h's catalog for a new platform member
-- holding mask on the catalog, with exactly the scope an installation composes.
function M.member(h: fixture.Handle, mask: integer): (Call, string, funcs.Executor)
    local session = M.session(true)
    local id = session.actor:id()
    local _, gerr = h.call("grant", { subject_id = id, mask = mask })
    assert(not gerr, "grant: " .. tostring(gerr))
    local executor = session.executor
    local call = function(op: string, request: unknown): (unknown, error?)
        return executor:call("app:inv_call", { op = op, catalog_id = h.id, request = request })
    end
    return call, id, executor
end

M.READ = component.ACCESS.READ
M.WRITE = component.ACCESS.WRITE

-- events answers the inventory attachment thread's events of one type in order, bodies decoded.
function M.events(h: fixture.Handle, event_type: string): { Map }
    local page, err = h.call("events", { thread_id = M.context(h).attachment_id })
    assert(not err, tostring(err))
    local out: { Map } = {}
    for _, raw in ipairs((page :: Map).events :: { Map }) do
        if raw.type == event_type then
            local body: unknown = raw.body
            if type(body) == "string" then body = assert(json.decode(body :: string)) end
            raw.body = body
            out[#out + 1] = raw
        end
    end
    return out
end

-- published answers the publication stamp of a movement, or nil while it waits.
function M.published(h: fixture.Handle, movement_id: string): string?
    local db = assert(store.open())
    local rows, err = db:query("SELECT published_at FROM kickside_pim_inventory_movement WHERE catalog_id = $1 AND movement_id = $2", { h.id, movement_id })
    db:release()
    assert(rows, tostring(err))
    local row = rows[1] :: Map?
    assert(row, "movement " .. movement_id .. " exists")
    local at = row.published_at
    if at == nil or at == sql.NULL then return nil end
    return tostring(at)
end

-- unpublish clears a movement's publication stamp, as a publisher that failed after its commit leaves it.
function M.unpublish(h: fixture.Handle, movement_id: string)
    local db = assert(store.open())
    local _, err = db:execute("UPDATE kickside_pim_inventory_movement SET published_at = NULL WHERE catalog_id = $1 AND movement_id = $2", { h.id, movement_id })
    db:release()
    assert(not err, tostring(err))
end

-- must runs an operation and fails the test on an error.
function M.must(h: fixture.Handle, op: string, request: unknown): Map
    local out, err = M.call(h, op, request)
    assert(not err, op .. ": " .. tostring(err) .. " " .. json.encode(err and err:details() or {}))
    return out :: Map
end

-- catalog boots a fixture catalog that chose the plugin, with its family
-- adopting the inventory aspect, and one location per code given.
function M.catalog(codes: { string }?, config: Map?): fixture.Handle
    local h = fixture.catalog()
    fixture.boot(h)
    local view = assert(h.call("get_schema", {})) :: Map
    local family = ((view.declaration :: Map).families :: { Map })[1]
    local aspects = family.aspects :: { string }
    aspects[#aspects + 1] = "inventory"
    local _, err = h.call("apply_schema", { declaration = {
        plugins = { { use = M.PLUGIN } },
        families = { family },
        scopes = { M.SCOPE },
    }, plugin_configs = { [M.PLUGIN] = config or {} } })
    assert(not err, "adopt plugin: " .. tostring(err) .. " " .. json.encode(err and err:details() or {}))
    M.context(h)
    for _, code in ipairs(codes or { "wh1" }) do
        M.must(h, "upsert_location", { location = { code = code, title = code:upper() } })
    end
    return h
end

-- context observes the asynchronous host lifecycle before component assertions.
function M.context(h: fixture.Handle): Map
    local deadline = time.now():add(60 * time.SECOND)
    repeat
        local context, err = h.call("plugin_context", { plugin = M.PLUGIN })
        assert(not err, tostring(err))
        if context.lifecycle.state ~= "pending" then
            assert(context.lifecycle.state == "ready", json.encode(context.lifecycle))
            return context :: Map
        end
        time.sleep("10ms")
    until not time.now():before(deadline)
    error("host lifecycle reaches readiness")
end

function M.project(h: fixture.Handle, changes: { Map }): Map
    local context = M.context(h)
    local out, err = projection_map.run({
        catalog_id = h.id, plugin = M.PLUGIN, attachment_id = context.attachment_id :: string,
        config = context.config :: types.Config, bootstrap = false, changes = changes :: { { product_id: string, op: string } },
    })
    assert(not err, tostring(err))
    return out :: Map
end

type RetentionResult = { success: boolean, deleted: integer, blocked: { { component_id: string, error: error } }?, sweep_complete: boolean?, needs_continue: boolean? }

-- Catalogs inserted during a sweep enter the following complete sweep.
function M.retain(done: ((RetentionResult) -> boolean)?): (RetentionResult?, error?)
    local blocked: { { component_id: string, error: error } } = {}
    local total: RetentionResult = { success = true, deleted = 0, blocked = blocked }
    local completed = 0
    for _ = 1, 100 do
        local out, err = funcs.call("kickside.pim.inventory.retention:owner", {})
        if err then return nil, err end
        local result = out :: RetentionResult
        assert(result.success, "inventory retention succeeds")
        total.deleted = total.deleted + result.deleted
        for _, entry in ipairs(result.blocked or {}) do
            blocked[#blocked + 1] = entry
        end
        if done and done(result) then return result, nil end
        if result.sweep_complete then completed = completed + 1 end
        if not done and completed == 2 then total.sweep_complete = true; return total, nil end
    end
    error("inventory retention reaches its declared continuation boundary")
end

-- product answers the id of a fixture product by sku.
function M.product(h: fixture.Handle, sku: string): string
    local out, err = h.call("get", { product = { sku = sku } })
    assert(not err, tostring(err))
    return (out :: Map).product.product_id
end

-- key answers a fresh idempotency key.
function M.key(): string
    return uuid.v7() :: string
end

type Ledger = { on_hand: integer, reserved: integer }
type StockRow = { stock: types.Stock?, ledger: Ledger }

-- row_of reads the stock row and ledger sums of one product at one location code.
function M.row_of(h: fixture.Handle, product_id: string, code: string): StockRow
    local db = assert(store.open())
    local loc = assert(store.location_by_code(db, h.id, code))
    local rows = assert(store.stock_rows(db, h.id, { product_id }, loc.location_id, 200, nil))
    local totals = assert(db:query("SELECT COALESCE(SUM(delta_on_hand), 0) AS on_hand, COALESCE(SUM(delta_reserved), 0) AS reserved FROM kickside_pim_inventory_movement WHERE catalog_id = $1 AND product_id = $2 AND location_id = $3", { h.id, product_id, loc.location_id }))
    local sums = { on_hand = math.floor(tonumber(totals[1].on_hand) or 0), reserved = math.floor(tonumber(totals[1].reserved) or 0) }
    db:release()
    return { stock = rows[1], ledger = sums }
end

-- stock_count answers how many stock rows a product still has in h's catalog, at any location.
function M.stock_count(h: fixture.Handle, product_id: string): integer
    local db = assert(store.open())
    local rows, err = store.stock_rows(db, h.id, { product_id }, nil, 200, nil)
    db:release()
    assert(rows, tostring(err))
    return #rows
end

-- row reads the stock row and ledger sums of a product by sku.
function M.row(h: fixture.Handle, sku: string, code: string): StockRow
    return M.row_of(h, M.product(h, sku), code)
end

-- product_id_of answers the product a reservation key holds.
function M.product_id_of(h: fixture.Handle, key: string): string
    return (M.must(h, "get_reservation", { key = key }).reservation :: Map).product_id :: string
end

-- seconds parses a canonical timestamp into unix seconds, for differences.
function M.seconds(stamp: string): integer
    local parsed, err = time.parse(time.RFC3339, stamp)
    assert(parsed, "canonical timestamp " .. stamp .. ": " .. tostring(err))
    return parsed:unix()
end

-- Manual expiry owns the hold only after its scheduled execution stops.
local function stop_expiry(h: fixture.Handle)
    local db = assert(store.open())
    local rows, err = db:query("SELECT id FROM kickside_job WHERE owner_id=$1 AND job_type=$2 AND status IN ('pending','running')", { h.id, "kickside.pim.inventory.jobs:expiry" })
    db:release()
    assert(rows, tostring(err))
    for _, row in ipairs(rows) do
        local _, cerr = jobs.cancel(row.id :: string)
        assert(not cerr, tostring(cerr))
        local job = assert(store.read(function(connection: persist_types.Executor): (Map?, error?)
            local current, rerr = connection:query("SELECT status,lease_token FROM kickside_job WHERE id=$1", { row.id })
            if rerr then return nil, rerr end
            return current[1] :: Map, nil
        end))
        if job.status == "running" then
            local pid, perr = process.registry.lookup(supervisor.child_name(row.id :: string, job.lease_token :: string), process.registry.CONSISTENT)
            assert(not perr or errors.is(perr, errors.NOT_FOUND), tostring(perr))
            if pid then
                local events = process.events()
                local monitored, merr = process.monitor(tostring(pid))
                if merr then
                    assert(errors.is(merr, errors.NOT_FOUND) and merr:details().pid == tostring(pid), tostring(merr))
                else
                    assert(monitored, "the expiry child is monitored")
                    local deadline = time.after("30s")
                    while true do
                        local selected = channel.select({ events:case_receive(), deadline:case_receive() })
                        assert(selected.channel == events, "the cancelled expiry child stops")
                        local event = selected.value :: Map
                        if tostring(event.from) == tostring(pid) and (event.kind == process.event.EXIT or event.kind == process.event.LINK_DOWN) then break end
                    end
                end
            end
        end
    end
end

-- backdate gives manual expiry exclusive ownership; automatic keeps the deadline worker.
function M.backdate(h: fixture.Handle, reservation_id: string, automatic: boolean?)
    if not automatic then stop_expiry(h) end
    local db = assert(store.open())
    local _, err = db:execute("UPDATE kickside_pim_inventory_reservation SET expires_at = '2000-01-01T00:00:00Z' WHERE catalog_id = $1 AND reservation_id = $2", { h.id, reservation_id })
    db:release()
    assert(not err, tostring(err))
end

-- invariant_of checks a row's sums against its ledger and held reservations.
function M.invariant_of(h: fixture.Handle, product_id: string, code: string)
    local r = M.row_of(h, product_id, code)
    local stock = assert(r.stock, "stock row exists")
    assert(stock.available == stock.on_hand - stock.reserved, "available is on_hand minus reserved")
    assert(stock.reserved >= 0 and stock.on_hand >= stock.reserved, "on_hand >= reserved >= 0")
    local db = assert(store.open())
    local rows = assert(db:query("SELECT COALESCE(SUM(qty),0) AS held FROM kickside_pim_inventory_reservation WHERE catalog_id=$1 AND product_id=$2 AND location_id=$3 AND state='held'", { h.id, product_id, stock.location_id }))
    db:release()
    local sum = tonumber(rows[1].held)

    assert(sum == stock.reserved, "held sum " .. sum .. " equals reserved " .. tostring(stock.reserved))
end

-- invariant checks a product's row by sku.
function M.invariant(h: fixture.Handle, sku: string, code: string)
    M.invariant_of(h, M.product(h, sku), code)
end

return M
