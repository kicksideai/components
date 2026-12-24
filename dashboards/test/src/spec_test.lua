-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Self-contained page spec validation tests for kickside.dashboard_page.
local test = require("test")
local spec = require("spec")

local function valid_spec(overrides)
    local out = {
        spec = spec.SPEC_NAME,
        id = "spec_smoke_page",
        title = "Spec Smoke",
        route = "/dash/spec-smoke",
        params = {},
        data = {
            note_pt = {
                kind = "function",
                ref = "kickside.dashboards.agent:note",
                args = { text = "Hello KickSide Dashboards" },
            },
        },
        actions = {},
        tiles = {
            intro = {
                type = "text",
                data = { main = "note_pt" },
                fields = { text = "text" },
                options = { label = "Overview" },
            },
        },
        layout = {
            breakpoints = { md = 640, lg = 1024, xl = 1440 },
            layouts = {
                default = {
                    direction = "vertical",
                    children = {
                        { direction = "horizontal", size = "120px", children = { { panel = "intro", size = "1fr" } } },
                    },
                },
            },
        },
    }
    for k, v in pairs(overrides or {}) do out[k] = v end
    return out
end

local function define_tests()
    test.describe("kickside.dashboard_page spec validation", function()
        test.it("uses kickside.dashboard_page as the canonical spec identifier", function()
            test.eq(spec.SPEC_NAME, "kickside.dashboard_page")
        end)

        test.it("accepts a valid page spec using built-in note point and text tile", function()
            local ok, err = spec.validate(valid_spec())
            test.is_nil(err)
            test.not_nil(ok)
        end)

        test.it("rejects wrong spec version, bad page id, and bad routes", function()
            local ok1, err1 = spec.validate(valid_spec({ spec = "wippy.dashboard_page/v1" }))
            test.is_nil(ok1)
            test.not_nil(err1)

            local ok2, err2 = spec.validate(valid_spec({ id = "Bad-ID!" }))
            test.is_nil(ok2)
            test.not_nil(err2)

            local ok3, err3 = spec.validate(valid_spec({ route = "relative/no-slash" }))
            test.is_nil(ok3)
            test.not_nil(err3)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
