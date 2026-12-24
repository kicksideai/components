-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local access = require("access")
local provider = require("provider")
local time = require("time")

local function run()
    local pages, rows = {}, {}
    for i = 1, 20 do
        local id = "sales_" .. i
        pages[i] = { id = "kickside.dashboards.pages:" .. id, meta = {
            type = "view.page", managed_by = "kickside.dashboards", title = id, route = "/sales-" .. i,
        } }
        rows[i] = { component_id = access.component_id(id, "creation") }
    end
    local queries, exists = 0, 0
    local nav = provider.new({
        get = function() return { meta = { base = "/dashboards" } } end,
        find = function() return pages end,
    }, {
        actor_id = function() return "viewer" end,
        snapshot = function(id) return { page_id = id, creation_id = "creation", created_by = "viewer" } end,
        query = function()
            queries = queries + 1
            time.sleep("50ms")
            return rows
        end,
        exists = function()
            exists = exists + 1
            time.sleep("50ms")
            return true
        end,
    })
    local start = time.now():unix_nano()
    local result, err = nav.list({})
    if err then return nil, err end
    return { count = #result.items, queries = queries, exists = exists, ms = (time.now():unix_nano() - start) / 1e6 }
end

return { run = run }
