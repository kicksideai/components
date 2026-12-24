-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Tests for the neutral StoreRows tool (kickside.dashboards.data:store_rows) over
-- kickside.data:definable + kickside.data:loadable + kickside.data:readable.
local test = require("test")
local store_rows = require("store_rows")

local function memory_store()
    local tables = {}
    local loads = {}
    local seq = 0

    local definer = {
        types = function(_, _req)
            return {
                success = true,
                types = {
                    { name = "string", coerces_to = "string", bulk_writable = true },
                    { name = "number", coerces_to = "number", bulk_writable = true },
                    { name = "integer", coerces_to = "integer", bulk_writable = true },
                    { name = "boolean", coerces_to = "boolean", bulk_writable = true },
                    { name = "date", coerces_to = "date", bulk_writable = true },
                    { name = "datetime", coerces_to = "datetime", bulk_writable = true },
                },
            }
        end,
        define = function(_, req)
            if req.target then
                local tbl = tables[req.target]
                if not tbl then return { success = false, error = { code = "not_found", message = "missing" } } end
                for _, c in ipairs(req.columns or {}) do
                    tbl.columns[#tbl.columns + 1] = { name = c.name, type = c.type, nullable = c.nullable ~= false, label = c.label }
                end
                tbl.columns_version = tbl.columns_version .. "+"
                return { success = true, target = tbl.id, columns_version = tbl.columns_version }
            end
            for id, tbl in pairs(tables) do
                if tbl.title == req.title then
                    return { success = false, error = { code = "conflict", message = "already exists", details = { target = id } } }
                end
            end
            seq = seq + 1
            local id = "mem.store:tbl_" .. tostring(seq)
            local cols = {}
            for _, c in ipairs(req.columns) do
                cols[#cols + 1] = { name = c.name, type = c.type, nullable = c.nullable ~= false, label = c.label }
            end
            tables[id] = { id = id, title = req.title, columns = cols, rows = {}, data_version = "v0", columns_version = "cv1" }
            return { success = true, target = id, component_id = "cmp_" .. tostring(seq), columns_version = "cv1" }
        end,
        alter = function(_, req)
            local tbl = tables[req.target]
            if not tbl then return { success = false, error = { code = "not_found", message = "missing" } } end
            for _, c in ipairs(req.add_columns or {}) do
                tbl.columns[#tbl.columns + 1] = { name = c.name, type = c.type, nullable = c.nullable ~= false, label = c.label }
            end
            tbl.columns_version = tbl.columns_version .. "+"
            return { success = true, target = tbl.id, columns_version = tbl.columns_version }
        end,
    }

    local function list_targets(_self, _req)
        local out = {}
        for _, tbl in pairs(tables) do
            out[#out + 1] = { id = tbl.id, title = tbl.title, loadable = true }
        end
        return { success = true, targets = out }
    end

    local function describe_target(_self, req)
        local tbl = tables[req.target]
        if not tbl then return { success = false, error = { code = "not_found", message = "missing" } } end
        return {
            success = true, target = tbl.id, title = tbl.title, loadable = true,
            columns = tbl.columns, data_version = tbl.data_version, columns_version = tbl.columns_version,
            limits = { max_batch_rows = 500 },
        }
    end

    local reader = {
        list = list_targets,
        describe = describe_target,
        query = function(_, req)
            local tbl = tables[req.from.target]
            if not tbl then return { success = false, error = { code = "not_found", message = "missing" } } end
            return {
                success = true, columns = tbl.columns, rows = tbl.rows,
                page = { total = #tbl.rows, filtered = #tbl.rows, returned = #tbl.rows, offset = 0, limit = req.limit or 1000 },
                data_versions = { [tbl.id] = tbl.data_version },
                columns_versions = { [tbl.id] = tbl.columns_version },
            }
        end,
    }

    local loader = {
        list = list_targets,
        describe = describe_target,
        begin = function(_, req)
            seq = seq + 1
            local lid = "load-" .. tostring(seq)
            loads[lid] = { target = req.targets[1].target, batches = {} }
            return { success = true, load_id = lid }
        end,
        append = function(_, req)
            local ld = loads[req.load_id]
            if not ld then return { success = false, error = { code = "not_found", message = "no load" } } end
            ld.batches[req.batch_index] = req.rows
            return { success = true }
        end,
        commit = function(_, req)
            local ld = loads[req.load_id]
            local spec = req.targets[1]
            local tbl = ld and tables[ld.target]
            if not tbl then return { success = false, error = { code = "not_found", message = "missing" } } end
            local all = {}
            for i = 1, spec.batches do
                for _, row in ipairs(ld.batches[i] or {}) do all[#all + 1] = row end
            end
            if #tbl.rows >= 2 and #all * 2 < #tbl.rows and spec.allow_shrink ~= true then
                return { success = false, error = { code = "shrink_confirmation_required", message = "set allow_shrink to confirm" } }
            end
            tbl.rows = all
            seq = seq + 1
            tbl.data_version = "v" .. tostring(seq)
            return { success = true, data_versions = { [tbl.id] = tbl.data_version } }
        end,
        discard = function(_, req)
            loads[req.load_id] = nil
            return { success = true }
        end,
    }

    local ports = {
        find_implementations = function(name)
            if name == "kickside.data:definable" then return { "mem.store:definable" } end
            if name == "kickside.data:loadable" then return { "mem.store:loadable" } end
            if name == "kickside.data:readable" then return { "mem.store:readable" } end
            return {}
        end,
        open = function(name, _binding)
            if name == "kickside.data:definable" then return definer end
            if name == "kickside.data:loadable" then return loader end
            if name == "kickside.data:readable" then return reader end
            return nil
        end,
        new_id = function()
            seq = seq + 1
            return "run-" .. tostring(seq)
        end,
    }

    return store_rows.new(ports), tables
end

local function define_tests()
    test.describe("StoreRows neutral CSV writer", function()
        test.it("returns no_writable_store cleanly when no definable/loadable binding exists", function()
            local tool = store_rows.new({
                find_implementations = function() return {} end,
                open = function() return nil end,
                new_id = function() return "r1" end,
            })
            local res = tool.handler({
                title = "Expenses",
                columns = { { title = "Amount", type = "number", required = true } },
                rows_csv = "Amount\n12.50\n",
            })
            test.eq(res.success, false)
            test.eq(res.error.code, "no_writable_store")
        end)

        test.it("creates a table, parses RFC 4180 CSV, coerces types, and writes rows", function()
            local tool, tables = memory_store()
            local csv = table.concat({
                'Spent On,Merchant,Amount,Verified',
                '2026-01-05,"Cafe, Berlin",14.50,true',
                '2026-01-06,"Book ""Store""",25.50,false',
            }, "\n")
            local res = tool.handler({
                title = "Monthly Spending",
                columns = {
                    { title = "Spent On", type = "date", required = true },
                    { title = "Merchant", type = "text" },
                    { title = "Amount", type = "number", required = true },
                    { title = "Verified", type = "boolean" },
                },
                rows_csv = csv,
            })
            test.eq(res.success, true)
            test.eq(res.row_count, 2)
            test.eq(res.target.reader, "mem.store:readable")
            local tbl = tables[res.target.target]
            test.eq(#tbl.rows, 2)
            test.eq(tbl.rows[1].merchant, "Cafe, Berlin")
            test.eq(tbl.rows[2].merchant, 'Book "Store"')
            test.eq(tbl.rows[1].amount, 14.5)
            test.eq(tbl.rows[2].amount, 25.5)
            test.eq(tbl.rows[1].verified, true)
            test.eq(tbl.rows[2].verified, false)
        end)

        test.it("reports table_exists with existing target when creating a duplicate title", function()
            local tool = memory_store()
            local first = tool.handler({
                title = "KPI Line",
                columns = { { title = "line", type = "text" }, { title = "written_at", type = "datetime" } },
                rows_csv = "line,written_at\nAll checks green.,1970-01-01T00:00:00\n",
            })
            test.eq(first.success, true)

            local dup = tool.handler({
                title = "KPI Line",
                columns = { { title = "line", type = "text" }, { title = "written_at", type = "datetime" } },
                rows_csv = "line,written_at\nSecond line.,1970-01-01T00:00:00\n",
            })
            test.eq(dup.success, false)
            test.eq(dup.error.code, "table_exists")
            test.eq(dup.error.details.target.target, first.target.target)
        end)

        test.it("forwards allow_shrink and alters schema when adding columns on replace", function()
            local tool, tables = memory_store()
            local created = tool.handler({
                title = "Pipeline",
                columns = { { title = "Area", type = "text" }, { title = "Score", type = "integer" } },
                rows_csv = "Area,Score\nAPI,95\nUI,98\nAuth,90\nBilling,88\n",
            })
            test.eq(created.success, true)
            test.eq(created.row_count, 4)

            local refused = tool.handler({
                target = created.target,
                rows_csv = "Area,Score\nAPI,99\n",
            })
            test.eq(refused.success, false)
            test.eq(refused.error.code, "shrink_confirmation_required")

            local updated = tool.handler({
                target = created.target,
                columns = { { title = "Owner", type = "text" } },
                rows_csv = "Area,Score,Owner\nAPI,99,Alice\n",
                allow_shrink = true,
            })
            test.eq(updated.success, true)
            test.eq(updated.row_count, 1)
            test.eq(tables[created.target.target].rows[1].owner, "Alice")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
