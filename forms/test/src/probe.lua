-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Entries of the harness that observe or clock the module from the outside.
local events = require("events")
local registry = require("registry")
local removal = require("removal")
local M = {}

-- find reads one kind of declaration under the caller's own scope.
function M.find(wanted)
    local entries, err = registry.find({["meta.type"] = wanted.type})
    if err then return nil, err end
    local found = {}
    for _, entry in ipairs(entries) do found[entry.id] = true end
    return found
end

-- observe is a retention owner. Core tells it about every committed change it acts on.
function M.observe(input)
    local change = input.change
    local locator = change and change.kind == "owner_eligibility_changed" and change.owner_locator
    assert(events.send("forms-test", "retention", "core", locator and locator.id or "pass"))
    return {success = true, deleted = 0}
end

function M.retire(input)
    return removal.retire(input.now, input.change)
end

function M.delete(input)
    local err = removal.delete(input.id, input.now)
    return {done = err == nil, error = err}
end

return M
