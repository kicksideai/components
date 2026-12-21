-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Commands, deadline jobs and retention share the same row-bounded expiry batch.
local clock = require("clock")
local jobs = require("jobs")
local store = require("store")
local ledger = require("ledger")
local consts = require("consts")
local persist_types = require("persist_types")
local types = require("types")
local M = {}

function M.expire(catalog_id: string, actor: string): (integer?, boolean?, error?)
    local now = clock.utc_now()
    local result, err = store.transaction("inventory expiry", function(tx: persist_types.Executor, dialect: string): ({ expired: integer, more: boolean }?, error?)
        local rows, rerr = store.expired_rows(tx, catalog_id, now, consts.LIMITS.page)
        if rerr then return nil, rerr end
        local n, eerr = ledger.expire_rows({ tx = tx, dialect = dialect, catalog_id = catalog_id, actor = actor, now = now }, rows)
        if eerr then return nil, eerr end
        local remaining, merr = store.expired_rows(tx, catalog_id, now, 1)
        if merr then return nil, merr end
        return { expired = n, more = #remaining > 0 }, nil
    end)
    if err then return nil, nil, err end
    return result.expired, result.more, nil
end

-- A reusable catalog slot wakes on new holds and sleeps at the earliest deadline.
function M.arm(tx: persist_types.Executor, dialect: string, catalog_id: string, previous: string?): error?
    local deadline, derr = store.earliest_hold(tx, catalog_id)
    if derr then return derr end
    if not deadline then return nil end
    local params = {
        namespace = "pim-inventory", scope = catalog_id, key = "expiry",
        owner_locator = { kind = "component", id = catalog_id },
        job_type = "kickside.pim.inventory.jobs:expiry", immutable_payload = { catalog_id = catalog_id },
        scheduled_at = deadline, slot = true, demand = previous ~= nil and deadline < previous,
    }
    local job, err = jobs.enqueue_tx(tx :: persist_types.Transaction, dialect, params)
    if err then return err end
    -- A slot surviving a period without holds records new demand before commit.
    if job.existing and previous == nil then
        params.demand = true
        local _, werr = jobs.enqueue_tx(tx :: persist_types.Transaction, dialect, params)
        if werr then return werr end
    end
    return nil
end

function M.prepare(catalog_id: string, actor: string): error?
    local _, more, err = M.expire(catalog_id, actor)
    if err then return err end
    if more then return errors.new({ kind = errors.UNAVAILABLE, retryable = true,
        message = "inventory expiry has another bounded page", details = { code = "expiry_pending" } }) end
    return nil
end
return M
