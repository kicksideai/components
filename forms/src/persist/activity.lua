-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Anonymous counters intentionally have no session key, address or answers.
local database = require("database")
local types = require("types")
local M = {}

function M.increment(tx: database.Tx, id: string, revision: integer, event: string): error?
    local _, err = database.write(tx, [[INSERT INTO kickside_forms_activity(form_id,revision,event,hits)
        VALUES($1,$2,$3,1) ON CONFLICT(form_id,revision,event)
        DO UPDATE SET hits=kickside_forms_activity.hits+1]], {id, revision, event})
    return err
end

function M.read(tx: database.Tx, id: string, revision: integer): ({[string]: integer}?, error?)
    local rows, err = database.rows(tx, "SELECT event,hits FROM kickside_forms_activity WHERE form_id=$1 AND revision=$2", {id, revision})
    if err or not rows then return nil, err end
    local counts: {[string]: integer} = {}
    for _, row in ipairs(rows) do counts[row.event :: string] = row.hits :: integer end
    return counts
end

function M.allowed(definition: types.Definition, event: string): boolean
    if not definition.insights or definition.audience~="open" then return false end
    if event=="start" or event=="view" then return true end
    if definition.layout=="steps" then
        for _,section in ipairs(definition.sections) do
            if event=="step."..section.id then return true end
        end
    end
    return false
end
return M
