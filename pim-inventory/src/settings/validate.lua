-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}
function M.hold_seconds(input: { value: unknown }): (boolean?, error?)
    local n = input.value
    if type(n) ~= "number" or n ~= math.floor(n) or n < 60 or n > 2592000 then
        return nil, errors.new({ kind = errors.INVALID, message = "hold_seconds must be an integer between 60 and 2592000", details = { code = "hold_seconds_range" } })
    end
    return true, nil
end
return M
