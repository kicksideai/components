-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local catalog_repo = require("catalog_repo")
local clock = require("clock")
local component = require("component")
local consts = require("consts")
local database = require("database")
local defaults = require("defaults")
local domain_items = require("domain_items")
local failure = require("failure")
local persist_types = require("persist_types")
local pipeline = require("pipeline")
local plugin_lifecycle = require("plugin_lifecycle")
local policy = require("policy")
local receipt_repo = require("receipt_repo")
local security = require("security")
local threads = require("threads")
local types = require("types")
local command_types = require("command_types")

local M = {}

-- Core accepts a primary subject and up to 64 additional subjects.
M.SUBJECT_LIMIT = 65

function M.reconcile_plugins(catalog_id: string, current: types.CatalogState?): error?
    if not current then
        local err: error?
        current, err = database.with_db(function(db) return catalog_repo.get(db, catalog_id) end)
        if err then return err end
    end
    if current then return plugin_lifecycle.stale(current) end
    return nil
end

function M.require_access(catalog_id: string, access: integer): error?
    if not security.actor() then return failure.authentication_required() end
    if catalog_id == "" then return failure.invalid("catalog_id required") end
    local _, err = component.validate_access(catalog_id, access)
    if err then return failure.coded(errors.wrap(err, "catalog access denied"), "catalog_access_denied") end
    return nil
end

-- actor_id names the caller; require_access has already admitted it.
function M.actor_id(): string
    return (security.actor() :: security.Actor):id()
end

