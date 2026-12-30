-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local M = {}

function M.open()
    return contract.open("kickside.forms:service")
end

return M
