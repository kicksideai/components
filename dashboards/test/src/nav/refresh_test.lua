-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local refresh = require("refresh")
local watcher = require("watcher")
local registry = require("registry")
local security = require("security")
local funcs = require("funcs")

local function refresh_port(result, failure, actor)
    local seen = { contract = "", actor = "", scope = "", args = { topic = "", data = {} } }
    local def = {}
    function def:with_actor(a) seen.actor = a; return self end
    function def:with_scope(scope) seen.scope = scope; return self end
    function def:open()
        return { broadcast = function(_, args) seen.args = args; return result, failure end }
    end
    local caller = actor ~= nil and actor or refresh.ALLOWED_ACTOR
    return refresh.new({ get = function(id) seen.contract = id; return def end },
        { actor = function() return caller end, scope = function() return "scope" end }), seen
end

local function page(id, title, managed_by)
    return { id = id or "kickside.dashboards.pages:sales", kind = "registry.entry", meta = {
        type = "view.page", title = title or "Sales", managed_by = managed_by,
        mountRoute = "/dash/sales/:part(.*)*",
    } }
end

local function driver(steps, fail_call, initial)
    local trace, count, closed, timers = {}, 0, false, 0
    local pages = initial or {}
    local changes = { case_receive = function() return "changes" end }
    local lifecycle = { case_receive = function() return "lifecycle" end }
    local timer = { case_receive = function() return "timer" end }
    local queue = steps or {}
    return {
        events = { subscribe = function(system, topic)
            test.eq(system, "registry"); test.eq(topic, "registry.commit")
            trace[#trace + 1] = "subscribe"
            return { channel = function() return changes end, close = function() closed = true end }
        end },
        funcs = { call = function(id)
            test.eq(id, "kickside.dashboards:nav_changed")
            count = count + 1; trace[#trace + 1] = "broadcast"
            if count == fail_call then return nil, "delivery failed" end
            return true
        end },
        registry = { find = function(filter)
            test.eq(filter[".kind"], "registry.entry")
            test.eq(filter["meta.type"], "view.page")
            trace[#trace + 1] = "scan"
            return pages
        end },
        time = { after = function(duration)
            test.eq(duration, "100ms")
            timers = timers + 1
            return timer
        end },
        process = { events = function() return lifecycle end, event = { CANCEL = "cancel" } },
        channel = { select = function(cases)
            local step = table.remove(queue, 1)
            if not step then return { ok = true, channel = lifecycle, value = { kind = "cancel" } } end
            if step.flush then
                test.eq(cases[3], "timer", "a pending change must arm the timer")
                return { ok = true, channel = timer }
            end
            pages = step.pages
            return { ok = true, channel = changes, value = { kind = "registry.commit" } }
        end },
    }, function() return count, closed, trace, timers end
end

local function define_tests()
    test.describe("dashboard navigation refresh", function()
        test.it("broadcasts only an empty navigation wakeup with the watcher identity", function()
            local port, seen = refresh_port({ success = true })
            test.eq(port.broadcast(), true)
            test.eq(seen.contract, "kickside.contract:realtime")
            test.eq(seen.actor, refresh.ALLOWED_ACTOR)
            test.eq(seen.scope, "scope")
            test.eq(seen.args.topic, "nav.changed")
            test.is_nil(next(seen.args.data))
        end)
        test.it("refuses any caller other than the dashboard navigation watcher", function()
            local port, seen = refresh_port({ success = true }, nil, "member-1")
            local ok, err = port.broadcast()
            test.is_nil(ok)
            test.not_nil(err)
            test.eq(seen.contract, "")
        end)
        test.it("propagates refused and failed broadcasts", function()
            local port = refresh_port({ success = false, error = "access denied" })
            local result, err = port.broadcast()
            test.is_nil(result); test.eq(err, "access denied")
            port = refresh_port(nil, "delivery failed")
            result, err = port.broadcast()
            test.is_nil(result); test.eq(err, "delivery failed")
            port = refresh.new({ get = function() return nil, "missing" end },
                { actor = function() return refresh.ALLOWED_ACTOR end, scope = function() return "scope" end })
            result, err = port.broadcast()
            test.is_nil(result); test.eq(err, "missing")
        end)
        test.it("subscribes and scans before the restart recovery hint until cancellation", function()
            local deps, observations = driver()
            watcher.run(deps)
            local count, closed, trace = observations()
            test.eq(trace[1], "subscribe")
            test.eq(trace[2], "scan")
            test.eq(trace[3], "broadcast")
            test.eq(count, 1)
            test.eq(closed, true)
        end)
        test.it("does not broadcast for an unrelated commit", function()
            local deps, observations = driver({ { pages = { page("other:page", "Other", "other") } } })
            watcher.run(deps)
            local count, closed, _, timers = observations()
            test.eq(count, 1, "only the recovery hint is sent")
            test.eq(timers, 0)
            test.eq(closed, true)
        end)
        test.it("broadcasts for an added page identified by its managed_by marker", function()
            local deps, observations = driver({
                { pages = { page("another.namespace:page", "Managed", "kickside.dashboards") } }, { flush = true },
            })
            watcher.run(deps)
            local count = observations()
            test.eq(count, 2)
        end)
        test.it("broadcasts for a changed page in the dashboard namespace", function()
            local deps, observations = driver({ { pages = { page(nil, "Renamed") } }, { flush = true } }, nil, { page() })
            watcher.run(deps)
            local count = observations()
            test.eq(count, 2)
        end)
        test.it("broadcasts for a metadata route change without a mount pattern", function()
            local before, after = page(), page()
            before.meta.mountRoute = nil
            after.meta.mountRoute = nil
            before.meta.route = "/dash/sales"
            after.meta.route = "/dash/monthly-sales"
            local deps, observations = driver({ { pages = { after } }, { flush = true } }, nil, { before })
            watcher.run(deps)
            local count, _, _, timers = observations()
            test.eq(count, 2)
            test.eq(timers, 1)
        end)
        test.it("broadcasts for a deletion using the previous page inventory", function()
            local deps, observations = driver({ { pages = {} }, { flush = true } }, nil, { page() })
            watcher.run(deps)
            local count = observations()
            test.eq(count, 2)
        end)
        test.it("coalesces a burst of page commits into one hint", function()
            local deps, observations = driver({
                { pages = { page() } },
                { pages = { page(nil, "Renamed"), page("kickside.dashboards.pages:second") } },
                { pages = { page("kickside.dashboards.pages:second") } },
                { flush = true },
                { pages = { page("kickside.dashboards.pages:second") } },
            })
            watcher.run(deps)
            local count, _, _, timers = observations()
            test.eq(count, 2, "one recovery hint and one burst hint")
            test.eq(timers, 1)
        end)
        test.it("broadcasts again for a later window and cancels a pending window cleanly", function()
            local deps, observations = driver({
                { pages = { page() } }, { flush = true },
                { pages = { page(nil, "Renamed") } }, { flush = true },
                { pages = {} },
            })
            watcher.run(deps)
            local count, closed, _, timers = observations()
            test.eq(count, 3)
            test.eq(timers, 3)
            test.eq(closed, true)
        end)
        test.it("closes the subscription and fails for supervised retry after delivery failure", function()
            local deps, observations = driver(nil, 1)
            local ok, err = pcall(watcher.run, deps)
            test.eq(ok, false)
            test.contains(tostring(err), "delivery failed")
            local _, closed = observations()
            test.eq(closed, true)
        end)
        test.it("closes and fails if the coalesced hint cannot be delivered", function()
            local deps, observations = driver({ { pages = { page() } }, { flush = true } }, 2)
            local ok, err = pcall(watcher.run, deps)
            test.eq(ok, false)
            test.contains(tostring(err), "delivery failed")
            local _, closed = observations()
            test.eq(closed, true)
        end)
        test.it("closes and fails instead of broadcasting after a failed page scan", function()
            local deps, observations = driver()
            deps.registry.find = function() return nil, "scan failed" end
            local ok, err = pcall(watcher.run, deps)
            test.eq(ok, false)
            test.contains(tostring(err), "scan failed")
            local count, closed = observations()
            test.eq(count, 0)
            test.eq(closed, true)
        end)
        test.it("fails visibly when the commit subscription cannot open", function()
            local ok, err = pcall(watcher.run, { events = { subscribe = function() return nil, "refused" end } })
            test.eq(ok, false)
            test.contains(tostring(err), "refused")
        end)
        test.it("grants the broadcaster only the nav.changed topic and requires the watcher actor", function()
            local entry = registry.get("kickside.dashboards:nav_changed_policy")
            test.eq(entry.data.policy.resources, "kickside.realtime:nav.changed")
            test.eq(entry.data.policy.actions, "realtime.broadcast")
            local scope = security.new_scope():with(security.policy("app.nav:constrained_caller"))

            -- Non-watcher actor is refused even if it holds funcs.call on nav_changed
            local stranger = security.new_actor("nav-admin")
            local bad, bad_err = funcs.new():with_actor(stranger):with_scope(scope):call("kickside.dashboards:nav_changed")
            test.is_nil(bad)
            test.not_nil(bad_err)

            -- Dedicated watcher actor succeeds
            local watcher_actor = security.new_actor(refresh.ALLOWED_ACTOR)
            test.neq(scope:evaluate(watcher_actor, "realtime.broadcast", "kickside.realtime:nav.changed"), "allow")
            local ok, err = funcs.new():with_actor(watcher_actor):with_scope(scope):call("kickside.dashboards:nav_changed")
            test.is_nil(err)
            test.eq(ok, true)
        end)
    end)
end
return { run = test.run_cases(define_tests) }
