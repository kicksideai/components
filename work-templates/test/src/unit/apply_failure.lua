-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local board = require("board")

local function instantiate(req)
    local catalog = require("catalog")
    if req.late then return board.late_apply(function() return catalog.instantiate(req.value, "request") end) end
    local function run()
        return board.fail_apply(function() return catalog.instantiate(req.value, "request") end, req.after_commit)
    end
    if not req.check_retention_wake then return run() end
    local notifier = require("notifier")
    local notify = notifier.notify
    local woke = false
    notifier.notify = function(change)
        woke = change.kind == "owner_eligibility_changed"
        return notify(change)
    end
    local ok, result, err = pcall(run)
    notifier.notify = notify
    assert(ok, result)
    return { woke = woke, code = err and (err:details() or {}).code }, nil
end

local function write(req)
    local action = require("action")
    return board.fail_apply(function() return action.write(req.value) end)
end

return { instantiate = instantiate, write = write }
