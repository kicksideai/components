-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The host supplies state changes and owns paging and progress.
local security = require("security")
local store = require("store")
local ledger = require("ledger")
local clock = require("clock")
local consts = require("consts")
local persist_types = require("persist_types")
local types = require("types")
local M = {}
type Input = { catalog_id: string, plugin: string, attachment_id: string, config: types.Config, bootstrap: boolean,
    changes: { { product_id: string, op: string } } }
function M.run(input: Input): ({ released: integer, needs_continue: boolean }?, error?)
    local actor = security.actor()
    if not actor then return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "projection requires an actor", details = { code = "authentication_required" } }) end
    local result, err = store.transaction("inventory state", function(tx: persist_types.Executor, dialect: string): ({ released: integer, needs_continue: boolean }?, error?)
        local aerr = store.bind_attachment(tx, input.catalog_id, input.attachment_id)
        if aerr then return nil, aerr end
        local frame: ledger.Frame = { tx = tx, dialect = dialect, catalog_id = input.catalog_id, actor = actor:id(), now = clock.utc_now() }
        local released, spent, more = 0, 0, false
        for _, change in ipairs(input.changes) do
            if change.op == "delete" then
                if spent == consts.LIMITS.page then more = true; break end
                local settled, serr = ledger.release_product(frame, change.product_id, "product deleted", consts.LIMITS.page - spent)
                if serr or not settled then return nil, serr end
                released, spent = released + settled.released, spent + settled.spent
                if settled.more then more = true; break end
            end
        end
        return { released = released, needs_continue = more }, nil
    end)
    if err or not result then return nil, err end
    return result, nil
end
return M
