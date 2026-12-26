-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local http_client = require("http_client")
local json = require("json")
local errors = require("errors")
local funcs = require("funcs")
local env = require("env")
local sql = require("sql")
local crypto = require("crypto")
local contract = require("contract")
local security = require("security")
local users = require("user_repo")
local groups = require("user_groups_repo")
local lifecycle = require("user_lifecycle_repo")
local identities = require("identities_repo")
local provisioner = require("sso_provisioner")
local session = require("sso_session")
local index = require("session_index")
local oauth_fixture = require("oauth_fixture")
local oidc_jwks_fixture = require("oidc_jwks_fixture")
local flows = require("sso_flow_store")
local consts = require("sso_consts")
local fixtures = {}
local settings
local saved_settings = {}
local restore_registry_version
local restore_provider_settings
local restore_env = {}

-- Registry-backed fixtures can race startup reconcilers. Rebuild only stale
-- plans; permission, validation, and infrastructure errors still fail the test.
local function fixture_write(write)
    local result, err
    for _ = 1, 5 do
        result, err = write()
        if not errors.is(err, errors.CONFLICT) or err:retryable() ~= true then return result, err end
        local details = err:details() or {}
        if details.plan_version == nil or details.current_version == nil then return result, err end
    end
    return result, err
end

local function execute(query)
    local db = assert(sql.get("app:db"))
    local result, err = query:run_with(db):exec()
    db:release()
    if err then error(tostring(err)) end
    return result
end

