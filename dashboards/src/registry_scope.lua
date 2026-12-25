-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Explicit cross-node process.registry scoping helpers for kickside/dashboards.
--
-- Every cross-node lookup and background service registration goes through this
-- module so nothing silently defaults to LOCAL in multi-node clusters:
--   - Relay user hubs (`user.<id>`): EVENTUAL (gossip-replicated across nodes)
--   - Relay central hub (`wippy.central`): CONSISTENT -> EVENTUAL -> LOCAL
--   - Cluster-wide stateful singletons (live, capture, reconciler, cleanup):
--       CONSISTENT with bounded transient-Raft retry and standby monitor failover
--   - Per-run dynamic browser leases (`dashboards.polish.<uuid>`): EVENTUAL
local time = require("time")
local logger = require("logger")

local M = {}

local TRANSIENT_BACKOFF_MS = { 100, 200, 400, 800, 1500, 2000 }
local DEFAULT_LOOKUP_RETRIES = 3

local function error_kind(err)
    if err == nil then return nil end
    local ok, kind = pcall(function() return err:kind() end)
    if ok and kind ~= nil then return tostring(kind) end
    return nil
end

function M.is_not_found(err)
    if err == nil then return false end
    if errors and errors.is and errors.NOT_FOUND then
        local ok, matched = pcall(errors.is, err, errors.NOT_FOUND)
        if ok and matched then return true end
    end
    local kind = error_kind(err)
    if kind == "NotFound" or kind == "not_found" then return true end
    local msg = string.lower(tostring(err))
    return msg:find("not registered", 1, true) ~= nil or msg:find("not found", 1, true) ~= nil
end

function M.is_already_exists(err)
    if err == nil then return false end
    if errors and errors.is and errors.ALREADY_EXISTS then
        local ok, matched = pcall(errors.is, err, errors.ALREADY_EXISTS)
        if ok and matched then return true end
    end
    local kind = error_kind(err)
    if kind == "AlreadyExists" or kind == "already_exists" then return true end
    local msg = string.lower(tostring(err))
    return msg:find("already exists", 1, true) ~= nil or msg:find("already registered", 1, true) ~= nil
end

function M.is_transient_error(err)
    if err == nil then return false end
    local kind = error_kind(err)
    if kind == "Unavailable" or kind == "Timeout" then return true end
    local retry_ok, retryable = pcall(function() return err:retryable() end)
    if retry_ok and retryable == true then return true end
    local msg = string.lower(tostring(err))
    return msg:find("no raft leader", 1, true) ~= nil
        or msg:find("not the raft leader", 1, true) ~= nil
        or msg:find("leadership", 1, true) ~= nil
        or msg:find("not available", 1, true) ~= nil
        or msg:find("not a managed member", 1, true) ~= nil
        or msg:find("unavailable", 1, true) ~= nil
        or msg:find("timeout", 1, true) ~= nil
        or msg:find("timed out", 1, true) ~= nil
end

