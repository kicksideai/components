-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local session = require("session")
local registry = require("registry")
local fs = require("fs")
local http_client = require("http_client")
local gateway = require("gateway")

local function cases()
    test.describe("PIM product pages module", function()
        test.it("announces the product page to members and serves its bundle", function()
            local member, outsider = session.member(), session.outsider()
            local page = assert(registry.get("kickside.pim.ui:page"))
            test.eq(page.meta.type, "view.component")
            test.eq(page.meta.tag_name, "kickside-pim")
            test.is_true(page.meta.announced); test.is_true(page.meta.auto_register)
            local refused: { string } = {}
            local function expect(who: session.Session, action: string, id: string, allowed: boolean)
                if who.allows(action, id) ~= allowed then refused[#refused + 1] = action .. " " .. id .. " " .. tostring(allowed) end
            end
            for _, action in ipairs({ "registry.get", "registry.find" }) do
                expect(member, action, "kickside.pim.ui:page", true)
                expect(member, action, "kickside.pim.ui:nav", true)
                expect(outsider, action, "kickside.pim.ui:page", false)
            end
            expect(member, "access", "kickside.pim.ui:page", true)
            expect(member, "access", "kickside.pim.ui:ui_static", true)
            expect(outsider, "access", "kickside.pim.ui:page", false)
            test.eq(table.concat(refused, "; "), "")
            local bundle = assert(fs.get("kickside.pim.ui:ui_fs"))
            test.is_true(bundle:exists(page.meta.entry_point :: string))
            local response, err = http_client.request("GET", gateway.url("/kickside-pim/" .. page.meta.entry_point))
            test.is_nil(err, tostring(err)); test.eq(response.status_code, 200)
            test.is_true(#response.body > 100)
        end)

        test.it("puts the page in the navigation and leaves administration to PIM administration", function()
            local nav = assert(registry.get("kickside.pim.ui:nav"))
            test.eq(nav.meta.type, "ui.nav_item")
            test.eq(nav.meta.component_tag, "kickside-pim")
            test.eq(nav.meta.path, "/pim")
            local tabs = assert(registry.find({ [".kind"] = "registry.entry", ["meta.type"] = "ui.settings_tab" }))
            for _, tab in ipairs(tabs) do
                test.is_false(tostring(tab.id):sub(1, #"kickside.pim.ui:") == "kickside.pim.ui:", tostring(tab.id))
            end
            local bundle = assert(fs.get("kickside.pim.ui:ui_fs"))
            for _, name in ipairs({ "admin.js", "settings.js" }) do
                test.is_false(bundle:exists(name), "administration bundle must not ship: " .. name)
            end
        end)
    end)
end

return { run = test.run_cases(cases) }
