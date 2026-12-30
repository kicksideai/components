-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
local repository = require("repository")
local definitions = require("definitions")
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
    return response(repository.admin(body,actor))
end

function M.respond(body)
    local actor = actor_for("kickside.forms:respond.endpoint")
    if not actor then return denied() end
    return response(repository.respond(body,actor))
end

function M.public(input)
    local actor = security.actor()
    if not actor or actor:id()~="system:forms-public" then return denied() end
    return response(repository.respond(input.body,nil,input.origin))
end

function M.stored(ref)
    if not actor_for("kickside.forms:admin.endpoint") then return denied() end
    return response(repository.stored(ref))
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
