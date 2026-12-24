-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Plugin tools delegate activation and access to the inventory contract.
local ctx = require("ctx")
local client = require("client")
local M = {}
type Map = { [string]: unknown }
local function run(method: string, args: Map): (Map?, error?)
    local input: Map = {}
    for key, value in pairs(args) do input[key] = value end
    if input.catalog_id == nil then input.catalog_id = ctx.get("catalog_id") end
    local service, err = client.open()
    if err then return nil, err end
    local opened = service :: client.Client
    local invoke = opened[method] :: (client.Client, Map) -> (Map?, error?)
    local out, cerr = invoke(opened, input)
    if cerr then return nil, cerr end
    local result = out :: Map
    result.success = true
    return result, nil
end
function M.list_locations(args: Map): (Map?, error?) return run("list_locations", args) end
function M.get_stock(args: Map): (Map?, error?) return run("get_stock", args) end
function M.get_reservation(args: Map): (Map?, error?) return run("get_reservation", args) end
function M.list_reservations(args: Map): (Map?, error?) return run("list_reservations", args) end
function M.receive(args: Map): (Map?, error?) return run("receive", args) end
function M.adjust(args: Map): (Map?, error?) return run("adjust", args) end
function M.reserve(args: Map): (Map?, error?) return run("reserve", args) end
function M.commit(args: Map): (Map?, error?) return run("commit", args) end
function M.release(args: Map): (Map?, error?) return run("release", args) end
return M
