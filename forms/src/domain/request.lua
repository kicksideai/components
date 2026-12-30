-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A routing key, never proof of completion or authorization.
local canonical_json = require("canonical_json")
local M = {}

function M.reference(actor: unknown, id: unknown, revision: unknown, request: unknown): (string?, error?)
    local digest, err = canonical_json.hash({actor, id, revision, request})
    if err or not digest then return nil, err end
    return "form-" .. digest
end

return M
