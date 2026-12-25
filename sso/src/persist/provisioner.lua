-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Maps a verified provider identity to a local account: find by linked identity,
-- else link to an account with the same verified email, else auto-create (when
-- enabled and the email domain is allowed), else deny. All account reads, the
-- passwordless create, group assignment, and reconciliation go through the
-- kickside.users:user_provisioning seam -- this module never touches the users
-- repositories or schema directly. Only the identity link table is SSO-owned.

local contract = require("contract")
local eligibility = require("credential_eligibility")
local errors = require("errors")

local consts = require("sso_consts")
local config = require("sso_config")
local identities_repo = require("identities_repo")

type IdentityRow = {
    id: string,
    provider: string,
    subject: string,
    user_id: string,
    email: string?,
    email_verified: boolean,
    created_at: string?,
    last_login_at: string?,
}

type ProvisionedUser = {
    user_id: string,
    email: string?,
    status: string?,
    has_password: boolean?,
    provisioning_pending: boolean?,
}

type ExternalIdentity = {
    provider: string,
    subject: unknown,
    email: string?,
    email_verified: boolean?,
    name: string?,
    groups: { string }?,
    keep_groups: boolean?,
}

type PendingPlan = {
    default_group: unknown,
    source: string,
    group_ids: { string },
}

type ProvisioningClient = {
    get_user: (self: ProvisioningClient, req: { identifier: string }) -> { ok: boolean?, user: ProvisionedUser?, error: unknown? }?,
    complete_passwordless_user: (self: ProvisioningClient, req: {
        identifier: string,
        default_group: unknown,
        source: string,
        group_ids: { string },
    }) -> { ok: boolean?, error: unknown? }?,
    apply_sourced_groups: (self: ProvisioningClient, req: {
        identifier: string,
        source: string,
        group_ids: { string },
    }) -> { ok: boolean?, error: unknown? }?,
    create_passwordless_user: (self: ProvisioningClient, req: {
        email: string?,
        full_name: string?,
    }) -> { ok: boolean?, user_id: string?, error: unknown? }?,
}

local M = {}

local PROVISIONING_CONTRACT = "kickside.users:user_provisioning"

local function wrap_contract_failure(err: unknown, fallback: string, code: string): error
    if type(err) == "userdata" then
        return err :: error
    end
    return consts.new_error(errors.INTERNAL, fallback, code, err)
end

function M.check_credentials(identifier: unknown): (boolean?, error?, boolean?)
    return eligibility.check("kickside.sso:credential_config", identifier)
end

local function provisioning(): (ProvisioningClient?, error?)
    local def, cerr = contract.get(PROVISIONING_CONTRACT)
    if not def then
        return nil, consts.wrap_error(cerr, errors.UNAVAILABLE, "user provisioning contract unavailable", "PROVISIONING_UNAVAILABLE")
    end
    local inst, oerr = def:open()
    if not inst then
        return nil, consts.wrap_error(oerr, errors.UNAVAILABLE, "user provisioning contract unavailable", "PROVISIONING_OPEN_FAILED")
    end
    return inst :: ProvisioningClient, nil
end

-- load_active_user returns the contract user view for an active account, or
-- (nil, err). A non-active account is rejected before any session is minted.
local function load_active_user(identifier: string): (ProvisionedUser?, error?)
    local inst, oerr = provisioning()
    if not inst then return nil, oerr end
    local r = inst:get_user({ identifier = identifier })
    if not r or not r.ok or not r.user then
        return nil, wrap_contract_failure(r and r.error, "user lookup failed", "USER_LOOKUP_FAILED")
    end
    if r.user.status ~= consts.USER_STATUS_ACTIVE then
        return nil, consts.new_error(errors.PERMISSION_DENIED, consts.ERROR.ACCOUNT_INACTIVE, "ACCOUNT_INACTIVE")
    end
    return r.user, nil
end

-- domain_allowed reports whether an email may auto-provision. An empty allowlist
-- denies everything (auto-provision must be opted into explicitly per domain).
local function domain_allowed(email: unknown, allowed: { string }?): boolean
    if not allowed or #allowed == 0 then return false end
    local domain = consts.domain_of(email)
    if not domain then return false end
    for _, d in ipairs(allowed) do
        if d == domain then return true end
    end
    return false
end

