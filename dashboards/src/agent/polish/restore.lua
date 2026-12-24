-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Publish a stored polish snapshot against the revision supplied by the caller.
local json = require("json")
local access = require("access")
local read_page = require("read_page")
local page_store = require("page_store")
local publish = require("publish")
local spec_lib = require("spec")

local function conflict(revision, author)
    return { result = read_page.failure("revision_conflict",
        "Read the current page, show the user the newer revision, and ask before restoring over it. If they agree, retry with that base_revision.",
        { current_revision = revision, current_publisher = author }) }
end

local function run(request)
    local page_id = type(request) == "table" and type(request.page_id) == "string" and request.page_id or nil
    if not access.can("edit", page_id) then
        if access.hides() then
            return { denied = true, result = read_page.failure("not_found", "Unknown page") }
        end
        return { denied = true }
    end
    if type(request) ~= "table" or type(request.page_id) ~= "string" or type(request.spec) ~= "table"
        or type(request.base_revision) ~= "number" then
        return { result = read_page.failure("invalid_polish", "Give a page_id, a stored spec and a base_revision.") }
    end
    if not read_page.can_view(request.page_id) then
        local code, message = "denied", "You may not view this page."
        if access.hides() then code, message = "not_found", "Unknown page" end
        return { denied = true, result = read_page.failure(code, message) }
    end
    local stored, err = page_store.get(request.page_id)
    if not stored then return { result = read_page.failure(err.code, err.message) } end
    if stored.revision ~= request.base_revision then
        return conflict(stored.revision, stored.author)
    end
    local spec = spec_lib.without_stale_design_check(read_page.copy(request.spec))
    spec.publish, spec.base_revision = true, request.base_revision
    local result, perr = publish.publish(json.encode(spec), { dataflow_id = request.dataflow_id })
    if not result then
        if perr.code == "revision_conflict" then
            local current = page_store.get(request.page_id)
            if current then return conflict(current.revision, current.author) end
            return conflict(perr.current_revision)
        end
        return { result = read_page.failure(perr.code, "The stored page was refused.") }
    end
    if result.state == "applying" then
        return { result = read_page.failure("applying", "The restore is still applying. Read the page again.") }
    end
    return { result = { ok = true, id = result.id, revision = result.revision, replaced_revision = stored.revision } }
end

return { run = run }
