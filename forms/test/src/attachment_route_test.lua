-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local people = require("people")
local funcs = require("funcs")
local json = require("json")
local sql = require("sql")
local test = require("test")
local uuid = require("uuid")

local function rows(statement, args)
    local db = assert(sql.get("app:db"))
    local found, err = db:query(statement, args)
    db:release()
    assert(not err, tostring(err))
    return found
end

local function define()
    test.describe("Attachment route", function()
        test.it("stores a visitor's file as a version the form owns", function()
            local owner = people.person()
            local reader = people.person()
            local form, version = uuid.v4(), uuid.v7()
            assert(owner.call("app:create_form_probe", {id = form}, "app:probe_calls"))
            local reply = people.send("app:forms_public", "POST", "/f/probe/" .. form .. "/" .. version, "from a visitor")
            test.eq(reply.status_code, 200, reply.body)
            test.eq(json.decode(reply.body).actor, "system:forms-public")
            local code, body = owner.request("GET", "/api/v1/uploads/" .. version .. "/raw")
            test.eq(code, 200, body)
            test.eq(body, "from a visitor")
            local denied = reader.request("GET", "/api/v1/uploads/" .. version .. "/raw")
            test.is_true(denied == 403 or denied == 404, tostring(denied))
            local listed, list = owner.request("GET", "/api/v1/uploads/list")
            test.eq(listed, 200, list)
            test.eq(#json.decode(list).uploads, 0, list)
            test.eq(#rows("SELECT uuid FROM kickside_uploads WHERE actor_id=$1", {owner.id}), 0)
            for _ = 1, 2 do assert(funcs.call("kickside.forms.command:reap_attachment", {form_id = form, version_id = version})) end
            local gone = owner.request("GET", "/api/v1/uploads/" .. version .. "/raw")
            test.eq(gone, 404)
            test.eq(#rows("SELECT uuid FROM kickside_uploads WHERE uuid=$1", {version}), 0)
            local rights = json.decode(people.send("app:forms_public", "GET", "/f/probe/" .. form .. "/rights").body)
            for name, held in pairs(rights) do test.is_false(held, name) end
        end)
    end)
end
return {run = test.run_cases(define)}
