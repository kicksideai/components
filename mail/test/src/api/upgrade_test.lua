-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local registry = require("registry")
local security = require("security")
local test = require("test")
local fixtures = require("fixtures")
local library_fixtures = require("library_fixtures")

local AUTHOR = "mail-legacy-upgrade-author"
local KIND, NAME = "part", "legacy-library-history"
local PATH, SHARING = "/library/" .. KIND .. "/" .. NAME, "/library-sharing"
local LEGACY = {subject_type = "group", subject_id = "app.mail_api:legacy_library"}
local ACTOR = "system:kickside.mail.library_sharing"

local function data(who, method, path, payload, expected)
    local status, body, raw = fixtures.request(who, method, path, payload)
    test.eq(expected or 200, status, raw)
    test.is_true(body.success, raw)
    return body.data
end

local function access(id)
    local definition = assert(contract.get("kickside.component:component_service"))
    local owner = assert(security.new_actor("system:lifecycle"))
    local service = assert(assert(definition:with_actor(owner)):open())
    local result = assert(service:list_access({component_id = id}))
    assert(result.success, result.error)
    local grants = {}
    for _, grant in ipairs(result.access) do
        grants[grant.subject_type .. "/" .. grant.subject_id] = grant.access_mask
    end
    return grants
end

local function upgrade_case(name, run)
    return test.run_cases(function()
        test.describe("Mail library upgrade", function() test.it(name, run) end)
    end)
end

local released = upgrade_case("creates an input-event history with the released Mail binding and editor grant", function()
    local binding = assert(registry.get("kickside.mail.binding:library"))
    test.eq("kickside.mail.events:resource.created", binding.meta.events.input[1].type)
    test.eq(0, #binding.meta.events.output)
    test.not_nil(assert(registry.get("kickside.mail:library_editor_grant")))
    local legacy = fixtures.session("legacy_library", AUTHOR)
    local id = library_fixtures.library_component_id()
    library_fixtures.await(function() return fixtures.request(legacy, "GET", "/library") == 200 end,
        "The released library is unavailable to its provisioned editors")
    local grants = access(id)
    test.eq(3, grants["group/" .. LEGACY.subject_id])
    test.is_nil(grants["user/" .. ACTOR])

    local item = {kind = KIND, name = NAME, title = "Legacy Mail part", description = "",
        html = "Existing content", text = "Existing content",
        schema = {type = "object", properties = {}}, samples = {}}
    item.preview_id = assert(data(legacy, "POST", "/library/preview", {message = "notice", create = item}).preview_id)
    local saved = data(legacy, "POST", "/library", item, 201)
    test.eq(1, saved.seq)
    library_fixtures.await_live(saved.seq)
end)

local upgraded = upgrade_case("converges the same library, reads released history and lets legacy editors save", function()
    local legacy = fixtures.session("legacy_library")
    local admin = fixtures.session("library_sharing_admin")
    local id = library_fixtures.library_component_id()
    library_fixtures.await(function() return fixtures.request(admin, "GET", SHARING) == 200 end,
        "The converged Mail library is unavailable to the sharing policy")
    test.eq(id, data(admin, "GET", SHARING).component_id)
    test.eq(8, access(id)["user/" .. ACTOR])
    local revision = data(legacy, "GET", PATH .. "/history?seq=1")
    test.eq("Existing content", revision.content.html)
    test.eq(AUTHOR, revision.author)

    local item = revision.content
    item.html, item.expected_revision = "Retained edit access", revision.version
    item.preview_id = assert(data(legacy, "POST", "/library/preview", {message = "notice", resources = {item}}).preview_id)
    local saved = data(legacy, "PUT", PATH, item)
    test.eq("Retained edit access", saved.html)
    library_fixtures.await_live(saved.seq)

    local member = fixtures.session("library_capability_only")
    local subject = {subject_type = "user", subject_id = member.id}
    test.is_true(data(admin, "PUT", SHARING, {subject = subject, access_mask = 1}).changes_made)
    test.eq(saved.seq, data(member, "GET", PATH).seq)
    test.is_true(data(admin, "DELETE", SHARING, {subject = LEGACY}).changes_made)
    test.eq(403, (fixtures.request(legacy, "GET", PATH)))
end)

local reconverged = upgrade_case("keeps the legacy editor grant revoked across another converge", function()
    local admin, legacy = fixtures.session("library_sharing_admin"), fixtures.session("legacy_library")
    local id = library_fixtures.library_component_id()
    library_fixtures.await(function() return fixtures.request(admin, "GET", SHARING) == 200 end,
        "The reconverged Mail library is unavailable to the sharing policy")
    test.eq(id, data(admin, "GET", SHARING).component_id)
    test.is_nil(access(id)["group/" .. LEGACY.subject_id])
    test.eq(403, (fixtures.request(legacy, "GET", PATH)))
end)

return {released = released, upgraded = upgraded, reconverged = reconverged}
