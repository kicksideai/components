-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The summary of a change that needs an approval, as the server wrote it. A round names only the key, so a model cannot change
-- the words that the person approves. Only change_page_run opens the store (polish_consent_policy).
local store = require("store")
local security = require("security")
local logger = require("logger")

local M = {}
local STORE = "kickside.dashboards.agent:polish_consent_cache"

local function open()
    local ok, cache, err = pcall(store.get, STORE)
    if ok and cache then return cache end
    logger:warn("dashboards: the approvals of polish cannot be stored or read", { error = tostring(ok and err or cache) })
end

local function name(run, round, key)
    local actor = security.actor()
    if not actor or type(run) ~= "string" or type(round) ~= "number" or type(key) ~= "string" then return nil end
    return table.concat({ actor:id(), run, tostring(round), key }, ":")
end

function M.remember(run, round, refusal)
    local id = name(run, round, refusal.consent_key)
    local cache = id and open()
    if not cache then return end
    local _, err = cache:set(id, refusal.consent_summary, 3600)
    if err then logger:warn("dashboards: an approval of polish could not be stored", { error = tostring(err) }) end
    cache:release()
end

function M.summary(run, round, key)
    local id = name(run, round, key)
    local cache = id and open()
    if not cache then return nil end
    local summary = cache:get(id)
    cache:release()
    return summary
end

return M
