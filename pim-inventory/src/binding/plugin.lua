-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The kickside.pim:plugin description of the inventory plugin: its attachment,
-- configuration, schema template, stock scope, location link kind, state
-- projection, tools and the placements the product pages mount.
local consts = require("consts")

local M = {}

local SCHEMA_TEMPLATE = { aspects = { { namespace = "inventory", attributes = {
    { code = "ships_from", type = "kickside.pim.types:link", index = "key", config = { target = consts.LINK_KIND } },
    { code = "reorder_point", type = "kickside.pim.types:integer", index = "number" },
} } } }

local TOOLS = {
    { id = "kickside.pim.inventory.traits:list_locations", access = "read" },
    { id = "kickside.pim.inventory.traits:get_stock", access = "read" },
    { id = "kickside.pim.inventory.traits:get_reservation", access = "read" },
    { id = "kickside.pim.inventory.traits:list_reservations", access = "read" },
    { id = "kickside.pim.inventory.traits:receive", access = "write" },
    { id = "kickside.pim.inventory.traits:adjust", access = "write" },
    { id = "kickside.pim.inventory.traits:reserve", access = "write" },
    { id = "kickside.pim.inventory.traits:commit", access = "write" },
    { id = "kickside.pim.inventory.traits:release", access = "write" },
}

local PLACEMENTS = {
    { slot = "panel", tag = "kickside-pim-inventory-panel", title = "Inventory", access = "read", target = "product", order = 50 },
    { slot = "column", tag = "kickside-pim-inventory-cell", title = "Available", access = "read", order = 50, aspects = { "inventory" } },
    { slot = "action", tag = "kickside-pim-inventory-locations", title = "Locations", access = "admin", target = "catalog", order = 50 },
    { slot = "link", tag = "kickside-pim-inventory-location-picker", title = "Inventory location", access = "read", target = "picker", kind = consts.LINK_KIND },
    { slot = "link", tag = "kickside-pim-inventory-location-detail", title = "Inventory location", access = "read", target = "detail", kind = consts.LINK_KIND },
}

function M.describe(): (unknown, error?)
    return {
        interface_version = 1,
        title = "Inventory",
        description = "Locations, stock and checkout reservations for the catalog's products.",
        icon = "tabler:building-warehouse",
        category = "Operations",
        manifest = consts.MANIFEST,
        attachment = consts.ATTACHMENT,
        settings = "kickside.pim.inventory",
        config_schema = {
            type = "object",
            required = { "hold_seconds" },
            properties = { hold_seconds = { type = "integer", minimum = consts.LIMITS.hold_min, maximum = 2592000 } },
            additionalProperties = false,
        },
        schema = { template = SCHEMA_TEMPLATE },
        scopes = { { id = consts.SCOPE, title = "Inventory stock", access = "read", filters = {
            location = { type = "text", ops = { "eq", "in" } },
            available = { type = "integer", ops = { "gt", "gte", "eq", "lt", "lte" } },
            on_hand = { type = "integer", ops = { "gt", "gte", "eq", "lt", "lte" } },
            reserved = { type = "integer", ops = { "gt", "gte", "eq", "lt", "lte" } },
        } } },
        link_kinds = { { kind = consts.LINK_KIND, title = "Inventory location", binding = consts.LINK_BINDING } },
        projections = { { kind = consts.PROJECTION, input = "state", revision = 1, worker = consts.PROJECTION_WORKER } },
        tools = TOOLS,
        placements = PLACEMENTS,
    }, nil
end

-- The configuration schema bounds hold_seconds; no further rule applies.
function M.validate_config(): ({}?, error?)
    return {}, nil
end

return M
