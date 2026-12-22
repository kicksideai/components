-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local database = require("database")
local defaults = require("defaults")
local limits = require("limits")
local security = require("security")
local time = require("time")
local owner = require("owner")
local publication = require("publication")
local types = require("types")

local PUBLICATION_PAGE = 100

local function run(_input: unknown): types.Result
    if not security.can("threads.prune_boundary.read", "work.board") then
        return { success = false, error = errors.new({ kind = errors.PERMISSION_DENIED,
            message = "Work board prune boundary read denied", details = { code = "prune_boundary_denied" } }) }
    end
    local policy, err = defaults.read()
    if not policy then return { success = false, error = err } end
    local settings, settings_err = limits.read()
    if not settings then return { success = false, error = settings_err } end
    local base = { policy = policy, retention_batch = settings.retention_batch, cleanup_batch = settings.cleanup_batch }
    local result, db_err = database.with_db(function(db)
        return owner.sweep(db, base, time.now()), nil
    end)
    if not result or not result.success then return result or { success = false, error = db_err } end
    local unpublished, publish_err = publication.run(PUBLICATION_PAGE)
    if publish_err then return { success = false, error = publish_err, deleted = result.deleted } end
    result.needs_continue = result.needs_continue or unpublished
    return result
end

return { run = run }
