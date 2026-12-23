-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local call = require("call")
local catalog = require("catalog")
local contract = require("contract")
local defaults = require("defaults")
local failure = require("failure")
local fields = require("fields")
local local_types = require("local_types")
local plugin_rows = require("plugin_rows")
local rules = require("rules")
local storage = require("storage")
local types = require("types")
local plugin_rules = require("plugin_rules")
local M = {}
local GUARD = "kickside.work:guard"

local function unavailable(id: string): error
    return errors.new({ kind = errors.UNAVAILABLE, message = "guard " .. id .. " unavailable",
        details = { code = "guard_unavailable", guard = id } })
end

function M.open(id: string): (local_types.GuardClient?, error?)
    local definition, err = contract.get(GUARD)
    if err then return nil, err end
    local client, refusal = definition:open(id)
    if refusal and refusal:kind() ~= errors.NOT_FOUND and refusal:kind() ~= errors.PERMISSION_DENIED then return nil, refusal end
    if not client or not contract.is(client, GUARD) then return nil, unavailable(id) end
    return (client :: unknown) :: local_types.GuardClient, nil
end

-- declared lists the guards that the active plugins of one namespace declare.
local function declared(active: { types.PluginDecl }?, namespace: string): ({ [string]: types.AuthoringChoice }, { types.Plugin }, error?)
    local by_id: { [string]: types.AuthoringChoice } = {}
    local owners: { types.Plugin } = {}
    for _, activation in ipairs(active or {}) do
        if activation.use:match("^([^:]+):") == namespace then
            local plugin, err = catalog.load(activation.use)
            if err then
                local kind, code = err:kind(), (err:details() or {}).code
                if kind ~= errors.NOT_FOUND and kind ~= errors.PERMISSION_DENIED and code ~= "unknown_plugin"
                    and code ~= "plugin_not_admitted" then return by_id, owners, err end
            end
            if plugin and #plugin.guards > 0 then
                owners[#owners + 1] = plugin
                for _, guard in ipairs(plugin.guards) do by_id[guard.id] = guard end
            end
        end
    end
    return by_id, owners, nil
end

function M.validate(compiled: types.Compiled): error?
    local cache: { [string]: { [string]: types.AuthoringChoice } } = {}
    return plugin_rules.validate_guards(compiled, function(id: string): (types.AuthoringChoice?, error?)
        local namespace = id:match("^([^:]+):") or ""
        local by_id = cache[namespace]
        if not by_id then
            local load_err: error?
            by_id, _, load_err = declared(compiled.plugins, namespace)
            if load_err then return nil, load_err end
            cache[namespace] = by_id
        end
        local guard = by_id[id]
        if not guard then return nil, failure.invalid("guard " .. id .. " requires its declared plugin", { code = "plugin_seam_unowned" }) end
        local _, err = M.open(id)
        return guard, err
    end)
end

-- named lists the namespaces whose guards an item of the board can ask. An item can
-- hold an earlier definition of a changed process, whose guards belong to any active plugin.
local function named(compiled: types.Compiled): { [string]: boolean }
    local out: { [string]: boolean } = {}
    local function add(ids: { string }?)
        for _, id in ipairs(ids or {}) do
            local namespace = id:match("^([^:]+):")
            if namespace then out[namespace] = true end
        end
    end
    for _, process in ipairs(compiled.processes) do
        if process.generation > 1 then
            for _, activation in ipairs(compiled.plugins or {}) do add({ activation.use }) end
        end
        for _, state in ipairs(process.states) do add(state.invariants) end
        for _, transition in ipairs(process.transitions) do add(transition.guards) end
    end
    return out
end

-- prepare resolves the guards and settings an evaluation uses. Deployment settings are
-- read over a connection of their own, so it runs before the caller opens its snapshot.
function M.prepare(db: storage.Executor, board: types.Board): error?
    local sources: { [string]: types.GuardSource } = {}
    board.guard_sources = sources
    local own: { [string]: types.JsonObject }? = nil
    for namespace in pairs(named(board.compiled)) do
        local by_id, owners, load_err = declared(board.compiled.plugins, namespace)
        local source: types.GuardSource = { guards = by_id, settings = {}, error = load_err }
        sources[namespace] = source
        if #owners > 0 and not own then
            local rows, err = plugin_rows.list(db, board.board_id, "active")
            if err then return err end
            own = {}
            for _, row in ipairs(rows or {}) do own[row.plugin] = row.config end
        end
        for _, plugin in ipairs(owners) do
            local settings, err = catalog.effective(plugin, defaults.namespace, own and own[plugin.id])
            if settings then source.settings[plugin.id] = settings else source.error = source.error or err end
        end
    end
    return nil
end

function M.evaluate(board: types.Board, item: types.Item, transition: types.Transition?, ids: { string }?): (boolean, { types.Finding }?, error?)
    if not ids or #ids == 0 then return true, {}, nil end
    if board.caller_error then return false, nil, board.caller_error end
    local sources = board.guard_sources
    if not sources then
        return false, nil, errors.new({ kind = errors.INTERNAL, message = "guards are not prepared", details = { code = "guards_unprepared" } })
    end
    for _, id in ipairs(ids) do
        local source = sources[id:match("^([^:]+):") or ""]
        if source and source.error then return false, nil, source.error end
        local guard = source and source.guards[id]
        if not source or not guard then return false, nil, unavailable(id) end
        local config = source.settings[guard.plugin]
        if not config then return false, nil, unavailable(id) end
        local client, err = M.open(id)
        if err or not client then return false, nil, err end
        local held: types.JsonObject = table.create(0, 1)
        for _, code in ipairs(guard.reads) do
            local field = board.model.fields[code]
            if not field then return false, nil, failure.invalid("guard reads unknown field " .. code, { code = "guard_field_unknown" }) end
            if not rules.field(board, field, "read", item.document) then return false, nil, rules.denied(code) end
            local value = fields.value(field, item)
            if value ~= nil then
                local surface, serr = fields.surface(field, value)
                if serr then return false, nil, serr end
                held[field.code] = surface
            end
        end
        local request: types.GuardRequest = { config = config, item = { id = item.item_id, type = item.type, state = item.state,
            category = item.category, parent = item.parent_id, rank = item.rank, values = held }, transition = transition, actor = call.actor(board) }
        local future, start_err = client:evaluate_async(request)
        local answer, aerr = call.await(id, future, start_err)
        if aerr then return false, nil, errors.wrap(aerr, "guard " .. id .. " unavailable") end
        local result, rerr = plugin_rules.guard_result(answer)
        if rerr or not result then return false, nil, rerr end
        if not result.allow then return false, result.findings, nil end
    end
    return true, {}, nil
end

return M
