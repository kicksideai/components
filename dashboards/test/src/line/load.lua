-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local store = require("store")

local function cases()
    test.describe("Summary load", function()
        test.it("commits one replacement with the read version and discards a conflict", function()
            local target = { reader = "test:reader", target = "test:table" }
            local row = { written_at = "1970-01-01T00:00:00", line = "Old." }
            local run = { elapsed = function() return 1 end }
            local requests, count = {}, 1
            local function reply(name, result)
                return function(_, input)
                    requests[name] = input
                    return result
                end
            end
            local reader = { query = function(_, input)
                requests.query = input
                return { success = true, rows = { row }, page = { filtered = count },
                    data_versions = { [target.target] = "before" }, columns_versions = { [target.target] = "schema" } }
            end }
            local loader = {
                begin = reply("begin", { success = true, load_id = "load" }),
                append = reply("append", { success = true }),
                commit = reply("commit", { success = false, error = { code = "conflict", details = { reason = "version_changed" } } }),
                discard = reply("discard", { success = true }),
            }
            local api = store.new(function(name, binding)
                if name == "readable" and binding == target.reader then return reader end
                if name == "loadable" then return loader end
            end)
            local snapshot = api.snapshot(target)
            test.eq(requests.query.from.target, target.target)
            test.eq(snapshot.written_at, row.written_at)
            local saved, reason = api.replace(target, snapshot, { line = "New.", written_at = "2026-01-01T00:00:00" }, run)
            test.is_nil(saved)
            test.eq(reason, "version_changed")
            test.eq(requests.begin.targets[1].columns_version, "schema")
            test.eq(#requests.append.rows, 1)
            test.eq(requests.append.rows[1].line, "New.")
            test.eq(requests.commit.targets[1].expect.data_version, "before")
            test.eq(requests.commit.targets[1].replace_scope.all, true)
            test.eq(requests.discard.load_id, "load")
            count = 2
            local none, problem = api.snapshot(target)
            test.is_nil(none)
            test.eq(problem, "one_row")
        end)
    end)
end

return { run = test.run_cases(cases) }
