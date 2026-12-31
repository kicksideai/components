-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local access = require("access")
local budget = require("budget")
local placements = require("placements")
local defaults = require("defaults")
local domain = require("domain")
local job_repo = require("job_repo")
local json = require("json")
local catalog = require("catalog")
local pack_catalog = require("pack_catalog")
local plugin_rows = require("plugin_rows")
local plugin_schema = require("plugin_schema")
local plugins = require("plugins")
local policy = require("policy")
local schema_repo = require("schema_repo")
local storage_types = require("storage_types")
local types = require("types")

local M = {}

local function get_schema(request: domain.SchemaGetRequest, context: types.ReadContext): (domain.SchemaView?, error?)
    local unsupported = access.non_item(request)
    if unsupported then return nil, unsupported end
    local grants: domain.BoardAccess? = nil
    if request.include_extensions and request.generation == nil then
        local effective, err = access.effective(request.board_id)
        if err or not effective then return nil, err end
        grants = effective
        context.admitted[request.board_id] = true
    end
    local settings, serr = defaults.read()
    if serr or not settings then return nil, serr end
    local selection, err = access.with_snapshot(request.board_id, request, function(tx: storage_types.Executor, board: domain.Board, _dialect: string): (types.SchemaSelection?, error?)
        local generation = request.generation or board.generation
        local row, err = schema_repo.generation(tx, board.board_id, generation)
        if err then return nil, err end
        if not row then return nil, errors.new({ details = { code = "generation_not_found" }, kind = errors.NOT_FOUND, message = "board has no generation " .. generation }) end
        local compiled: domain.JsonObject = json.decode(json.encode(row.compiled)) :: domain.JsonObject
        if request.generation == nil then
            local effective, eerr = policy.effective(settings :: domain.JsonObject, row.declaration.policy)
            if eerr then return nil, eerr end
            compiled.policy = effective
        end
        local desired, derr = plugin_rows.list(tx, board.board_id)
        if derr then return nil, derr end
        local parked, perr = job_repo.parked_migration(tx, board.board_id)
        if perr then return nil, perr end
        return { board = board, states = desired or {}, activations = row.compiled.plugins or {},
            view = { pack = row.pack, declaration = row.declaration, compiled = compiled, digest = row.digest, key_prefix = row.compiled.key_prefix,
                migration_error = parked and parked.error or nil } }, nil
    end, context)
    if err or not selection then return nil, err end
    -- Plugin settings can need a connection of their own, so plugins are listed after the snapshot.
    local listed, lerr, admitted = plugins.list(request.board_id, selection.states, selection.activations, request.generation ~= nil)
    if lerr or not listed then return nil, lerr end
    local result = selection.view
    result.as_of, result.plugins = selection.as_of, listed
    if grants then
        local extensions, placement_err = placements.list(selection.board, grants, listed, admitted or {})
        if placement_err then return nil, placement_err end
        result.extensions = extensions
    end
    if request.generation == nil then plugins.projections(request.board_id, result.plugins or {}) end
    if request.check_plugins then
        for _, plugin in ipairs((result.plugins or {}) :: { domain.PluginView }) do
            if plugin.active and plugin.config and not plugin.problem then
                local manifest, merr = catalog.load(plugin.plugin)
                local current = nil
                for _, entry in ipairs(result.declaration.plugins or {}) do if entry.use == plugin.plugin then current = entry.schema end end
                local resolved: domain.PluginSchema?
                local rerr = merr
                if manifest then resolved, rerr = catalog.resolve_schema(manifest, { board_id = request.board_id, config = plugin.config, current = current }) end
                if resolved and not rerr then rerr = plugin_schema.check(resolved.fragment) end
                if rerr then
                    local failure = plugins.failure(rerr)
                    failure.source = "schema_provider"
                    plugin.lifecycle = { state = "failed", error = failure }
                else plugin.outdated = (resolved and resolved.digest or nil) ~= plugin.digest or (resolved and resolved.version or nil) ~= plugin.version end
            end
        end
    end
    if result.pack then
        local current, perr = pack_catalog.revision(result.pack.id :: string)
        if perr then return nil, perr end
        result.outdated = pack_catalog.is_outdated(current, result.pack.version :: string, result.pack.digest :: string)
    end
    result.generation = request.generation or selection.generation
    return result :: domain.SchemaView, nil
end

function M.get_schema(request: domain.SchemaGetRequest): (domain.SchemaView?, error?)
    return budget.run(request, function(context: types.ReadContext): (domain.SchemaView?, error?) return get_schema(request, context) end)
end

return M