-- map_groups turns the IdP group strings on an identity into the internal security
-- groups SSO may assign. group_mapping (admin-curated) is both the translation
-- table AND the allowlist: only its declared target values are assignable, so an
-- IdP can never escalate to a group an admin did not map -- including the admin
-- group, which is granted only when it is an explicit mapping target. Unmapped IdP
-- groups are ignored; a missing or empty groups list yields an empty set.
local function map_groups(idp_groups: { string }?, mapping: { [string]: string }?): { string }
    local desired: { string } = {}
    local seen: { [string]: boolean } = {}
    if type(idp_groups) ~= "table" or type(mapping) ~= "table" then
        return desired
    end

    local allowed: { [string]: boolean } = {}
    for _, target in pairs(mapping) do
        if type(target) == "string" and target ~= "" then allowed[target] = true end
    end

    for _, idp in ipairs(idp_groups) do
        local target = type(idp) == "string" and mapping[idp] or nil
        if type(target) == "string" and target ~= "" and allowed[target] and not seen[target] then
            seen[target] = true
            desired[#desired + 1] = target
        end
    end
    return desired
end

local function pending_plan(identity: ExternalIdentity): (PendingPlan?, error?)
    local g = config.global()
    if not g.auto_provision then
        return nil, consts.new_error(errors.PERMISSION_DENIED, consts.ERROR.PROVISION_DISABLED, "PROVISION_DISABLED")
    end
    if not domain_allowed(identity.email, g.allowed_email_domains) then
        return nil, consts.new_error(errors.PERMISSION_DENIED, consts.ERROR.DOMAIN_NOT_ALLOWED, "DOMAIN_NOT_ALLOWED")
    end
    return {
        default_group = g.default_group,
        source = "sso:" .. identity.provider,
        group_ids = map_groups(identity.groups, g.group_mapping),
    }, nil
end

local function complete_pending(inst: ProvisioningClient, user_id: string, identity: ExternalIdentity, supplied_plan: PendingPlan?): (ProvisionedUser?, error?)
    local plan: PendingPlan? = supplied_plan
    local plan_err: error? = nil
    if not plan then plan, plan_err = pending_plan(identity) end
    if plan_err or not plan then return nil, plan_err end
    local p = plan :: PendingPlan
    local completed = inst:complete_passwordless_user({
        identifier = user_id,
        default_group = p.default_group,
        source = p.source,
        group_ids = p.group_ids,
    })
    if not completed or not completed.ok then
        return nil, wrap_contract_failure(completed and completed.error, "provisioning completion failed", "PROVISIONING_COMPLETION_FAILED")
    end
    return load_active_user(user_id)
end

-- reconcile_sso_groups reconciles the provider-sourced memberships of a user to the
-- mapped set on every login, leaving manual and other-provider memberships intact.
-- An absent groups claim reconciles to empty, dropping the provider's prior grants;
-- an identity marked keep_groups leaves the memberships as they are.
local function reconcile_sso_groups(user_id: string, identity: ExternalIdentity): error?
    if identity.keep_groups then return nil end
    local inst, oerr = provisioning()
    if not inst then return oerr end
    local g = config.global()
    local desired = map_groups(identity.groups, g.group_mapping)
    local r = inst:apply_sourced_groups({
        identifier = user_id,
        source = "sso:" .. identity.provider,
        group_ids = desired,
    })
    if not r or not r.ok then
        return wrap_contract_failure(r and r.error, "group reconciliation failed", "GROUP_RECONCILIATION_FAILED")
    end
    return nil
end

-- finalize reconciles SSO group membership for an active user and returns the user
-- reloaded with the resulting groups, so the minted session reflects the new set.
local function finalize(user_id: string, identity: ExternalIdentity): (ProvisionedUser?, error?)
    local _, uerr = load_active_user(user_id)
    if uerr then return nil, uerr end
    local rerr = reconcile_sso_groups(user_id, identity)
    if rerr then return nil, rerr end
    return load_active_user(user_id)
end

-- resolve turns a verified identity into an active local user, provisioning or
-- linking as policy allows. identity = { provider, subject, email, email_verified,
-- name, groups, keep_groups }. Returns (user, err).
function M.resolve(identity: ExternalIdentity?): (ProvisionedUser?, error?)
    if type(identity) ~= "table" or type(identity.provider) ~= "string" or identity.provider == "" or identity.subject == nil then
        return nil, consts.new_error(errors.INVALID, "provider and subject are required", "IDENTITY_KEY_REQUIRED")
    end
    local ident = identity :: ExternalIdentity

    local inst, oerr = provisioning()
    if not inst then return nil, oerr end

    -- 1. Already linked: log in directly.
    local existing, ferr = identities_repo.find_by_subject(ident.provider, ident.subject)
    if ferr then return nil, ferr end
    if existing then
        local current = inst:get_user({ identifier = existing.user_id })
        if not current or not current.ok or not current.user then
            return nil, wrap_contract_failure(current and current.error, "user lookup failed", "USER_LOOKUP_FAILED")
        end
        local user: ProvisionedUser?
        local uerr: error?
        if current.user.provisioning_pending == true then
            user, uerr = complete_pending(inst, existing.user_id, ident, nil)
        elseif current.user.status ~= consts.USER_STATUS_ACTIVE then
            return nil, consts.new_error(errors.PERMISSION_DENIED, consts.ERROR.ACCOUNT_INACTIVE, "ACCOUNT_INACTIVE")
        else
            user, uerr = finalize(existing.user_id, ident)
        end
        if uerr or not user then return nil, uerr end
        local touched, touch_err = identities_repo.touch_login(existing.id)
        if touch_err or touched ~= true then
            return nil, touch_err or consts.new_error(errors.INTERNAL, "failed to record identity login", "IDENTITY_TOUCH_FAILED")
        end
        return user, nil
    end

    -- Linking and provisioning both require a verified email.
    if not ident.email_verified or type(ident.email) ~= "string" or ident.email == "" then
        return nil, consts.new_error(errors.PERMISSION_DENIED, consts.ERROR.EMAIL_UNVERIFIED, "EMAIL_UNVERIFIED")
    end
    local email = ident.email :: string

    -- 2. Link to an existing account with the same verified email.
    local eligible, eligibility_err, guard_bound = M.check_credentials(email)
    if eligibility_err then
        local details = eligibility_err:details()
        if not errors.is(eligibility_err, errors.NOT_FOUND) or type(details) ~= "table"
            or (details :: { code: unknown? }).code ~= "USER_NOT_FOUND" then
            return nil, eligibility_err
        end
    end
    local matched = eligible and inst:get_user({ identifier = email }) or nil
    if guard_bound and (not matched or not matched.ok or not matched.user) then
        return nil, wrap_contract_failure(matched and matched.error, "user lookup failed", "USER_LOOKUP_FAILED")
    end
    if matched and matched.ok and matched.user then
        local matched_user = matched.user
        local plan: PendingPlan? = nil
        local plan_err: error? = nil
        if matched_user.provisioning_pending == true then
            plan, plan_err = pending_plan(ident)
            if plan_err or not plan then return nil, plan_err end
        elseif matched_user.status ~= consts.USER_STATUS_ACTIVE then
            return nil, consts.new_error(errors.PERMISSION_DENIED, consts.ERROR.ACCOUNT_INACTIVE, "ACCOUNT_INACTIVE")
        end
        local _, cerr = identities_repo.create({
            provider = ident.provider,
            subject = ident.subject,
            user_id = matched_user.user_id,
            email = email,
            email_verified = true,
        })
        if cerr then return nil, cerr end
        if plan then
            return complete_pending(inst, matched_user.user_id, ident, plan)
        end
        return finalize(matched_user.user_id, ident)
    end

    -- 3. Auto-provision a new account if policy allows.
    local plan, plan_err = pending_plan(ident)
    if plan_err or not plan then return nil, plan_err end

    local created = inst:create_passwordless_user({ email = email, full_name = ident.name })
    if not created or not created.ok or type(created.user_id) ~= "string" or created.user_id == "" then
        return nil, wrap_contract_failure(created and created.error, "failed to create account", "USER_CREATE_FAILED")
    end
    local user_id = created.user_id :: string

    local _, cerr = identities_repo.create({
        provider = ident.provider,
        subject = ident.subject,
        user_id = user_id,
        email = email,
        email_verified = true,
    })
    if cerr then return nil, cerr end
    return complete_pending(inst, user_id, ident, plan)
end

-- link attaches a provider identity to an already-authenticated user (the account
-- settings "connect" flow). Rejects an identity already bound elsewhere.
function M.link(user_id: unknown, identity: ExternalIdentity?): (IdentityRow?, error?)
    if type(user_id) ~= "string" or user_id == "" or type(identity) ~= "table"
        or type(identity.provider) ~= "string" or identity.provider == "" or identity.subject == nil then
        return nil, consts.new_error(errors.INVALID, "user_id, provider and subject are required", "LINK_FIELDS_REQUIRED")
    end
    local uid = user_id :: string
    local ident = identity :: ExternalIdentity

    local eligible, eligibility_err = M.check_credentials(uid)
    if not eligible then return nil, eligibility_err end

    local existing, ferr = identities_repo.find_by_subject(ident.provider, ident.subject)
    if ferr then return nil, ferr end
    if existing then
        if existing.user_id == uid then return existing, nil end
        return nil, consts.new_error(errors.CONFLICT, "This provider account is already linked to another user", "IDENTITY_ALREADY_LINKED")
    end

    return identities_repo.create({
        provider = ident.provider,
        subject = ident.subject,
        user_id = uid,
        email = ident.email,
        email_verified = ident.email_verified and true or false,
    })
end

-- unlink removes a provider link, refusing to strip the only sign-in method from a
-- passwordless account (which would lock the user out).
function M.unlink(user_id: unknown, provider: unknown): (boolean, error?)
    if type(user_id) ~= "string" or user_id == "" or type(provider) ~= "string" or provider == "" then
        return false, consts.new_error(errors.INVALID, "user_id and provider are required", "UNLINK_FIELDS_REQUIRED")
    end
    local uid = user_id :: string

    local inst, oerr = provisioning()
    if not inst then return false, oerr end

    local r = inst:get_user({ identifier = uid })
    if not r or not r.ok or not r.user then
        return false, wrap_contract_failure(r and r.error, "user lookup failed", "USER_LOOKUP_FAILED")
    end

    if not r.user.has_password then
        local count, cerr = identities_repo.count_by_user(uid)
        if cerr then return false, cerr end
        if count <= 1 then
            return false, consts.new_error(errors.CONFLICT, consts.ERROR.LAST_CREDENTIAL, "LAST_CREDENTIAL")
        end
    end

    return identities_repo.delete_for_user_provider(uid, provider)
end

return M
