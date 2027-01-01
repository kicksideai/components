-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Sign-in by email address through the public start and callback endpoints with a
-- directory provider that serves one tenant or many.
local test = require("test")
local registry = require("registry")
local http_client = require("http_client")
local json = require("json")
local crypto = require("crypto")
local contract = require("contract")
local security = require("security")
local users = require("user_repo")
local groups = require("user_groups_repo")
local lifecycle = require("user_lifecycle_repo")
local identities = require("identities_repo")
local session = require("sso_session")
local consts = require("sso_consts")
local oauth_fixture = require("oauth_fixture")
local jwks_fixture = require("oidc_jwks_fixture")

local PROVIDER = "directory"
local NS = "kickside.sso.providers.directory"
local SHARED = "organizations"
local HOME = "home-tenant"
local OTHER = "other-tenant"
local DOMAIN = "directory-allowed.com"
local MEMBERS = "kickside.security.groups:members"

local settings
local saved_settings = {}
local accounts = {}

local function set(ns, key, value)
    local result = settings:set({ namespace = ns, key = key, value = value })
    test.is_true(result.success, key .. ": " .. tostring(result.error and json.encode(result.error)))
end

local function account(admin)
    local id = assert(crypto.random.uuid())
    local email = id .. "@" .. DOMAIN
    local user, err = users.create({ user_id = id, email = email, password = "sso-email-fixture-password", status = "active" })
    test.is_nil(err)
    test.not_nil(user)
    accounts[#accounts + 1] = id
    test.not_nil((groups.assign_user_to_group(id, admin and "app.security:admin" or "app.security:user")))
    return id, email
end

local function host()
    local port = assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
    return "http://127.0.0.1:" .. port
end

-- callback completes a started flow with an id_token the tenant issued and returns
-- the decoded outcome the browser lands on.
local function callback(authorize_url, tenant, claims, userinfo, provider)
    local state = assert(authorize_url:match("[?&]state=([^&]+)"), authorize_url)
    local token_claims = {
        iss = oauth_fixture.issuer(tenant), tid = tenant, aud = "fixture-client",
        nonce = assert(authorize_url:match("[?&]nonce=([^&]+)")), exp = os.time() + 60,
        _header = { kid = jwks_fixture.ec_jwk.kid },
    }
    for name, value in pairs(claims) do token_claims[name] = value end
    oauth_fixture.set_jwks({ jwks_fixture.ec_jwk })
    local code = oauth_fixture.issue({ id_token = jwks_fixture.sign_es256(token_claims), userinfo = userinfo or {} })
    local reply, err = http_client.get(host() .. "/api/public/sso/" .. (provider or PROVIDER) .. "/callback?state=" .. state .. "&code=" .. code, {
        headers = { Cookie = consts.FLOW_COOKIE .. "=" .. state },
    })
    oauth_fixture.cleanup(code)
    test.is_nil(err, tostring(err))
    test.eq(reply.status_code, 200, tostring(reply.body))
    local outcome, value = reply.url:match("#(sso_%a+)=(.+)$")
    return outcome, value and assert(http_client.decode_uri(value)) or reply.url
end

local function sign_in(tenant, claims, userinfo, provider)
    local reply, err = http_client.get(host() .. "/api/public/sso/" .. (provider or PROVIDER) .. "/start?redirect=/api/public/fixture/landing")
    test.is_nil(err, tostring(err))
    test.eq(reply.status_code, 200, tostring(reply.body))
    return callback(reply.url, tenant, claims, userinfo, provider)
end

local function refused(outcome, value)
    test.eq(outcome, "sso_error", "signed in: " .. tostring(value))
    test.eq(value, consts.ERROR.EMAIL_UNVERIFIED)
end

local function signed_in_as(user_id, outcome, value)
    test.eq(outcome, "sso_token", tostring(value))
    local tokens = assert(security.token_store("kickside.users.security:tokens"))
    local actor, _, err = tokens:validate(value)
    tokens:close()
    test.is_nil(err)
    test.eq(actor:id(), user_id)
end

local function is_admin(user_id)
    for _, group in ipairs(assert(groups.get_user_groups(user_id)).groups) do
        if group == "app.security:admin" then return true end
    end
    return false
end

local function subject()
    return assert(crypto.random.uuid())
end

local run = test.run_cases(function()
    test.describe("sign-in by email address", function()
        test.before_all(function()
            settings = assert(assert(contract.get("kickside.settings:settings"))
                :with_actor(security.new_actor("test", {}))
                :with_scope(assert(security.new_scope({ assert(security.policy("app:admin_scope")) }))):open())
            for _, item in ipairs({
                { "kickside.sso", consts.KEY.AUTO_PROVISION, true },
                { "kickside.sso", consts.KEY.ALLOWED_EMAIL_DOMAINS, { DOMAIN } },
                { "kickside.sso", consts.KEY.GROUP_CLAIM_NAME, "groups" },
                { "kickside.sso", consts.KEY.GROUP_MAPPING, {} },
                { NS, "client_id", "fixture-client" },
                { NS, "client_secret", "fixture-secret" },
                { NS, "enabled", true },
            }) do
                local previous = settings:get({ namespace = item[1], key = item[2] })
                test.is_true(previous.success, tostring(previous.error))
                table.insert(saved_settings, 1, { item[1], item[2], previous.value })
                set(item[1], item[2], item[3])
            end
        end)
        test.after_all(function()
            for _, item in ipairs(saved_settings) do set(item[1], item[2], item[3]) end
        end)
        test.before_each(function()
            set(NS, "tenant", SHARED)
            set(NS, "trust_email", true)
        end)
        test.after_each(function()
            for _, id in ipairs(accounts) do
                local deleted, err = lifecycle.delete(id)
                test.is_nil(err)
                test.not_nil(deleted)
            end
            accounts = {}
        end)

        for role, admin in pairs({ member = false, administrator = true }) do
            test.it("asks an existing " .. role .. " for a confirmed address when tenants share an issuer", function()
                local id, email = account(admin)
                refused(sign_in(OTHER, { sub = subject(), email = email }))
                test.eq(identities.count_by_user(id), 0)
            end)
        end

        test.it("counts only the claim the provider names when tenants share an issuer", function()
            local id, email = account(true)
            refused(sign_in(OTHER, { sub = subject(), email = email, email_verified = true }))
            test.eq(identities.count_by_user(id), 0)
        end)

        test.it("creates an account only for a confirmed address", function()
            local email = subject() .. "@" .. DOMAIN
            local outcome, value = sign_in(OTHER, { sub = subject(), email = email })
            local created = users.get(email)
            if created then accounts[#accounts + 1] = created.user_id end
            refused(outcome, value)
            test.is_nil(created)
        end)

        test.it("asks for a confirmed address when the provider declares its issuer shared", function()
            set(NS, "tenant", "everyone")
            local id, email = account(false)
            refused(sign_in("everyone", { sub = subject(), email = email }))
            test.eq(identities.count_by_user(id), 0)
        end)

        test.it("accepts an address confirmed by the claim the provider names", function()
            for _, confirmed in ipairs({ true, "1" }) do
                local id, email = account(false)
                signed_in_as(id, sign_in(OTHER, { sub = subject(), email = email, directory_email_confirmed = confirmed }))
            end
        end)

        test.it("asks for a confirmed address when the named claim denies it", function()
            for _, denied in ipairs({ false, "0" }) do
                local _, email = account(false)
                refused(sign_in(OTHER, { sub = subject(), email = email, directory_email_confirmed = denied }))
            end
        end)

        test.it("creates an account for a confirmed address of an allowed domain", function()
            local email = subject() .. "@" .. DOMAIN
            local outcome, value = sign_in(OTHER, { sub = subject(), email = email, directory_email_confirmed = true })
            local created = users.get(email)
            test.not_nil(created, tostring(value))
            accounts[#accounts + 1] = created.user_id
            signed_in_as(created.user_id, outcome, value)
        end)

        test.it("signs a linked person in whatever the address says", function()
            local id, email = account(false)
            local sub = subject()
            test.not_nil((identities.create({ provider = PROVIDER, subject = sub, user_id = id, email = email, email_verified = true })))
            signed_in_as(id, sign_in(OTHER, { sub = sub, email = email }))
            signed_in_as(id, sign_in(OTHER, { sub = sub }))
        end)

        test.it("connects a provider to a signed-in account and then signs in with it", function()
            local id, email = account(false)
            local minted = assert(session.mint({ user_id = id }, { sso_provider = PROVIDER }))
            local reply = assert(http_client.post(host() .. "/api/v1/sso/" .. PROVIDER .. "/link?redirect=/api/public/fixture/landing", {
                headers = { Authorization = "Bearer " .. minted.token }, body = "{}",
            }))
            test.eq(reply.status_code, 200, tostring(reply.body))
            local sub = subject()
            local outcome, value = callback(assert(json.decode(reply.body)).url, OTHER, { sub = sub, email = email })
            test.eq(outcome, "sso_linked", tostring(value))
            signed_in_as(id, sign_in(OTHER, { sub = sub, email = email }))
        end)

        test.it("lets a member connect, see and remove a provider of their own", function()
            local id, email = account(false)
            test.not_nil((groups.assign_user_to_group(id, MEMBERS)))
            test.not_nil((groups.remove_user_from_group(id, "app.security:user")))
            local tokens = assert(security.token_store("kickside.users.security:tokens"))
            local token = assert(tokens:create(security.new_actor(id, { user_id = id }),
                assert(security.named_scope(MEMBERS)), { expiration = "5m" }))
            tokens:close()
            local function member(method, path)
                local reply = assert(http_client.request(method, host() .. "/api/v1/sso" .. path, {
                    headers = { Authorization = "Bearer " .. token }, body = method ~= "GET" and "{}" or nil,
                }))
                test.eq(reply.status_code, 200, method .. " " .. path .. ": " .. tostring(reply.body))
                return assert(json.decode(reply.body))
            end
            local started = member("POST", "/" .. PROVIDER .. "/link?redirect=/api/public/fixture/landing")
            local outcome, value = callback(started.url, OTHER, { sub = subject(), email = email })
            test.eq(outcome, "sso_linked", tostring(value))
            test.eq(identities.count_by_user(id), 1)
            test.contains(json.encode(member("GET", "/connections")), PROVIDER)
            member("DELETE", "/" .. PROVIDER .. "/link")
            test.eq(identities.count_by_user(id), 0)
        end)

        test.it("signs in through an issuer on a private address that only an administrator enters", function()
            local OIDC_NS = "kickside.sso.providers.oidc"
            local issuer = host() .. "/api/public/fixture/directory/" .. HOME .. "/v2.0"
            local id, email = account(false)
            test.not_nil((groups.assign_user_to_group(id, MEMBERS)))
            test.not_nil((groups.remove_user_from_group(id, "app.security:user")))
            local administrator = account(true)
            local function put_issuer(user_id, group)
                local tokens = assert(security.token_store("kickside.users.security:tokens"))
                local token = assert(tokens:create(security.new_actor(user_id, { user_id = user_id }),
                    assert(security.named_scope(group)), { expiration = "5m" }))
                tokens:close()
                return assert(http_client.request("PUT", host() .. "/api/v1/settings", {
                    headers = { Authorization = "Bearer " .. token },
                    body = assert(json.encode({ namespace = OIDC_NS, key = "issuer", value = issuer })),
                })).status_code
            end
            local function stored_issuer()
                return settings:get({ namespace = OIDC_NS, key = "issuer" }).value
            end
            local before = stored_issuer()

            test.eq(put_issuer(id, MEMBERS), 403)
            test.eq(stored_issuer(), before)
            local as_member = assert(assert(contract.get("kickside.settings:settings"))
                :with_actor(security.new_actor(id, { user_id = id }))
                :with_scope(assert(security.new_scope({
                    assert(security.policy("kickside.settings.security:module_access")),
                    assert(security.policy("app:member_contract_methods")),
                }))):open())
            local refusal = as_member:set({ namespace = OIDC_NS, key = "issuer", value = issuer })
            test.is_false(refusal.success)
            test.contains(tostring(refusal.error), "admin settings write access is required")
            test.eq(stored_issuer(), before)

            test.eq(put_issuer(administrator, "app.security:admin"), 200)
            test.eq(stored_issuer(), issuer)
            set(OIDC_NS, "client_id", "fixture-client")
            set(OIDC_NS, "client_secret", "fixture-secret")
            set(OIDC_NS, "enabled", true)
            local outcome, value = sign_in(HOME, { sub = subject() }, nil, "oidc")
            local sub = subject()
            local confirmed, token = sign_in(HOME, { sub = sub }, { sub = sub, email = email, email_verified = true }, "oidc")
            local other_user, mismatch = sign_in(HOME, { sub = subject() }, { sub = sub, email = email, email_verified = true }, "oidc")
            set(OIDC_NS, "enabled", false)
            for _, key in ipairs({ "client_id", "client_secret" }) do set(OIDC_NS, key, "") end
            set(OIDC_NS, "issuer", before)
            test.eq(outcome, "sso_error", tostring(value))
            signed_in_as(id, confirmed, token)
            test.eq(other_user, "sso_error", tostring(mismatch))
        end)

        for _, claim in ipairs({ "groups", "roles" }) do
            test.it("maps the " .. claim .. " claim of the fixed tenant", function()
                set(NS, "tenant", HOME)
                set("kickside.sso", consts.KEY.GROUP_CLAIM_NAME, claim)
                set("kickside.sso", consts.KEY.GROUP_MAPPING, { Admin = "app.security:admin" })
                local id, email = account(false)
                signed_in_as(id, sign_in(HOME, { sub = subject(), email = email, [claim] = { "Admin" } }))
                test.is_true(is_admin(id))
            end)

            test.it("applies no " .. claim .. " mapping to a linked person when tenants share an issuer", function()
                set("kickside.sso", consts.KEY.GROUP_CLAIM_NAME, claim)
                set("kickside.sso", consts.KEY.GROUP_MAPPING, { Admin = "app.security:admin" })
                local id, email = account(false)
                local sub = subject()
                test.not_nil((identities.create({ provider = PROVIDER, subject = sub, user_id = id, email = email, email_verified = true })))
                signed_in_as(id, sign_in(OTHER, { sub = sub, email = email, [claim] = { "Admin" } }))
                test.is_false(is_admin(id))
            end)

            test.it("applies no " .. claim .. " mapping to a new person when tenants share an issuer", function()
                set("kickside.sso", consts.KEY.GROUP_CLAIM_NAME, claim)
                set("kickside.sso", consts.KEY.GROUP_MAPPING, { Admin = "app.security:admin" })
                local email = subject() .. "@" .. DOMAIN
                sign_in(OTHER, { sub = subject(), email = email, directory_email_confirmed = true, [claim] = { "Admin" } })
                local created = assert(users.get(email))
                accounts[#accounts + 1] = created.user_id
                test.is_false(is_admin(created.user_id))
            end)
        end

        test.it("leaves the groups a person has while tenants share an issuer", function()
            set("kickside.sso", consts.KEY.GROUP_CLAIM_NAME, "groups")
            set("kickside.sso", consts.KEY.GROUP_MAPPING, { Admin = "app.security:admin" })
            set(NS, "tenant", HOME)
            local id, email = account(false)
            local sub = subject()
            signed_in_as(id, sign_in(HOME, { sub = sub, email = email, groups = { "Admin" } }))
            test.is_true(is_admin(id))
            set(NS, "tenant", SHARED)
            signed_in_as(id, sign_in(HOME, { sub = sub, email = email }))
            test.is_true(is_admin(id))
            set(NS, "tenant", HOME)
            signed_in_as(id, sign_in(HOME, { sub = sub, email = email }))
            test.is_false(is_admin(id))
        end)

        test.it("reports to an administrator whether the group mapping applies to a provider", function()
            local id = account(true)
            local minted = assert(session.mint({ user_id = id }, { sso_provider = PROVIDER }))
            local function applies()
                local reply = assert(http_client.get(host() .. "/api/v1/sso/providers", {
                    headers = { Authorization = "Bearer " .. minted.token },
                }))
                test.eq(reply.status_code, 200, tostring(reply.body))
                for _, provider in ipairs(assert(json.decode(reply.body)).providers) do
                    if provider.id == PROVIDER then return provider.group_mapping_applies end
                end
                error("provider is not listed")
            end
            set("kickside.sso", consts.KEY.GROUP_MAPPING, {})
            test.is_nil(applies())
            set("kickside.sso", consts.KEY.GROUP_MAPPING, { Admin = "app.security:admin" })
            test.is_false(applies())
            set(NS, "tenant", HOME)
            test.is_true(applies())
        end)

        test.it("gives an administrator a title and a description for every shared setting", function()
            local minted = assert(session.mint({ user_id = account(true) }, { sso_provider = PROVIDER }))
            local reply = assert(http_client.get(host() .. "/api/v1/sso/providers", {
                headers = { Authorization = "Bearer " .. minted.token },
            }))
            test.eq(reply.status_code, 200, tostring(reply.body))
            local settings_by_id = assert(json.decode(reply.body)).settings
            for _, key in pairs(consts.KEY) do
                local setting = settings_by_id["kickside.sso|" .. key]
                test.not_nil(setting, key)
                test.is_true(type(setting.title) == "string" and setting.title ~= "", key .. " has no title")
                test.is_true(type(setting.description) == "string" and setting.description ~= "", key .. " has no description")
            end
        end)

        test.it("trusts the addresses of one fixed tenant", function()
            set(NS, "tenant", HOME)
            local id, email = account(false)
            signed_in_as(id, sign_in(HOME, { sub = subject(), email = email }))
        end)

        test.it("admits only the people of a fixed tenant", function()
            set(NS, "tenant", HOME)
            local id, email = account(false)
            local sub = subject()
            test.not_nil((identities.create({ provider = PROVIDER, subject = sub, user_id = id, email = email, email_verified = true })))
            local outcome, value = sign_in(OTHER, { sub = sub, email = email })
            test.eq(outcome, "sso_error")
            test.contains(value, "issuer mismatch")
        end)

        test.it("applies a userinfo verdict only to the address it names", function()
            set(NS, "tenant", HOME)
            set(NS, "trust_email", false)
            local id, email = account(true)
            local sub = subject()
            refused(sign_in(HOME, { sub = sub, email = email },
                { sub = sub, email = "someone-else@" .. DOMAIN, email_verified = true }))
            test.eq(identities.count_by_user(id), 0)
            signed_in_as(id, sign_in(HOME, { sub = sub, email = email }, { sub = sub, email = email, email_verified = true }))
        end)

        test.it("matches the userinfo address whatever its letter case", function()
            set(NS, "tenant", HOME)
            set(NS, "trust_email", false)
            local id, email = account(false)
            local sub = subject()
            signed_in_as(id, sign_in(HOME, { sub = sub, email = email:upper() }, { sub = sub, email = email, email_verified = true }))
        end)

        test.it("applies an id_token verdict only to the address it carries", function()
            set(NS, "tenant", HOME)
            set(NS, "trust_email", false)
            local id, email = account(true)
            local sub = subject()
            refused(sign_in(HOME, { sub = sub, email_verified = true }, { sub = sub, email = email }))
            test.eq(identities.count_by_user(id), 0)
        end)

        test.it("takes address and verdict together from userinfo", function()
            set(NS, "tenant", HOME)
            set(NS, "trust_email", false)
            local id, email = account(false)
            local sub = subject()
            signed_in_as(id, sign_in(HOME, { sub = sub }, { sub = sub, email = email, email_verified = true }))
        end)
    end)
end)

return { run = run }