function M.expect(subjects: types.SubjectVersions?, head: integer?, head_guard: boolean?,
    required: types.SubjectVersion?): types.ThreadExpect?
    local guards: { types.SubjectVersion } = {}
    for subject, version in pairs(subjects or {}) do
        if not required or subject ~= required.subject then
            guards[#guards + 1] = { subject = subject, version = version }
        end
    end
    if subjects == nil or head_guard or #guards + (required and 1 or 0) > M.SUBJECT_LIMIT then
        if required then return { head = head, subject = required.subject, version = required.version } end
        return { head = head }
    end
    table.sort(guards, function(a, b) return a.subject < b.subject end)
    local primary = required or table.remove(guards, 1)
    if not primary then return nil end
    return { subject = primary.subject, version = primary.version, also = #guards > 0 and guards or nil }
end

-- Plan against covered projection data and validate the read revisions at append.
local function run(catalog_id: string, idempotency: types.Idempotency?, fingerprint: unknown, trace_context: types.TraceContext?,
    build: command_types.WriterBuild, deadline: types.Deadline?, source: string?, lifecycle_batch: boolean?): (types.CommandResult?, error?)
    local base, oerr = defaults.read()
    if oerr or not base then return nil, oerr end
    local dialect = ""
    local current, rerr = database.with_db(function(db, engine)
        dialect = engine
        return catalog_repo.get(db, catalog_id)
    end)
    if rerr then return nil, rerr end
    if not current then return nil, failure.catalog_not_initialized() end
    if not lifecycle_batch then
        local reconcile_err = M.reconcile_plugins(catalog_id, current)
        if reconcile_err then return nil, reconcile_err end
    end
    local operating = policy.effective(base, current.compiled.policy)
    local c, cerr = threads.open()
    if not c then return nil, cerr end
    local actor = M.actor_id()
    local out, err = pipeline.run({
        client = c, actor = actor, deadline_ms = operating.command_deadline_ms, deadline = deadline, fingerprint = fingerprint,
            trace_context = trace_context, idempotency = idempotency,
        -- A sourced replay checks permission through the sampled catalog head.
        receipt_requires_head = source ~= nil,
        receipt = function(marker: string): (types.Receipt?, integer?, error?)
            if source then
                local catalog, err = database.with_db(function(db: persist_types.Executor) return catalog_repo.get(db, catalog_id) end)
                if err then return nil, nil, err end
                if not catalog then return nil, nil, failure.catalog_not_initialized() end
                local _, access_err = domain_items.authorize_source(catalog, source, actor)
                if access_err then return nil, nil, access_err end
            end
            local stored, err = database.with_db(function(ex) return receipt_repo.get(ex, catalog_id, marker) end)
            if err or not stored then return nil, nil, err end
            return stored.receipt, stored.first_seq, nil
        end,
        reserve = function(marker: string, hashed: string, at: string)
            local days, days_err = database.receipt_days()
            if days_err or not days then return nil, days_err end
            return database.with_tx("command key reservation", function(tx)
                return receipt_repo.reserve(tx, catalog_id, marker, hashed, at, days)
            end)
        end,
        record = function(receipt: types.Receipt, first_seq: integer, at: string)
            local days, days_err = database.receipt_days()
            if days_err or not days then return nil, days_err end
            return database.with_tx("command receipt", function(tx)
                return receipt_repo.record(tx, catalog_id, receipt, first_seq, at, days)
            end)
        end,
        noop = function(marker: string, hashed: string, result: types.JsonObject, position: types.ReceiptPosition, at: string)
            local days, days_err = database.receipt_days()
            if days_err or not days then return nil, days_err end
            return database.with_tx("command no-op receipt", function(tx, dialect)
                return receipt_repo.noop(tx, catalog_id, marker, hashed, result, position, at, days, dialect)
            end)
        end,
        thread = { id = catalog_id, kind = consts.PROJECTION_KIND, source = consts.EXTERNAL_SOURCE },
        build = function(last_seq: integer, until_at: types.Deadline): (command_types.Attempt?, error?)
            return database.with_command_view(catalog_id, dialect,
                function(db: persist_types.Executor, catalog: types.CatalogState): (command_types.Attempt?, error?)
                    local head = math.max(catalog.applied_seq, last_seq)
                    local plan, berr = build(db, catalog, head, base, until_at.ns)
                    if berr or not plan then return nil, berr end
                    return { result = plan.result :: types.JsonObject, events = plan.events,
                        expect = M.expect(plan.subjects, head, plan.head_guard, plan.required_subject),
                        as_of = head, catalog_seq = catalog.applied_seq, receipt_after_fold = plan.receipt_after_fold, pinned = plan.pinned }, nil
                end)
        end,
    })
    if err or not out then return nil, err end
    return out :: types.CommandResult, nil
end

function M.run(catalog_id: string, idempotency: types.Idempotency?, fingerprint: unknown, trace_context: types.TraceContext?,
    build: command_types.WriterBuild, deadline: types.Deadline?, source: string?): (types.CommandResult?, error?)
    return run(catalog_id, idempotency, fingerprint, trace_context, build, deadline, source)
end

function M.run_batch(catalog_id: string, idempotency: types.Idempotency?, fingerprint: unknown, trace_context: types.TraceContext?,
    build: command_types.WriterBuild, deadline: types.Deadline?, source: string?, lifecycle_batch: boolean?): (types.CommandResult?, error?)
    return run(catalog_id, idempotency, fingerprint, trace_context, build, deadline, source, lifecycle_batch)
end

function M.system(catalog_id: string, events: { types.Event }, expect: types.ThreadExpect?,
    deadline: types.Deadline?): (integer?, error?)
    if deadline then
        local access_err = M.require_access(catalog_id, component.ACCESS.WRITE)
        if access_err then return nil, access_err end
    else
        -- Core admits scoped retention publications and schedules their fold.
        local actor = security.actor()
        if not actor or actor:id() ~= "system:kickside.pim.retention" then
            return nil, errors.new({ kind = errors.PERMISSION_DENIED,
                message = "retention publication requires the retention owner", details = { code = "retention_access_denied" } })
        end
        for _, event in ipairs(events) do
            if not security.can("threads.output.publish", event.type) then
                return nil, errors.new({ kind = errors.PERMISSION_DENIED,
                    message = "retention publication is outside the owner scope", details = { code = "retention_access_denied" } })
            end
        end
    end
    local client, open_err = threads.open()
    if open_err or not client then return nil, open_err end
    local seq, err, token = threads.append(client, catalog_id, events, expect)
    if err then return nil, failure.coded(err, "append_failed") end
    if not deadline or not seq then return seq, nil end
    if not token then return nil, failure.corrupt("check append returned no write token") end
    local cover_err = threads.cover(client, catalog_id, token, deadline)
    if cover_err then return nil, cover_err end
    return seq, nil
end

-- Only the registration winner can append the prepared first schema.
function M.commit_initial_schema(client: types.ThreadsClient, catalog_id: string, plan: types.Plan, deadline: types.Deadline?): (string?, error?)
    local access_err = M.require_access(catalog_id, component.ACCESS.ADMIN)
    if access_err then return nil, access_err end
    local operating, err = defaults.read()
    if err or not operating then return nil, err end
    local result, commit_err = pipeline.run({
        client = client, actor = M.actor_id(), deadline_ms = operating.command_deadline_ms, deadline = deadline,
        require_cover = true,
        thread = { id = catalog_id, kind = consts.PROJECTION_KIND, source = consts.EXTERNAL_SOURCE },
        build = function(head: integer): (command_types.Attempt?, error?)
            if head ~= 0 then return nil, failure.projection_behind("the catalog is still being prepared") end
            return { result = plan.result :: types.JsonObject, events = plan.events, expect = { head = 0 }, as_of = 0, catalog_seq = 0 }, nil
        end,
    })
    return result and (result.token :: string?), commit_err
end

return M