local function fixture(marked, passwordless)
    local id = assert(crypto.random.uuid())
    local create = passwordless and users.create_passwordless or users.create
    local user, err = create({user_id = id, email = id .. "@allowed.com", password = "sso-bot-fixture-password", status = "active"})
    test.is_nil(err)
    test.not_nil(user)
    fixtures[#fixtures + 1] = id
    test.not_nil((groups.assign_user_to_group(id, "app.security:admin")))
    if marked then execute(sql.builder.insert("app_user_bot_accounts"):set_map({user_id = id,
        created_by = "deleted-creator", created_at = "2026-10-09T00:00:00Z"})) end
    return id
end

local function identity(id, suffix)
    return {provider = "oidc", subject = id .. "-" .. suffix, email = id .. "@allowed.com",
        email_verified = true, groups = {"escalate"}}
end

local function no_sessions(id)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query("SELECT COUNT(*) AS count FROM kickside_user_sessions WHERE user_id=$1", {id})
    db:release()
    test.is_nil(err)
    test.eq(tonumber(rows[1].count), 0)
end

local function no_provider_group(id)
    for _, group in ipairs(assert(groups.get_user_with_groups(id)).security_groups) do
        test.is_false(group == "app:bot_sso_escalation")
    end
end

local function complete_callback(id, mode, subject, before_callback)
    local code = oauth_fixture.issue({subject = subject, email = id .. "@allowed.com"})
    local state = assert(crypto.random.uuid())
    local stored, store_err = flows.put(state, {provider = "github", redirect_uri = "http://fixture/callback",
        post_login = "/api/public/fixture/landing", mode = mode == "link" and "link" or "login",
        link_user_id = mode == "link" and id or nil})
    test.is_nil(store_err, tostring(store_err))
    test.is_true(stored)
    if before_callback then before_callback() end
    local port = assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
    local response, err = http_client.get("http://127.0.0.1:" .. port
        .. "/api/public/sso/github/callback?state=" .. state .. "&code=" .. code, {
        headers = {Cookie = consts.FLOW_COOKIE .. "=" .. state}})
    oauth_fixture.cleanup(code)
    test.is_nil(err)
    test.eq(response.status_code, 200, tostring(response.body))
    return response.url
end


local function update_descriptor(entry_id, edit, bindings)
    local port = assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
    local host = "http://127.0.0.1:" .. port
    local _, err = fixture_write(function()
        local changes = assert(registry.snapshot()):changes()
        local entry = assert(registry.get(entry_id))
        entry.data.endpoints.authorize = host .. "/api/public/fixture/landing"
        edit(entry.data, host)
        changes:update(entry)
        for id in pairs(bindings) do
            local binding = registry.get(id)
            if binding then
                binding.data.storage = "app.env:store"
                changes:update(binding)
            else
                changes:create({id = id, kind = "env.variable", meta = {private = true}, data = {
                    variable = id:gsub("[^%w]", "_"), storage = "app.env:store",
                }})
            end
        end
        return changes:apply()
    end)
    test.is_nil(err, tostring(err))
    for id, value in pairs(bindings) do
        if restore_env[id] == nil then restore_env[id] = env.get(id) or "" end
        assert(env.set(id, value))
    end
    return host
end

local function reset_provider(ns)
    restore_provider_settings = {}
    for _, key in ipairs({"enabled", "client_id", "client_secret"}) do
        local previous = settings:get({namespace = ns, key = key})
        test.is_true(previous.success)
        restore_provider_settings[#restore_provider_settings + 1] = {namespace = ns, key = key, value = previous.value}
        local cleared: any = ""
        if key == "enabled" then cleared = false end
        test.is_true(settings:set({namespace = ns, key = key, value = cleared}).success)
    end
end

local function seed()
    local result, err = funcs.call("kickside.sso.env:seed_sso_settings")
    test.is_nil(err, tostring(err))
    test.eq(result.status, "success")
end

local function start_login(host, provider)
    local reply, err = http_client.get(host .. "/api/public/sso/" .. provider
        .. "/start?redirect=/api/public/fixture/landing")
    test.is_nil(err, tostring(err))
    test.eq(reply.status_code, 200, tostring(reply.body))
    return reply.url, assert(reply.url:match("[?&]state=([^&]+)"))
end

local function finish_login(host, provider, state, claims, user_id)
    local code = oauth_fixture.issue(claims)
    local reply, err = http_client.get(host .. "/api/public/sso/" .. provider .. "/callback?state=" .. state .. "&code=" .. code, {
        headers = {Cookie = consts.FLOW_COOKIE .. "=" .. state},
    })
    oauth_fixture.cleanup(code)
    test.is_nil(err, tostring(err))
    test.eq(reply.status_code, 200, tostring(reply.body))
    local encoded = assert(reply.url:match("#sso_token=(.+)$"), reply.url)
    local tokens = assert(security.token_store("kickside.users.security:tokens"))
    local actor, _, validate_err = tokens:validate(assert(http_client.decode_uri(encoded)))
    tokens:close()
    test.is_nil(validate_err)
    test.eq(actor:id(), user_id)
end

local function bind_host_only()
    local original = assert(registry.current_version())
    local _, err = fixture_write(function()
        local changes = assert(registry.snapshot()):changes()
        local entries = assert(registry.find({[".id"] = "kickside.contract:host_credential_eligibility"}))
        local host = entries[1] or {id = "kickside.contract:host_credential_eligibility", kind = "registry.entry", meta = {}, data = {}}
        host.meta.credential_eligibility = "kickside.users.binding:credential_eligibility"
        if #entries == 0 then changes:create(host) else changes:update(host) end
        local policies = assert(registry.find({[".id"] = "kickside.contract:host_credential_guard_call"}))
        if #policies > 0 then
            local policy = policies[1]
            policy.data.policy.resources = {"kickside.users.binding:credential_eligibility"}
            changes:update(policy)
        end
        local config = assert(registry.get("kickside.sso:credential_config"))
        config.meta.credential_eligibility = ""
        changes:update(config)
        return changes:apply()
    end)
    test.is_nil(err)
    return original
end
return {run = test.run_cases(function()
    test.describe("SSO bot exclusion", function()
        test.before_all(function()
            local policy = assert(security.policy("app:admin_scope"))
            settings = assert(assert(contract.get("kickside.settings:settings"))
                :with_actor(security.new_actor("test", {})):with_scope(assert(security.new_scope({policy}))):open())
            for _, setting in ipairs({
                {"kickside.sso", "enabled", true},
                {"kickside.sso", "auto_provision", true},
                {"kickside.sso", "allowed_email_domains", {"allowed.com"}},
                {"kickside.sso", "group_mapping", {escalate = "app:bot_sso_escalation"}},
                {"kickside.sso.providers.github", "client_id", "fixture-client"},
                {"kickside.sso.providers.github", "client_secret", "fixture-secret"},
                {"kickside.sso.providers.github", "enabled", true},
            }) do
                local previous = settings:get({namespace = setting[1], key = setting[2]})
                test.is_true(previous.success, tostring(previous.error))
                saved_settings[#saved_settings + 1] = {namespace = setting[1], key = setting[2], value = previous.value}
                local result = settings:set({namespace = setting[1], key = setting[2], value = setting[3]})
                test.is_true(result.success, tostring(result.error))
            end
        end)
        test.after_all(function()
            local disabled = settings:set({namespace = "kickside.sso.providers.github", key = "enabled", value = false})
            test.is_true(disabled.success, tostring(disabled.error))
            for _, previous in ipairs(saved_settings) do
                local restored = settings:set(previous)
                test.is_true(restored.success, tostring(restored.error))
            end
        end)
        test.after_each(function()
            if restore_provider_settings then
                local enable = table.remove(restore_provider_settings, 1)
                for _, previous in ipairs(restore_provider_settings) do
                    test.is_true(settings:set(previous).success)
                end
                test.is_true(settings:set(enable).success)
                restore_provider_settings = nil
            end
            for variable, value in pairs(restore_env) do assert(env.set(variable, value)) end
            restore_env = {}
            if restore_registry_version then
                test.is_nil(select(2, registry.apply_version(restore_registry_version)))
                restore_registry_version = nil
            end
            for _, id in ipairs(fixtures) do
                execute(sql.builder.delete("app_user_identities"):where("user_id = ?", id))
                execute(sql.builder.delete("app_user_bot_accounts"):where("user_id = ?", id))
                local deleted, err = lifecycle.delete(id)
                test.is_nil(err)
                test.not_nil(deleted)
            end
            fixtures = {}
        end)
        test.it("rebuilds a stale fixture plan while preserving a concurrent registry write", function()
            local suffix = assert(crypto.random.uuid())
            local own_id, other_id = "app:fixture_" .. suffix, "app:concurrent_" .. suffix
            local attempts = 0
            local _, err = fixture_write(function()
                attempts = attempts + 1
                local changes = assert(registry.snapshot()):changes()
                changes:create({id = own_id, kind = "registry.entry", meta = {}, data = {}})
                if attempts == 1 then
                    local _, other_err = fixture_write(function()
                        local concurrent = assert(registry.snapshot()):changes()
                        concurrent:create({id = other_id, kind = "registry.entry", meta = {}, data = {}})
                        return concurrent:apply()
                    end)
                    test.is_nil(other_err)
                end
                local result, apply_err = changes:apply()
                if attempts == 1 then
                    test.is_true(errors.is(apply_err, errors.CONFLICT), tostring(apply_err))
                    test.is_true(apply_err:retryable())
                    test.not_nil(apply_err:details().plan_version)
                    test.not_nil(apply_err:details().current_version)
                end
                return result, apply_err
            end)
            local own, other = registry.get(own_id), registry.get(other_id)
            local _, cleanup_err = fixture_write(function()
                local changes = assert(registry.snapshot()):changes()
                if own then changes:delete(own_id) end
                if other then changes:delete(other_id) end
                return changes:apply()
            end)
            test.is_nil(cleanup_err)
            test.is_nil(err)
            test.is_true(attempts >= 2)
            test.is_true(attempts <= 5)
            test.not_nil(own)
            test.not_nil(other)
        end)
        test.it("preserves other fixture errors without retrying", function()
            for _, failure in ipairs({
                errors.new({kind = errors.PERMISSION_DENIED, message = "denied"}),
                errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "offline"}),
                errors.new({kind = errors.CONFLICT, retryable = false, message = "conflict",
                    details = {plan_version = 1, current_version = 2}}),
                errors.new({kind = errors.CONFLICT, retryable = true, message = "other conflict"}),
            }) do
                local attempts = 0
                local result, err = fixture_write(function()
                    attempts = attempts + 1
                    return nil, failure
                end)
                test.is_nil(result)
                test.eq(err, failure)
                test.eq(attempts, 1)
            end
        end)
        test.it("bounds fixture retries and preserves the final stale-plan error", function()
            local failure = errors.new({kind = errors.CONFLICT, retryable = true, message = "stale plan",
                details = {plan_version = 1, current_version = 2}})
            local attempts = 0
            local result, err = fixture_write(function()
                attempts = attempts + 1
                return nil, failure
            end)
            test.is_nil(result)
            test.eq(err, failure)
            test.eq(attempts, 5)
        end)
        test.it("RA-H51 sso refuses an admin-group bot through the host with an empty local guard", function()
            local original = bind_host_only()
            local id = fixture(true, true)
            local result, err = provisioner.link(id, identity(id, "host-only"))
            test.is_nil(select(2, registry.apply_version(original)))
            test.is_nil(result); test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
        end)
        test.it("RA-H51 sso keeps passwordless human admission with the host and an empty local guard", function()
            local original = bind_host_only()
            local id = fixture(false, true)
            local result, err = provisioner.link(id, identity(id, "host-only"))
            test.is_nil(select(2, registry.apply_version(original)))
            test.is_nil(err); test.not_nil(result)
        end)
        test.it("RA-H28 real provider callbacks refuse bot login and linking with a visible authentication error", function()
            for _, mode in ipairs({"email", "subject", "link"}) do
                local id = fixture(true, true)
                local subject = assert(crypto.random.uuid())
                if mode == "subject" then
                    test.not_nil((identities.create({provider = "github", subject = subject,
                        user_id = id, email = id .. "@allowed.com", email_verified = true})))
                end
                local location = complete_callback(id, mode, subject)
                test.contains(location, "sso_error=Authentication%20failed", tostring(location))
                test.is_false(location:find("sso_token", 1, true) ~= nil)
                test.is_false(location:find("sso_linked", 1, true) ~= nil)
                test.eq(identities.count_by_user(id), mode == "subject" and 1 or 0)
                no_sessions(id)
            end
        end)
        test.it("RA-H02 real provider completion mints a human session under the original passwordless UUID", function()
            local id = fixture(false, true)
            local location = complete_callback(id, "email", assert(crypto.random.uuid()))
            local encoded = location:match("#sso_token=(.+)$")
            test.not_nil(encoded)
            local token = assert(http_client.decode_uri(encoded))
            local tokens = assert(security.token_store("kickside.users.security:tokens"))
            local actor, scope, err = tokens:validate(token)
            tokens:close()
            test.is_nil(err)
            test.not_nil(scope)
            test.eq(actor:id(), id)
            test.eq(identities.count_by_user(id), 1)
            test.eq(assert(users.get(id)).password_hash, "!sso:no-password")
        end)
        test.it("offers a configured provider to a visitor without a session", function()
            local port = assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
            local reply, err = http_client.get("http://127.0.0.1:" .. port .. "/api/public/sso/providers")
            test.is_nil(err, tostring(err))
            test.eq(reply.status_code, 200, tostring(reply.body))
            local offered = {}
            for _, provider in ipairs(assert(json.decode(tostring(reply.body))).providers) do offered[provider.id] = true end
            test.is_true(offered.github == true, tostring(reply.body))
            test.is_nil(tostring(reply.body):find("fixture-secret", 1, true))
        end)
        test.it("seeds and logs in with both generations of provider descriptors", function()
            local id = fixture(false, true)
            restore_registry_version = assert(registry.current_version())
            reset_provider("kickside.sso.providers.github")
            local descriptor_id = "kickside.sso.providers.github:provider"
            local provider_ns = "kickside.sso.providers.github"
            local bindings = {
                ["kickside.sso.env:github_client_id"] = "fixture-client",
                ["kickside.sso.env:github_client_secret"] = "fixture-secret",
            }
            -- The same harness also runs before the provider release is installed.
            local host = update_descriptor(descriptor_id, function(d)
                if d.connector then d.engine = "descriptor-operations" end
            end, bindings)
            if assert(registry.get(descriptor_id)).data.connector then
                seed()
                local url, state = start_login(host, "github")
                test.is_nil(url:match("[?&]code_challenge="))
                finish_login(host, "github", state, {subject = id, email = id .. "@allowed.com"}, id)
            end

            test.is_true(settings:set({namespace = provider_ns, key = "enabled", value = false}).success)
            for _, key in ipairs({"client_id", "client_secret"}) do
                test.is_true(settings:set({namespace = provider_ns, key = key, value = ""}).success)
            end
            update_descriptor(descriptor_id, function(d)
                d.seed_env, d.connector, d.engine = nil, nil, "github"
            end, bindings)
            seed()
            local url, state = start_login(host, "github")
            test.is_nil(url:match("[?&]code_challenge="))
            finish_login(host, "github", state, {subject = id, email = id .. "@allowed.com"}, id)
        end)

        test.it("seeds a provider with a different ID only from its own environment bindings", function()
            local id = fixture(false, true)
            local ns = "kickside.sso.providers.okta"
            local client_id, client_secret = ns .. ":rollout_client_id", ns .. ":rollout_client_secret"
            restore_registry_version = assert(registry.current_version())
            reset_provider(ns)
            local host = update_descriptor("app:provider.okta", function(d, base)
                d.seed_env = {client_id = client_id, client_secret = "kickside.sso.env:github_client_secret"}
                d.engine = nil
                d.endpoints.token = base .. "/api/public/fixture/exchange"
                d.endpoints.jwks = base .. "/api/public/fixture/jwks"
                d.endpoints.userinfo = base .. "/api/public/fixture/userinfo"
            end, {
                [client_id] = "fixture-client",
                [client_secret] = "",
                ["kickside.sso.env:github_client_secret"] = "foreign-secret",
            })
            seed()
            test.eq(settings:get({namespace = ns, key = "client_id"}).value, "")
            test.eq(settings:get({namespace = ns, key = "enabled"}).value, false)

            update_descriptor("app:provider.okta", function(d)
                d.seed_env.client_secret = client_secret
            end, {[client_secret] = ""})
            seed()
            test.eq(settings:get({namespace = ns, key = "client_id"}).value, "")
            assert(env.set(client_secret, "fixture-secret"))
            seed()

            local _, wrong_provider_state = start_login(host, "okta")
            local denied = assert(http_client.get(host .. "/api/public/sso/github/callback?state=" .. wrong_provider_state, {
                headers = {Cookie = consts.FLOW_COOKIE .. "=" .. wrong_provider_state},
            }))
            test.eq(denied.status_code, 400)
            test.eq(assert(json.decode(denied.body)).error, consts.ERROR.STATE_MISMATCH)

            local url, state = start_login(host, "okta")
            test.not_nil(url:match("[?&]code_challenge=[^&]+"))
            local nonce = assert(url:match("[?&]nonce=([^&]+)"))
            oauth_fixture.set_jwks({oidc_jwks_fixture.ec_jwk})
            local email = id .. "@allowed.com"
            local token = oidc_jwks_fixture.sign_es256({
                iss = "https://okta.test", aud = "fixture-client", sub = id, email = email,
                email_verified = true, nonce = nonce, exp = os.time() + 60,
                _header = {kid = oidc_jwks_fixture.ec_jwk.kid},
            })
            finish_login(host, "okta", state, {subject = id, email = email, id_token = token}, id)
        end)

        test.it("upgrading the callback sandbox preserves existing sessions and an in-flight provider login", function()
            local id = fixture(false, true)
            local existing, mint_err = session.mint({user_id = id}, {sso_provider = "github"})
            test.is_nil(mint_err, tostring(mint_err))
            test.not_nil(existing.token)
            restore_registry_version = assert(registry.current_version())
            local _, apply_err = fixture_write(function()
                local changes = assert(registry.snapshot()):changes()
                local legacy = assert(registry.get("kickside.sso.api:callback"))
                local policies = {}
                for _, policy in ipairs(legacy.data.security.policies) do
                    if policy ~= "kickside.users.security:resolve_scope_groups" then
                        policies[#policies + 1] = policy
                    end
                end
                legacy.data.security.policies = policies
                changes:update(legacy)
                return changes:apply()
            end)
            test.is_nil(apply_err)

            -- Store the provider flow under the old callback declaration, then
            -- apply the corrected declaration before completing the same flow.
            local location = complete_callback(id, "email", assert(crypto.random.uuid()), function()
                test.is_nil(select(2, registry.apply_version(restore_registry_version)))
                restore_registry_version = nil
            end)
            local encoded = location:match("#sso_token=(.+)$")
            test.not_nil(encoded, location)
            local minted = assert(http_client.decode_uri(encoded))
            local tokens = assert(security.token_store("kickside.users.security:tokens"))
            for _, token in ipairs({existing.token, minted}) do
                local actor, scope, validate_err = tokens:validate(token)
                test.is_nil(validate_err, tostring(validate_err))
                test.not_nil(scope)
                test.eq(actor:id(), id)
            end
            tokens:close()
            test.eq(identities.count_by_user(id), 1)
            test.eq(assert(users.get(id)).password_hash, "!sso:no-password")
        end)
        test.it("RA-H26 protected eligibility refuses bot UUID and email even for a caller with no Users database access", function()
            local id = fixture(true, true)
            local scope = assert(security.new_scope({assert(security.policy("kickside.sso.api:credential_eligibility_policy"))}))
            local caller = funcs.new():with_actor(security.new_actor("credential-consumer", {})):with_scope(scope)
            for _, identifier in ipairs({id, id .. "@allowed.com"}) do
                local eligible, err = caller:call("kickside.users.binding:credential_eligibility", {identifier = identifier})
                test.is_nil(eligible)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
                test.eq(err:details().code, "account_credential_ineligible")
            end
            no_sessions(id)
        end)
        test.it("RA-H45 eligibility preserves lookup outages without attempting email provisioning or explicit linking", function()
            local id = fixture(false, true)
            local db = assert(sql.get("app:db"))
            local _, rename_err = db:execute("ALTER TABLE app_user_bot_accounts RENAME TO bot_sso_unavailable_markers")
            test.is_nil(rename_err)
            local resolved, resolve_err = provisioner.resolve(identity(id, "outage"))
            local linked, link_err = provisioner.link(id, identity(id, "outage-link"))
            local _, restore_err = db:execute("ALTER TABLE bot_sso_unavailable_markers RENAME TO app_user_bot_accounts")
            db:release()
            test.is_nil(restore_err)
            test.is_nil(resolved)
            test.is_nil(linked)
            for _, err in ipairs({resolve_err, link_err}) do
                test.is_true(errors.is(err, errors.INTERNAL), tostring(err))
                test.eq(err:details().code, "DB_OPERATION_FAILED")
                test.not_nil(err:details().cause)
            end
            test.not_nil(resolve_err)
            test.not_nil(link_err)
            test.eq(identities.count_by_user(id), 0)
            no_sessions(id)
            no_provider_group(id)
        end)
        test.it("RA-H45 a missing account is typed NOT_FOUND rather than an eligibility refusal", function()
            local eligible, err = funcs.call("kickside.users.binding:credential_eligibility", {
                identifier = assert(crypto.random.uuid()) .. "@allowed.com"})
            test.is_nil(eligible)
            test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
            test.eq(err:details().code, "USER_NOT_FOUND")
        end)
        test.it("RA-H29 link start refuses a forged bot session before creating the provider flow", function()
            local id = fixture(true, true)
            local tokens = assert(security.token_store("kickside.users.security:tokens"))
            local token = assert(tokens:create(security.new_actor(id, {user_id = id}),
                assert(security.named_scope("app.security:admin")), {expiration = "1h"}))
            local gateway = assert(registry.get("app:gateway"))
            local port = assert(tostring(gateway.data.addr):match(":(%d+)$"))
            local response, err = http_client.post("http://127.0.0.1:" .. port .. "/api/v1/sso/oidc/link", {
                headers = {["Authorization"] = "Bearer " .. token}, body = "{}"})
            local deleted, delete_err = index.discard_minted(token)
            tokens:close()
            test.is_nil(delete_err)
            test.not_nil(deleted)
            test.is_nil(err)
            test.eq(response.status_code, 401, tostring(response.body))
            local body = assert(json.decode(response.body))
            test.is_false(body.success)
            test.eq(body.error, "Authentication required")
            test.eq(body.details, "You must be authenticated to access this endpoint")
            test.is_nil(body.url)
            test.is_nil(response.headers["Set-Cookie"])
        end)
        test.it("RA-H29 explicit account linking refuses an admin-group bot before creating a provider identity", function()
            local id = fixture(true, false)
            local linked, err = provisioner.link(id, identity(id, "explicit"))
            test.is_nil(linked)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.eq(err:details().code, "account_credential_ineligible")
            test.eq(identities.count_by_user(id), 0)
            no_sessions(id)
            no_provider_group(id)
        end)
        test.it("RA-H29 idempotent linking cannot return a seeded bot provider identity", function()
            local id = fixture(true, true)
            local info = identity(id, "existing")
            test.not_nil((identities.create({provider = info.provider, subject = info.subject,
                user_id = id, email = info.email, email_verified = true})))
            local linked, err = provisioner.link(id, info)
            test.is_nil(linked)
            test.not_nil(err)
            test.eq(identities.count_by_user(id), 1)
            no_sessions(id)
        end)
        test.it("RA-H29 existing-subject login refuses both credential forms without changing provider identity or groups", function()
            for _, passwordless in ipairs({false, true}) do
                local id = fixture(true, passwordless)
                local info = identity(id, "subject")
                test.not_nil((identities.create({provider = info.provider, subject = info.subject,
                    user_id = id, email = info.email, email_verified = true})))
                local before = assert(identities.find_by_subject(info.provider, info.subject))
                local user, err = provisioner.resolve(info)
                test.is_nil(user)
                test.not_nil(err)
                local after = assert(identities.find_by_subject(info.provider, info.subject))
                test.eq(after.last_login_at, before.last_login_at)
                no_sessions(id)
                no_provider_group(id)
            end
        end)
        test.it("RA-H29 verified email matching refuses bots before attempting account auto-creation", function()
            local id = fixture(true, true)
            local user, err = provisioner.resolve(identity(id, "email"))
            test.is_nil(user)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.eq(err:details().code, "account_credential_ineligible")
            test.contains(tostring(err), "Authentication failed")
            test.eq(identities.count_by_user(id), 0)
            no_sessions(id)
            no_provider_group(id)
        end)
        test.it("RA-H29 pending bot provisioning neither activates nor reconciles provider groups", function()
            local id = fixture(true, true)
            execute(sql.builder.update("app_users"):set("status", "pending"):where("user_id = ?", id))
            local info = identity(id, "pending")
            test.not_nil((identities.create({provider = info.provider, subject = info.subject,
                user_id = id, email = info.email, email_verified = true})))
            local user, err = provisioner.resolve(info)
            test.is_nil(user)
            test.not_nil(err)
            test.eq(assert(users.get(id)).status, "pending")
            no_sessions(id)
            no_provider_group(id)
        end)
        test.it("RA-H28 direct SSO session mint refuses a bot without releasing a token", function()
            local id = fixture(true, true)
            local minted, err = session.mint({user_id = id}, {sso_provider = "oidc"})
            test.is_nil(minted)
            test.not_nil(err)
            no_sessions(id)
        end)
        test.it("RA-H02 unmarked passwordless humans link, reconcile and mint normally", function()
            local id = fixture(false, true)
            local info = identity(id, "human")
            local linked, link_err = provisioner.link(id, info)
            test.is_nil(link_err)
            test.not_nil(linked)
            local user, err = provisioner.resolve(info)
            test.is_nil(err)
            test.eq(user.user_id, id)
            local minted, mint_err = session.mint(user, {sso_provider = "oidc"})
            test.is_nil(mint_err)
            test.not_nil(minted.token)
            test.eq(assert(users.get(id)).password_hash, "!sso:no-password")
        end)
        test.it("redacts internal SQL/table errors from HTTP 500 JSON and OAuth callback redirects", function()
            local id = fixture(false, true)
            local minted, mint_err = session.mint({user_id = id}, {sso_provider = "oidc"})
            test.is_nil(mint_err)
            local gateway = assert(registry.get("app:gateway"))
            local port = assert(tostring(gateway.data.addr):match(":(%d+)$"))
            local host = "http://127.0.0.1:" .. port

            local db = assert(sql.get("app:db"))
            local _, rename_ident_err = db:execute("ALTER TABLE app_user_identities RENAME TO sso_hidden_identities_test")
            test.is_nil(rename_ident_err)

            local conn_res, conn_err = http_client.get(host .. "/api/v1/sso/connections", {
                headers = {["Authorization"] = "Bearer " .. minted.token},
            })
            local _, restore_ident_err = db:execute("ALTER TABLE sso_hidden_identities_test RENAME TO app_user_identities")
            test.is_nil(restore_ident_err)
            test.is_nil(conn_err)
            test.eq(conn_res.status_code, 500)
            local conn_body = assert(json.decode(conn_res.body))
            test.is_false(conn_body.success)
            test.eq(conn_body.error, "Failed to load connections")
            test.is_nil(tostring(conn_res.body):find("app_user_identities", 1, true))
            test.is_nil(tostring(conn_res.body):find("no such table", 1, true))

            -- OAuth callback redirect must also redact internal DB outages into a safe message.
            local _, rename_bot_err = db:execute("ALTER TABLE app_user_bot_accounts RENAME TO sso_hidden_bot_table")
            test.is_nil(rename_bot_err)
            local location = complete_callback(id, "outage-redirect", assert(crypto.random.uuid()), nil)
            local _, restore_bot_err = db:execute("ALTER TABLE sso_hidden_bot_table RENAME TO app_user_bot_accounts")
            db:release()
            test.is_nil(restore_bot_err)

            local err_fragment = location:match("#sso_error=(.+)$")
            test.not_nil(err_fragment, location)
            local decoded = assert(http_client.decode_uri(err_fragment))
            test.eq(decoded, "Authentication failed")
            test.is_nil(decoded:find("app_user_bot_accounts", 1, true))
            test.is_nil(decoded:find("DB_OPERATION_FAILED", 1, true))
        end)
        test.it("ignores spoofed X-Forwarded-Host on /start and blocks backslash open redirects on /callback", function()
            local id = fixture(false, true)
            restore_registry_version = assert(registry.current_version())
            local host = update_descriptor("kickside.sso.providers.github:provider", function() end, {})

            -- Spoofed X-Forwarded-Host must not poison redirect_uri in the IdP Location header,
            -- and backslash redirect targets must be sanitized at /start before storing the flow.
            local start_res, start_err = http_client.get(host .. "/api/public/sso/github/start?redirect=%2F%5Cevil.attacker.com", {
                headers = {
                    ["X-Forwarded-Host"] = "evil.attacker.com",
                    ["X-Forwarded-Proto"] = "http",
                },
            })
            test.is_nil(start_err)
            test.eq(start_res.status_code, 200, tostring(start_res.body))
            local auth_url = tostring(start_res.url or "")
            test.is_nil(auth_url:find("evil.attacker.com", 1, true), auth_url)
            test.not_nil(auth_url:find("127.0.0.1", 1, true), auth_url)
            local start_state = auth_url:match("[?&]state=([^&]+)")
            test.not_nil(start_state, auth_url)
            local saved_flow, flow_err = flows.take(start_state)
            test.is_nil(flow_err, tostring(flow_err))
            test.not_nil(saved_flow)
            test.eq(saved_flow.post_login, "/")

            -- Even if a flow record holds a backslash redirect target, callback must fall back to "/"
            -- and never forward #sso_token= to an external host.
            local code = oauth_fixture.issue({subject = assert(crypto.random.uuid()), email = id .. "@allowed.com"})
            local state = assert(crypto.random.uuid())
            local stored, store_err = flows.put(state, {
                provider = "github",
                redirect_uri = "http://fixture/callback",
                post_login = "/\\evil.attacker.com",
                mode = "login",
            })
            test.is_nil(store_err, tostring(store_err))
            test.is_true(stored)
            local cb_res, cb_err = http_client.get(host .. "/api/public/sso/github/callback?state=" .. state .. "&code=" .. code, {
                headers = {Cookie = consts.FLOW_COOKIE .. "=" .. state},
            })
            oauth_fixture.cleanup(code)
            test.is_nil(cb_err)
            local cb_url = tostring(cb_res.url or "")
            test.is_nil(cb_url:find("evil.attacker.com", 1, true), cb_url)
            test.not_nil(cb_url:match("^http://127%.0%.0%.1:%d+/#sso_token="), cb_url)
        end)
    end)
end)}
