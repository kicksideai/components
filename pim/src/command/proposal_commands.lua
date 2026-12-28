-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local capture = require("capture")
local clock = require("clock")
local database = require("database")
local product_repo = require("product_repo")
local component = require("component")
local consts = require("consts")
local domain_items = require("domain_items")
local failure = require("failure")
local items = require("items")
local persist_types = require("persist_types")
local policy = require("policy")
local proposal_repo = require("proposal_repo")
local proposals = require("proposals")
local schema_plan = require("schema_plan")
local types = require("types")
local uuid = require("uuid")
local values = require("values")
local writer = require("writer")
local command_types = require("command_types")

local M = {}
local EV = consts.EVENTS
local invalid = failure.invalid

-- propose validates at the command head and records the proposal for review.
function M.propose(catalog_id: string, request: types.ProposeRequest): (types.ProposeResult?, error?)
    if #request.items == 0 then return nil, invalid("items required") end
    if #request.items > types.LIMITS.items then return nil, invalid("too many items") end
    local access_err = writer.require_access(catalog_id, component.ACCESS.READ)
    if access_err then return nil, access_err end
    local fingerprint = { op = "propose", items = request.items, source = request.source,
        expected_generation = request.expected_generation, origin = request.origin, provenance = request.provenance }
    local bytes = #values.canonical(request)
    local prepared: command_types.Prepared = { refined = {}, links = {} }
    local out, err = writer.run(catalog_id, request.idempotency, fingerprint, request.trace_context,
        function(db: persist_types.Executor, catalog: types.CatalogState, _head: integer, settings: types.Policy, deadline_ns: integer): (types.Plan?, error?)
            local _, source_err = domain_items.authorize_source(catalog, request.source, writer.actor_id())
            if source_err then return nil, source_err end
            local conflict = schema_plan.require_generation(request.expected_generation, catalog.generation)
            if conflict then return nil, conflict end
            local effective = policy.effective(settings, catalog.compiled.policy)
            if bytes > effective.proposal_bytes then return nil, invalid("proposal exceeds configured byte budget", { code = "proposal_budget_exceeded" }) end
            local count, qerr = proposal_repo.count(db, catalog_id, effective.proposal_count)
            if qerr or not count then return nil, qerr end
            if count >= effective.proposal_count then return nil, invalid("catalog proposal quota reached", { code = "proposal_limit" }) end
            local captured, berr = capture.capture(db, catalog, request)
            if berr or not captured then return nil, berr end
            local planned, perr = items.plan(db, catalog, proposals.plan_request(captured, request.source), writer.actor_id(), settings, deadline_ns, prepared, true)
            if perr or not planned then return nil, perr end
            if not planned.ok then return nil, invalid("proposal items are invalid at the catalog head", { outcomes = planned.outcomes :: { types.JsonObject } }) end
            local id = uuid.v7() :: string
            local body: types.ProposalSubmittedBody = { proposal_id = id, generation = catalog.generation, base = captured.base,
                items = captured.items, source = request.source, origin = request.origin, provenance = request.provenance }
            return { result = { proposal_id = id, status = "pending" },
                events = { { type = EV.PROPOSAL_SUBMITTED, subject = "proposal:" .. id, body = body } } }, nil
        end, nil, request.source)
    if err or not out then return nil, err end
    local recorded = out :: types.ProposeResult
    return { proposal_id = recorded.proposal_id, status = recorded.status, token = recorded.token,
        projection_pending = recorded.projection_pending }, nil
end

local function get_proposal(db: persist_types.Executor, catalog_id: string, id: string, days: integer):
    (types.Proposal?, integer?, error?)
    local proposal, version, err = proposal_repo.get(db, catalog_id, id)
    if err then return nil, nil, err end
    if not proposal or proposal.created_at < clock.offset(-days * 86400) then
        return nil, nil, errors.new({ kind = errors.NOT_FOUND, message = "proposal not found", details = { code = "proposal_not_found" } })
    end
    return proposal, version, nil
end

local function settled(proposal: types.Proposal, action: string): (types.DecideResult?, error?)
    if proposal.status == "pending" or proposal.status == "conflict" then return nil, nil end
    if action == "reject" and proposal.status ~= "rejected" then return nil, proposals.decided(proposal.status) end
    return proposals.decision(proposal), nil
end

