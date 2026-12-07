-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local client = require("client")
local store = require("store")
local json = require("json")
local types = require("types")

local M = {}
type Fault = { mode: string, declaration: types.JsonObject?, request: types.JsonObject? }

function M.arm(id: string, mode: string, declaration: types.JsonObject?, request: types.JsonObject?)
    local cache = assert(store.get("app:thread_faults"))
    local _, err = cache:set(id, { mode = mode, declaration = declaration, request = request }, 60)
    cache:release()
    assert(not err, tostring(err))
end

function M.take(id: string, modes: { [string]: boolean }): Fault?
    local cache = assert(store.get("app:thread_faults"))
    local fault, err = cache:get(id)
    if err or not fault or not modes[fault.mode] then
        cache:release()
        assert(not err or err:kind() == errors.NOT_FOUND, tostring(err))
        return nil
    end
    local _, delete_err = cache:delete(id)
    cache:release()
    assert(not delete_err, tostring(delete_err))
    return fault :: Fault
end

local function native(): types.ThreadsClient
    return assert(assert(contract.get("app:native_thread_methods")):open("app:native_threads")) :: types.ThreadsClient
end

local function change(id: string, declaration: types.JsonObject)
    local catalog = assert(client.open())
    assert(catalog:apply_schema({ catalog_id = id, declaration = declaration }))
end

function M.rendezvous(reply: types.JsonObject)
    local process = require("process")
    local resume = assert(process.listen(reply.topic))
    assert(process.send(reply.pid, reply.topic, tostring(process.pid())))
    local timeout = require("time").after("10s")
    local selected = require("channel").select({ resume:case_receive(), timeout:case_receive() })
    process.unlisten(resume)
    assert(selected.channel == resume, "test did not release the fixture call")
end

function M.hold(id: string, mode: string, acknowledge: boolean?): () -> (() -> ())
    local process = require("process")
    local time = require("time")
    local channel = require("channel")
    local topic = mode .. ":" .. id
    local listening = assert(process.listen(topic))
    local ack = acknowledge and assert(process.listen(topic .. ":appended")) or nil
    M.arm(id, mode, nil, { pid = tostring(process.pid()), topic = topic, ack = acknowledge and topic .. ":appended" or nil })
    return function()
        local signal = channel.select({ listening:case_receive(), time.after("30s"):case_receive() })
        process.unlisten(listening)
        assert(signal.channel == listening, mode .. " did not reach the append barrier")
        return function()
            assert(process.send(signal.value, topic, true))
            if ack then
                local done = channel.select({ ack:case_receive(), time.after("10s"):case_receive() })
                process.unlisten(ack)
                assert(done.channel == ack and done.value == true, mode .. " did not commit")
            end
        end
    end
end

function M.track_appends(id: string, subject: string?, event_type: string?)
    local cache = assert(store.get("app:thread_faults"))
    assert(cache:set(id .. ":appends", { count = 0, subject = subject, event_type = event_type }, 60))
    cache:release()
end

function M.append_count(id: string): integer
    local cache = assert(store.get("app:thread_faults"))
    local record = assert(cache:get(id .. ":appends"))
    cache:release()
    return record.count
end

