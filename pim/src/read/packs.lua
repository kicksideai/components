-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Caller-visible catalog pack and UI app discovery.
local packs = require("packs")
local plugins = require("plugins")
local types = require("types")
local ui_apps = require("ui_apps")

local M = {}

function M.list(): (types.ListPacksResult?, error?)
    local seams, serr = plugins.seams()
    if serr or not seams then return nil, serr end
    local pack_list, perr = packs.list(seams, true)
    if perr or not pack_list then return nil, perr end
    local app_list, aerr = ui_apps.list(seams)
    if aerr or not app_list then return nil, aerr end
    return { packs = pack_list, ui_apps = app_list }, nil
end

return M
