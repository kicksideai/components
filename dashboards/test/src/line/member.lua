-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local summary = require("summary")
local security = require("security")
local json = require("json")
local check = require("check")

local function run(args)
    local row = { written_at = "1970-01-01T00:00:00", line = "Old." }
    local reads, writes, calls = 0, 0, 0
    local facts
    local function member() return security.actor():id() == "summary-member" end
    local result = summary.write(args, {
        snapshot = function()
            if member() then return { version = "start", written_at = row.written_at } end
        end,
        tiles = function()
            return { a = { data = { main = "sales" } }, b = { data = { main = "cost" } } }
        end,
        read = function(page, point)
            if not member() or page ~= "budget" then return 403 end
            reads = reads + 1
            return 200, { state = "ready", data = { value = point == "sales" and 42 or 25 } }
        end,
        agent = function(input)
            calls = calls + 1
            facts = json.decode(input).data
            return "Sales reached " .. facts[1].value .. " and costs reached " .. facts[2].value .. ".", 18
        end,
        replace = function(target, snapshot, replacement)
            if not member() or target.target ~= "test:line" or snapshot.version ~= "start" then return false end
            writes = writes + 1
            row = replacement
            return true
        end,
    })
    return { result = result, row = row, reads = reads, writes = writes, calls = calls,
        rule = facts and check.rule(row.line, facts) }
end

return { run = run }
