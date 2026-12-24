-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Whether the two models of a polish run exist on this host (the settings polisher_model and reviewer_model),
-- checked before a run starts, so that a host without them gets a clear refusal and not a run that fails
-- minutes later with AGENT_LOAD_FAILED.
--
-- Each value goes through llm.resolve_model, the call that the reviewer and the agent make at run time. A host's
-- resolver contract and the rule "a model name first, then a class, class:<name> for a class only" therefore
-- apply here as they do in the run. wippy/llm falls back to the registry when a resolver declines or errors, so
-- this check judges the final result of the lookup, as the run does. The resolved card must declare the capability that the model is used for:
-- generate for the polisher, and vision for the reviewer (it reads the page images; review_model.lua checks it too).
local registry = require("registry")
local logger = require("logger")
local store = require("store")
local security = require("security")
local json = require("json")
local llm = require("llm")

local M = {}

local POLISHER_ENTRY = "kickside.dashboards.agent:polisher"
local SETTINGS_ENTRY = "kickside.dashboards:agent_settings"
local NOTICE_STORE = "kickside.dashboards.agent:polish_notice_cache"
local NOTICE_SECONDS = 24 * 60 * 60
local DEFAULT_POLISHER = "class:smart"
local DEFAULT_REVIEWER = "smart"

local function get(id)
    local ok, entry = pcall(registry.get, id)
    return ok and type(entry) == "table" and entry or nil
end

local function text(value, default)
    if type(value) == "string" and value ~= "" then return value end
    return default
end

-- The current value of each setting, read from the entry that the requirement writes to.
function M.settings()
    local polisher = get(POLISHER_ENTRY)
    local settings = get(SETTINGS_ENTRY)
    return {
        polisher_model = text(polisher and type(polisher.data) == "table" and polisher.data.model, DEFAULT_POLISHER),
        reviewer_model = text(settings and type(settings.meta) == "table" and settings.meta.reviewer_model, DEFAULT_REVIEWER),
    }
end

local function declares(card, capability)
    local list = type(card) == "table" and card.capabilities or nil
    if type(list) ~= "table" then return false, false end
    for _, declared in ipairs(list) do
        if declared == capability then return true, true end
    end
    return false, true
end

-- What each setting needs of the card that its value resolves to.
local NEEDS = { polisher_model = "generate", reviewer_model = "vision" }

local function not_found(err)
    if err == nil then return true end
    if type(err) ~= "userdata" and type(err) ~= "table" then return false end
    local ok, kind = pcall(function() return err:kind() end)
    return ok and kind == errors.NOT_FOUND
end

-- Why `value` cannot serve `setting`, from the answer of llm.resolve_model: nil when it can, else "missing" (no
-- model or class of that name), "capability" (the card lacks what the setting needs) or "error" (the lookup failed).
function M.judge(setting, card, err)
    if type(card) ~= "table" then
        return not_found(err) and "missing" or "error"
    end
    local has, declared = declares(card, NEEDS[setting])
    -- A card without a capability list is read as a generate model: a card from a host resolver may omit the list, and
    -- the run still uses it. The reviewer stays strict and needs vision declared, because review_model.lua is strict.
    if not has and (declared or NEEDS[setting] == "vision") then return "capability" end
    return nil
end

