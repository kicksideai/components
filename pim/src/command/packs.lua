-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Plan and apply a catalog pack onto an existing catalog.
local component = require("component")
local consts = require("consts")
local failure = require("failure")
local pack_shape = require("pack_shape")
local packs = require("packs")
local product_commands = require("product_commands")
local schema_commands = require("schema_commands")
local types = require("types")
local ui_apps = require("ui_apps")
local writer = require("writer")

local M = {}

function M.plan(catalog_id: string, request: types.PackPlanRequest): (types.PackPlanResult?, error?)
    local access_err = writer.require_access(catalog_id, component.ACCESS.ADMIN)
    if access_err then return nil, access_err end
    local pack, perr = packs.load(request.pack, request.version)
    if perr or not pack then return nil, perr end
    if pack.data.ui_app then
        local app_err = ui_apps.validate(pack.data.ui_app)
        if app_err then return nil, app_err end
    end
    local decl, derr = pack_shape.declaration(pack.data)
    if derr or not decl then return nil, derr end
    local planned, serr = schema_commands.plan_schema(catalog_id, {
        declaration = decl,
        expected_generation = request.expected_generation,
        plugin_configs = request.plugin_configs,
    })
    if serr or not planned then return nil, serr end
    return {
        pack = pack.id,
        version = pack.version,
        digest = pack.digest,
        ui_app = pack.data.ui_app,
        plugins = pack.requires,
        generation = planned.generation,
        class = planned.class,
        changes = planned.changes,
        refused = planned.refused,
        migration = planned.migration,
    }, nil
end

function M.apply(catalog_id: string, request: types.PackApplyRequest): (types.PackApplyResult?, error?)
    local access_err = writer.require_access(catalog_id, component.ACCESS.ADMIN)
    if access_err then return nil, access_err end
    local pack, perr = packs.load(request.pack, request.version)
    if perr or not pack then return nil, perr end
    if pack.data.ui_app then
        local app_err = ui_apps.validate(pack.data.ui_app)
        if app_err then return nil, app_err end
    end
    local decl, derr = pack_shape.declaration(pack.data)
    if derr or not decl then return nil, derr end
    local applied, serr = schema_commands.apply_schema(catalog_id, {
        declaration = decl,
        expected_generation = request.expected_generation,
        plugin_configs = request.plugin_configs,
        idempotency = request.idempotency,
        trace_context = request.trace_context,
    })
    if serr or not applied then return nil, serr end

    if pack.data.ui_app then
        local rows, qerr = component.query({ component_ids = { catalog_id }, impl_ids = { consts.CATALOG_IMPL },
            access_mask = component.ACCESS.ADMIN, include = { meta = true }, limit = 1 })
        if qerr then return nil, failure.coded(qerr, "catalog_access_denied") end
        local row = rows and rows[1] :: types.ComponentRow?
        local current_app = row and row.meta and row.meta.pim_ui_app
        if not current_app or current_app == "" then
            local _, set_err = component.set_meta(catalog_id, { pim_ui_app = pack.data.ui_app }, { trusted_runtime = true })
            if set_err then return nil, failure.coded(set_err, "catalog_meta_write_failed") end
        end
    end

    local token = applied.token
    if request.starter == true and pack.data.starter and pack.data.starter.items and #pack.data.starter.items > 0 then
        local starter_key: types.Idempotency? = nil
        if request.idempotency then
            starter_key = { namespace = "pim.pack.starter:" .. request.idempotency.namespace, key = request.idempotency.key }
        end
        local seeded, seed_err = product_commands.apply(catalog_id, {
            items = pack.data.starter.items,
            mode = "atomic",
            idempotency = starter_key,
            trace_context = request.trace_context,
        })
        if seed_err then return nil, seed_err end
        if seeded and not seeded.applied then
            return nil, failure.invalid("pack starter items could not be applied",
                { code = "pack_starter_invalid", pack = pack.id, outcomes = seeded.outcomes :: { types.JsonObject } })
        end
        if seeded and seeded.token then token = seeded.token end
    end

    return {
        pack = pack.id,
        version = pack.version,
        digest = pack.digest,
        generation = applied.generation,
        class = applied.class,
        changes = applied.changes,
        seq = applied.seq,
        as_of = applied.as_of,
        replayed = applied.replayed,
        token = token,
    }, nil
end

return M
