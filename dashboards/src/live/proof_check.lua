-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The proof of a sender, checked as a function so that the subscription service can put a deadline on it
-- (src/live/proof.lua). It runs with the security context of the service. It validates the bearer token,
-- compares the claimed user and the owner of the subscription with the token's actor, and runs the view check
-- as that actor and scope.
--
-- input: { token, claimed, need_sub, owner, view, page }
-- answer: { user } when the sender is proven, or { error } with unauthorized, not_found or denied.
-- The order matters. A sender without a valid token learns nothing. A sender with a valid token who names a
-- subscription of another viewer gets the answer for an unknown subscription (not_found) before any check
-- of the page, so the answer shows nothing about the subscription.
local security = require("security")
local funcs = require("funcs")
local logger = require("logger")
local token_lib = require("live_token")

local CHECK_FUNC = "kickside.dashboards:live_view_check"

local function validate(token)
    if type(token) ~= "string" or token == "" then
        return nil
    end
    local ok, store_id = pcall(token_lib.store_id)
    if not ok or not store_id then
        logger:warn("dashboards: live cannot find the token store of the router, so no request has a proof")
        return nil
    end
    local store, serr = security.token_store(store_id)
    if not store then
        logger:warn("dashboards: live cannot open the token store", { error = tostring(serr) })
        return nil
    end
    local actor, scope, verr = store:validate(token)
    store:close()
    if verr or not actor or not scope then
        return nil
    end
    local id = actor:id()
    if type(id) ~= "string" or id == "" then
        return nil
    end
    return actor, scope
end

-- True when the actor may view the page: access.can("view") in the security context of the token.
local function may_view(actor, scope, page_id)
    if type(page_id) ~= "string" or page_id == "" then
        return false
    end
    local executor, xerr = funcs.new()
    if not executor then
        logger:warn("dashboards: live cannot run the view check as the viewer", { error = tostring(xerr) })
        return false
    end
    local as_actor, aerr = executor:with_actor(actor)
    if not as_actor then
        logger:warn("dashboards: live cannot run the view check as the viewer", { error = tostring(aerr) })
        return false
    end
    local with_scope, serr = as_actor:with_scope(scope)
    if not with_scope then
        logger:warn("dashboards: live cannot run the view check as the viewer", { error = tostring(serr) })
        return false
    end
    local out, err = with_scope:call(CHECK_FUNC, { page_id = page_id })
    if err or type(out) ~= "table" then
        logger:warn("dashboards: live view check failed", { error = tostring(err) })
        return false
    end
    return out.view == true and out.user == actor:id()
end

local function check(input)
    input = type(input) == "table" and input or {}
    local actor, scope = validate(input.token)
    if not actor then
        return { error = "unauthorized" }
    end
    local id = actor:id()
    -- A claim of another user is not a proof. The claim is only compared.
    if input.claimed ~= nil and input.claimed ~= id then
        return { error = "unauthorized" }
    end
    if input.need_sub and input.owner ~= id then
        return { error = "not_found" }
    end
    if input.view and not may_view(actor, scope, input.page) then
        return { error = "denied" }
    end
    return { user = id }
end

return { check = check }
