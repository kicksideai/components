-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Security and limit tests for the HTTP JSON data source (SSRF redirect refusal,
-- size caps, gzip bomb protection, unsupported encodings, and record extraction).
local test = require("test")
local compress = require("compress")
local fetch = require("fetch")
local records = require("records")
local registry = require("registry")

local function define_tests()
    test.describe("HTTP data source fetch security and limits", function()
        local settings = registry.get("kickside.dashboards.data:http_settings").meta

        test.it("builds safe request options with explicit gzip/identity encoding and size guard", function()
            local opts = fetch.request_options(settings)
            test.eq(opts.timeout, settings.timeout_seconds)
            test.eq(opts.max_response_body, settings.max_body_bytes + 1)
            test.eq(opts.headers["Accept"], "application/json")
            test.eq(opts.headers["Accept-Encoding"], "gzip, identity")
        end)

        test.it("refuses 3xx redirects and redirects to private or cleartext targets", function()
            local r302 = fetch.check_response({
                status_code = 302,
                url = "https://example.org/a.json",
                headers = { Location = "https://example.org/b.json" },
                body = "",
            }, settings, true)
            test.eq(r302.failure, "Redirect target was refused")

            local rpriv = fetch.check_response({
                status_code = 200,
                url = "https://127.0.0.1/secret.json",
                headers = {},
                body = "[]",
            }, settings, true)
            test.eq(rpriv.failure, "Redirect target was refused")

            local rhttp = fetch.check_response({
                status_code = 200,
                url = "http://example.org/a.json",
                headers = {},
                body = "[]",
            }, settings, true)
            test.eq(rhttp.failure, "Redirect target was refused")

            local rmeta = fetch.check_response({
                status_code = 200,
                url = "https://169.254.169.254/latest/meta-data/",
                headers = {},
                body = "[]",
            }, settings, true)
            test.eq(rmeta.failure, "Redirect target was refused")
        end)

        test.it("enforces non-2xx refusal, wire/content-length/truncated size caps, and unsupported encodings", function()
            local r500 = fetch.check_response({
                status_code = 500,
                url = "https://example.org/a.json",
                headers = {},
                body = "error",
            }, settings, true)
            test.eq(r500.cause, "bad_status")
            test.eq(r500.status, 500)

            local rtrunc = fetch.check_response({
                status_code = 200,
                url = "https://example.org/a.json",
                headers = {},
                body = "[]",
                truncated = true,
            }, settings, true)
            test.eq(rtrunc.cause, "too_large")

            local rcl = fetch.check_response({
                status_code = 200,
                url = "https://example.org/a.json",
                headers = { ["Content-Length"] = tostring(settings.max_body_bytes + 1) },
                body = "[]",
            }, settings, true)
            test.eq(rcl.cause, "too_large")

            local renc = fetch.check_response({
                status_code = 200,
                url = "https://example.org/a.json",
                headers = { ["Content-Encoding"] = "br" },
                body = "[]",
            }, settings, true)
            test.eq(renc.failure, "Unsupported HTTP content encoding")
        end)

        test.it("decodes valid gzip JSON and rejects gzip bombs exceeding max_body_bytes", function()
            local small_gz = assert(compress.gzip.encode('[{"k":"ok","v":42}]'))
            local ok = fetch.check_response({
                status_code = 200,
                url = "https://example.org/a.json",
                headers = { ["Content-Encoding"] = "gzip", ETag = '"v1"' },
                body = small_gz,
            }, settings, true)
            test.eq(ok.body, '[{"k":"ok","v":42}]')
            test.eq(ok.etag, '"v1"')

            local small_limit = { max_body_bytes = 64, max_url_bytes = settings.max_url_bytes }
            local bomb_gz = assert(compress.gzip.encode(string.rep("A", 512)))
            test.ok(#bomb_gz < 64, "compressed payload fits wire limit")
            local bomb = fetch.check_response({
                status_code = 200,
                url = "https://example.org/bomb.json",
                headers = { ["Content-Encoding"] = "gzip" },
                body = bomb_gz,
            }, small_limit, true)
            test.eq(bomb.cause, "too_large")
        end)

        test.it("extracts records safely and rejects malformed JSON or missing paths", function()
            local res, err = records.project('{"items":[{"name":"A","n":1},{"name":"B","n":2}]}', { "items" }, 10)
            test.is_nil(err)
            test.not_nil(res)
            test.eq(#res.rows, 2)
            test.eq(res.rows[1].name, "A")

            local bad, bad_err, bad_code = records.project("{not-json", {}, 10)
            test.is_nil(bad)
            test.not_nil(bad_err)
            test.eq(bad_code, "not_json")

            local missing, miss_err, miss_code = records.project('{"items":[]}', { "missing", "path" }, 10)
            test.is_nil(missing)
            test.not_nil(miss_err)
            test.eq(miss_code, "no_records")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
