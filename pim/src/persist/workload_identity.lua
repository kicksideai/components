-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local db = require("db")
local legacy = require("legacy_workload")
local persist_types = require("persist_types")
local types = require("types")
local values = require("values")

-- Immutable catalog events may first reach their projection after the upgrade.
local function encode(tx: persist_types.Executor, prior: types.JsonObject): (string?, error?)
    if prior.credential_id == nil then return values.canonical(prior), nil end
    local id, err = db.db_id()
    if err then return nil, err end
    local ok, restored = pcall(function() return legacy.page(tx, id)(prior) end)
    if not ok then
        local cause: unknown = restored
        if type(cause) == "userdata" then
            return nil, errors.wrap(cause :: error, "failed to restore catalog event workload authority")
        end
        return nil, errors.wrap(tostring(cause), "failed to restore catalog event workload authority")
    end
    return values.canonical(restored), nil
end

return { encode = encode }