local function backoff_ms(attempt)
    local idx = math.min(math.max(1, attempt), #TRANSIENT_BACKOFF_MS)
    return TRANSIENT_BACKOFF_MS[idx]
end

local function sleep_or_stop(events, ms, deps)
    local timer_fn = deps and deps.after or time.after
    local ch_mod = deps and deps.channel or channel
    local proc = deps and deps.process or process
    local timer = timer_fn(tostring(ms) .. "ms")
    if not events then
        timer:receive()
        return nil
    end
    local picked = ch_mod.select({ events:case_receive(), timer:case_receive() })
    if picked.channel == events then
        if not picked.ok then return "cancel" end
        local ev = picked.value
        if type(ev) == "table" and proc and proc.event then
            if ev.kind == proc.event.CANCEL then return "cancel" end
            if ev.kind == proc.event.OUTDATED then return "outdated" end
        end
    end
    return nil
end

local function get_registry(deps)
    if deps and deps.registry then return deps.registry end
    local proc = deps and deps.process or process
    return proc.registry
end

-- Looks up a name in EVENTUAL scope first (cross-node gossip), falling back to LOCAL
-- only on NOT_FOUND so single-node unit tests registering locally stay compatible.
function M.lookup_eventual(name, deps)
    local reg = get_registry(deps)
    local pid, err = reg.lookup(name, reg.EVENTUAL)
    if pid then return pid, nil end
    if err and not M.is_not_found(err) then return nil, err end
    if reg.LOCAL ~= nil then
        local local_pid, local_err = reg.lookup(name, reg.LOCAL)
        if local_pid then return local_pid, nil end
        return nil, local_err or err
    end
    return nil, err
end

-- Looks up a user relay hub (`user.<id>`) across cluster nodes via EVENTUAL scope.
function M.lookup_user_hub(user_id, deps)
    return M.lookup_eventual("user." .. tostring(user_id), deps)
end

-- Looks up a CONSISTENT cluster singleton with bounded transient-Raft retries,
-- falling back to LOCAL only on NOT_FOUND for single-node mock compatibility.
function M.lookup_consistent(name, deps)
    local reg = get_registry(deps)
    local max_retries = (deps and deps.max_retries) or DEFAULT_LOOKUP_RETRIES
    local last_err
    for attempt = 0, max_retries do
        local pid, err = reg.lookup(name, reg.CONSISTENT)
        if pid then return pid, nil end
        last_err = err
        if not err or M.is_not_found(err) then break end
        if not M.is_transient_error(err) or attempt >= max_retries then
            return nil, err
        end
        sleep_or_stop(nil, backoff_ms(attempt + 1), deps)
    end
    if reg.LOCAL ~= nil then
        local local_pid, local_err = reg.lookup(name, reg.LOCAL)
        if local_pid then return local_pid, nil end
        return nil, local_err or last_err
    end
    return nil, last_err
end

-- Looks up the wippy/relay central hub (`wippy.central`), which registers CONSISTENT
-- in cluster mode and may be EVENTUAL or LOCAL in minimal/test harnesses.
function M.lookup_central_hub(name, deps)
    local reg = get_registry(deps)
    local target = name or "wippy.central"
    local pid, err = M.lookup_consistent(target, deps)
    if pid then return pid, nil end
    if reg.EVENTUAL ~= nil then
        local ev_pid, ev_err = reg.lookup(target, reg.EVENTUAL)
        if ev_pid then return ev_pid, nil end
        if not err then err = ev_err end
    end
    if reg.LOCAL ~= nil then
        local local_pid = reg.lookup(target, reg.LOCAL)
        if local_pid then return local_pid, nil end
    end
    return nil, err
end

-- Registers a dynamically named per-run process in EVENTUAL scope (cross-node visible).
function M.register_eventual(name, deps)
    local reg = get_registry(deps)
    return reg.register(name, nil, reg.EVENTUAL)
end

function M.unregister_eventual(name, deps)
    local reg = get_registry(deps)
    return pcall(reg.unregister, name, reg.EVENTUAL)
end

-- Claims a cluster-wide singleton name in CONSISTENT scope with bounded transient-Raft
-- backoff and standby failover when another node already holds the singleton.
-- Returns: claimed (boolean), stop_reason (string?), err (any?)
function M.claim_singleton(name, events, opts, deps)
    opts = type(opts) == "table" and opts or {}
    local proc = deps and deps.process or process
    local reg = get_registry(deps)
    local ch_mod = deps and deps.channel or channel
    local log = deps and deps.logger or logger
    local self_pid = tostring(proc.pid())
    local max_transient = opts.max_transient_retries
    local transient_retries = 0
    local same_owner_retries = 0
    local last_owner_pid = nil
    local monitor_miss = nil

    while true do
        local registered, register_err = reg.register(name, nil, reg.CONSISTENT)
        if registered and not register_err then
            return true, nil, nil
        end
        if not M.is_already_exists(register_err) then
            if M.is_transient_error(register_err) then
                transient_retries = transient_retries + 1
                if max_transient and transient_retries > max_transient then
                    return false, nil, register_err
                end
                if transient_retries == 1 then
                    log:info("dashboards: singleton registration deferred during cluster transition; retrying", {
                        name = name, error = tostring(register_err),
                    })
                end
                local stop_reason = sleep_or_stop(events, backoff_ms(transient_retries), deps)
                if stop_reason then return false, stop_reason, nil end
                goto continue_claim
            end
            return false, nil, register_err
        end

        local owner, lookup_err = reg.lookup(name, reg.CONSISTENT)
        if lookup_err and not M.is_not_found(lookup_err) then
            if M.is_transient_error(lookup_err) then
                transient_retries = transient_retries + 1
                if max_transient and transient_retries > max_transient then
                    return false, nil, lookup_err
                end
                local stop_reason = sleep_or_stop(events, backoff_ms(transient_retries), deps)
                if stop_reason then return false, stop_reason, nil end
                goto continue_claim
            end
            return false, nil, lookup_err
        end
        transient_retries = 0

        if owner then
            local owner_pid = tostring(owner)
            if owner_pid == self_pid then
                return true, nil, nil
            end
            if owner_pid == last_owner_pid then
                same_owner_retries = same_owner_retries + 1
                local stop_reason = sleep_or_stop(events, backoff_ms(same_owner_retries), deps)
                if stop_reason then return false, stop_reason, nil end
            else
                last_owner_pid = owner_pid
                same_owner_retries = 0
            end

            local monitored, monitor_err = proc.monitor(owner_pid)
            if monitor_err or not monitored then
                if monitor_err and M.is_transient_error(monitor_err) then
                    transient_retries = transient_retries + 1
                    if max_transient and transient_retries > max_transient then
                        return false, nil, monitor_err
                    end
                    local stop_reason = sleep_or_stop(events, backoff_ms(transient_retries), deps)
                    if stop_reason then return false, stop_reason, nil end
                    goto continue_claim
                end
                if monitor_miss or (monitor_err and not M.is_not_found(monitor_err)) then
                    return false, nil, monitor_err or "cannot monitor singleton owner"
                end
                monitor_miss = monitor_err or true
            else
                if same_owner_retries == 0 then
                    log:info("dashboards: singleton standing by behind active cluster owner", {
                        name = name, owner_pid = owner_pid,
                    })
                end
                while true do
                    local selected = ch_mod.select({ events:case_receive() })
                    if not selected.ok then return false, "cancel", nil end
                    local ev = selected.value
                    if type(ev) == "table" then
                        if ev.kind == proc.event.CANCEL then return false, "cancel", nil end
                        if ev.kind == proc.event.OUTDATED then return false, "outdated", nil end
                        if tostring(ev.from) == owner_pid and (
                            ev.kind == proc.event.EXIT or ev.kind == proc.event.LINK_DOWN
                        ) then
                            break
                        end
                    end
                end
                monitor_miss = nil
            end
        end

        ::continue_claim::
    end
end

function M.release_singleton(name, deps)
    local reg = get_registry(deps)
    return pcall(reg.unregister, name, reg.CONSISTENT)
end

return M
