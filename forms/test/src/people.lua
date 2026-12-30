-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Persisted workspace users with the composed scope of their groups.
local contract = require("contract")
local funcs = require("funcs")
local http = require("http_client")
local json = require("json")
local process = require("process")
local security = require("security")
local system = require("system")
local time = require("time")
local uuid = require("uuid")
local identity = require("identity")
local reconcile = require("reconcile")
local M = {MEMBERS = "kickside.security.groups:members"}
local PROJECTOR = "kickside.security.service:scope_projection.service"
local projected = false

local function project()
    if projected then return end
    local deadline = time.now():add(30 * time.SECOND)
    while not process.registry.lookup(PROJECTOR) do
        assert(time.now():before(deadline), "scope projection service did not register")
        time.sleep("50ms")
    end
    assert(reconcile.trigger())
    projected = true
end

function M.scope(groups)
    project()
    local resolved = assert(funcs.call("kickside.security.runtime:resolve_groups", {groups = groups}))
    return assert(identity.scope_from_groups(resolved.groups, resolved.policy_ids))
end

local function address(service)
    local state = assert(system.supervisor.state(service))
    return "http://" .. assert(state.details:match("^service listening on (127%.0%.0%.1:[1-9]%d*)$"), state.details)
end

function M.send(service, method, path, body, headers)
    return assert(http.request(method, address(service) .. path, {body = body, headers = headers}))
end

function M.person(groups)
    groups = groups or {M.MEMBERS}
    local provisioning = assert(assert(contract.get("kickside.users:user_provisioning")):open())
    local created = assert(provisioning:create_passwordless_user({
        email = uuid.v4() .. "@example.org", full_name = "Forms fixture"}))
    assert(created.ok, tostring(created.error))
    local id = assert(created.user_id)
    local completed = assert(provisioning:complete_passwordless_user({
        identifier = id, source = "forms-harness", group_ids = groups}))
    assert(completed.ok, tostring(completed.error))
    local actor = assert(security.new_actor(id, {user_id = id, status = "active", security_groups = groups}))
    local scope = M.scope(groups)
    local tokens = assert(security.token_store("kickside.users.security:tokens"))
    local token = assert(tokens:create(actor, scope, {expiration = "1h"}))
    tokens:close()
    local person = {id = id, actor = actor, scope = scope, token = token}
    function person.request(method, path, body)
        local response = M.send("app:gateway", method, path, body and assert(json.encode(body)) or nil,
            {Authorization = "Bearer " .. token, ["Content-Type"] = "application/json"})
        return response.status_code, response.body
    end
    function person.call(target, input, policy)
        local with = policy and scope:with(assert(security.policy(policy))) or scope
        return funcs.new():with_actor(actor):with_scope(with):call(target, input)
    end
    return person
end

return M
