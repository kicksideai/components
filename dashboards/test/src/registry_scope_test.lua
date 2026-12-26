-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Deterministic tests verifying explicit cross-node process.registry scoping across
-- kickside/dashboards (EVENTUAL for user.* hubs and dynamic browser leases, CONSISTENT
-- with bounded transient-Raft retry + standby failover for cluster singleton services).
local test = require("test")
local registry = require("registry")
local registry_scope = require("registry_scope")

local function fake_timer(_)
    return {
        receive = function() return true end,
        case_receive = function() return "timer" end,
    }
end

local function make_not_found()
    return errors.new({ kind = errors.NOT_FOUND, message = "name not registered" })
end

local function make_already_exists()
    return errors.new({ kind = errors.ALREADY_EXISTS, message = "already registered" })
end

local function make_unavailable(msg)
    return errors.new({ kind = errors.UNAVAILABLE, message = msg or "no raft leader", retryable = true })
end

local function has_action(entry, action)
    local actions = entry and entry.data and entry.data.policy and entry.data.policy.actions
    if actions == "*" then return true end
    if type(actions) == "string" then return actions == action end
    if type(actions) == "table" then
        for _, a in ipairs(actions) do
            if a == action then return true end
        end
    end
    return false
end

local function define_tests()
    test.describe("cross-node process.registry scoping (EVENTUAL / CONSISTENT)", function()
        test.it("looks up user.<id> hubs with explicit EVENTUAL scope first and falls back to LOCAL on NOT_FOUND", function()
            local calls = {}
            local reg = {
                LOCAL = 1,
                EVENTUAL = 2,
                CONSISTENT = 3,
                lookup = function(name, scope)
                    calls[#calls + 1] = { name = name, scope = scope }
                    if scope == 2 then return "{node-2@app:processes|0x001}", nil end
                    return nil, make_not_found()
                end,
            }
            local pid, err = registry_scope.lookup_user_hub("user-42", { registry = reg })
            test.is_nil(err)
            test.eq(pid, "{node-2@app:processes|0x001}")
            test.eq(#calls, 1)
            test.eq(calls[1].name, "user.user-42")
            test.eq(calls[1].scope, reg.EVENTUAL)

            -- When EVENTUAL returns NOT_FOUND, falls back to LOCAL for single-node tests
            local fallback_calls = {}
            local reg_fallback = {
                LOCAL = 1,
                EVENTUAL = 2,
                CONSISTENT = 3,
                lookup = function(name, scope)
                    fallback_calls[#fallback_calls + 1] = { name = name, scope = scope }
                    if scope == 1 then return "{node-1@app:processes|0x002}", nil end
                    return nil, make_not_found()
                end,
            }
            local lpid, lerr = registry_scope.lookup_user_hub("user-99", { registry = reg_fallback })
            test.is_nil(lerr)
            test.eq(lpid, "{node-1@app:processes|0x002}")
            test.eq(#fallback_calls, 2)
            test.eq(fallback_calls[1].scope, reg_fallback.EVENTUAL)
            test.eq(fallback_calls[2].scope, reg_fallback.LOCAL)
        end)

        test.it("looks up wippy.central with CONSISTENT -> EVENTUAL -> LOCAL order and retries transient Raft errors", function()
            local attempts = 0
            local calls = {}
            local reg = {
                LOCAL = 1,
                EVENTUAL = 2,
                CONSISTENT = 3,
                lookup = function(name, scope)
                    calls[#calls + 1] = { name = name, scope = scope }
                    if scope == 3 then
                        attempts = attempts + 1
                        if attempts < 3 then
                            return nil, make_unavailable("no raft leader")
                        end
                        return "{node-2@app:processes|central}", nil
                    end
                    return nil, make_not_found()
                end,
            }
            local pid, err = registry_scope.lookup_central_hub("wippy.central", {
                registry = reg,
                after = fake_timer,
            })
            test.is_nil(err)
            test.eq(pid, "{node-2@app:processes|central}")
            test.eq(attempts, 3)
            for _, c in ipairs(calls) do
                test.eq(c.name, "wippy.central")
                test.eq(c.scope, reg.CONSISTENT)
            end

            -- Falls back to EVENTUAL if CONSISTENT has NOT_FOUND
            local ev_calls = {}
            local reg_ev = {
                LOCAL = 1,
                EVENTUAL = 2,
                CONSISTENT = 3,
                lookup = function(name, scope)
                    ev_calls[#ev_calls + 1] = scope
                    if scope == 2 then return "{node-2@app:processes|ev-central}", nil end
                    return nil, make_not_found()
                end,
            }
            local epid, eerr = registry_scope.lookup_central_hub("wippy.central", { registry = reg_ev, after = fake_timer })
            test.is_nil(eerr)
            test.eq(epid, "{node-2@app:processes|ev-central}")
            test.eq(ev_calls[1], 3)
            test.eq(ev_calls[2], 1)
            test.eq(ev_calls[3], 2)
        end)

        test.it("claims CONSISTENT singleton with transient-Raft retry and standby monitor failover", function()
            local reg_attempts = 0
            local monitored = {}
            local reg = {
                LOCAL = 1,
                EVENTUAL = 2,
                CONSISTENT = 3,
                register = function(name, pid_arg, scope)
                    test.eq(name, "kickside.dashboards.live")
                    test.is_nil(pid_arg)
                    test.eq(scope, 3)
                    reg_attempts = reg_attempts + 1
                    if reg_attempts == 1 then
                        return nil, make_unavailable("no raft leader")
                    elseif reg_attempts == 2 then
                        return nil, make_already_exists()
                    end
                    return true, nil
                end,
                lookup = function(name, scope)
                    test.eq(name, "kickside.dashboards.live")
                    test.eq(scope, 3)
                    return "{node-1@app:processes|owner}", nil
                end,
                unregister = function(name, scope)
                    test.eq(name, "kickside.dashboards.live")
                    test.eq(scope, 3)
                    return true
                end,
            }
            local proc = {
                pid = function() return "{node-2@app:processes|standby}" end,
                monitor = function(owner_pid)
                    monitored[#monitored + 1] = owner_pid
                    return true, nil
                end,
                event = { CANCEL = "CANCEL", OUTDATED = "OUTDATED", EXIT = "EXIT", LINK_DOWN = "LINK_DOWN" },
                registry = reg,
            }
            local events = {
                case_receive = function() return "events" end,
            }
            local select_n = 0
            local ch_mod = {
                select = function(cases)
                    select_n = select_n + 1
                    if select_n == 1 then
                        -- Transient backoff timer fires
                        return { channel = "timer", ok = true, value = true }
                    end
                    -- Standby monitor receives active owner EXIT -> promotes to leader!
                    return { channel = events, ok = true, value = { kind = "EXIT", from = "{node-1@app:processes|owner}" } }
                end,
            }
            local noop_log = { info = function() end, warn = function() end, error = function() end, debug = function() end }

            local claimed, stop_reason, err = registry_scope.claim_singleton("kickside.dashboards.live", events, {
                max_transient_retries = 5,
            }, {
                process = proc,
                registry = reg,
                channel = ch_mod,
                after = fake_timer,
                logger = noop_log,
            })
            test.eq(claimed, true)
            test.is_nil(stop_reason)
            test.is_nil(err)
            test.eq(reg_attempts, 3)
            test.eq(#monitored, 1)
            test.eq(monitored[1], "{node-1@app:processes|owner}")

            local ok = registry_scope.release_singleton("kickside.dashboards.live", { registry = reg })
            test.eq(ok, true)
        end)

        test.it("registers and unregisters dynamic per-run names in EVENTUAL scope", function()
            local ops = {}
            local reg = {
                LOCAL = 1,
                EVENTUAL = 2,
                CONSISTENT = 3,
                register = function(name, pid_arg, scope)
                    ops[#ops + 1] = { op = "register", name = name, scope = scope }
                    return true, nil
                end,
                unregister = function(name, scope)
                    ops[#ops + 1] = { op = "unregister", name = name, scope = scope }
                    return true, nil
                end,
            }
            local ok = registry_scope.register_eventual("dashboards.polish.test-uuid", { registry = reg })
            test.eq(ok, true)
            registry_scope.unregister_eventual("dashboards.polish.test-uuid", { registry = reg })
            test.eq(#ops, 2)
            test.eq(ops[1].op, "register")
            test.eq(ops[1].scope, reg.EVENTUAL)
            test.eq(ops[2].op, "unregister")
            test.eq(ops[2].scope, reg.EVENTUAL)
        end)

        test.it("grants scoped cluster registry permissions to all 5 background services and verifies live singletons", function()
            local cleaner = assert(registry.get("kickside.dashboards:cleaner_policy"))
            test.is_true(has_action(cleaner, "process.registry.register.consistent"), "cleaner_policy has register.consistent")
            test.is_true(has_action(cleaner, "process.registry.unregister.consistent"), "cleaner_policy has unregister.consistent")
            test.is_true(has_action(cleaner, "process.monitor"), "cleaner_policy has process.monitor")

            local live_pol = assert(registry.get("kickside.dashboards:live_actor_policy"))
            test.is_true(has_action(live_pol, "process.registry.register.consistent"), "live_actor_policy has register.consistent")
            test.is_true(has_action(live_pol, "process.registry.unregister.consistent"), "live_actor_policy has unregister.consistent")
            test.is_true(has_action(live_pol, "process.monitor"), "live_actor_policy has process.monitor")

            local cap_pol = assert(registry.get("kickside.dashboards:capture_actor_policy"))
            test.is_true(has_action(cap_pol, "process.registry.register.consistent"), "capture_actor_policy has register.consistent")
            test.is_true(has_action(cap_pol, "process.registry.unregister.consistent"), "capture_actor_policy has unregister.consistent")
            test.is_true(has_action(cap_pol, "process.monitor"), "capture_actor_policy has process.monitor")

            local restorer_pol = assert(registry.get("kickside.dashboards:restorer_registry"))
            test.neq(restorer_pol.data.policy.actions, "*", "restorer_registry must not use wildcard actions")
            test.is_true(has_action(restorer_pol, "registry.apply"), "restorer_registry has registry.apply")
            test.is_true(has_action(restorer_pol, "registry.snapshot"), "restorer_registry has registry.snapshot")
            test.is_true(has_action(restorer_pol, "db.get"), "restorer_registry has db.get")
            test.is_true(has_action(restorer_pol, "process.registry.register.consistent"), "restorer_registry has register.consistent")
            for _, forbidden in ipairs({
                "security.admin",
                "access.admin",
                "env.get",
                "fs.get",
                "http_client.request",
                "http_client.private_ip",
                "registry.delete",
            }) do
                test.is_false(has_action(restorer_pol, forbidden), "restorer_registry must not grant " .. forbidden)
            end

            local sb_names = assert(registry.get("kickside.dashboards.server_browser:runtime_names"))
            test.is_true(has_action(sb_names, "process.registry.register.eventual"), "server_browser:runtime_names has register.eventual")
            test.is_true(has_action(sb_names, "process.registry.unregister.eventual"), "server_browser:runtime_names has unregister.eventual")

            -- Verify the running background services in this harness registered in CONSISTENT scope
            for _, svc_name in ipairs({
                "kickside.dashboards.reconciler",
                "kickside.dashboards.live",
                "kickside.dashboards.capture",
                "kickside.dashboards.cleanup",
            }) do
                local pid, lerr = process.registry.lookup(svc_name, process.registry.CONSISTENT)
                test.is_nil(lerr, svc_name .. " CONSISTENT lookup error: " .. tostring(lerr))
                test.not_nil(pid, svc_name .. " must be registered in CONSISTENT scope")
            end
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {
    run = function(options)
        return run_cases(options)
    end,
}
