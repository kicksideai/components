-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The inventory client carries the calling actor and scope into the contract.
local contract = require("contract")
local security = require("security")
local M = {}
local CONTRACT = "kickside.pim.inventory:inventory"
type Map = { [string]: unknown }
type Client = { [string]: (Client, Map) -> (Map?, error?) }
M.Client = Client
function M.open(): (Client?, error?)
    local definition, err = contract.get(CONTRACT)
    if err then return nil, err end
    if not definition then return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "inventory contract unavailable", details = { code = "contract_unavailable" } }) end
    local client, oerr = definition:with_actor(security.actor()):with_scope(security.scope()):open()
    if oerr then return nil, oerr end
    if not client then return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "inventory contract open returns no client", details = { code = "contract_unavailable" } }) end
    return client :: Client, nil
end
return M
