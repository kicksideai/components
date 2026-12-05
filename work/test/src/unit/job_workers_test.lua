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

        test.it("exposes the handbook entry method on every job worker", function()
            local workers = assert(registry.find({ [".ns"] = "kickside.work.jobs", ["meta.type"] = "kickside.core.jobs.worker" }))
            test.is_true(#workers > 0)
            for _, worker in ipairs(workers) do
                test.eq(worker.data.method, "run", worker.id)
            end
        end)
    end)
end) }
