local test = require("test")
local cookies = require("sso_cookies")
local reqinfo = require("sso_reqinfo")
local flow_store = require("sso_flow_store")

-- Unit coverage for the request-handling helpers the live flow depends on:
-- Set-Cookie assembly, Cookie-header parsing, host/scheme derivation, and the
-- public-base resolution (absolute URL passthrough vs path-under-origin).
local function fake_req(headers, host)
    return {
        header = function(_, name) return headers[name] end,
        host = function(_) return host end,
    }
end

local function define_tests()
    describe("cookies", function()
        it("builds an HttpOnly, SameSite=Lax cookie with Max-Age and Secure", function()
            local c = cookies.build("sso_flow", "abc", 600, true)
            test.is_true(c:find("sso_flow=abc", 1, true) == 1)
            test.is_true(c:find("HttpOnly", 1, true) ~= nil)
            test.is_true(c:find("SameSite=Lax", 1, true) ~= nil)
            test.is_true(c:find("Max-Age=600", 1, true) ~= nil)
            test.is_true(c:find("Secure", 1, true) ~= nil)
        end)

        it("omits Secure when not on https", function()
            local c = cookies.build("sso_flow", "abc", 600, false)
            test.is_true(c:find("Secure", 1, true) == nil)
        end)

        it("expires a cookie with Max-Age=0", function()
            test.is_true(cookies.expire("sso_flow", false):find("Max-Age=0", 1, true) ~= nil)
        end)

        it("reads a named cookie from the Cookie header", function()
            local req = fake_req({ Cookie = "a=1; sso_flow=xyz; b=2" })
            test.eq(cookies.read(req, "sso_flow"), "xyz")
            test.is_nil(cookies.read(req, "missing"))
            test.is_nil(cookies.read(fake_req({}), "sso_flow"))
        end)
    end)

    describe("reqinfo", function()
        it("uses request:host() (with port) and prefers X-Forwarded-Host", function()
            test.eq(reqinfo.host(fake_req({}, "localhost:19120")), "localhost:19120")
            test.eq(reqinfo.host(fake_req({ ["X-Forwarded-Host"] = "app.example.com" }, "x")), "app.example.com")
        end)

        it("treats localhost as http and other hosts as https", function()
            test.eq(reqinfo.scheme(fake_req({}, "localhost:19120")), "http")
            test.eq(reqinfo.scheme(fake_req({}, "app.example.com")), "https")
            test.eq(reqinfo.scheme(fake_req({ ["X-Forwarded-Proto"] = "https" }, "localhost:1")), "https")
        end)

        it("passes through an absolute public base verbatim", function()
            test.eq(reqinfo.public_base(fake_req({}, "x"), "https://app.example.com/api/public/sso"),
                "https://app.example.com/api/public/sso")
        end)

        it("prepends the request origin to a path public base", function()
            test.eq(reqinfo.public_base(fake_req({}, "localhost:19120"), "/api/public/sso"),
                "http://localhost:19120/api/public/sso")
        end)
    end)

    describe("flow_store (SQL-backed cluster-safe one-time state)", function()
        it("persists a flow payload and consumes it atomically once", function()
            local state = "st-once-" .. tostring(os.time())
            local ok, err = flow_store.put(state, { provider = "oidc", nonce = "n1", code_verifier = "v1" }, 60)
            test.eq(ok, true, tostring(err))
            local taken, terr = flow_store.take(state)
            test.is_nil(terr)
            test.not_nil(taken)
            test.eq(taken.provider, "oidc")
            test.eq(taken.nonce, "n1")
            test.eq(taken.code_verifier, "v1")
            -- Second take must return nil (one-time use / replay protection).
            local replay, rerr = flow_store.take(state)
            test.is_nil(rerr)
            test.is_nil(replay)
        end)

        it("overwrites an existing state on put and refuses expired flows", function()
            local state = "st-upsert-" .. tostring(os.time())
            local ok1 = flow_store.put(state, { nonce = "old" }, 60)
            test.eq(ok1, true)
            local ok2 = flow_store.put(state, { nonce = "new" }, 60)
            test.eq(ok2, true)
            local taken = flow_store.take(state)
            test.not_nil(taken)
            test.eq(taken.nonce, "new")

            -- Expired TTL (<= 0s) must never be returned by take().
            local exp_state = "st-expired-" .. tostring(os.time())
            local ok3 = flow_store.put(exp_state, { nonce = "stale" }, -5)
            test.eq(ok3, true)
            local expired, eerr = flow_store.take(exp_state)
            test.is_nil(eerr)
            test.is_nil(expired)
        end)

        it("rejects empty state on put and returns nil on empty state take", function()
            local ok, err = flow_store.put("", { nonce = "x" })
            test.eq(ok, false)
            test.not_nil(err)
            test.is_nil((flow_store.take("")))
            test.is_nil((flow_store.take(nil)))
        end)
    end)
end

return test.run_cases(define_tests)