local function decision(proposal: types.Proposal, version: integer, action: "accept" | "reject", result: types.DecideResult,
    subjects: types.SubjectVersions, events: { types.Event }, head_guard: boolean?): types.Plan
    local subject = "proposal:" .. proposal.proposal_id
    local body: types.ProposalDecidedBody = { proposal_id = proposal.proposal_id, decision = action, status = result.status, result = result.result }
    events[#events + 1] = { type = EV.PROPOSAL_DECIDED, subject = subject, body = body }
    return { result = result, events = events, subjects = subjects, head_guard = head_guard,
        required_subject = { subject = subject, version = version } }
end

-- Accepted edits and their decision share the same append.
function M.decide(catalog_id: string, request: types.DecideRequest): (types.DecideResult?, error?)
    local action = request.decision
    if action ~= "accept" and action ~= "reject" then return nil, invalid("decision is accept or reject") end
    local access_err = writer.require_access(catalog_id, component.ACCESS.WRITE)
    if access_err then return nil, access_err end
    local id = request.proposal_id
    local days: integer?
    local attempted: types.RecordedApplyResult?
    local settling = false
    local out, err = writer.run(catalog_id, nil, nil, request.trace_context,
        function(db: persist_types.Executor, catalog: types.CatalogState, _head: integer, settings: types.Policy, deadline_ns: integer): (types.Plan?, error?)
            days = policy.effective(settings, catalog.compiled.policy).proposal_days
            local proposal, version, perr = get_proposal(db, catalog_id, id, days)
            if perr or not proposal or not version then return nil, perr end
            local prior, settled_err = settled(proposal, action)
            if settled_err then return nil, settled_err end
            if prior then return { result = prior, events = {} }, nil end
            local subjects: types.SubjectVersions = { schema = catalog.generation }
            local result: types.DecideResult = { proposal_id = id, status = "rejected" }
            if action == "reject" then return decision(proposal, version, action, result, subjects, {}), nil end

            local conflict = schema_plan.require_generation(proposal.generation, catalog.generation)
            if conflict then return nil, conflict end
            local planned, aerr = items.plan(db, catalog, proposals.accept_request(proposal), writer.actor_id(), settings, deadline_ns, nil, true)
            if aerr or not planned then return nil, aerr end
            local applied: types.RecordedApplyResult = { outcomes = planned.outcomes, applied = planned.ok }
            if planned.ok then attempted = applied end
            result.status, result.result = proposals.settled(applied), applied
            if result.status == "conflict" and proposal.status == "conflict" and proposal.result
                and values.equal(proposal.result.outcomes, applied.outcomes) then
                return { result = proposals.decision(proposal), events = {} }, nil
            end
            return decision(proposal, version, action, result, planned.subjects, planned.ok and planned.events or {}, planned.head_guard), nil
        end)
    if err then
        local details = err:details() or {}
        if details.code == "schema_generation_conflict"
            or (details.reason ~= "head_mismatch" and details.reason ~= "version_mismatch") then return nil, err end
        local conflict = err
        -- A competing decision wins. Read it after covering its append.
        out, err = writer.run(catalog_id, nil, nil, request.trace_context,
            function(db: persist_types.Executor, catalog: types.CatalogState, _head: integer, settings: types.Policy): (types.Plan?, error?)
                days = policy.effective(settings, catalog.compiled.policy).proposal_days
                local proposal, version, perr = get_proposal(db, catalog_id, id, days)
                if perr or not proposal or not version then return nil, perr end
                local prior, settled_err = settled(proposal, action)
                if settled_err then return nil, settled_err end
                if prior then return { result = prior, events = {} }, nil end
                local planned = attempted
                local product_id = type(details.subject) == "string" and details.subject:match("^p:(.+)$") or nil
                if details.reason ~= "version_mismatch" or not product_id or not proposal.base[product_id] or not planned then
                    return nil, conflict
                end
                local generation_err = schema_plan.require_generation(proposal.generation, catalog.generation)
                if generation_err then return nil, generation_err end
                local subjects: types.SubjectVersions = { schema = catalog.generation }
                local outcomes: { types.Outcome } = {}
                local stale = false
                for index, item in ipairs(proposal.items) do
                    local product_id = item.product.id
                    local product, read_err = product_repo.get(db, catalog_id, product_id)
                    if read_err then return nil, read_err end
                    local current = product and product.version or nil
                    if current ~= proposal.base[product_id] then
                        stale = true
                        outcomes[index] = { index = index, outcome = "conflict", product_id = product_id, version = current,
                            findings = { { code = "version_conflict", version = current, message = "product changed" } } }
                    else
                        outcomes[index] = planned.outcomes[index]
                    end
                end
                if not stale then return nil, conflict end
                local result: types.DecideResult = { proposal_id = id, status = "conflict",
                    result = { outcomes = outcomes, applied = false } }
                settling = true
                return decision(proposal, version, action, result, subjects, {}), nil
            end)
    end
    if settling and err and (err:details() or {}).subject == "proposal:" .. id then
        local conflict = err
        out, err = writer.run(catalog_id, nil, nil, nil,
            function(db: persist_types.Executor, catalog: types.CatalogState, _head: integer, settings: types.Policy): (types.Plan?, error?)
                local window = policy.effective(settings, catalog.compiled.policy).proposal_days
                local proposal, _, perr = get_proposal(db, catalog_id, id, window)
                if perr or not proposal then return nil, perr end
                local prior, serr = settled(proposal, action)
                if not prior then return nil, serr or conflict end
                return { result = prior, events = {} }, nil
            end)
    end
    if err or not out then return nil, err end
    if out.seq and not out.projection_pending then
        local recorded, read_err = database.with_db(function(db)
            local proposal, _, perr = get_proposal(db, catalog_id, id, days :: integer)
            return proposal, perr
        end)
        if read_err or not recorded then return nil, read_err end
        local result = proposals.decision(recorded)
        result.token = out.token
        return result, nil
    end
    local recorded = out :: types.DecideResult
    return { proposal_id = id, status = recorded.status, result = recorded.result, token = recorded.token,
        projection_pending = recorded.projection_pending }, nil
end

return M
