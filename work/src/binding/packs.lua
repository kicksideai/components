-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local requests = require("requests")
local catalog = require("catalog")
local planner = require("planner")
local packs = require("packs")
local ui_apps = require("ui_apps")
local read = require("read")
local types = require("types")
local M = {}
function M.list_packs(input: unknown): (types.PackDiscovery?, error?)
    local err = requests.parse("list_packs", input)
    if err then return nil, err end
    local listed, lerr = catalog.list()
    if lerr or not listed then return nil, lerr end
    local apps, aerr = ui_apps.list({})
    if aerr or not apps then return nil, aerr end
    return { packs = listed, ui_apps = apps }, nil
end
function M.pack_plan(input: unknown): (types.PackPlan?, error?)
    local err = requests.parse("pack_plan", input)
    if err then return nil, err end
    local execution, perr = planner.plan(input :: types.PackRequest)
    if perr or not execution then return nil, perr end
    return execution.plan, nil
end
function M.pack_apply(input: unknown): (types.PackResult?, error?)
    local err = requests.parse("pack_apply", input)
    if err then return nil, err end
    local result, apply_err = packs.apply(input :: types.PackRequest)
    return result, apply_err
end
function M.fleet(input: unknown): (types.PackFleet?, error?)
    local err = requests.parse("list", input, "kickside.work:packs")
    if err then return nil, err end
    return read.fleet(input :: { pack: string?, limit: integer?, after: integer? })
end
return M
