-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local flow = require("flow")
local process = require("process")
local types = require("types")

-- A stop records why the route of a finished stage run is refused. It belongs to one visit and names fields, never their values.
local M = {}

-- route returns the transition the stage declares for an outcome.
function M.route(p: types.Process, state: types.State?, outcome: string): types.Transition?
    local run = state and state.run
    if not state or not run then return nil end
    local id: string = outcome
    if outcome == "passed" then id = run.on_pass or outcome
    elseif outcome == "failed" then id = run.on_fail or outcome
    elseif outcome == "canceled" then id = run.on_cancel or outcome end
    for _, transition in ipairs(process.leaving(p, state.id, false)) do
        if transition.id == id then return transition end
    end
    return nil
end

-- declared returns the route an item takes for an outcome while the board still declares one, and whether both name the same transition and target.
-- An item with a pinned process cannot take the board's new route, and its recorded route ends with the board's settings.
function M.declared(board: types.Model, item_type: string, p: types.Process, state: string, outcome: string): (types.Transition?, boolean)
    local route = M.route(p, process.state_of(p, state), outcome)
    if not route then return nil, false end
    local t = board.item_types[item_type]
    local settings = t and board.processes[t.process]
    local current = settings and M.route(settings, process.state_of(settings, state), outcome)
    if not current then return nil, false end
    return route, current.id == route.id and current.to == route.to
end

-- held lists the root and the regions of an item that hold a stop.
function M.held(item: types.Item, p: types.Process): { types.StateItem }
    local out: { types.StateItem } = {}
    if not item.work then return out end
    if item.work.stopped then out[1] = item :: types.StateItem end
    local regions: { string } = {}
    for id, data in pairs(item.work.region_data or {}) do if data.stopped then regions[#regions + 1] = id end end
    table.sort(regions)
    for _, id in ipairs(regions) do out[#out + 1] = process.region(item, id, p) end
    return out
end

function M.any(item: types.Item): boolean
    if not item.work then return false end
    if item.work.stopped then return true end
    for _, data in pairs(item.work.region_data or {}) do if data.stopped then return true end end
    return false
end

-- of describes the refused plan of a route.
function M.of(outcome: string, route: types.Transition, refused: types.OpPlan): types.Stop
    local finding = refused.findings and refused.findings[1]
    return { outcome = outcome, transition = route.id, to = route.to, code = finding and finding.code or refused.status,
        denied = refused.status == "denied" or nil, field = finding and finding.field }
end

function M.same(a: types.Stop, b: types.Stop): boolean
    return a.outcome == b.outcome and a.transition == b.transition and a.to == b.to and a.code == b.code
        and a.field == b.field and a.denied == b.denied
end

-- set stores a stop on the visit it belongs to and records it in the event; nil ends the stop.
function M.set(item: types.StateItem, body: types.EventBody, stop: types.Stop?)
    item.work.stopped = stop
    local changes = body.stopped or {}
    changes[#changes + 1] = { visit = item.work.visit or item.visit, stop = stop }
    body.stopped = changes
end

function M.apply(item: types.Item, changes: { types.StopChange })
    for _, change in ipairs(changes) do
        local held = process.for_visit(item, change.visit) or (item.visit == change.visit and item :: types.StateItem or nil)
        if held and held.work then held.work.stopped = change.stop end
    end
end

-- offered lists the transitions a person can choose from a state. A stopped stage also offers the route its run could not take.
function M.offered(board: types.Model, p: types.Process, item: types.Item): { types.Transition }
    local out = process.people(p, item.state)
    local stop = item.work and item.work.stopped
    if not stop then return out end
    local route, same = M.declared(board, item.type, p, item.state, stop.outcome)
    if not route or not same or route.people == false then return out end
    for _, transition in ipairs(out) do if transition.id == route.id then return out end end
    out[#out + 1] = route
    return out
end

-- missing lists the fields that the route or its target requires and the item leaves empty, in declared order.
local function missing(model: types.Model, p: types.Process, item: types.Item, route: types.Transition): { string }
    local lists = { route.require }
    local target = process.state_of(p, route.to)
    if target then
        lists[#lists + 1] = target.require
        for _, region in ipairs(target.regions or {}) do
            local initial = process.state_of(p, region.initial)
            if initial then lists[#lists + 1] = initial.require end
        end
    end
    local out: { string }, seen: { [string]: boolean } = {}, {}
    for _, list in ipairs(lists) do
        for _, code in ipairs(list) do
            if not seen[code] and not flow.present(model, item.document, code) then out[#out + 1] = code end
            seen[code] = true
        end
    end
    return out
end

-- current reports whether the recorded reason still describes the declared route.
local function current(route: types.Transition, stop: types.Stop, fields: { string }): boolean
    if route.id ~= stop.transition or route.to ~= stop.to then return false end
    if stop.code ~= "required_field" or not stop.field then return true end
    for _, code in ipairs(fields) do if code == stop.field then return true end end
    return false
end

-- names joins the titles of fields as a sentence lists them.
local function names(model: types.Model, codes: { string }): string
    local titles: { string } = {}
    for i, code in ipairs(codes) do
        local field = model.fields[code]
        titles[i] = field and field.title or code
    end
    if #titles < 2 then return titles[1] or "" end
    return table.concat(titles, ", ", 1, #titles - 1) .. " and " .. titles[#titles]
end

local function message(target: string, stop: types.Stop, fields: string): string
    if stop.code == "required_field" and stop.field then
        return "Stopped: set " .. fields .. " to move on to " .. target .. "."
    elseif stop.code == "wip_limit" then
        return "Stopped: " .. target .. " is full. Move the item when there is room."
    elseif stop.code == "when_failed" then
        return "Stopped: the condition for moving to " .. target .. " is not met. Edit the item, or a person with the right to make this move has to move it."
    elseif stop.denied then
        return "Stopped: a person with the right to make this move has to move the item to " .. target .. "."
    end
    return "Stopped: the item could not move to " .. target .. ". Edit it to try again, or move it by hand."
end

-- views lists the stops of an item whose stage still declares a route for the outcome.
function M.views(board: types.Model, model: types.Model, p: types.Process, item: types.Item): { types.StopView }?
    local out: { types.StopView } = {}
    for _, held in ipairs(M.held(item, p)) do
        local stop = held.work.stopped :: types.Stop
        local route, same = M.declared(board, item.type, p, held.state, stop.outcome)
        if route then
            local target = process.state_of(p, route.to)
            local name = target and target.name or route.to
            local fields = missing(model, p, item, route)
            local valid = same and current(route, stop, fields)
            out[#out + 1] = { visit = held.work.visit or held.visit, state = held.state, outcome = stop.outcome, transition = route.id, to = route.to,
                code = valid and stop.code or "reason_changed", field = valid and stop.field or nil,
                message = valid and message(name, stop, names(model, fields))
                    or not same and "Stopped: the settings of this stage have changed. Move the item by hand."
                    or "Stopped: the item has not moved to " .. name .. " yet. Edit it to try again, or move it by hand." }
        end
    end
    return #out > 0 and out or nil
end

return M
