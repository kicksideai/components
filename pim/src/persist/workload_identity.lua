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
    local restore = legacy.checked_page(tx, id)
    local restored, restore_err = restore(prior)
    if restore_err then
        return nil, errors.wrap(restore_err, "failed to restore catalog event workload authority")
    end
    return values.canonical(restored), nil
end

return { encode = encode }
