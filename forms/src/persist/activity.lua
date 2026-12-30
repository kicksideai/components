-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Anonymous counters intentionally have no session key, address or answers.
local M = {}

function M.increment(tx, id, revision, event)
    local _, err = tx:execute([[INSERT INTO kickside_forms_activity(form_id,revision,event,hits)
        VALUES($1,$2,$3,1) ON CONFLICT(form_id,revision,event)
        DO UPDATE SET hits=kickside_forms_activity.hits+1]], {id,revision,event})
    return err
end

function M.read(tx, id, revision)
    local rows, err = tx:query([[SELECT event,hits FROM kickside_forms_activity
        WHERE form_id=$1 AND revision=$2]],{id,revision})
    if err then return nil,err end
    local counts = {}
    for _,row in ipairs(rows) do counts[row.event]=row.hits end
    return counts
end

function M.allowed(definition, event)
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
