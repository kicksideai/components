-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")
local scoped = require("scoped")
local steps = require("steps")
local attachments = require("attachments")

local function define()
    local extension_case = fixture.bare_profile() and test.it_skip or test.it
    test.describe("component configuration", function()
        extension_case("removes only an attachment the board recorded", function()
            local admin = scoped.admin()
            local h = scoped.board(admin)
            local plugin = "app:work_plugin"
            assert(h.call("apply_schema", { declaration = { plugins = { { use = plugin } } }, plugin_configs = { [plugin] = { threshold = 3 } } }))
            steps.plugins_settled(h)
            test.eq(steps.call(h, "get_schema", {}).plugins[1].lifecycle.state, "ready")
            local attachment = steps.call(h, "get_schema", {}).plugins[1].attachment_id
            local meta = assert(admin.call("get_meta", {}, attachment))
            local row = { attachment_id = "", plugin = plugin, impl_id = meta.impl_id, config = {},
                active = false, revision = 2, applied_revision = 1, lifecycle = { state = "pending" } }
            local err = attachments.remove(h.id, row, function()
                error("detach ran for an attachment the board never created")
            end)
            test.is_nil(err)
            test.eq(assert(admin.call("get_meta", {}, attachment)).meta.owner, h.id)
        end)
    end)
end

return { run = test.run_cases(define) }
