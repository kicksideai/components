-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Deadline work resolves the catalog's selected principal for each bounded page.
local component = require("component")
local security = require("security")
local execution_identity = require("execution_identity")
local clock = require("clock")
local maintenance = require("maintenance")
local publish = require("publish")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")
local config = require("config")
local retention_rows = require("retention_rows")
local M = {}
type Batch = { expired: integer, published: integer, reclaimed: integer, history_more: boolean, deadline_ms: integer?, rearm: string?, record: { status: string } }
type Input = { payload: { catalog_id: string } }
local OWNER = "kickside.pim.inventory.jobs:expiry"

function M.batch(input: { catalog_id: string }): (Batch?, error?)
    local _, aerr = component.validate_access(input.catalog_id, component.ACCESS.WRITE)
    if aerr then return nil, aerr end
    local actor = security.actor()
    if not actor then return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "expiry requires an actor", details = { code = "authentication_required" } }) end
    local context, cerr = config.context(input.catalog_id)
    if cerr or not context then return nil, cerr end
    local expired, more, err = maintenance.expire(input.catalog_id, actor:id())
    if err then return nil, err end
    local published, pending, perr = publish.drain(input.catalog_id, 1)
    if perr then return nil, perr end
    local retained, rerr = store.transaction("inventory history", function(tx: persist_types.Executor, _dialect: string): ({ deleted: integer, more: boolean }?, error?)
        return retention_rows.prune(tx, input.catalog_id, context.retention.event_days, 200)
    end)
    if rerr or not retained then return nil, rerr end
    local history_deadline, herr = store.read(function(db: persist_types.Executor): (integer?, error?)
        return retention_rows.deadline(db, input.catalog_id, context.retention.event_days)
    end)
    if herr then return nil, herr end
    local deadline, derr = store.read(function(db: persist_types.Executor): (string?, error?)
        return store.earliest_hold(db, input.catalog_id)
    end)
    if derr then return nil, derr end
    return { expired = expired :: integer, published = published :: integer, reclaimed = retained.deleted,
        history_more = retained.more, deadline_ms = history_deadline,
        rearm = (more or pending) and clock.utc_now() or deadline, record = { status = "completed" } }, nil
end

function M.run(input: Input): (Batch?, error?)
    local id = input.payload.catalog_id
    local context, cerr = component.get_private_context(id)
    if cerr then return nil, cerr end
    local identity = context and context[execution_identity.CONTEXT_KEY]
    if identity == nil then return nil, errors.new({ kind = errors.INVALID, message = "catalog holds no execution identity", details = { code = "catalog_identity_absent" } }) end
    local batch, err = execution_identity.run_as(identity, "kickside.pim.inventory.jobs:expiry_batch", { catalog_id = id },
        { deferred_owner = OWNER, execution_root = id })
    if err then return nil, errors.wrap(err :: error, "inventory expiry batch failed") end
    return batch :: Batch, nil
end
return M
