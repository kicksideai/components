-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
local repository = require("repository")
local definitions = require("definitions")
local notify = require("notify")
local mutations = {save=true,publish=true,withdraw=true,invite=true,revoke=true,erase=true}
local M = {}

local function response(code, data)
    return {status=code, body=data}
end

local function actor_for(resource: string)
    local actor = security.actor()
    if actor and security.can("access", resource) then return actor:id() end
end

local function denied()
    return nil, errors.new({kind=errors.PERMISSION_DENIED, message="Forms permission required."})
end

function M.admin(body)
    local actor = actor_for("kickside.forms:admin.endpoint")
    if not actor then return denied() end
    if body.action=="resolve" then return response(definitions.resolve(body.ref)) end
    local code, data = repository.admin(body,actor,security.can("access","kickside.forms:all_forms") == true)
    if code == 200 and mutations[body.action] then notify.changed() end
    return response(code,data)
end

function M.respond(body)
    local actor = actor_for("kickside.forms:respond.endpoint")
    if not actor then return denied() end
    local code, data = repository.respond(body,actor)
    if code == 201 then notify.changed() end
    return response(code,data)
end

function M.public(input)
    local actor = security.actor()
    if not actor or actor:id()~="system:forms-public" then return denied() end
    local code, data = repository.respond(input.body,nil,input.origin)
    if code == 201 then notify.changed() end
    return response(code,data)
end

function M.stored(ref)
    local actor = actor_for("kickside.forms:admin.endpoint")
    if not actor then return denied() end
    return response(repository.stored(ref,actor,security.can("access","kickside.forms:all_forms") == true))
end

function M.pull(req)
    if not actor_for("kickside.forms:source") then return denied() end
    return repository.pull(req)
end

function M.accepted(ref)
    local actor = actor_for("kickside.forms:respond.endpoint")
    if not actor then return denied() end
    return {accepted=repository.accepted(actor,ref.id,ref.request,ref.revision,ref.receipt)}
end
return M
