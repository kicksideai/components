-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Fixed names and limits of the inventory plugin.
local M = {}

M.DB_CONFIG = "kickside.pim.inventory.persist:config"
M.PLUGIN = "kickside.pim.inventory.binding:plugin"
M.MANIFEST = "kickside.pim.inventory.binding:manifest"
M.ATTACHMENT = "kickside.pim.inventory.binding:attachment"
M.THREAD_CLASS = "pim_inventory_attachment"
M.SCOPE = "kickside.pim.inventory.binding:stock"
M.LINK_KIND = "inventory.location"
M.LINK_BINDING = "kickside.pim.inventory.binding:location_target"
M.PROJECTION = "kickside.pim.inventory.binding:stock_state"
M.PROJECTION_WORKER = "kickside.pim.inventory.binding:stock_worker"
M.CONTRACT = "kickside.pim.inventory:inventory"
M.THREADS_CONTRACT = "kickside.core:threads"
M.REORDER_POINT = "inventory.reorder_point"

-- Events the plugin publishes on its attachment thread; EVENT_SOURCE is the
-- external identity source every published event carries.
M.EVENT_SOURCE = "kickside.pim.inventory"
M.EVENTS = {
    stock_changed = "kickside.pim.inventory.events:stock.changed",
    stock_low = "kickside.pim.inventory.events:stock.low",
    reservation = {
        reserve = "kickside.pim.inventory.events:reservation.held",
        commit = "kickside.pim.inventory.events:reservation.committed",
        release = "kickside.pim.inventory.events:reservation.released",
        expire = "kickside.pim.inventory.events:reservation.expired",
    },
}

M.TABLES = {
    location = "kickside_pim_inventory_location",
    stock = "kickside_pim_inventory_stock",
    reservation = "kickside_pim_inventory_reservation",
    movement = "kickside_pim_inventory_movement",
    attachment = "kickside_pim_inventory_attachment",
}

M.STATES = { held = true, committed = true, released = true, expired = true }

M.LIMITS = {
    page = 200,
    key = 255,
    code = 64,
    title = 200,
    note = 500,
    qty = 1000000000,
    hold_min = 60,
    hold_default = 900,
    publish_page = 200,
    publish_pages = 20,
}

return M
