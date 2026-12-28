-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local consts = require("consts")
local failure = require("failure")
local trim = require("trim_text").trim
local types = require("types")
local ui_apps = require("ui_apps")
local writer = require("writer")

local M = {}

local MAX_TITLE = 255
local MAX_DESCRIPTION = 1024
local MAX_ICON = 128

function M.validate_app(id: string): error?
    return ui_apps.validate(id)
end

function M.update(id: string, request: types.UpdateRequest): (types.UpdateResult?, error?)
    local rows, err = component.query({ component_ids = { id }, impl_ids = { consts.CATALOG_IMPL },
        access_mask = component.ACCESS.ADMIN, include = { meta = true }, limit = 1 })
    if err then return nil, failure.coded(err, "catalog_access_denied") end
    local row = rows and rows[1] :: types.ComponentRow?
    if not row then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "catalog access denied",
            details = { code = "catalog_access_denied" } })
    end

    local meta = row.meta or {}
    local fields: { [string]: unknown } = {}
    local delete_keys: { string } = {}

    local current_title = trim(meta.title)
    local effective_title = current_title ~= "" and current_title or "Catalog"
    if request.title ~= nil then
        local title = trim(request.title)
        if title == "" then
            return nil, failure.invalid("catalog title must be nonblank", { code = "catalog_title_blank" })
        end
        if #title > MAX_TITLE then
            return nil, failure.invalid("catalog title exceeds 255 bytes", { code = "catalog_title_too_long" })
        end
        fields.title = title
        effective_title = title
    end

    local current_description = trim(meta.description)
    local effective_description: string? = current_description ~= "" and current_description or nil
    if request.description ~= nil then
        local description = trim(request.description)
        if #description > MAX_DESCRIPTION then
            return nil, failure.invalid("catalog description exceeds 1024 bytes", { code = "catalog_description_too_long" })
        end
        if description == "" then
            delete_keys[#delete_keys + 1] = "description"
            effective_description = nil
        else
            fields.description = description
            effective_description = description
        end
    end

    local current_icon = trim(meta.icon)
    local effective_icon: string? = current_icon ~= "" and current_icon or nil
    if request.icon ~= nil then
        local icon = trim(request.icon)
        if #icon > MAX_ICON then
            return nil, failure.invalid("catalog icon exceeds 128 bytes", { code = "catalog_icon_too_long" })
        end
        if icon == "" then
            delete_keys[#delete_keys + 1] = "icon"
            effective_icon = nil
        else
            fields.icon = icon
            effective_icon = icon
        end
    end

    local effective_ui_app: string? = type(meta.pim_ui_app) == "string" and meta.pim_ui_app or nil
    if request.ui_app ~= nil then
        if request.ui_app == "" then
            delete_keys[#delete_keys + 1] = "pim_ui_app"
            effective_ui_app = nil
        else
            local validation_err = ui_apps.validate(request.ui_app)
            if validation_err then return nil, validation_err end
            fields.pim_ui_app = request.ui_app
            effective_ui_app = request.ui_app
        end
    end

    local reconcile_err = writer.reconcile_plugins(id)
    if reconcile_err then return nil, reconcile_err end

    if next(fields) ~= nil or #delete_keys > 0 then
        local _, set_err = component.set_meta(id, fields, {
            trusted_runtime = true,
            delete_keys = #delete_keys > 0 and delete_keys or nil,
        })
        if set_err then return nil, failure.coded(set_err, "catalog_meta_write_failed") end
    end

    return {
        catalog_id = id,
        title = effective_title,
        description = effective_description,
        icon = effective_icon,
        ui_app = effective_ui_app,
    }, nil
end

return M
