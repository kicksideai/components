-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local uuid = require("uuid")
local security = require("security")
local NS = "kickside.dashboards.server_browser"
local function opener(owner)
    local def = contract.get("kickside.dashboards:page_opener")
    return def:with_actor(security.new_actor(owner or "alex")):with_scope(security.named_scope("app:dashboards_member")):open(NS .. ":binding")
end

local function args()
    return { lease_id = uuid.v4(), first_run_id = uuid.v4(), user_id = "alex", page_id = "sales",
        path = "/dashboards/dash/sales", trigger = "user_request", first_version = true, round = 1,
        width = 1440, height = 900, theme = "light" }
end

local function setting(key, value)
    local settings = contract.get("kickside.settings:settings"):open()
    local answer, err = settings:set({ namespace = NS, key = key, value = value })
    assert(answer and answer.success, tostring(err or (answer and answer.error)))
end

local test = require("test")
local registry = require("registry")
local function install()
    local changes = registry.snapshot():changes()
    local methods, binding = {}, {}
    local schema = { { format = "application/schema+json", definition = '{"type":"object"}' } }
    for _, name in ipairs({ "describe", "help", "open", "state", "close" }) do
        methods[#methods + 1] = { name = name, description = name, input_schemas = schema, output_schemas = schema }
        binding[name] = "wippy.browser.api:" .. name
    end
    changes:create({ id = "wippy.browser:browser", kind = "contract.definition", meta = {}, data = { methods = methods } })
    changes:create({ id = "wippy.browser:browser_binding", kind = "contract.binding", meta = {},
        data = { contracts = { { contract = "wippy.browser:browser", default = true, methods = binding } } } })
    local _, err = changes:apply()
    test.is_nil(err)
end

local function observations() return require("store").get("app.tests.server_browser:observations") end

local time = require("time")
local database = require("database")
local function sql(text)
    local db = assert(database.get())
    local result, err = db:query(text)
    db:release()
    test.is_nil(err)
    return result
end

local function reset(limit)
    sql("DELETE FROM dashboard_browser_runs")
    setting("daily_limit", limit or 5)
    local s = observations()
    s:set("duration", 600)
    s:set("short", false)
    s:set("delay", "")
    s:set("code", "")
    s:set("state", "open")
    s:set("close_fails", 0)
    s:set("revoke_fails", 0)
    s:set("ready", "running")
    for _, key in ipairs({ "second", "fails_in", "default", "key", "state_error", "code_chromium" }) do s:delete(key) end
    s:set("mint", false)
    return s
end

local function valid(s, mint)
    return s:get("valid." .. (mint or s:get("mint")).digest)
end

local function wait_for(s, key)
    for i = 1, 600 do
        if s:get(key) then return true end
        time.after("10ms"):receive()
    end
    return false
end

-- The answer of a failed opening can arrive a moment before the end of the sign-in.
local function ended(s, mint)
    for i = 1, 400 do
        if valid(s, mint) == false then return true end
        time.after("10ms"):receive()
    end
    return false
end

local function cases()
    test.describe("Server browser", function()
        test.it("binds the opener", function()
            local db = require("database").get()
            local cols = require("database").columns(db, "dashboard_browser_runs")
            db:release()
            test.ok(cols.first_run_id, "missing migration")
            test.eq(require("env").get("PUBLIC_API_URL"), "https://Dashboard.test:443")
            test.eq(registry.get("kickside.dashboards:page_opener_config").meta.page_opener_binding,
                "kickside.dashboards.server_browser:binding")
        end)
        test.it("gives the core the variable with the public address for its links", function()
            test.eq(registry.get("kickside.dashboards:page_link_config").meta.public_origin_env, "PUBLIC_API_URL")
        end)
        test.it("defaults to five runs and rejects settings outside one to one hundred", function()
            local settings = contract.get("kickside.settings:settings"):open()
            test.eq(settings:get({ namespace = NS, key = "daily_limit" }).value, 5)
            for _, value in ipairs({ 0, 101 }) do
                local result = settings:set({ namespace = NS, key = "daily_limit", value = value })
                test.eq(result.success, false)
            end
        end)

        test.it("has no switch of its own", function()
            test.is_nil((registry.get(NS .. ":setting.enabled")))
        end)
        test.it("tells the browser module who uses it and what it costs", function()
            local entry = registry.get(NS .. ":used_by")
            test.eq(entry.meta.type, "wippy.browser.use")
            test.ok(#entry.meta.title <= 60 and #entry.meta.description <= 400)
            test.ok(entry.meta.description:find("model tokens", 1, true) and entry.meta.description:find("pictures", 1, true))
        end)
        test.it("reports a missing browser module without minting", function()
            local answer, err = opener():open(args())
            test.is_nil(err)
            test.eq(answer.unavailable, "not_installed")
            local s = observations()
            test.is_nil((s:get("mint")))
            s:release()
            install()
        end)
        test.it("answers off when no browser that can draw is on, without minting", function()
            local s = reset()
            s:set("ready", "off")
            local answer = opener():open(args())
            test.eq(answer.unavailable, "off")
            test.ok(answer.message:find("Chromium, Firefox or WebKit", 1, true))
            test.eq(s:get("mint"), false)
            s:release()
        end)

        test.it("starts with the default browser and takes the next one when the first fails", function()
            local s, api, a = reset(1), opener(), args()
            s:set("second", "ready")
            s:set("default", "firefox")
            test.eq(api:open(a).browser, "Firefox")
            api:close(a)
            for _, code in ipairs({ "busy", "load_failed" }) do
                sql("DELETE FROM dashboard_browser_runs")
                s:set("code", code)
                s:set("fails_in", "firefox")
                a = args()
                test.eq(api:open(a).browser, "Chromium", code)
                api:close(a)
                test.ok(ended(s), code)
                test.eq(#sql("SELECT * FROM dashboard_browser_runs"), 1, code)
            end
            s:delete("fails_in")
            sql("DELETE FROM dashboard_browser_runs")
            s:set("code", "busy")
            test.eq(api:open(args()).unavailable, "busy")
            test.eq(#sql("SELECT * FROM dashboard_browser_runs"), 0)
            s:release()
        end)

        test.it("names the setting that is wrong", function()
            local s, api = reset(), opener()
            s:set("code", "host_not_allowed")
            test.ok(api:open(args()).message:find("Allowed pages", 1, true))
            s:set("code", "not_configured")
            s:set("key", "wippy_address")
            test.ok(api:open(args()).message:find("wippy_address", 1, true))
            s:set("key", "private marker")
            test.is_nil((api:open(args()).message:find("private", 1, true)))
            -- The default browser is busy and the next one says that the address is not allowed.
            s:set("second", "ready")
            s:set("default", "firefox")
            s:set("code", "busy")
            s:set("code_chromium", "host_not_allowed")
            test.eq(api:open(args()).unavailable, "not_configured")
            s:release()
        end)

        test.it("takes only a correct address of the app", function()
            local origin = require("results").origin
            test.eq(origin("https://Dashboard.test:443/"), "https://dashboard.test")
            test.eq(origin("HTTPS://Dashboard.test"), "https://dashboard.test")
            test.eq(origin("http://dashboard.test:8080"), "http://dashboard.test:8080")
            test.eq(origin("http://[::1]:8080"), "http://[::1]:8080")
            for _, value in ipairs({ "", "dashboard.test", "https://dashboard.test:99999", "https://dashboard.test:", "https://dashboard.test:0",
                "https://dashboard.test/app", "https://user@dashboard.test", "https://dashboard.test:abc", "https://dashboard.test:80:90" }) do
                test.is_nil(origin(value), value)
            end
            test.is_nil(origin(nil))
        end)

        test.it("opens as the owner and revokes on close", function()
            local s = reset()
            local api, a = opener(), args()
            local result, err = api:open(a)
            test.is_nil(err)
            test.eq(result.browser, "Firefox")
            local mint, page = s:get("mint"), s:get("opened." .. a.lease_id)
            test.eq(mint.user, "alex")
            test.eq(mint.seconds, 600)
            test.eq(page.actor, "dashboards-polish:alex")
            test.ok((s:get("allowed")))
            test.ok(page.valid and page.address)
            test.eq(page.origin, "https://dashboard.test")
            test.eq(page.name, "@wippy_token_info")
            test.eq(page.ms, time.parse(time.RFC3339, result.expires_at):unix_nano() / 1e6)
            test.eq(page.width, 1440)
            test.eq(page.height, 900)
            test.eq(page.theme, "light")
            test.ok(page.seconds <= 600)
            test.eq(api:state(a).state, "open")
            test.eq(opener("other"):state(a).state, "closed")
            test.ok(opener("other"):close(a).closed)
            test.ok((valid(s)))
            test.ok(api:close(a).closed)
            test.ok(api:close(a).closed)
            test.eq(s:get("closed." .. a.lease_id), "dashboards-polish:alex")
            test.ok(ended(s))
            test.eq(api:state(a).state, "closed")
            s:release()
        end)

        test.it("requires an expiry that limits a session after a crash", function()
            local s, api = reset(1), opener()
            for _, n in ipairs({ 0, 605, -1 }) do
                s:set("duration", n)
                test.eq(api:open(args()).unavailable, "failed")
                test.ok(ended(s))
                test.eq(#sql("SELECT * FROM dashboard_browser_runs"), 0)
            end
            s:release()
        end)

        test.it("keeps a second sign-in and tolerates a block before close", function()
            local s, api, a, b = reset(), opener(), args(), args()
            test.ok(api:open(a).browser)
            local first = s:get("mint")
            test.ok(api:open(b).browser)
            test.ok(api:close(a).closed)
            test.eq(valid(s, first), false)
            test.ok((valid(s)))
            s:set("valid." .. s:get("mint").digest, false)
            test.ok(api:close(b).closed)
            test.ok(ended(s))
            s:release()
        end)

        test.it("refuses the sixth run across users and keeps the first run after reopening the database", function()
            local s, first = reset(), args()
            for i = 1, 5 do
                local a = i == 1 and first or args()
                local api = opener()
                test.ok(api:open(a).browser)
                api:close(a)
            end
            local sixth = args()
            sixth.user_id = "other"
            local previous = s:get("mint").digest
            test.eq(opener("other"):open(sixth).unavailable, "daily_limit")
            test.eq(s:get("mint").digest, previous)
            local next_round = args()
            next_round.first_run_id, next_round.round = first.first_run_id, 2
            test.ok(opener():open(next_round).browser)
            opener():close(next_round)
            test.eq(#sql("SELECT * FROM dashboard_browser_runs"), 5)
            s:release()
        end)

        test.it("lets a continuation cross midnight without using today's place", function()
            local s, api, a = reset(1), opener(), args()
            test.ok(api:open(a).browser)
            api:close(a)
            sql("UPDATE dashboard_browser_runs SET day = '2000-01-01'")
            a.lease_id, a.round = uuid.v4(), 2
            test.ok(api:open(a).browser)
            api:close(a)
            test.eq(#sql("SELECT * FROM dashboard_browser_runs WHERE day IS NOT NULL"), 0)
            local b = args()
            test.ok(api:open(b).browser)
            api:close(b)
            test.eq(api:open(args()).unavailable, "daily_limit")
            s:release()
        end)

        test.it("admits only one of two simultaneous opens at the limit", function()
            local s, done = reset(1), channel.new(2)
            for i = 1, 2 do
                coroutine.spawn(function()
                    local a, api = args(), opener()
                    local result = api:open(a)
                    if result.browser then api:close(a) end
                    done:send(result.unavailable or "open")
                end)
            end
            local a, b = done:receive(), done:receive()
            test.ok((a == "open" and b == "daily_limit") or (b == "open" and a == "daily_limit"), a .. " " .. b)
            test.eq(#sql("SELECT * FROM dashboard_browser_runs"), 1)
            s:release()
        end)

        test.it("checks owner and drawing support before automatic and requested runs", function()
            local s, api, a = reset(), opener(), args()
            a.trigger, a.first_version = "automatic", false
            s:set("ready", "installing")
            test.eq(opener("other"):open(a).unavailable, "failed")
            test.eq(api:open(a).unavailable, "not_ready")
            s:set("help", false)
            s:set("ready", "failed")
            local first = api:open(a)
            test.eq(first.unavailable, "not_ready")
            test.ok(first.message:find("installing"), first.message)
            test.eq(s:get("help"), "firefox")
            s:set("ready", "ready")
            test.eq(api:open(a).unavailable, "only_on_request")
            test.eq(s:get("mint"), false)
            a.trigger = "user_request"
            test.ok(api:open(a).browser)
            api:close(a)
            a = args()
            a.trigger = "automatic"
            test.ok(api:open(a).browser)
            api:close(a)
            s:release()
        end)

        test.it("maps every browser error without returning private text and revokes each sign-in", function()
            local s, api = reset(100), opener()
            for _, row in ipairs({
                { "not_configured", "not_configured" }, { "host_not_allowed", "not_configured" },
                { "not_ready", "not_ready" }, { "not_ready", "not_ready", "installing" },
                { "installing", "not_ready" }, { "busy", "busy" }, { "time_limit", "busy", "queue" },
                { "time_limit", "failed", "pool_wait" }, { "time_limit", "failed", "late" }, { "turned_off", "off" }, { "denied" }, { "bad_certificate" },
                { "load_failed" }, { "not_supported" }, { "not_found" }, { "element_not_found" },
                { "page_failed" }, { "invalid_input" }, { "tool_failed" }, { "internal" }, { "unknown" },
            }) do
                s:set("code", row[1])
                s:set("reason", row[3] or "")
                local result = api:open(args())
                test.eq(result.unavailable, row[2] or "failed", row[1])
                test.ok(#result.message <= 300 and not result.message:find("private") and not result.message:find("?lease", 1, true))
                test.is_nil(result.token)
                test.ok(ended(s))
            end
            -- The twelve answers that came before a browser opened a page cost no place of the day.
            test.eq(#sql("SELECT * FROM dashboard_browser_runs"), 9)
            s:release()
        end)

        test.it("closes and revokes on a failed page state", function()
            local s, api, a = reset(), opener(), args()
            test.ok(api:open(a).browser)
            s:set("state", "failed")
            local state = api:state(a)
            test.eq(state.state, "failed")
            test.eq(state.reason, "failed")
            test.ok(ended(s))
            test.ok((s:get("closed." .. a.lease_id)))
            s:release()
        end)

        test.it("exposes no mint tool and denies members the lease process and provisioning", function()
            local scope = security.named_scope("app:dashboards_member")
            local actor = security.new_actor("alex")
            test.neq(scope:evaluate(actor, "process.spawn", NS .. ":lease"), "allow")
            test.neq(scope:evaluate(actor, "contract.open", "kickside.users:provisioning_binding"), "allow")
            test.neq(scope:evaluate(actor, "funcs.call", "kickside.users.provisioning:provisioning_mint_session"), "allow")
            test.is_nil((registry.get(NS .. ":sign_in")))
            for _, entry in ipairs(registry.find({ ["meta.type"] = "tool" })) do
                test.neq(entry.id:sub(1, #NS), NS)
            end
        end)

        test.it("keeps the page when a stranger sends a message to the lease", function()
            local s, api, a = reset(), opener(), args()
            test.ok(api:open(a).browser)
            local pid = process.registry.lookup("dashboards.polish." .. a.lease_id)
            process.send(pid, "close")
            process.send(pid, "close", { owner = "alex" })
            process.send(pid, "state", "alex", "second")
            test.eq(api:state(a).state, "open")
            test.ok((valid(s)))
            api:close(a)
            test.eq(api:state(a).state, "closed")
            s:release()
        end)

        test.it("stops during open and closes the late page", function()
            local s, api, a = reset(1), opener(), args()
            s:set("delay", "300ms")
            local done = channel.new(1)
            coroutine.spawn(function() done:send(api:open(a)) end)
            test.ok(wait_for(s, "opened." .. a.lease_id))
            test.eq(opener():close(a).closed, false, "the browser still opens the page")
            test.ok(ended(s))
            test.eq(done:receive().unavailable, "failed")
            test.ok(wait_for(s, "closed." .. a.lease_id))
            test.eq(api:open(args()).unavailable, "daily_limit", "a browser start costs its place also when it is stopped")
            s:release()
        end)
        test.it("says that a page is not closed, and tries again by itself until it is", function()
            for _, kind in ipairs({ "close_fails", "revoke_fails" }) do
                local s, api, a = reset(), opener(), args()
                test.ok(api:open(a).browser)
                s:set(kind, 2)
                test.eq(api:close(a).closed, false, kind)
                local name, start = "dashboards.polish." .. a.lease_id, time.now()
                test.not_nil((process.registry.lookup(name)), kind)
                -- The messages of another person must not move the next try.
                for i = 1, 90 do
                    if not process.registry.lookup(name) then break end
                    test.eq(opener("other"):state(a).state, "closed", kind)
                    time.after("100ms"):receive()
                end
                test.is_nil((process.registry.lookup(name)), kind)
                test.ok(time.now():sub(start):milliseconds() > 5000, "two more tries, after 2 and 4 seconds")
                test.ok(s:get("closed." .. a.lease_id), kind)
                test.ok(ended(s), kind)
                test.eq(api:close(a).closed, true, kind)
                s:release()
            end
        end)

        test.it("tries again to end the sign-in while the browser still opens the page", function()
            local s, api, a = reset(), opener(), args()
            s:set("delay", "5s")
            s:set("revoke_fails", 1)
            local done = channel.new(1)
            coroutine.spawn(function() done:send(api:open(a)) end)
            test.ok(wait_for(s, "opened." .. a.lease_id))
            test.eq(opener():close(a).closed, false)
            test.eq(valid(s), true, "the first try failed")
            test.ok(ended(s))
            test.is_nil((s:get("closed." .. a.lease_id)), "the page still opens")
            test.eq(done:receive().unavailable, "failed")
            test.ok(wait_for(s, "closed." .. a.lease_id))
            s:release()
        end)

        test.it("ends the sign-in also when it lives longer than the page", function()
            local s, api, a = reset(), opener(), args()
            s:set("short", true)
            s:set("revoke_fails", 1)
            test.ok(api:open(a).browser)
            test.ok(wait_for(s, "closed." .. a.lease_id))
            test.eq(valid(s), true, "the first try failed")
            for i = 1, 40 do
                if valid(s) == false then break end
                time.after("100ms"):receive()
            end
            test.ok(ended(s))
            s:release()
        end)

        test.it("keeps the page when its state is not known for a moment", function()
            local s, api, a = reset(), opener(), args()
            test.ok(api:open(a).browser)
            s:set("state_error", "internal")
            local state, err = api:state(a)
            test.is_nil(state)
            test.eq(err:kind(), errors.UNAVAILABLE)
            test.is_nil((tostring(err):find("private", 1, true)))
            s:delete("state_error")
            s:set("state", "opening")
            state, err = api:state(a)
            test.is_nil(state)
            test.not_nil(err, "the browser opens the page again")
            s:set("state", "open")
            test.eq(api:state(a).state, "open")
            test.eq(valid(s), true)
            s:set("state_error", "not_found")
            test.eq(api:state(a).state, "failed")
            test.ok(ended(s))
            s:release()
        end)

        test.it("ends a late page also when the first close fails", function()
            local s, api, a = reset(), opener(), args()
            s:set("delay", "300ms")
            s:set("close_fails", 1)
            local done = channel.new(1)
            coroutine.spawn(function() done:send(api:open(a)) end)
            test.ok(wait_for(s, "opened." .. a.lease_id))
            test.eq(opener():close(a).closed, false)
            test.eq(done:receive().unavailable, "failed")
            test.ok(wait_for(s, "closed." .. a.lease_id))
            s:release()
        end)

        test.it("ends both resources when the host cancels the lease", function()
            local s, api, a = reset(), opener(), args()
            test.ok(api:open(a).browser)
            local pid = process.registry.lookup("dashboards.polish." .. a.lease_id)
            test.ok(pid)
            process.cancel(pid, "2s")
            test.ok(wait_for(s, "closed." .. a.lease_id))
            test.ok(ended(s))
            s:release()
        end)

        test.it("ends both resources at the earlier browser expiry without a close call", function()
            local s, api, a = reset(), opener(), args()
            s:set("short", true)
            test.ok(api:open(a).browser)
            test.ok(wait_for(s, "closed." .. a.lease_id))
            test.ok(ended(s))
            s:release()
        end)

        test.it("returns within 45 seconds and closes a page that arrives later", function()
            local s, api, a = reset(), opener(), args()
            s:set("delay", "45500ms")
            local start = time.now()
            local result = api:open(a)
            local ms = time.now():sub(start):milliseconds()
            test.eq(result.unavailable, "failed")
            test.ok(ms >= 44000 and ms <= 45000, tostring(ms))
            test.ok(ended(s))
            test.ok(wait_for(s, "closed." .. a.lease_id))
            s:release()
        end)
    end)
end

return { run = test.run_cases(cases) }
