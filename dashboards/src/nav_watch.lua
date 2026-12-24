-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Registry commits cover create, rename, route/order changes, and removal.
-- The hint contains no page metadata. Each client refetches under its own rights.
local events = require("events")
local funcs = require("funcs")
local registry = require("registry")
local time = require("time")
local M = {}

local function same(a: any, b: any): boolean
    if type(a) ~= type(b) then return false end
    if type(a) ~= "table" then return a == b end
    for key, value in pairs(a) do
        if not same(value, b[key]) then return false end
    end
    for key in pairs(b) do
        if a[key] == nil then return false end
    end
    return true
end

function M.run(deps)
    local bus = deps and deps.events or events
    local calls = deps and deps.funcs or funcs
    local entries = deps and deps.registry or registry
    local clock = deps and deps.time or time
    local proc = deps and deps.process or process
    local select_channel = deps and deps.channel or channel
    local subscription, err = bus.subscribe("registry", "registry.commit")
    if err or not subscription then error("nav registry subscription failed: " .. tostring(err), 0) end
    local changes = subscription:channel()
    local lifecycle = proc.events()
    local function pages()
        local found, find_err = entries.find({ [".kind"] = "registry.entry", ["meta.type"] = "view.page" })
        if find_err then
            subscription:close()
            error("nav page scan failed: " .. tostring(find_err), 0)
        end
        local result = {}
        for _, entry in ipairs(found) do
            local meta = entry.meta or {}
            if meta.type == "view.page" and (meta.managed_by == "kickside.dashboards"
                or entry.id:sub(1, #"kickside.dashboards.pages:") == "kickside.dashboards.pages:") then
                result[entry.id] = entry
            end
        end
        return result
    end
    local function notify()
        local ok, notify_err = calls.call("kickside.dashboards:nav_changed")
        if notify_err or not ok then
            subscription:close()
            error("nav.changed broadcast failed: " .. tostring(notify_err), 0)
        end
    end
    -- Reconcile commits missed during a restart, after subscribing to later ones.
    local previous = pages()
    notify()
    local pending
    while true do
        local cases = { changes:case_receive(), lifecycle:case_receive() }
        if pending then cases[#cases + 1] = pending:case_receive() end
        local selected = select_channel.select(cases)
        if not selected.ok then break end
        if selected.channel == lifecycle then
            if selected.value.kind == proc.event.CANCEL then break end
        elseif selected.channel == changes then
            -- Keep the previous inventory so deletions are visible after the commit.
            local current = pages()
            if not same(previous, current) and not pending then pending = clock.after("100ms") end
            previous = current
        elseif selected.channel == pending then
            pending = nil
            notify()
        end
    end
    subscription:close()
end

return M
