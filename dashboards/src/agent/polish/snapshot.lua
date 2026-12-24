-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local identity = require("identity")
local spec = require("spec")
local read_page = require("read_page")
local page_store = require("page_store")

local function run(request)
    if type(request) ~= "table" or not spec.is_page_id(request.page_id) then
        return { result = read_page.failure("invalid_polish", "Give a valid page_id.") }
    end
    if not read_page.can_view(request.page_id) then
        return { denied = true, result = read_page.failure("denied", "You may not view this page.") }
    end
    local right, right_err = identity.run("kickside.dashboards.agent:design_right_run", { page_id = request.page_id })
    if not right then return { result = read_page.failure(right_err.code, right_err.message) } end
    local page, err = page_store.get(request.page_id)
    if not page then return { result = read_page.failure(err.code, err.message) } end
    return { result = { ok = true, page = { title = page.title, revision = page.revision, creation_id = page.creation_id, spec = page.spec, published_at = page.published_at } } }
end

return { run = run }
