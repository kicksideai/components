-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs the real core publish as the calling actor and scope, as a request would. The binding of the host then
-- decides the creation, and the hook for published pages runs after the commit.
local publish = require("publish")

local M = {}

-- input: { raw, opts }. Returns { result } or { err }.
function M.publish(input)
    local result, err = publish.publish(input.raw, input.opts)
    return { result = result, err = err }
end

return M
