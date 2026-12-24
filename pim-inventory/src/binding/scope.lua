-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The kickside.pim:scope binding over the stock rows: products holding stock
-- that meets every requested filter.
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

function M.match(request: types.ScopeMatchRequest): (types.ScopeMatchResult?, error?)
    return store.read(function(db: persist_types.Executor): (types.ScopeMatchResult?, error?)
        return store.match(db, request)
    end)
end

return M
