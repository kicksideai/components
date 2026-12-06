-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local channel = require("channel")
local component = require("component")
local json = require("json")
local process = require("process")
local time = require("time")
local fixture = require("fixture")
local steps = require("steps")

local RELEASE = "kickside.work.events:prefix.released"

type AppendNotice = { data: { events: { { subject: string, seq: integer } } }? }

local function registry_call(board: fixture.Handle, method: string, value: steps.Map): steps.Map
    return steps.call(board, "contract_request", { contract = "kickside.core:threads", method = method, value = value })
end

local function delete_and_wait(holder: fixture.Handle, prefixes: { string })
    local registry = assert(component.singleton_component_id("system", "work_registry")) :: string
    local original = registry_call(holder, "find", { thread_id = registry }).attrs or {}
    local attrs = assert(json.decode(assert(json.encode(original)))) :: steps.Map
    local audience = (attrs.user_ids or {}) :: { string }
    local user = holder.actor:id()
    audience[#audience + 1] = user
    attrs.user_ids = audience

    local hub = "user." .. user
    local updates = assert(process.listen("kickside.thread." .. registry))
    assert(process.registry.register(hub))
    local released: { [string]: integer } = {}
    local waiting: { [string]: boolean } = {}
    for _, prefix in ipairs(prefixes) do waiting["prefix:" .. prefix] = true end
    local ok, err = pcall(function()
        registry_call(holder, "update", { thread_id = registry, attrs = attrs })
        local deletion = steps.call(holder, "delete", {})
        steps.deleted(holder.id, nil, deletion.job_id :: string)
        local deadline = time.after("60s")
        -- Core notifies the thread audience after the registry append commits.
        while next(waiting) do
            local selected = channel.select({ updates:case_receive(), deadline:case_receive() })
            assert(selected.channel == updates, "timed out waiting for both prefix releases")
            local notice = selected.value :: AppendNotice
            for _, event in ipairs(notice.data and notice.data.events or {}) do
                if waiting[event.subject] then
                    waiting[event.subject] = nil
                    released[event.subject] = event.seq
                end
            end
        end
    end)
    assert(process.registry.unregister(hub))
    process.unlisten(updates)
    registry_call(holder, "update", { thread_id = registry, attrs = original })
    assert(ok, err :: string)

    for _, prefix in ipairs(prefixes) do
        local seq = released["prefix:" .. prefix]
        local page = registry_call(holder, "list_events", { thread_id = registry, from_seq = seq, to_seq = seq, limit = 1 })
        local events = page.events :: { steps.Map }
        test.eq(#events, 1)
        local event = events[1]
        test.eq(event.type, RELEASE)
        local body = (type(event.body) == "string" and assert(json.decode(event.body)) or event.body) :: steps.Map
        test.eq(body.board, holder.id)
        test.eq(body.prefix, prefix)
    end
end

local function define()
    test.describe("prefix retention", function()
        test.it("frees both prefixes of a deleted board for new boards to claim", function()
            local holder = fixture.board()
            local original, renamed = holder.prefix, fixture.fresh_prefix()
            steps.call(holder, "apply_schema", { declaration = fixture.declaration(renamed) })
            local first, second = fixture.board(), fixture.board()
            for _, prefix in ipairs({ original, renamed }) do
                local result, err = first.call("apply_schema", { declaration = fixture.declaration(prefix) })
                test.is_nil(result)
                test.eq(assert(err):details().code, "key_prefix_taken")
            end

            delete_and_wait(holder, { original, renamed })

            steps.call(first, "apply_schema", { declaration = fixture.declaration(original) })
            steps.call(second, "apply_schema", { declaration = fixture.declaration(renamed) })
            local item = steps.create(first, "task", { title = "Reclaimed" })
            local found = steps.call(first, "get", { item = { key = original .. "-1" } })
            test.eq(found.item.id, item)
            local result, err = second.call("apply_schema", { declaration = fixture.declaration(original) })
            test.is_nil(result)
            test.eq(assert(err):details().code, "key_prefix_taken")
        end)
    end)
end

return { run = test.run_cases(define) }
