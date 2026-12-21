-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function resolve(input)
    if input.agent_id == "dispatch-agent" then return {id = input.agent_id, name = "Dispatch desk"} end
    if input.agent_id == "broken-agent" then
        return nil, errors.new({kind = errors.UNAVAILABLE, message = "The agent directory is unavailable"})
    end
    return nil, errors.new({kind = errors.NOT_FOUND, message = "No such agent"})
end

return {resolve = resolve}
