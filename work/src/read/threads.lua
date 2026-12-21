-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local consts = require("consts")
local contract = require("contract")
local security = require("security")
local types = require("types")

local THREADS = "kickside.core:threads"

local M = {}

function M.open(): (types.ThreadClient?, error?)
    local def, err = contract.get(THREADS)
    if err then return nil, errors.wrap(err, "threads contract unavailable") end
    if not def then return nil, errors.new({ details = { code = "contract_unavailable" }, kind = errors.UNAVAILABLE, message = "threads contract unavailable" }) end
    local client, oerr = def:with_actor(security.actor()):with_scope(security.scope()):open()
    if oerr then return nil, errors.wrap(oerr, "threads open failed") end
    if type(client) ~= "table" and type(client) ~= "userdata" then
        return nil, errors.new({ details = { code = "contract_unavailable" }, kind = errors.UNAVAILABLE, message = "threads open returned no client" })
    end
    return client :: types.ThreadClient, nil
end

function M.prune_boundary(board_id: string): (integer?, error?)
    local client, err = M.open()
    if err or not client then return nil, err end
    local boundary, read_err = client:prune_boundary({ thread_id = board_id })
    return boundary and boundary.max_pruned_seq, read_err
end

function M.observe(board_id: string, kind: string, projection_key: string?): (string?, error?)
    local client, err = M.open()
    if not client then return nil, err end
    local observed, observe_err = client:observe_projection({ thread_id = board_id, kind = kind, projection_key = projection_key })
    return observed and observed.token, observe_err
end

function M.await(board_id: string, token: string, deadline: string, kind: string?, projection_key: string?): (boolean?, error?)
    local client, err = M.open()
    if not client then return nil, err end
    local result, await_err = client:await_projection({ thread_id = board_id, token = token, deadline = deadline,
        kind = kind, projection_key = projection_key })
    return result and result.covered, await_err
end

function M.pending(): error
    return errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "projection has not covered the write",
        details = { code = "projection_pending" } })
end

function M.cover(board_id: string, token: string, deadline: string, kind: string?, projection_key: string?): error?
    local covered, err = M.await(board_id, token, deadline, kind or consts.PROJECTION_KIND, projection_key)
    if kind and err and (err:details() or {}).reason == "cursor_inactive" then err = nil end
    if covered or err then return err end
    return M.pending()
end

return M
