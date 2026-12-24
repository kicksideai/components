-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The platform dispatches the worker; the host owns its opaque feed token.
local state_map = require("state_map")
local types = require("types")
local catalog_client = require("catalog_client")
local consts = require("consts")
local M = {}
type Body = { worker_config: { plugin: string }, token: string? }
type WorkerInput = { thread_id: string, projection: { body: Body }, range: { from_seq: integer, to_seq: integer } }
type Feed = { attachment_id: string, config: types.Config, bootstrap: boolean,
    changes: { { product_id: string, op: string } }, token: string, done: boolean }
type Catalog = { plugin_feed: (Catalog, { catalog_id: string, plugin: string, kind: string, token: string? }) -> (Feed?, error?) }
function M.run(input: WorkerInput): ({ body: Body, last_seq: integer }?, error?)
    local body = input.projection.body
    local client, cerr = catalog_client.open()
    if cerr or not client then return nil, cerr end
    local page, err = (client :: Catalog):plugin_feed({ catalog_id = input.thread_id,
        plugin = body.worker_config.plugin, kind = consts.PROJECTION, token = body.token })
    if err or not page then return nil, err end
    local feed = page :: Feed
    local result, merr = state_map.run({ catalog_id = input.thread_id, plugin = body.worker_config.plugin,
        attachment_id = feed.attachment_id, config = feed.config, bootstrap = feed.bootstrap, changes = feed.changes })
    if merr or not result then return nil, merr end
    if result.needs_continue then return { body = body, last_seq = input.range.from_seq - 1 }, nil end
    body.token = feed.token
    return { body = body, last_seq = feed.done and input.range.to_seq or input.range.from_seq - 1 }, nil
end
return M
