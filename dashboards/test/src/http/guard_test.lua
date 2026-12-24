-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local guard = require("guard")
local registry = require("registry")

local function define_tests()
    test.describe("HTTP host guard", function()
        local max = registry.get("kickside.dashboards.data:http_settings").meta.max_url_bytes
        test.it("accepts public HTTPS and canonicalizes a trailing dot", function()
            for _, url in ipairs({ "https://example.org/a.json", "https://example.org:443/x",
                "https://8.8.8.8/", "https://[2606:4700::1111]/" }) do
                test.eq(guard.validate(url, max), url)
            end
            test.eq(guard.validate("https://Example.org.:443/x", max), "https://example.org:443/x")
        end)
        test.it("accepts real domains made of the letters a to f, and refuses a host only when its last label is all digits or starts with 0x", function()
            for _, host in ipairs({ "cbc.ca", "abc.de", "dead.beef", "fade.cafe", "a.b.cd", "0x.example.org", "123.example.org" }) do
                test.eq(guard.validate("https://" .. host .. "/x", max), "https://" .. host .. "/x", host)
            end
            for _, host in ipairs({ "a.123", "example.0x1f", "example.0xzz", "1.2.3.4.5" }) do
                test.is_nil(guard.validate("https://" .. host .. "/", max), host)
            end
        end)
        test.it("refuses unsafe schemes, authorities, IP address forms, and characters", function()
            for _, host in ipairs({ "127.0.0.1", "127.1", "2130706433", "0177.0.0.1", "0x7f.1", "0x7f000001",
                "10.0.0.1", "172.16.0.1", "192.168.0.1", "169.254.169.254", "100.64.0.1", "224.1.1.1",
                "240.0.0.1", "192.0.2.1", "198.18.0.1", "0.0.0.0", "999.1.1.1", "[::1]", "[::]",
                "[::ffff:127.0.0.1]", "[::ffff:7f00:1]", "[fc00::1]", "[fe80::1]", "[ff02::1]",
                "[2001:db8::1]", "[2002:7f00:1::]", "localhost.", "server", "a.local", "a.localhost",
                "a.internal.", "a.0xff", "1.2.3.456", "user:pw@example.org", "example.org:8443", "example.org:",
                "%65xample.org", "example.org\\other.org" }) do
                test.is_nil(guard.validate("https://" .. host .. "/", max), host)
            end
            for _, url in ipairs({ "http://example.org", "ftp://example.org", "https://example.org/a b",
                "https://example.org/\n", "https://example.org/\u{00a0}", "https://example.org/\0", "https://example.org/" .. string.rep("a", max) }) do
                test.is_nil(guard.validate(url, max))
            end
        end)
    end)
end

local cases = test.run_cases(define_tests)
return { run = function(options) return cases(options) end }
