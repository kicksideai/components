-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The teardown of the dashboard component kind. The core cleanup is replaced by a recorder.
local test = require("test")
local security = require("security")
local funcs = require("funcs")
local binding = require("binding")
local store = require("store")

local CREATION = "11111111-2222-4333-8444-555555555555"

local function recorder(result, err)
    local seen = {}
    local function cleanup(page_id, opts)
        seen[#seen + 1] = { page_id = page_id, opts = opts }
        return result, err
    end
    return cleanup, seen
end

local WORKER = "system:kickside.component.retention"

local function scope_of(...)
    local scope = security.new_scope()
    for _, id in ipairs({ ... }) do scope = scope:with(assert(security.policy(id))) end
    return scope
end

-- Calls the teardown function of the kind as an actor, with the private context that Kickside would give it.
local function run_teardown(actor, context)
    local caller = funcs.new():with_actor(assert(security.new_actor(actor, {})))
        :with_scope(scope_of("app.access:member_runtime")):with_context(context)
    return caller:call("kickside.dashboards:component_delete", {})
end

local function define_tests()
    test.describe("the teardown", function()
        test.it("asks the cleanup removal for the creation id of the record", function()
            local cleanup, seen = recorder({ id = "t5_sales", removed = true })
            local answer = binding.teardown(cleanup, { page_id = "t5_sales", creation_id = CREATION })
            test.is_true(answer.success)
            test.eq(#seen, 1)
            test.eq(seen[1].page_id, "t5_sales")
            test.eq(seen[1].opts.cleanup.creation_id, CREATION)
            test.is_nil(seen[1].opts.cleanup.legacy)
        end)

        test.it("asks the legacy target for a record of a legacy page", function()
            local cleanup, seen = recorder({ id = "t5_old", removed = true })
            local answer = binding.teardown(cleanup, { page_id = "t5_old", legacy = true })
            test.is_true(answer.success)
            test.is_true(seen[1].opts.cleanup.legacy)
            test.is_nil(seen[1].opts.cleanup.creation_id)
        end)

        test.it("counts a page that is already removed as success", function()
            local cleanup = recorder({ id = "t5_sales", removed = false })
            test.is_true(binding.teardown(cleanup, { page_id = "t5_sales", creation_id = CREATION }).success)
        end)

        test.it("fails with a short message when the cleanup fails", function()
            local cleanup = recorder(nil, { code = "internal" })
            local answer = binding.teardown(cleanup, { page_id = "t5_sales", creation_id = CREATION })
            test.is_false(answer.success)
            test.contains(answer.error, "internal")
        end)

        test.it("does not call the cleanup without a page id or a target", function()
            local cleanup, seen = recorder({ removed = true })
            test.is_false(binding.teardown(cleanup, { creation_id = CREATION }).success)
            test.is_false(binding.teardown(cleanup, { page_id = "t5_sales" }).success)
            test.is_false(binding.teardown(cleanup, { page_id = "t5_sales", creation_id = "" }).success)
            test.eq(#seen, 0)
        end)
    end)

    test.describe("who may run the teardown", function()
        test.it("refuses every actor except the deletion worker", function()
            local cleanup, seen = recorder({ removed = true })
            local context = { page_id = "t5_sales", creation_id = CREATION }
            for _, actor in ipairs({ "user-1", "principal:service:ci", "system:other", "", "system:kickside.component.retention2" }) do
                test.is_false(binding.guarded(actor, cleanup, context).success, actor)
            end
            test.is_false(binding.guarded(nil, cleanup, context).success)
            test.eq(#seen, 0)
        end)

        test.it("runs the cleanup for the deletion worker", function()
            local cleanup, seen = recorder({ removed = true })
            local answer = binding.guarded(WORKER, cleanup, { page_id = "t5_sales", creation_id = CREATION })
            test.is_true(answer.success)
            test.eq(#seen, 1)
        end)

        test.it("refuses a member who calls the function and removes no page", function()
            local id = store.new_id()
            store.insert(id, "user-owner", CREATION)
            local answer, err = run_teardown("user-other", { page_id = id, creation_id = CREATION })
            test.is_nil(err)
            test.is_false(answer.success)
            test.is_true(store.exists(id), "the page is still there")
            local legacy_id = store.new_id()
            store.insert(legacy_id, nil, nil)
            local legacy_answer = run_teardown("user-other", { page_id = legacy_id, legacy = true })
            test.is_false(legacy_answer.success)
            test.is_true(store.exists(legacy_id), "the legacy page is still there")
            store.drop(id)
            store.drop(legacy_id)
        end)

        test.it("removes the page of the record when the deletion worker runs it", function()
            local id = store.new_id()
            store.insert(id, "user-owner", CREATION)
            local answer, err = run_teardown(WORKER, { page_id = id, creation_id = CREATION })
            test.is_nil(err)
            test.is_true(answer.success, tostring(answer.error))
            test.is_false(store.exists(id), "the page is removed")
            local legacy_id = store.new_id()
            store.insert(legacy_id, nil, nil)
            local legacy_answer = run_teardown(WORKER, { page_id = legacy_id, legacy = true })
            test.is_true(legacy_answer.success, tostring(legacy_answer.error))
            test.is_false(store.exists(legacy_id), "the legacy page is removed")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
