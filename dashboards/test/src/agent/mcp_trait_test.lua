-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local guide = require("guide")
local page_build = require("page_build")

local TRAIT_ID = "kickside.dashboards.agent:dashboards_mcp"
local CHAT_TRAIT_ID = "kickside.dashboards.agent:dashboards"

-- The MCP server refuses a surface with two tools of one name, and it reads only these fields of a trait.
local EXPECTED = {
    { "DashboardGuide", "kickside.dashboards.agent:mcp_guide" },
    { "ListDashboards", "kickside.dashboards.agent:list_dashboards" },
    { "StoreRows", "kickside.dashboards.data:store_rows" },
    { "ListDataSources", "kickside.dashboards.data:list_data_sources" },
    { "DescribeSource", "kickside.dashboards.data:describe_source" },
    { "DashboardCatalogue", "kickside.dashboards.agent:catalogue" },
    { "DesignGuide", "kickside.dashboards.agent:design_guide" },
    { "PreviewDataPoint", "kickside.dashboards.agent:preview_point" },
    { "BuildDashboard", "kickside.dashboards.agent:build_dashboard" },
    { "ReadDashboardPage", "kickside.dashboards.agent:read_dashboard_page" },
    { "ChangeDashboardPage", "kickside.dashboards.agent:change_dashboard_page" },
    { "ShareDashboard", "kickside.dashboards.agent:share_dashboard" },
    { "DeleteDashboard", "kickside.dashboards.agent:delete_dashboard" },
    { "WriteSummaryLine", "kickside.dashboards.line:write_summary_line" },
    { "StartPolish", "kickside.dashboards.agent:start_polish" },
    { "PolishStatus", "kickside.dashboards.agent:polish_status" },
    { "StopPolish", "kickside.dashboards.agent:stop_polish" },
}

local function define_tests()
    test.describe("dashboards trait for MCP clients", function()
        test.it("is public and needs no build function", function()
            local trait, err = registry.get(TRAIT_ID)
            test.is_nil(err)
            test.not_nil(trait)
            test.eq(trait.meta.type, "agent.trait")
            test.eq(trait.meta.public, true)
            test.is_nil(trait.meta.private)
            test.is_nil(trait.data.build_func_id)
        end)

        test.it("lists the exact dashboard tool ids in guide order", function()
            local tools = registry.get(TRAIT_ID).data.tools
            test.eq(#tools, #EXPECTED)
            for i, pair in ipairs(EXPECTED) do test.eq(tools[i], pair[2]) end
        end)

        test.it("resolves every installed alias once even without the optional tools", function()
            local seen = {}
            for _, pair in ipairs(EXPECTED) do
                local name, id = pair[1], pair[2]
                local entries, err = registry.find({ [".id"] = id })
                test.is_nil(err)
                if #entries == 0 then
                    test.ok(name == "StoreRows" or name == "WriteSummaryLine", id)
                else
                    test.eq(entries[1].meta.type, "tool")
                    test.eq(entries[1].meta.llm_alias, name)
                    test.is_nil(seen[name])
                    seen[name] = true
                end
            end
            test.is_true(seen.DashboardGuide)
            test.is_true(seen.BuildDashboard)
        end)

        test.it("grants members registry reads and calls only on the named line tool", function()
            local security = require("security")
            local scope = security.named_scope("app:dashboards_member")
            local actor = security.new_actor("line-reader")
            for _, action in ipairs({ "registry.get", "registry.find", "funcs.call", "funcs.security" }) do
                test.eq(scope:evaluate(actor, action, "kickside.dashboards.line:write_summary_line"), "allow")
                test.neq(scope:evaluate(actor, action, "kickside.dashboards.line:other"), "allow")
            end
            -- The flow reads the writer agent as the caller.
            test.eq(scope:evaluate(actor, "registry.get", "kickside.dashboards.line:summary_writer"), "allow")
            test.neq(scope:evaluate(actor, "funcs.call", "kickside.dashboards.line:summary_writer"), "allow")
        end)

        test.it("has instructions of at most 4000 characters that name only listed tools", function()
            local trait = registry.get(TRAIT_ID)
            local prompt = trait.data.prompt
            test.ok(#prompt > 0 and #prompt <= 4000, "length " .. tostring(#prompt))
            local names = {}
            for _, pair in ipairs(EXPECTED) do names[pair[1]] = true end
            local named = 0
            for word in prompt:gmatch("%u%l+%u[%a]+") do
                test.ok(names[word], "the instructions name " .. word .. ", which is not in the list")
                named = named + 1
            end
            test.ok(named > 5, "found " .. tostring(named) .. " tool names")
        end)

        test.it("starts with the guide and makes storage and summary calls conditional", function()
            local prompt = registry.get(TRAIT_ID).data.prompt
            test.eq(prompt:find("Call DashboardGuide first", 1, true), 1)
            test.contains(prompt, "If you have StoreRows")
            test.contains(prompt, "If you have WriteSummaryLine")
            test.contains(prompt, "project_series")
            test.contains(prompt, "month_start")
            test.contains(prompt, "1970-01-01T00:00:00")
        end)

        test.it("returns the instructions from DashboardGuide", function()
            local trait = registry.get(TRAIT_ID)
            local result, err = funcs.new():call("kickside.dashboards.agent:mcp_guide", {})
            test.is_nil(err)
            local prompt, sentence = trait.data.prompt, "Call StartPolish only when the user asks."
            local from, to = prompt:find(sentence, 1, true)
            test.not_nil(from)
            test.eq(result.instructions:sub(1, from - 1), prompt:sub(1, from - 1))
            test.eq(result.instructions:sub(-(#prompt - to)), prompt:sub(to + 1))
        end)

        test.it("gives the rule for polish that fits the setting polish_mode", function()
            local function rule(mode, default)
                local entries = { [TRAIT_ID] = { data = { prompt = "First. Call StartPolish only when the user asks. Last." } },
                    ["kickside.dashboards:agent_settings"] = { meta = { polish_mode = mode } },
                    ["kickside.dashboards:polish_mode"] = { data = { default = default } } }
                return guide.new({ get = function(id) return entries[id] end }).handler().instructions
            end
            test.eq(rule("on_request"), "First. Call StartPolish only when the user asks. Last.")
            test.eq(rule("auto"), "First. Polish starts by itself after each publication: tell the user the message in polish. Call StartPolish only when the user asks for polish. Last.")
            test.eq(rule("off"), "First. Polish is turned off in this workspace, so do not call StartPolish. Last.")
            test.eq(rule("disabled"), rule("off"), "the core turns polish off for an unknown value")
            test.eq(rule(nil, "auto"), rule("auto"))
            test.eq(rule(nil, nil), rule("off"))
        end)

        test.it("returns an error from DashboardGuide when the trait has no instructions", function()
            local missing = guide.new({ get = function() return { data = {} } end })
            local result, err = missing.handler()
            test.is_nil(result)
            test.not_nil(err)
        end)

        test.it("gives page links the address in PUBLIC_API_URL and the path of the Kickside shell", function()
            test.eq(page_build.page_link("/dash/example"), "https://Dashboard.test:443/dashboards/dash/example")
        end)

        test.it("leaves the chat trait without a fixed tool list", function()
            local chat = registry.get(CHAT_TRAIT_ID)
            test.is_nil(chat.data.tools)
            test.eq(chat.data.build_func_id, "kickside.dashboards.agent:trait_build")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
