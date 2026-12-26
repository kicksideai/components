-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local errors = require("errors")
local oidc = require("oidc")
local github = require("github")
local fixture = require("fixture")
local jwk = require("jwk")
local util = require("util")
local SENTINEL = "sso-error-secret-sentinel"
local function err_msg(err: unknown): string
    if type(err) == "userdata" then return (err :: error):message() end
    return tostring(err)
end
return {run = test.run_cases(function()
    test.describe("SSO token exchange error surface", function()
        test.it("keeps provider error bodies and request failures out of external errors", function()
            for _, connector in ipairs({oidc, github}) do
            local descriptor = {client_id = "example-client", client_secret = SENTINEL,
                endpoints = {token = "https://issuer.example/token"}}
            fixture.status, fixture.body, fixture.failure = 400, SENTINEL, nil
            local result, err = connector.complete(descriptor, {code = "code", redirect_uri = "https://app.example/callback"})
            test.is_nil(result)
            test.not_nil(err)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_nil((tostring(err):find(SENTINEL, 1, true)))
            fixture.failure = SENTINEL
            local value, failure = connector.complete(descriptor, {code = "code"})
            fixture.failure = nil
            test.is_nil(value)
            test.not_nil(failure)
            test.is_true(errors.is(failure, errors.UNAVAILABLE), tostring(failure))
            test.is_nil((tostring(failure):find(SENTINEL, 1, true)))
            end
        end)
        test.it("rejects malformed token JSON with the exact safe error for each connector", function()
            for _, connector in ipairs({oidc, github}) do
                fixture.status, fixture.body, fixture.failure = 200, '{"secret":"' .. SENTINEL, nil
                local result, err = connector.complete({client_id = "client", client_secret = SENTINEL,
                    endpoints = {token = "https://issuer.example/token"}}, {code = "code"})
                test.is_nil(result)
                test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
                test.eq(err_msg(err), "token response is not valid JSON")
            end
        end)
        test.it("bounds JWKS and OIDC discovery transport and JSON errors", function()
            local _, jwt_err = jwk.decode_segment(util.base64url_encode('{"secret":"' .. SENTINEL))
            test.is_true(errors.is(jwt_err, errors.INVALID), tostring(jwt_err))
            test.eq(err_msg(jwt_err), "malformed JWT JSON")
            local token = util.base64url_encode('{"alg":"RS256"}') .. ".payload.signature"
            local url = "https://issuer.example/keys?api_key=" .. SENTINEL
            fixture.failure = "request to " .. url .. " failed"
            local _, err = jwk.pem_for_token(url, token)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.eq(err_msg(err), "jwks fetch failed")
            local claims_token = util.base64url_encode('{"alg":"RS256"}') .. "." ..
                util.base64url_encode('{"aud":"client","exp":' .. tostring(os.time() + 300) .. '}') .. ".signature"
            local claims, claims_err = oidc.validate_id_token({client_id = "client", endpoints = {jwks = url}}, claims_token)
            test.is_nil(claims)
            test.is_true(errors.is(claims_err, errors.UNAVAILABLE), tostring(claims_err))
            test.eq(err_msg(claims_err), "id_token key unavailable: jwks fetch failed")
            test.is_nil((tostring(claims_err):find(SENTINEL, 1, true)))
            local _, discovery_err = oidc.discover(url)
            test.is_true(errors.is(discovery_err, errors.UNAVAILABLE), tostring(discovery_err))
            test.eq(err_msg(discovery_err), "discovery failed")
            fixture.status, fixture.body, fixture.failure = 200, '{"secret":"' .. SENTINEL, nil
            local _, parse_err = jwk.pem_for_token(url, token)
            test.is_true(errors.is(parse_err, errors.UNAVAILABLE), tostring(parse_err))
            test.eq(err_msg(parse_err), "jwks parse failed")
            local _, discovery_parse_err = oidc.discover(url)
            test.is_true(errors.is(discovery_parse_err, errors.UNAVAILABLE), tostring(discovery_parse_err))
            test.eq(err_msg(discovery_parse_err), "discovery parse failed")
        end)
        test.it("rejects private, non-canonical IPv4, IPv6 metadata, and plaintext OIDC discovery endpoints", function()
            for _, bad_url in ipairs({
                "http://issuer.example/auth",
                "https://127.0.0.1/auth",
                "https://169.254.169.254/latest/meta-data",
                "https://0177.0.0.1/auth",
                "https://127.1/auth",
                "https://0xa9.0xfe.0xa9.0xfe/auth",
                "https://[::ffff:169.254.169.254]/auth",
                "https://[fd00:ec2::254]/auth",
                "https://metadata.google.internal/auth",
                "https://user:pass@issuer.example/auth",
            }) do
                local validated, verr = oidc.validate_endpoint_url(bad_url)
                test.is_nil(validated, bad_url)
                test.is_true(errors.is(verr, errors.INVALID), bad_url)
            end
            -- An https:// issuer must not redirect discovered endpoints to private/loopback URLs
            fixture.status = 200
            fixture.failure = nil
            fixture.body = '{"issuer":"https://issuer.example","authorization_endpoint":"https://issuer.example/auth","token_endpoint":"http://127.0.0.1:19118/token","jwks_uri":"https://issuer.example/jwks"}'
            local eps, derr = oidc.discover("https://issuer.example")
            test.is_nil(eps)
            test.is_true(errors.is(derr, errors.INVALID), tostring(derr))
        end)
    end)
end)}
