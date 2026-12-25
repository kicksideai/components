-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local contract = require("contract")
local registry = require("registry")
local api_fixtures = require("api_fixtures")
local library_fixtures = require("library_fixtures")
local uploads = require("uploads")

local SHARING = "/library-sharing"
local MEMBERS = "kickside.security.groups:members"
local SHARING_ADMIN = "app.mail_api:library_sharing_admin"
local MANAGER = {subject_id = "app.mail_api:library_manager", subject_type = "group"}

local function share(subject, mask)
    return {subject = subject, access_mask = mask}
end

local function register(support)
    local test = support.test
    local session = support.session
    local request = support.request
    local data = support.data
    local create = support.create
    local update = support.update
    local await_delivery = support.await_delivery
    local fixture = support.fixture
    local own = support.own
    local review = support.review
    local configure = support.configure
    local state = support.state
    local ZERO = support.ZERO

    test.it("requires authenticated capability on each exact endpoint", function()
        local sender = session("sender")
        local editor = session("editor")
        local admin = session("delivery")
        local endpoints = assert(registry.find({[".kind"] = "http.endpoint"}))
        local count = 0
        local library_count = 0
        for _, endpoint in ipairs(endpoints) do
            if endpoint.id:match("^kickside%.mail%.api:") then
                count = count + 1
                local path = endpoint.data.path:sub(#"/mail" + 1):gsub("{kind}", "message"):gsub("{name}", "notice"):gsub("{id}", ZERO)
                test.eq(401, (request(nil, endpoint.data.method, path, {})), endpoint.id)
                if path:match("^/library") or path:match("^/delivery") or path:match("^/activity") then
                    local denied, _, raw = request(sender, endpoint.data.method, path, {})
                    assert(denied == 403, endpoint.id .. " returned " .. denied .. ": " .. raw)
                end
                if path:match("^/library[/]") or path == "/library" then
                    library_count = library_count + 1
                    test.eq("allow", editor.scope:evaluate(editor.actor, "access", endpoint.id), endpoint.id)
                end
            end
        end
        test.eq(23, count)
        test.eq(13, library_count)
        local predicate = "kickside.mail.api:library_list.endpoint"
        test.eq("allow", editor.scope:evaluate(editor.actor, "access", predicate))
        test.neq("allow", sender.scope:evaluate(sender.actor, "access", predicate))
        test.eq(403, request(editor, "GET", "/delivery"))
        test.eq(403, request(admin, "GET", "/library"))

    end)

    test.it("excludes the Mail service scope and the platform consumer groups from both human role catalogs", function()
        local admin = {token = support.users_admin_token()}
        local service_ids = {
            ["kickside.contract.security:consumer"] = "internal",
            ["kickside.component.security:consumer"] = "internal",
            ["kickside.uploads.security:consumer"] = "internal",
            ["kickside.core.jobs.security:consumer"] = "internal",
            ["kickside.core.security:consumer"] = "internal",
            ["kickside.mail.security:local_publisher"] = "service_only",
        }
        for _, path in ipairs({"/users/assignable-scopes", "/security/scopes?view=permissions"}) do
            local status, result, raw = request(admin, "GET", path, nil, nil, "/api")
            test.eq(200, status, raw)
            test.is_true(result.success)
            test.is_true(#result.scopes > 0, path)
            for _, scope in ipairs(result.scopes) do
                test.is_nil(service_ids[scope.id], path .. " offers " .. scope.id)
            end
        end
        for id, flag in pairs(service_ids) do
            test.is_true(assert(registry.get(id)).meta[flag], id)
        end
    end)

    test.it("opens the library contract from a foreign caller with the editor capability", function()
        local editor = session("editor")
        local executor = assert(funcs.new():with_actor(editor.actor):with_scope(editor.scope))
        local page = assert(executor:call("app.mail_library_harness:foreign_list", {kind = "base", limit = 1}))
        test.eq(1, #page.items)
        test.not_nil(page.next_cursor)
        test.is_nil(page.items[1].html)

        local sender = session("sender")
        local restricted = assert(funcs.new():with_actor(sender.actor):with_scope(sender.scope))
        local denied, err = restricted:call("app.mail_library_harness:foreign_list", {kind = "base"})
        test.is_nil(denied)
        test.eq(errors.PERMISSION_DENIED, assert(err):kind())
    end)

    test.it("reads library content through a composed Mail role", function()
        local member = session()
        local executor = assert(funcs.new():with_actor(member.actor):with_scope(member.scope))
        local value, err = library_fixtures.call(executor, "get", {kind = "part", name = "header"})
        test.is_nil(value)
        test.eq("mail_library_denied", assert(err):details().code)

        local admin = session("library_sharing_admin")
        test.eq(403, (request(admin, "GET", "/library")))
        local capabilities = data(admin, "GET", "/capabilities")
        test.is_true(capabilities.share_library)
        test.is_false(capabilities.edit_library)
        local listed = data(admin, "GET", SHARING)
        test.eq(library_fixtures.library_component_id(), listed.component_id)
        data(admin, "PUT", SHARING, share(MANAGER, 3))
        local manager = session("library_manager", nil, true)
        local part = data(manager, "GET", "/library/part/header")
        test.eq("header", part.name)
        data(admin, "DELETE", SHARING, share(MANAGER))
    end)

    test.it("edits and reads library history through a composed Mail role", function()
        local admin = session("library_sharing_admin")
        data(admin, "PUT", SHARING, share(MANAGER, 3))
        local manager = session("library_manager", nil, true)
        local draft = own(fixture("message", "composed-role", "{{ block body() }}Before{{ end }}"))
        draft.base, draft.subject = "plain", "Composed role"
        local created = create(manager, draft)
        draft.expected_revision, draft.html = created.revision, "{{ block body() }}After{{ end }}"
        local saved = update(manager, draft)
        local route = "/library/message/" .. draft.name
        local revision = data(manager, "GET", route .. "/history?seq=" .. saved.seq)
        test.eq(draft.html, revision.content.html)
        test.eq(manager.id, revision.author)

        local gif = "GIF89a\1\0\1\0\128\0\0\0\0\0\255\255\255!\249\4\1\0\0\0\0,\0\0\0\0\1\0\1\0\0\2\2D\1\0;"
        local source = assert(uploads.store(manager.actor, "image/gif", gif))
        local image = own({kind = "asset", name = "composed-role-image"})
        image.upload_id = source
        local adopted = data(manager, "POST", "/library", image, 201)
        test.neq(source, adopted.asset.upload_id)
        test.eq(manager.id, adopted.author)
        uploads.cleanup(manager.actor)
        data(admin, "DELETE", SHARING, share(MANAGER))
    end)

    test.it("requires both the Mail policy and the appropriate library share", function()
        local admin = session("library_sharing_admin")
        local reader = session("library_capability_only")
        local unshared = {subject_id = reader.id, subject_type = "user"}
        local route = "/library/part/header"
        local status, denied = request(reader, "GET", route)
        test.eq(403, status)
        test.eq("mail_library_read_denied", denied.code)
        local edit = own(fixture("part", "read-share-save-denied", "Read share"))
        local saved = create(session("editor"), edit)
        data(admin, "PUT", SHARING, share(unshared, 1))
        test.eq("header", data(reader, "GET", route).name)
        local history = "/library/part/" .. edit.name .. "/history?seq=" .. saved.seq
        test.eq(saved.seq, data(reader, "GET", history).seq)
        status, denied = request(reader, "PUT", "/library/part/" .. edit.name,
            {expected_revision = saved.revision, html = "Denied"})
        test.eq(403, status)
        test.eq("mail_library_write_denied", denied.code)

        for _, role in ipairs({session("share_only"), session()}) do
            test.eq(403, (request(role, "GET", route)))
            local executor = assert(funcs.new():with_actor(role.actor):with_scope(role.scope))
            local result, err = library_fixtures.call(executor, "get", {kind = "part", name = "header"})
            test.is_nil(result)
            test.eq("mail_library_denied", assert(err):details().code)
        end
        data(admin, "DELETE", SHARING, share(unshared))
        test.eq(403, (request(reader, "GET", route)))
    end)

    test.it("restricts sharing and protects the library service grants", function()
        local admin, editor = session("library_sharing_admin"), session("editor")
        local row = share(MANAGER, 3)
        for _, method in ipairs({"GET", "PUT", "POST", "DELETE"}) do
            test.eq(403, (request(editor, method, SHARING, row)))
        end
        local definition = assert(contract.get("kickside.mail:library_sharing"))
        local sharing = assert(definition:with_actor(admin.actor):with_scope(admin.scope):open())
        local scope = api_fixtures.role_scope(editor.actor:meta().security_groups,
            {"kickside.mail.security:library_sharing_runtime"})
        local restricted = assert(definition:with_actor(editor.actor):with_scope(scope):open())
        for _, method in ipairs({"list_access", "share", "revoke"}) do
            local denied, err = restricted[method](restricted, row)
            test.is_nil(denied)
            test.eq("mail_library_sharing_denied", assert(err):details().code)
        end
        local listed = assert(sharing:list_access())
        for _, grant in ipairs(listed.access) do
            test.is_nil(grant.subject_id:match("^system:"))
        end
        for _, id in ipairs({"system:kickside.mail.retention", "system:kickside.mail.library_sharing", "system:lifecycle"}) do
            local target = {subject_id = id, subject_type = "user"}
            local result, revoke_err = sharing:revoke(share(target))
            test.is_nil(result)
            test.eq("mail_library_service_grant", assert(revoke_err):details().code)
            test.eq(403, (request(admin, "PUT", SHARING, share(target, 1))))
        end
        test.eq(400, (request(admin, "PUT", SHARING, share(MANAGER, 8))))
        assert(sharing:share(row))
        listed = data(admin, "GET", SHARING)
        local found = false
        for _, grant in ipairs(listed.access) do
            if grant.subject_id == MANAGER.subject_id then
                test.eq("group", grant.subject_type)
                test.eq(3, grant.access_mask)
                found = true
            end
        end
        test.is_true(found)
        assert(sharing:revoke(share(MANAGER)))
    end)

    test.it("supports the shared kickside-share GET and POST protocol on /library-sharing", function()
        local admin = session("library_sharing_admin")
        local status, granted, raw = request(admin, "POST", SHARING, {
            subject_id = MANAGER.subject_id,
            subject_type = MANAGER.subject_type,
            access_mask = 3,
        })
        test.eq(200, status, raw)
        test.is_true(granted.success)
        test.is_true(granted.data.changes_made)

        local list_status, listed, list_raw = request(admin, "GET", SHARING)
        test.eq(200, list_status, list_raw)
        test.is_true(listed.success)
        local found = false
        for _, grant in ipairs(assert(listed.access)) do
            if grant.subject_id == MANAGER.subject_id then
                test.eq("group", grant.subject_type)
                test.eq(3, grant.access_mask)
                found = true
            end
        end
        test.is_true(found)

        local rev_status, revoked, rev_raw = request(admin, "POST", SHARING, {
            subject_id = MANAGER.subject_id,
            subject_type = MANAGER.subject_type,
            action = "revoke",
        })
        test.eq(200, rev_status, rev_raw)
        test.is_true(revoked.success)
        test.is_true(revoked.data.changes_made)
    end)

    test.it("denies public and private sharing calls to a Mail member and editor", function()
        local editor = session("editor")
        local executor = assert(funcs.new():with_actor(editor.actor):with_scope(editor.scope))
        local input = share(MANAGER, 1)
        for _, call in ipairs({
            {"kickside.mail.command:library_sharing"},
            {"kickside.mail.command:library_share", input},
            {"kickside.mail.command:library_revoke", input},
            {"kickside.mail.command:library_sharing_service", "list_access"},
        }) do
            local result, err = executor:call("app.mail_api:call_as_api_caller", call[1], call[2])
            test.is_nil(result, call[1])
            test.eq(errors.PERMISSION_DENIED, assert(err):kind(), call[1] .. ": " .. tostring(err))
        end
    end)

    test.it("discovers the Mail tab and manages shares as a sharing member", function()
        local admin = session(SHARING_ADMIN, nil, true)
        local status, result, raw = request(admin, "GET", "/settings/tabs", nil, nil, "/api")
        test.eq(200, status, raw)
        local mail_tab
        for _, tab in ipairs(result.tabs) do
            if tab.key == "mail" then mail_tab = tab end
        end
        test.eq("kickside-mail-admin", assert(mail_tab, "Mail tab is missing").component_tag)

        local caps = data(admin, "GET", "/capabilities")
        test.is_true(caps.share_library)
        test.is_false(caps.edit_library)
        test.is_false(caps.administer_delivery)
        status, result, raw = request(admin, "GET", "/principals/search?q=Default%20Administrator&kinds=user,group", nil, nil, "/api")
        test.eq(200, status, raw)
        local principal = assert(result.principals[1])
        status, result, raw = request(admin, "POST", "/principals/resolve",
            {refs = {{type = principal.type, id = principal.id}, {type = "group", id = MEMBERS}}}, nil, "/api")
        test.eq(200, status, raw)
        test.eq(principal.id, result.principals[1].id)
        test.eq(MEMBERS, result.principals[2].id)
        local subject = {subject_type = principal.type, subject_id = principal.id}
        test.is_true(data(admin, "PUT", SHARING, share(subject, 1)).changes_made)
        local listed = false
        for _, grant in ipairs(data(admin, "GET", SHARING).access) do
            if grant.subject_type == subject.subject_type and grant.subject_id == subject.subject_id then
                test.eq(1, grant.access_mask)
                listed = true
            end
        end
        test.is_true(listed)
        test.is_true(data(admin, "DELETE", SHARING, share(subject)).changes_made)
    end)

    test.it("adds only Mail policies to Members through the sharing role", function()
        local member = assert(funcs.call("kickside.security.runtime:resolve_groups", {groups = {MEMBERS}}))
        local admin = assert(funcs.call("kickside.security.runtime:resolve_groups", {groups = {SHARING_ADMIN}}))
        local inherited = {}
        for _, id in ipairs(member.policy_ids) do inherited[id] = true end
        for _, id in ipairs(admin.policy_ids) do
            if not inherited[id] then
                test.is_true(id:match("^kickside%.mail%.security:") ~= nil, "Unexpected policy " .. id)
            end
        end
    end)

    test.it("denies Users subject lookup to Members with and without the sharing policy", function()
        for _, group in ipairs({MEMBERS, SHARING_ADMIN}) do
            local caller = session(group, nil, true)
            local executor = assert(funcs.new():with_actor(caller.actor):with_scope(caller.scope))
            local result, err = executor:call("app.mail_api:call_as_api_caller",
                "kickside.users.binding:subject_lookup", {subject_id = caller.id})
            test.is_nil(result, "Users subject lookup returned a result for " .. group)
            test.eq(errors.PERMISSION_DENIED, assert(err):kind())
        end
    end)

    test.it("matches Members access to Users profile updates, logout and run-as candidates", function()
        local admin, member = session(SHARING_ADMIN, nil, true), session(MEMBERS, nil, true)
        for _, endpoint in ipairs({
            {"PUT", "/profile"},
            {"PUT", "/user/me", {full_name = "Updated Mail fixture"}},
            {"GET", "/users/run-as-candidates"},
            {"POST", "/user/logout"},
        }) do
            local status, body, raw = request(admin, endpoint[1], endpoint[2], endpoint[3] or {}, nil, "/api")
            local member_status, member_body, member_raw = request(member, endpoint[1], endpoint[2], endpoint[3] or {}, nil, "/api")
            test.is_true(member_status < 500, endpoint[2] .. ": " .. member_raw)
            test.eq(member_status, status, endpoint[2] .. ": " .. raw .. " / " .. member_raw)
            test.eq(member_body and member_body.success, body and body.success, endpoint[2])
        end
    end)

    test.it("accepts the bootstrap administrator's canonical email-shaped ID", function()
        local admin = session("library_sharing_admin")
        local directory = assert(assert(contract.get("kickside.contract:directory")):open())
        local principal = assert(directory:search({query = "mail-bootstrap@example.org", kinds = {"user"}})).principals[1]
        test.not_nil(principal.id:find("@", 1, true))
        local subject = {subject_type = "user", subject_id = principal.id}
        data(admin, "PUT", SHARING, share(subject, 1))
        local grants = data(admin, "GET", SHARING).access
        local found = false
        for _, grant in ipairs(grants) do
            if grant.subject_type == subject.subject_type and grant.subject_id == subject.subject_id then found = true end
        end
        test.is_true(found)
        test.is_true(data(admin, "DELETE", SHARING, share(subject)).changes_made)
    end)

    test.it("rejects new shares outside the canonical typed directory", function()
        local admin, member = session("library_sharing_admin"), session()
        for _, subject in ipairs({
            {subject_type = "group", subject_id = "app.mail_api:missing_group"},
            {subject_type = "group", subject_id = "system:kickside.mail.retention"},
            {subject_type = "user", subject_id = "missing-user"},
            {subject_type = "user", subject_id = member.email},
        }) do
            local status, body = request(admin, "PUT", SHARING, share(subject, 1))
            test.eq(400, status, subject.subject_id)
            test.eq("mail_library_unknown_subject", body.code)
        end
    end)

    test.it("revokes a stored grant after its group leaves the directory", function()
        local admin = session("library_sharing_admin")
        local subject = {subject_type = "group", subject_id = "app.mail_api:departing_library_group"}
        data(admin, "PUT", SHARING, share(subject, 1))
        local changes = assert(registry.snapshot()):changes()
        assert(changes:delete(subject.subject_id))
        assert(changes:apply())
        local directory = assert(assert(contract.get("kickside.contract:directory")):open())
        test.is_false(assert(directory:exists({type = "group", id = subject.subject_id})).exists)
        test.is_true(data(admin, "DELETE", SHARING, share(subject)).changes_made)
    end)

    test.it("checks library WRITE again after planning begins", function()
        local admin, editor = session("library_sharing_admin"), session("library_capability_only")
        local subject = {subject_type = "user", subject_id = editor.id}
        data(admin, "PUT", SHARING, share(subject, 3))
        local part = own(fixture("part", "revoked-before-publication", "Before revocation"))
        local saved = create(editor, part)
        part.expected_revision, part.html = saved.revision, "After revocation"
        part.preview_id = review(editor, "notice", {resources = {part}})
        local binding = assert(registry.get("kickside.core:threads_binding"))
        local function install(entry)
            local changes = assert(registry.snapshot()):changes()
            assert(changes:update(entry))
            assert(changes:apply())
        end
        local intercepted = assert(registry.get(binding.id))
        intercepted.data.contracts[1].methods.find = "app.mail_api:find_with_revocation"
        install(intercepted)
        local path = "/library/part/" .. part.name
        local status, body, raw = request(editor, "PUT", path, part)
        install(binding)
        test.eq(403, status, raw)
        test.eq("mail_library_write_denied", body.code)
        test.eq(403, (request(editor, "GET", path)))
        local current = data(session("editor"), "GET", path)
        test.eq(saved.seq, current.seq)
        test.eq("Before revocation", current.html)
    end)

    test.it("refuses generic Core append by a share-only actor", function()
        local caller = session("share_only")
        local component_id = library_fixtures.library_component_id()
        local definition = assert(contract.get("kickside.core:threads"))
        local threads = assert(definition:with_actor(caller.actor):with_scope(caller.scope):open())
        local item = own(fixture("part", "generic-append", "Unreviewed change"))
        local result, err = threads:append_events({thread_id = component_id, events = {{
            type = "kickside.mail.events:resource.created", subject = "part/" .. item.name,
            body = {key = {kind = item.kind, name = item.name}, revision = 1, change = "created",
                state = "created", author = caller.id, content = item},
        }}})
        test.is_nil(result, result and "Core accepted a library event from a caller with only a WRITE share")
        test.eq(errors.PERMISSION_DENIED, assert(err):kind())
        test.not_nil(err:message():find("output event requires framework maintenance authority", 1, true))
    end)

    test.it("checks library contract methods against the caller's component and send grants", function()
        local editor = session("editor")
        local editor_sender = session("editor_sender")
        local capability = session("library_capability_only")
        local function executor(who)
            return assert(funcs.new():with_actor(who.actor):with_scope(who.scope))
        end
        local draft = own(fixture("message", "caller-base-switch", "{{ block body() }}Caller{{ end }}"))
        draft.base, draft.subject = "standard", "Caller permissions"
        local saved = create(editor, draft)
        local revision = {kind = draft.kind, name = draft.name, seq = saved.seq}
        local allowed, denied = executor(editor), executor(capability)
        for method, input in pairs({read_history = revision, read_revision = revision, asset_content = {name = "logo"}}) do
            local visible, read_err = library_fixtures.call(allowed, method, input)
            assert(visible, method .. ": " .. tostring(read_err))
            local value, err = library_fixtures.call(denied, method, input)
            test.is_nil(value, method)
            test.eq("mail_library_read_denied", assert(err):details().code, method)
        end
        local write = {kind = draft.kind, name = draft.name, expected_revision = saved.revision}
        for _, method in ipairs({"reset", "delete"}) do
            local value, err = library_fixtures.call(denied, method, write)
            test.is_nil(value, method)
            test.eq("mail_library_write_denied", assert(err):details().code, method)
        end
        local base = {name = draft.name, base = "plain", expected_revision = saved.revision}
        local preview = assert(library_fixtures.call(allowed, "preview", {message = draft.name, set_base = base}))
        base.preview_id = assert(preview.preview_id)
        local forbidden, base_err = library_fixtures.call(denied, "set_base", base)
        test.is_nil(forbidden)
        test.eq("mail_library_write_denied", assert(base_err):details().code)
        local updated = assert(library_fixtures.call(allowed, "set_base", base))
        test.eq("plain", updated.base)
        library_fixtures.await_live(updated.seq)

        configure()
        local message = {message = draft.name}
        local value, err = library_fixtures.call(allowed, "send_test", message)
        test.is_nil(value)
        test.eq("mail_send_denied", assert(err):details().code)
        local queued = assert(library_fixtures.call(executor(editor_sender), "send_test", message))
        local sent = await_delivery(session("delivery"), queued.message_id)
        test.eq(editor_sender.email, sent.to[1])
    end)

    test.it("checks delivery administration methods under driver-only and sender identities", function()
        local sender, driver = session("sender"), session("driver_only")
        local both = session("delivery_sender")
        local function invoke(who, method, input)
            local executor = assert(funcs.new():with_actor(who.actor):with_scope(who.scope))
            return library_fixtures.mailer(executor, method, input)
        end
        configure()
        local status = assert(invoke(driver, "delivery_status"))
        test.is_true(status.ready)
        local denied, err = invoke(sender, "delivery_status")
        test.is_nil(denied)
        test.eq("mail_delivery_denied", assert(err):details().code)

        for _, entry in ipairs({{sender, "mail_delivery_denied"}, {driver, "mail_send_denied"}}) do
            local value, reason = invoke(entry[1], "send_delivery_test", {})
            test.is_nil(value)
            test.eq(entry[2], assert(reason):details().code)
        end
        local queued = assert(invoke(both, "send_delivery_test", {}))
        local sent = await_delivery(driver, queued.message_id)
        test.eq(both.email, sent.to[1])
    end)

    test.it("authorizes exactly the endpoints in each Mail capability bundle", function()
        local roles = {
            {who = session("module_only"), allowed = {capabilities = true}},
            {who = session("outside"), allowed = {}},
            {who = session(), allowed = {capabilities = true}},
            {who = session("sender"), allowed = {capabilities = true}},
            {who = session("log_reader"), allowed = {capabilities = true}},
            {who = session("editor"), allowed = {capabilities = true, library = true}},
            {who = session("delivery"), allowed = {capabilities = true, activity = true, delivery = true}},
        }
        local endpoints = assert(registry.find({[".kind"] = "http.endpoint"}))
        for _, endpoint in ipairs(endpoints) do
            if endpoint.id:match("^kickside%.mail%.api:") then
                local path = endpoint.data.path:sub(#"/mail" + 1):gsub("{kind}", "message")
                    :gsub("{name}", "notice"):gsub("{id}", ZERO)
                local section = path:match("^/([^/]+)")
                for _, role in ipairs(roles) do
                    if not role.allowed[section] or section == "capabilities" then
                        local status = request(role.who, endpoint.data.method, path, {})
                        test.eq(role.allowed[section] and 200 or 403, status, endpoint.id)
                    end
                end
            end
        end
    end)

    test.it("paginates the library without a view parameter", function()
        local editor = session("editor")
        local page = data(editor, "GET", "/library?kind=base&limit=1")
        test.eq(1, #page.items)
        test.not_nil(page.next_cursor)
        test.is_nil(page.items[1].html)
        local next_page = data(editor, "GET", "/library?kind=base&limit=1&cursor=" .. page.next_cursor)
        test.eq(1, #next_page.items)
        test.neq(page.items[1].name, next_page.items[1].name)
    end)

    test.it("looks up library summaries by a comma-separated list of exact names", function()
        local page = data(session("editor"), "GET", "/library?kind=part&names=signature,image")
        test.eq(2, page.total)
        test.eq("image", page.items[1].name)
        test.eq("signature", page.items[2].name)
    end)

    test.it("shares preview, save and restore between design tools and HTTP", function()
        local editor = session("editor")
        local tools = assert(funcs.new():with_actor(editor.actor):with_scope(editor.scope))
        local path = "/library/message/contract-parity"
        local item = own(fixture("message", "contract-parity", "{{ block body() }}Before{{ end }}"))
        item.base, item.subject = "plain", "Contract parity"
        local created = create(editor, item)
        item.expected_revision = created.revision
        item.preview_id = nil
        item.html = "{{ block body() }}After{{ end }}"
        local input = {message = item.name, resources = {item}}
        local http_preview = data(editor, "POST", "/library/preview", input)
        local tool_preview = assert(tools:call("kickside.mail.traits:library_preview", input))
        test.eq(http_preview.html, tool_preview.html)
        test.not_nil(http_preview.preview_id)
        local saved = assert(tools:call("kickside.mail.traits:library_save", {
            resources = {item}, preview_id = http_preview.preview_id,
        })).items[1]
        test.is_true(saved.revision > created.revision)
        local current = data(editor, "GET", path)
        test.eq(saved.revision, current.revision)
        test.eq(item.html, current.html)

        local source = {kind = item.kind, name = item.name,
            expected_revision = saved.revision, seq = created.seq}
        local restored_preview = assert(tools:call("kickside.mail.traits:library_preview", {message = item.name, restore = source}))
        source.preview_id = assert(restored_preview.preview_id)
        local restored = data(editor, "POST", path .. "/restore", source)
        test.eq(created.html, restored.html)
        local tool_read = assert(tools:call("kickside.mail.traits:library_read", {kind = item.kind, name = item.name}))
        test.eq(restored.revision, tool_read.revision)

        local history = data(editor, "GET", path .. "/history?limit=1")
        test.eq(restored.seq, history.items[1].seq)
        test.not_nil(history.next_cursor)
        local prior = data(editor, "GET", path .. "/history?limit=1&cursor=" .. history.next_cursor)
        test.eq(saved.seq, prior.items[1].seq)
        local detail = data(editor, "GET", path .. "/history?seq=" .. created.seq)
        test.eq(created.html, detail.content.html)
    end)

    test.it("grants Mail managers their own endpoints without shell tab discovery", function()
        for role, endpoint in pairs({editor = "library_list", delivery = "delivery_status"}) do
            local manager = session(role)
            test.eq("allow", manager.scope:evaluate(manager.actor, "access", "kickside.mail.api:" .. endpoint .. ".endpoint"), role)
            test.neq("allow", manager.scope:evaluate(manager.actor, "access", "kickside.ui.api:list_settings_tabs.endpoint"), role)
        end
    end)

    test.it("returns editable shipped templates without license comments", function()
        local editor = session("editor")
        local originals = data(editor, "GET", "/library?state=original")
        local faces = 0
        for _, item in ipairs(originals.items) do
            if item.kind ~= "asset" then
                local resource = data(editor, "GET", "/library/" .. item.kind .. "/" .. item.name)
                test.is_nil(resource.html:find("SPDX-License-Identifier", 1, true), item.name)
                test.is_nil(resource.text:find("SPDX-License-Identifier", 1, true), item.name)
                test.is_nil(resource.description:find("site.title", 1, true), item.name)
                test.is_nil(resource.description:find("text face", 1, true), item.name)
                faces = faces + 1
            end
        end
        test.is_true(faces > 0)
    end)

    test.it("reads shipped source before and during customization", function()
        local editor = session("editor")
        local route = "/library/message/notice"
        local shipped = data(editor, "GET", route)
        own(shipped)
        local edit = {kind = shipped.kind, name = shipped.name, title = shipped.title, description = shipped.description,
            html = shipped.html, text = shipped.text, subject = "Customized subject", base = shipped.base,
            schema = shipped.schema, samples = shipped.samples, expected_revision = shipped.revision}
        update(editor, edit)
        local current = data(editor, "GET", route)
        test.eq("customized", current.state)
        test.eq("Customized subject", current.subject)
        for _, field in ipairs({"html", "text", "subject", "base"}) do
            test.eq(shipped[field], current.original[field], field)
        end
        test.eq(shipped.schema.properties.subject.type, current.original.schema.properties.subject.type)
        test.eq(shipped.samples.subject, current.original.samples.subject)
        test.eq(403, (request(session("sender"), "GET", route)))
        local part = own(fixture("part", "original-source-local", "Local part"))
        create(editor, part)
        test.is_nil(data(editor, "GET", "/library/part/" .. part.name).original)
    end)

    test.it("labels packaged resources with their declared source", function()
        local editor = session("editor")
        local list = data(editor, "GET", "/library?kind=message&state=original")
        local notice, reminder
        for _, item in ipairs(list.items) do
            if item.name == "notice" then notice = item end
            if item.name == "reminder" then reminder = item end
        end
        test.eq("kickside.mail.views:notice_template", notice.origin)
        test.eq("Mail", notice.origin_label)
        test.eq("Workspace notifications", reminder.origin_label)
        test.eq(notice.origin_label, data(editor, "GET", "/library/message/notice").origin_label)
    end)
end

return {register = register}
