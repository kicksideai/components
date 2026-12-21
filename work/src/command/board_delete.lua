-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local envelope = require("envelope")
local component_types = require("component_types")
local writer = require("writer")
local M = {}
-- Component's custody cascade deletes the owned stage launcher before the board.
function M.delete(board_id: string): (unknown, error?)
    local denied = writer.require_access(board_id, component.ACCESS.DELETE)
    if denied then return nil, denied end
    local service, serr = component.get_service()
    if serr or not service then return nil, serr :: error? end
    local result, derr = service:delete({ component_id = board_id })
    if derr then return nil, derr :: error end
    local failure = envelope.error_of(result :: component_types.ServiceEnvelope, "delete")
    if failure then return nil, failure end
    return result, nil
end
return M
