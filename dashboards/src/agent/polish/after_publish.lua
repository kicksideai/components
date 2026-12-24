-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Polish after a publication of an agent. The tools BuildDashboard and ChangeDashboardPage call it when they published a page.
-- It returns what the tool tells the agent about polish, or nil. A problem here never makes a publication fail.
local ctx = require("ctx")
local funcs = require("funcs")
local logger = require("logger")

local M = {}

function M.after_publish(page_id, revision)
    -- A polish run publishes its own versions with the same tool.
    if type(page_id) ~= "string" or type(revision) ~= "number" or ctx.get("dataflow_id") or ctx.get("dashboard_polish_page_id") then return nil end
    local ok, result, err = pcall(function()
        return funcs.new():call("kickside.dashboards.agent:start_page_polish", { page_id = page_id, revision = revision })
    end)
    if not ok or err then
        logger:warn("dashboards: polish could not start after a publication", { error = tostring(ok and err or result) })
        return nil
    end
    return type(result) == "table" and result or nil
end

return M
