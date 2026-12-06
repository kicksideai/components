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

        test.it("registers each board-slot worker with its own method on the shared source", function()
            local slot_methods = { migrate = true, rebalance = true, recompute = true, reindex = true, plugins = true }
            local workers = assert(registry.find({ [".ns"] = "kickside.work.jobs", ["meta.type"] = "kickside.core.jobs.worker" }))
            local slot_source
            for _, worker in ipairs(workers) do
                local name = worker.id:match(":(.+)$")
                if slot_methods[name] then
                    test.eq(worker.data.method, name, worker.id)
                    slot_source = slot_source or assert(worker.data.source)
                    test.eq(worker.data.source, slot_source, worker.id)
                    slot_methods[name] = nil
                else
                    test.eq(worker.data.method, "run", worker.id)
                end
            end
            test.is_nil(next(slot_methods))
        end)
    end)
end) }
