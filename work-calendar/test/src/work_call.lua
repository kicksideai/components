-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")

type Map = { [string]: unknown }

local function run(input: { op: string, board_id: string?, request: Map }): (unknown, error?)
    input.request.board_id = input.board_id
    local definition, err = contract.get("kickside.work:board")
    if err or not definition then return nil, err end
    local client, open_err = definition:open()
    if open_err or not client then return nil, open_err end
    return client[input.op](client, input.request)
end

return { run = run }
