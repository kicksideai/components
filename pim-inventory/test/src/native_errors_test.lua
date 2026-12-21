-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")
local funcs = require("funcs")
local channel = require("channel")
local time = require("time")
local uuid = require("uuid")

local function bind(input: { catalog_id: string, attachment_id: string }): (boolean?, error?)
    return store.transaction("attachment association", function(tx: persist_types.Executor, _dialect: string): (boolean?, error?)
        local err = store.bind_attachment(tx, input.catalog_id, input.attachment_id)
        if err then return nil, err end
        return true, nil
    end)
end

local function define()
    test.describe("native persistence boundaries", function()
        test.it("admits concurrent bindings of the same catalog activation attachment", function()
            local prefix = "binding-" .. uuid.v4()
            local pending: { unknown } = {}
            for i = 1, 50 do
                local input = {catalog_id=prefix .. "/" .. i,attachment_id=uuid.v4()}
                for _ = 1, 2 do
                    pending[#pending+1] = assert(funcs.async("app:bind_attachment_probe",input))
                end
            end
            local failures: { error } = {}
            local deadline = time.after("60s")
            for _, cmd in ipairs(pending) do
                local selected = channel.select({cmd:response():case_receive(),deadline:case_receive()})
                test.is_true(selected.channel ~= deadline,"association commands complete")
                local _, err = cmd:result()
                if err then failures[#failures+1] = err end
            end
            local db = assert(store.open())
            local count = assert(db:query("SELECT COUNT(*) AS n FROM kickside_pim_inventory_attachment WHERE catalog_id LIKE $1",{prefix .. "/%"}))
            assert(db:execute("DELETE FROM kickside_pim_inventory_attachment WHERE catalog_id LIKE $1",{prefix .. "/%"}))
            db:release()
            test.eq(#failures,0,tostring(failures[1]))
            test.eq(tonumber(count[1].n),50)
        end)
        test.it("refuses assigning an activation attachment to a different catalog with a native conflict", function()
            local prefix = "binding-" .. uuid.v4()
            local attachment = uuid.v4()
            assert(bind({catalog_id=prefix .. "/one",attachment_id=attachment}))
            local value,err = bind({catalog_id=prefix .. "/two",attachment_id=attachment})
            local db = assert(store.open())
            assert(db:execute("DELETE FROM kickside_pim_inventory_attachment WHERE catalog_id LIKE $1",{prefix .. "/%"}))
            db:release()
            test.is_nil(value)
            test.eq(err:kind(),errors.CONFLICT)
            test.eq(err:details().code,"attachment_mismatch")
        end)
        test.it("classifies a persisted attachment association without its catalog as a corrupt row", function()
            local db = { query = function() return { { attachment_id = "a" } }, nil end }
            local value, err = store.attachment_catalog(db :: persist_types.Executor, "a")
            test.is_nil(value)
            test.eq(err:kind(), errors.INTERNAL)
            test.eq(err:details().code, "row_corrupt")
            test.is_false(err:retryable())
        end)
        test.it("returns malformed row errors through the declared value/error result", function()
            local db = { query = function() return { { product_id = "p", location_id = "l", on_hand = "bad", reserved = 0, available = 0, updated_at = "now" } }, nil end }
            local value, err = store.stock_rows(db :: persist_types.Executor, "catalog", { "p" }, nil, 200, nil)
            test.is_nil(value)
            test.not_nil(err)
            test.eq(err:kind(), errors.INTERNAL)
            test.eq(err:details().code, "row_corrupt")
            test.eq(err:details().column, "on_hand")
            test.is_false(err:retryable())
        end)
        test.it("preserves a database refusal's kind and code", function()
            local refusal = errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "database refuses the read", details = { code = "database_unavailable" } })
            local db = { query = function() return nil, refusal end }
            local value, err = store.stock_rows(db :: persist_types.Executor, "catalog", { "p" }, nil, 200, nil)
            test.is_nil(value)
            test.eq(err:kind(), errors.UNAVAILABLE)
            test.eq(err:details().code, "database_unavailable")
        end)
    end)
end
return { run = test.run_cases(define), bind = bind }
