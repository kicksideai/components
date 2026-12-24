-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The inventory endpoints: POST commands take the JSON body, GET reads take
-- the query string.
local access = require("access")

local M = {}

function M.upsert_location() access.command("upsert_location") end
function M.receive() access.command("receive") end
function M.adjust() access.command("adjust") end
function M.reserve() access.command("reserve") end
function M.commit() access.command("commit") end
function M.release() access.command("release") end
function M.sweep() access.command("sweep") end
function M.list_locations() access.read("list_locations", { bool = { "active" }, text = { "after" }, int = { "limit" } }) end
function M.get_stock() access.read("get_stock", { list = { "products" }, object = { "after" }, int = { "limit" }, product = true, location = true }) end
function M.get_reservation() access.read("get_reservation", { path = { "reservation_id" }, text = { "key" } }) end
function M.list_reservations() access.read("list_reservations", { text = { "state", "after" }, int = { "limit" }, product = true }) end

return M
