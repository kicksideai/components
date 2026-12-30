-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The Forms endpoints as a signed-in person and as a visitor use them.
local json = require("json")
local sql = require("sql")
local test = require("test")
local uuid = require("uuid")
local people = require("people")
local M = {ORIGIN = "http://127.0.0.1:8097"}

function M.document(audience)
    return {title = "Intake", audience = audience or "open", sections = {{id = "contact", title = "Contact",
        fields = {{id = "name", type = "text", label = "Name", required = true}}}}}
end

local function decoded(code, body)
    return code, json.decode(body) or {message = body}
end

function M.admin(person, request, expected)
    local code, body = decoded(person.request("POST", "/api/v1/forms/admin", request))
    if expected then test.eq(code, expected, json.encode(body)) end
    return body, code
end

function M.respond(person, request, expected)
    local code, body = decoded(person.request("POST", "/api/v1/forms/respond", request))
    if expected then test.eq(code, expected, json.encode(body)) end
    return body, code
end

function M.visit(request, expected, origin)
    local reply = people.send("app:forms_public", "POST", "/f/" .. request.id, json.encode(request),
        {["Content-Type"] = "application/json", Origin = origin or M.ORIGIN})
    local code, body = decoded(reply.status_code, reply.body)
    if expected then test.eq(code, expected, json.encode(body)) end
    return body, code
end

function M.publish(person, definition)
    return M.admin(person, {action = "publish", definition = definition or M.document()}, 200)
end

function M.answer(form, values)
    return {action = "submit", id = form.id, request = uuid.v4(), revision = form.version,
        answers = {contact = {{id = "a", values = values or {name = "Alex"}}}}}
end

function M.pull(person, request)
    request.cursor = request.cursor or {}
    return person.call("kickside.forms.binding:pull", request, "app:probe_calls")
end

function M.sql(statement, args)
    local db = assert(sql.get("app:db"))
    local result, err = db:execute(statement, args or {})
    db:release()
    assert(not err, tostring(err))
    return result
end

function M.rows(statement, args)
    local db = assert(sql.get("app:db"))
    local found, err = db:query(statement, args or {})
    db:release()
    assert(not err, tostring(err))
    return found
end

-- without runs work while a table is absent, which is what a failing store looks like.
function M.without(name, work)
    M.sql("ALTER TABLE " .. name .. " RENAME TO " .. name .. "_absent")
    local ran, first, second = pcall(work)
    M.sql("ALTER TABLE " .. name .. "_absent RENAME TO " .. name)
    assert(ran, first)
    return first, second
end

return M