function M.append(input)
    local first = input.events[1]
    local cache = assert(store.get("app:thread_faults"))
    local record = cache:get(input.thread_id .. ":appends")
    if record and (not record.subject or (first and first.subject == record.subject))
        and (not record.event_type or (first and first.type == record.event_type)) then
        record.count = record.count + 1
        assert(cache:set(input.thread_id .. ":appends", record, 60))
    end
    cache:release()
    local pause = M.take(input.thread_id, { pause_append = true,
        pause_reap = first and first.type == "kickside.pim.events:assets.reaping",
        pause_rebuild = first and first.type == "kickside.pim.events:rebuild.completed",
        pause_check = first and first.type == "kickside.pim.events:product.checked",
        pause_purge = first and first.type == "kickside.pim.events:product.purged",
    })
    local paused = pause and pause.request
    if paused then M.rendezvous(paused) end
    if first and first.type == "kickside.pim.events:product.checked" then
        local fault = M.take(input.thread_id .. ":" .. first.body.product_id, { stale_check = true })
        if fault then
            local catalog = assert(client.open())
            local request = assert(fault.request)
            request.catalog_id = input.thread_id
            local edit = assert(catalog:apply(request))
            assert(edit.outcomes[1].outcome == "updated", json.encode(edit))
        end
    end
    if first and first.type == "kickside.pim.events:product.purged" then
        local fault = M.take(input.thread_id, { restore_during_purge = true })
        if fault then
            M.rendezvous(assert(fault.request))
        end
    end
    local fault = M.take(input.thread_id, { append = true, acknowledgement = true, conflict = true,
        revoke_on_append = true, contention = true,
        purge_refused = first and first.type == "kickside.pim.events:product.purged",
        release_failed = first and first.type == "kickside.pim.events:product.released",
        release_contention = first and first.type == "kickside.pim.events:product.released",
    })
    if fault then
        if fault.mode == "purge_refused" or fault.mode == "release_failed" then
            return nil, errors.new({ kind = errors.PERMISSION_DENIED, retryable = false, message = "fixture refused " .. first.type })
        end
        if fault.mode == "append" then
            return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "fixture append refused" })
        end
        if fault.mode == "contention" then
            require("time").after(assert(fault.request).duration):receive()
            return nil, errors.new({ kind = errors.CONFLICT, message = "fixture head moved through the command deadline",
                details = { reason = "head_mismatch" } })
        end
        if fault.mode == "release_contention" then
            return nil, errors.new({ kind = errors.CONFLICT, retryable = false, message = "fixture head mismatch",
                details = { reason = "head_mismatch" } })
        end
        if fault.mode == "revoke_on_append" then
            change(input.thread_id, assert(fault.declaration))
        elseif fault.mode == "conflict" then
            if fault.declaration then change(input.thread_id, fault.declaration) end
            return nil, errors.new({ kind = errors.CONFLICT, message = "fixture head mismatch", details = { reason = "head_mismatch" } })
        end
    end
    local peer = M.take(input.thread_id, { receipt_peer = true })
    if peer then
        local request = assert(peer.request)
        local catalog = assert(client.open())
        local command = assert(request.command)
        command.catalog_id = input.thread_id
        local result, err = catalog:apply(command)
        if request.conflict then
            assert(not result and err and err:details().code == "idempotency_conflict", tostring(err))
        else
            assert(not err and result.outcomes[1].outcome == "created", tostring(err))
        end
    end
    local threads = native()
    local lost_reply = M.take(input.thread_id, { receipt_append_reply = true })
    local release_pause = first and first.type == "kickside.pim.events:model.release_requested"
        and M.take(input.thread_id, { pause_projection_on_release = true })
    if release_pause and release_pause.request then
        -- Seed the historical event format before the real thread append.
        local encoded = type(first.body) == "string"
        local body = encoded and assert(json.decode(first.body)) or first.body
        body.identity.credential_id = assert(release_pause.request.setup_key)
        first.body = encoded and assert(json.encode(body)) or body
    end
    if lost_reply or release_pause then
        assert(threads:pause_projection({ thread_id = input.thread_id, kind = "kickside.pim:catalog_model" }))
    end
    local out, err = threads:append_events(input)
    if paused and paused.ack then assert(require("process").send(paused.pid, paused.ack, err == nil)) end
    if not err and lost_reply then
        if lost_reply.request and lost_reply.request.incomplete_catch_up then
            M.arm(input.thread_id, "catch_up")
        end
        return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "fixture lost the committed append response" })
    end
    if not err and first and first.type == "kickside.pim.events:product.released" then
        local pause = M.take(input.thread_id, { model_page_appended = true })
        if pause then M.rendezvous(assert(pause.request)) end
    end
    if not err and fault and fault.mode == "acknowledgement" then
        M.arm(input.thread_id, "await_pending")
    end
    return out, err
end

function M.prune_boundary(input)
    local result, err = native():prune_boundary(input)
    if err then return nil, err end
    local fault = M.take(input.thread_id, { prune_boundary = true })
    if fault then result.max_pruned_seq = assert(fault.request).max_pruned_seq end
    return result, nil
end

function M.retire(input)
    local result, err = native():retire_subjects(input)
    if not err and M.take(input.thread_id, { retirement_reply = true }) then
        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "fixture lost the retirement response" })
    end
    return result, err
end

function M.ensure(input)
    if M.take(input.component_id, { ensure = true }) then
        return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "fixture thread initialization refused" })
    end
    return native():ensure_thread(input)
end

function M.find(input)
    local conflict = M.take(input.thread_id, { sink_conflict = true })
    if conflict then
        return nil, errors.new({ kind = errors.CONFLICT, retryable = false, message = "fixture write conflict",
            details = { code = "append_failed", reason = assert(conflict.request).reason } })
    end
    local fault = M.take(input.thread_id, { revoke_before_read = true, guarded_winner = true, feed_head = true })
    if fault then
        if fault.mode == "feed_head" then return fault.request, nil end
        if fault.request then
            local catalog = assert(client.open())
            local request = fault.request
            request.catalog_id = input.thread_id
            local winner = assert(catalog:apply(request))
            assert(winner.applied and winner.seq and not winner.replayed)
        end
        change(input.thread_id, assert(fault.declaration))
    end
    return native():find(input)
end

function M.catch_up(input)
    if M.take(input.thread_id, { catch_up = true }) then
        return { done = false }, nil
    end
    return native():catch_up_projection(input)
end

function M.await(input)
    local pending = M.take(input.thread_id, { await_pending = true })
    if pending then
        local delay = pending.request and pending.request.delay
        if delay then require("time").sleep(delay) end
        return { covered = false }, nil
    end
    local paused = M.take(input.thread_id, { pause_await = true })
    if paused and paused.request then M.rendezvous(paused.request) end
    return native():await_projection(input)
end

function M.cursor(input)
    local pair, err = native():get_projection_cursor(input)
    if not err and pair and input.kind == "app:state_fold" and input.projection_key
        and require("ctx").get("pim_test_mismatched_registration") == input.thread_id then
        local body = pair.projection.body
        if type(body) == "string" then body = assert(json.decode(body)) end
        body.worker_config.config = { marker = "other-registration" }
        pair.projection.body = json.encode(body)
    end
    return pair, err
end

function M.register(input)
    if input.kind == "app:product_fold" then
        require("lifecycle_trace").record(input.thread_id, input.reset and "reset" or "register")
    end
    local out, err = native():register_projection(input)
    if out and not err and input.kind == "app:state_fold" then
        local fault = M.take(input.thread_id, { projection_registered = true })
        if fault then
            local reply = assert(fault.request)
            local sent, send_err = require("process").send(reply.pid, reply.topic, true)
            assert(sent, tostring(send_err))
        end
    end
    return out, err
end

return M
