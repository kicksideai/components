-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A model release reads version-checked pages as its actor.
local defaults=require("defaults")
local release_job_repo = require("release_job_repo")
local product_repo = require("product_repo")
local database = require("database")
local releases = require("releases")
local values = require("values")
local writer = require("writer")
local consts = require("consts")
local budget = require("budget")
local types = require("types")
local persist_types = require("persist_types")
local component = require("component")
local failure = require("failure")
local jobs_types = require("jobs_types")
local M = {}

type Page = { prior: string?, last: string?, terminal: "done" | "stale" | nil, plan: types.Plan }

local function prepare(db: persist_types.Executor, catalog: types.CatalogState, request_id: string, deadline_ns: integer): (Page?, error?)
    local catalog_id = catalog.catalog_id
    local task, err = release_job_repo.get(db, catalog_id, request_id)
    if err or not task then return nil, err end
    local empty: types.Plan = { result = { outcomes = {}, applied = false }, events = {} }
    if task.status ~= "queued" then return { plan = empty }, nil end
    local prior = task.after_product
    local model, model_err = product_repo.get(db, catalog_id, task.model_id)
    if model_err then return nil, model_err end
    if not model or model.state ~= "live" or model.status ~= "active" or model.version ~= task.version then
        return { prior = prior, terminal = "stale", plan = empty }, nil
    end
    local lineage, lineage_err = product_repo.lineage_versions(db, catalog_id, model)
    if lineage_err or not lineage then return nil, lineage_err end
    if not values.equal(lineage, task.lineage) then
        return { prior = prior, terminal = "stale", plan = empty }, nil
    end
    -- Reserve schema, plugins, terms, term labels, asset reaping and the shared lineage.
    -- Each leaf can add its product, publication and every ancestor below the model.
    local shared = 5 + model.level + 1
    local per_item = 1 + types.LIMITS.depth - model.level
    local limit = (writer.SUBJECT_LIMIT - shared) // per_item
    local products, page_err = product_repo.release_page(db, catalog_id, task.model_id, task.root == 1, prior, limit)
    if page_err or not products then return nil, page_err end
    if #products == 0 then return { prior = prior, terminal = "done", plan = empty }, nil end
    local items: { types.ReleaseItem } = {}
    for i, product in ipairs(products) do
        items[i] = { product = { id = product.product_id }, expect_version = product.version, channels = task.channels }
    end
    local planned, plan_err = releases.release(db, catalog, { items = items }, deadline_ns)
    if plan_err or not planned then return nil, plan_err end
    for _, event in ipairs(planned.events) do event.trace_context = task.trace_context end
    local subjects = planned.subjects or {}
    for id, version in pairs(lineage) do subjects["p:" .. id] = version end
    subjects["p:" .. model.product_id] = model.version
    return { prior = prior, last = products[#products].product_id, plan = {
        result = { outcomes = planned.outcomes, applied = #planned.events > 0 }, events = planned.events, subjects = subjects } }, nil
end

function M.batch(input: jobs_types.ReleaseModelBatchInput): (types.JobBatchResult?, error?)
    local _, access_err = component.validate_access(input.catalog_id, component.ACCESS.WRITE)
    if access_err then return nil, failure.coded(errors.wrap(access_err, "model release catalog access"), "component_access_denied") end
    local deadline, derr = budget.deadline(input.deadline)
    if derr or not deadline then return nil, derr end
    local page: Page?
    local out, err = writer.run_batch(input.catalog_id, nil, nil, nil,
        function(db: persist_types.Executor, catalog: types.CatalogState, _head: integer, _settings: types.Policy,
            deadline_ns: integer): (types.Plan?, error?)
            local planned, page_err = prepare(db, catalog, input.request_id, deadline_ns)
            page = planned
            return planned and planned.plan, page_err
        end, deadline)
    if err or not out then return nil, err end
    if not page then return nil, failure.corrupt("model release has no planned page") end
    for _, outcome in ipairs((out :: types.ApplyResult).outcomes) do
        if outcome.outcome ~= "released" and outcome.outcome ~= "unchanged" and outcome.outcome ~= "not_ready" then
            return nil, errors.new({ kind = errors.CONFLICT, message = "model release item is refused",
                details = { code = "model_release_item_refused", outcome = outcome } })
        end
    end
    local prior, terminal, last = page.prior, page.terminal, page.last
    if prior == nil then return { done = true }, nil end
    local advanced, advance_err = database.with_tx("model release position", function(tx: persist_types.Executor): (boolean?, error?)
        if terminal then return release_job_repo.finish(tx, input.catalog_id, input.request_id, prior, terminal) end
        if not last then return nil, failure.corrupt("model release page has no final product") end
        return release_job_repo.advance(tx, input.catalog_id, input.request_id, prior, last)
    end)
    if advance_err then return nil, advance_err end
    if not advanced then
        return nil, errors.new({ kind = errors.CONFLICT, retryable = true, message = "model release position moved",
            details = { code = "model_release_position_moved" } })
    end
    return { done = terminal ~= nil }, nil
end

function M.run(input: jobs_types.ReleaseModelInput): (jobs_types.ReleaseModelResult?, error?)
    local job, payload = input.job, input.payload
    if not job or not payload or type(payload.catalog_id) ~= "string" or type(payload.request_id) ~= "string" then
        return nil, errors.new({ kind = errors.INVALID, message = "model release job is malformed", details = { code = "release_model_job_invalid" } })
    end
    local operating, oerr = database.with_db(function(ex)
        return defaults.catalog_policy(ex, payload.catalog_id)
    end)
    if oerr or not operating then return nil,oerr end
    local deadline, derr = budget.deadline(job.deadline)
    if derr or not deadline then return nil, derr end
    local task, terr = database.with_db(function(db)
        return release_job_repo.get(db, payload.catalog_id, payload.request_id)
    end)
    if terr then return nil, terr end
    if not task then return { ok = true, record = { status = "completed" }, released = true }, nil end
    return budget.run(job, deadline, operating, task.identity, consts.RELEASE_BATCH, consts.RELEASE_OWNER,
        { catalog_id = payload.catalog_id, request_id = payload.request_id, deadline = job.deadline }, { ok = true, record = { status = "completed" }, released = true })
end
return M
