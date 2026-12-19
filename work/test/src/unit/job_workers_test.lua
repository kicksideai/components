-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local test = require("test")
local uuid = require("uuid")

return { run = test.run_cases(function()
    test.describe("Work job workers", function()
        test.it("records successful plugin reconciliation through the Jobs result", function()
            local result, err = funcs.call("kickside.work.jobs:plugins_reconcile", {
                job = {},
                payload = { sweep = uuid.v4(), after = "ffffffff-ffff-ffff-ffff-ffffffffffff" },
            })
            test.is_nil(err)
            test.is_true(assert(result).ok)
            test.eq(result.record.status, "completed")
        end)

        test.it("answers the bootloader chain with a success result once the reconcile job is enqueued", function()
            local result, err = funcs.call("kickside.work.jobs:plugins_boot")
            test.is_nil(err)
            test.eq(assert(result).status, "success")
        end)

        test.it("answers the bootloader chain with an error result when the reconcile job cannot be enqueued", function()
            local boot_id = "kickside.work.jobs:plugins_boot"
            local original = assert(registry.get(boot_id))
            local failing = assert(registry.get(boot_id))
            failing.data.imports.jobs = "app:failing_jobs"
            local changes = assert(registry.snapshot()):changes()
            changes:update(failing)
            assert(changes:apply())
            local result, err = funcs.call(boot_id)
            local restore = assert(registry.snapshot()):changes()
            restore:update(original)
            assert(restore:apply())
            test.is_nil(err)
            test.eq(assert(result).status, "error")
            test.eq(result.message, "jobs unavailable")
        end)

        test.it("registers board-slot and process workers with their own methods on shared sources", function()
            local shared_methods = {
                migrate = "board_slot",
                rebalance = "board_slot",
                recompute = "board_slot",
                reindex = "board_slot",
                plugins = "board_slot",
                process = "process",
                advance = "process",
            }
            local workers = assert(registry.find({ [".ns"] = "kickside.work.jobs", ["meta.type"] = "kickside.core.jobs.worker" }))
            local sources = {}
            for _, worker in ipairs(workers) do
                local name = worker.id:match(":(.+)$")
                local source_group = shared_methods[name]
                if source_group then
                    test.eq(worker.data.method, name, worker.id)
                    sources[source_group] = sources[source_group] or assert(worker.data.source)
                    test.eq(worker.data.source, sources[source_group], worker.id)
                    shared_methods[name] = nil
                else
                    test.eq(worker.data.method, "run", worker.id)
                end
            end
            test.is_nil(next(shared_methods))
        end)
    end)
end) }