-- The settings that cannot be used, in the order polisher_model, reviewer_model: a list of
-- { setting, value, reason, need }. `settings` is a snapshot from M.settings() (read now when nil), so that the caller
-- can use the same values for the notice key. `resolve` is llm.resolve_model unless a test passes another function.
-- An error of the lookup (not "not found") counts as unusable: the run would fail later the same way.
function M.unresolved(settings, resolve)
    resolve = resolve or llm.resolve_model
    settings = settings or M.settings()
    local out = {}
    for _, setting in ipairs({ "polisher_model", "reviewer_model" }) do
        local ok, card, err = pcall(resolve, settings[setting])
        if not ok then card, err = nil, card end
        local reason = M.judge(setting, card, err)
        if reason == "error" then
            logger:warn("dashboards: could not look up a model for polish", { setting = setting, error = tostring(err) })
        end
        if reason then
            out[#out + 1] = { setting = setting, value = settings[setting], reason = reason, need = NEEDS[setting] }
        end
    end
    return out
end

local function shown(value)
    value = tostring(value):gsub("%c", " ")
    if #value > 60 then value = value:sub(1, 60) end
    return value
end

local NEED_TEXT = { generate = "generate text", vision = "read images" }

-- The message of the refusal: each setting, its value and the change.
function M.message(unresolved)
    local parts, lookup_failed = {}, false
    for _, item in ipairs(unresolved) do
        local value = shown(item.value)
        if item.reason == "capability" then
            parts[#parts + 1] = ("%s is \"%s\" and the model it matches cannot %s"):format(
                item.setting, value, NEED_TEXT[item.need] or "do the work of polish")
        elseif item.reason == "error" then
            lookup_failed = true
            parts[#parts + 1] = ("%s is \"%s\" and the host could not look that model up"):format(item.setting, value)
        else
            parts[#parts + 1] = ("%s is \"%s\" and no model on this host matches it"):format(item.setting, value)
        end
    end
    local text = "Polish cannot start: " .. table.concat(parts, "; ")
        .. ". Bind the setting to the name of a model that exists on this host and can do that work, or to a class"
        .. " that exists on this host (write a class as class:<name>), then ask for polish again."
    if lookup_failed then text = text .. " If the lookup failed for another reason, the host log has the cause." end
    return text
end

-- One key for a viewer, a page and both setting values, as a JSON array so that no value can run into another.
local function notice_key(page_id, settings, viewer)
    return json.encode({ "unavailable", viewer, page_id, settings.polisher_model, settings.reviewer_model })
end

local function current_viewer()
    local actor = security.actor()
    return actor and actor:id() or ""
end

-- Marks the refusal for the calling user, this page and these settings as reported. True when it was reported before.
-- The write is conditional (only_if_absent), so two calls at once report it once. The mark lives in memory: a
-- restart of the host reports it once more.
-- has() and the conditional put() are newer store calls. On a runtime without them, the mark falls back to
-- get() and set(), which 0.0.8 already used. That fallback has no conditional write, so two calls at the same
-- moment can both report the refusal. A store error never escapes, and the store is always released.
function M.reported(page_id, settings)
    local got, cache, err = pcall(store.get, NOTICE_STORE)
    if not got or not cache then
        logger:warn("dashboards: the note about a missing polish model cannot be marked as told", { error = tostring(got and err or cache) })
        return false
    end
    local ok, seen = pcall(function()
        local key = notice_key(page_id, settings or M.settings(), current_viewer())
        local has_ok, present = pcall(function() return cache:has(key) end)
        if not has_ok then
            local get_ok, value = pcall(function() return cache:get(key) end)
            present = get_ok and value ~= nil
        end
        if present then return true end
        local put_ok, _, err = pcall(function()
            return cache:put(key, true, { only_if_absent = true, ttl = NOTICE_SECONDS })
        end)
        if put_ok and err == nil then return false end
        if put_ok then
            local kind_ok, kind = pcall(function() return err:kind() end)
            if kind_ok and kind == errors.ALREADY_EXISTS then return true end
        end
        -- The conditional put is missing or refused for another reason: write the mark plainly.
        pcall(function() cache:set(key, true, NOTICE_SECONDS) end)
        return false
    end)
    pcall(function() cache:release() end)
    return ok and seen == true
end

-- The function entry polish_notice: reported() for the calling user.
function M.mark(input)
    input = type(input) == "table" and input or {}
    return { seen = M.reported(input.page_id, type(input.settings) == "table" and input.settings or nil) }
end

return M
