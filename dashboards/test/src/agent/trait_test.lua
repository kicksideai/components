-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local fixtures = require("fixtures")
local builder = require("builder")
local compiler = require("compiler")
local isolated_build = builder.new(fixtures, fixtures)

local TRAIT_ID = "kickside.dashboards.agent:dashboards"
local UPSTREAM_ID = "kickside.dashboards.agent:trait"

local ADAPTER_ID = "kickside.dashboards.data:trait"

local MISSING = builder.share_prompt .. "\n\n" .. builder.missing_prompt
local function explorer_traits()
    return {
        ["kickside.db_explorer.traits:schema_access"] = { data = { tools = {
            "kickside.db_explorer.agent:list_connections", "kickside.db_explorer.agent:list_tables",
            "kickside.db_explorer.agent:describe_table", "kickside.db_explorer.agent:schema_overview",
            "kickside.db_explorer.agent:find_columns", "kickside.db_explorer.agent:refresh_schema",
            "kickside.db_explorer.agent:schema_snapshots" } } },
        ["kickside.db_explorer.traits:query_execution"] = { data = { tools = {
            "kickside.db_explorer.agent:explain_query", "kickside.db_explorer.agent:run_query" } } },
        ["kickside.db_explorer.traits:saved_queries"] = { data = { tools = { "kickside.db_explorer.agent:saved_queries" } } },
        ["kickside.db_explorer.traits:saved_query_authoring"] = { data = { tools = {
            "kickside.db_explorer.agent:saved_query_write" } } },
    }
end

local function define_tests()
    test.describe("public dashboards trait", function()
        test.it("gives a chat agent each tool once, also with the capability for MCP", function()
            for _, traits in ipairs({ { TRAIT_ID }, { TRAIT_ID, "kickside.dashboards.agent:dashboards_mcp" } }) do
                local agent, err = compiler.compile({ id = "app.tests:chat", name = "Chat", prompt = "Test", traits = traits })
                test.is_nil(err)
                local seen = {}
                for name, tool in pairs(agent.tools) do
                    local id = tool.id or tool.registry_id
                    test.not_nil(id, name)
                    test.is_nil(seen[id], name)
                    seen[id] = true
                end
                test.is_true(seen["kickside.dashboards.agent:build_dashboard"])
                test.is_true(seen["kickside.dashboards.data:describe_source"])
            end
        end)

        test.it("is listed by the public trait picker filter", function()
            local entries, err = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = "agent.trait" })
            test.is_nil(err)
            local listed = {}
            for _, entry in ipairs(entries) do
                if entry.meta and entry.meta.public and not entry.meta.private then
                    listed[entry.id] = entry
                end
            end
            local trait = listed[TRAIT_ID]
            test.not_nil(trait)
            test.eq(trait.meta.public, true)
            test.eq(trait.meta.title, "Dashboards")
            test.eq(trait.meta.icon, "tabler:layout-dashboard")
            test.eq(trait.meta.tags[1], "dashboards")
            test.ok(#trait.meta.comment > 0)
            test.eq(trait.data.build_func_id, "kickside.dashboards.agent:trait_build")
            test.is_nil(trait.data.prompt)
            test.is_nil(trait.data.tools)
            test.is_nil(trait.data.traits)
            test.is_nil(listed[UPSTREAM_ID])
        end)

        test.it("appends the adapter tools and prompt to the upstream tools and catalogue", function()
            local trait = registry.get(TRAIT_ID)
            local upstream = registry.get(UPSTREAM_ID)
            local adapter, adapter_err = registry.get(ADAPTER_ID)
            test.is_nil(adapter_err)
            test.not_nil(adapter)
            test.not_nil(upstream)
            local context = { agent_id = "app:test_agent", tenant = "trait-test" }
            local catalogue, catalogue_err = funcs.new():with_context(context):call(
                upstream.data.build_func_id, trait.data.prompt, context
            )
            test.is_nil(catalogue_err)
            test.not_nil(catalogue)
            test.contains(catalogue.prompt, "## Dashboard catalogue")

            local result, err = funcs.new():with_context(context):call(
                trait.data.build_func_id, trait.data.prompt, context
            )
            test.is_nil(err)
            test.eq(result.prompt, upstream.data.prompt .. "\n\n" .. catalogue.prompt .. "\n\n" .. adapter.data.prompt .. "\n\n" .. MISSING)
            test.eq(#adapter.data.tools, 3)
            test.eq(#result.tools, #upstream.data.tools + #adapter.data.tools)
            for i, tool in ipairs(upstream.data.tools) do
                test.eq(result.tools[i], tool)
            end
            for i, tool in ipairs(adapter.data.tools) do
                test.eq(result.tools[#upstream.data.tools + i], tool)
            end
            local listed = {}
            for _, tool in ipairs(result.tools) do
                test.is_nil(listed[tool], tool)
                listed[tool] = true
                test.is_nil(string.find(tool, "kickside.blocks:", 1, true), tool)
            end
            test.eq(listed["kickside.dashboards.data:list_data_sources"], true)
            test.eq(listed["kickside.dashboards.data:describe_source"], true)
            test.is_nil(listed["kickside.dashboards.agent:blocks"])
        end)

        test.it("forwards both arguments and execution context to the upstream builder", function()
            local context = { agent_id = "app:forwarded", tenant = "tenant" }
            local tools = { "app:first_tool", "app:second_tool" }
            fixtures.configure({
                entry = { data = { prompt = "Upstream instructions", tools = tools, build_func_id = "app:catalogue_builder" } },
                contribution = { prompt = "Catalogue section" },
                adapter = { data = { prompt = "Adapter instructions",
                    tools = { tools[2], "app:list_sources", "app:describe_source", "app:list_sources" } } },
            })
            local result, err = isolated_build.execute("Compiler base prompt", context)
            test.is_nil(err)
            test.eq(result.prompt, "Upstream instructions\n\nCatalogue section\n\nAdapter instructions\n\n" .. MISSING)
            test.eq(#result.tools, 4)
            test.eq(result.tools[1], tools[1])
            test.eq(result.tools[2], tools[2])
            test.eq(result.tools[3], "app:list_sources")
            test.eq(result.tools[4], "app:describe_source")
            test.eq(#tools, 2)
            local calls = fixtures.calls()
            test.eq(calls.lookup_id, UPSTREAM_ID)
            test.eq(calls.adapter_lookup_id, ADAPTER_ID)
            test.eq(calls.lookups, 2)
            test.eq(calls.builds, 1)
            test.eq(calls.build_id, "app:catalogue_builder")
            test.eq(calls.base_prompt, "Compiler base prompt")
            test.eq(calls.context, context)
            test.eq(calls.execution_context, context)
        end)

        test.it("builds without the adapter and reads the upstream trait again each time", function()
            local config = { entry = { data = { prompt = "First", tools = { "app:first" } } } }
            fixtures.configure(config)
            local first = isolated_build.execute(nil, {})
            test.eq(first.prompt, "First\n\n" .. MISSING)
            test.eq(first.tools[1], "app:first")
            config.entry = { data = { prompt = "Second", tools = { "app:second" } } }
            local second = isolated_build.execute(nil, {})
            test.eq(second.prompt, "Second\n\n" .. MISSING)
            test.eq(#second.tools, 1)
            test.eq(second.tools[1], "app:second")
            local calls = fixtures.calls()
            test.eq(calls.lookups, 4)
            test.is_nil(calls.executors)
        end)

        test.it("drops all upstream Block tools", function()
            local tools = { "kickside.dashboards.agent:blocks", "kickside.blocks:list",
                "app:upstream_tool", "kickside.blocks:get" }
            fixtures.configure({ entry = { data = { tools = tools } } })
            local result = isolated_build.execute(nil, {})
            test.eq(#result.tools, 1)
            test.eq(result.tools[1], "app:upstream_tool")
            test.eq(result.prompt, MISSING)
        end)

        test.it("ignores malformed adapter data and Block tools in the adapter trait", function()
            fixtures.configure({
                entry = { data = { prompt = "Upstream", tools = { "app:upstream_tool" } } },
                adapter = { data = { prompt = { "not text" }, tools = { 7, "kickside.dashboards.agent:blocks",
                    "kickside.blocks:list", "app:adapter_tool" } } },
            })
            local result, err = isolated_build.execute(nil, {})
            test.is_nil(err)
            test.eq(result.prompt, "Upstream\n\n" .. MISSING)
            test.eq(#result.tools, 2)
            test.eq(result.tools[2], "app:adapter_tool")
            fixtures.configure({ entry = { data = { tools = { "app:upstream_tool" } } }, adapter = { data = { tools = "x" } } })
            local second = isolated_build.execute(nil, {})
            test.eq(#second.tools, 1)
        end)

        test.it("keeps the upstream contribution when the adapter lookup fails", function()
            fixtures.configure({
                entry = { data = { prompt = "Upstream instructions", tools = { "app:upstream_tool" } } },
                adapter_error = errors.new({ kind = errors.INTERNAL, message = "Adapter lookup failed" }),
            })
            local result, err = isolated_build.execute(nil, {})
            test.is_nil(err)
            test.eq(result.prompt, "Upstream instructions\n\n" .. MISSING)
            test.eq(#result.tools, 1)
            test.eq(result.tools[1], "app:upstream_tool")
        end)

        test.it("builds without tools when the upstream trait is absent", function()
            fixtures.configure({})
            local result, err = isolated_build.execute(nil, {})
            test.is_nil(err)
            test.eq(result.prompt, "Dashboards are unavailable.")
            test.eq(#result.tools, 0)
            local calls = fixtures.calls()
            test.is_nil(calls.executors)
        end)

        test.it("builds without tools when the registry reports a missing trait", function()
            fixtures.configure({ lookup_error = errors.new({ kind = errors.NOT_FOUND, message = "Trait missing" }) })
            local result, err = isolated_build.execute(nil, {})
            test.is_nil(err)
            test.eq(result.prompt, "Dashboards are unavailable.")
            test.eq(#result.tools, 0)
            local calls = fixtures.calls()
            test.is_nil(calls.executors)
        end)

        test.it("adds the read, query and saved-query tools of Database Explorer and nothing more", function()
            fixtures.configure({
                entry = { data = { prompt = "Upstream", tools = { "app:upstream_tool" } } },
                explorers = explorer_traits(),
            })
            local result, err = isolated_build.execute(nil, {})
            test.is_nil(err)
            local listed = {}
            for _, tool in ipairs(result.tools) do listed[tool] = true end
            for _, name in ipairs({ "list_connections", "list_tables", "describe_table", "schema_overview",
                "explain_query", "run_query", "saved_queries", "saved_query_write" }) do
                test.ok(listed["kickside.db_explorer.agent:" .. name], name)
            end
            for _, name in ipairs({ "find_columns", "refresh_schema", "schema_snapshots" }) do
                test.is_nil(listed["kickside.db_explorer.agent:" .. name], name)
            end
            test.eq(#result.tools, 9)
            test.contains(result.prompt, "Database tools")
            test.is_nil((string.find(result.prompt, builder.missing_prompt, 1, true)))
        end)

        test.it("tells the agent to name what the user must share, with real titles and the Share button", function()
            for _, explorers in ipairs({ explorer_traits(), false }) do
                fixtures.configure({ entry = { data = { prompt = "Upstream", tools = {} } }, explorers = explorers or nil })
                local result, err = isolated_build.execute(nil, {})
                test.is_nil(err)
                test.contains(result.prompt, "Sharing a page does not share its data")
                test.contains(result.prompt, "Share button")
                test.contains(result.prompt, "saved quer")
                test.contains(result.prompt, "knowledge base")
                test.contains(result.prompt, "workflow")
                test.contains(result.prompt, "real title")
            end
        end)

        test.it("tells the agent what to install when Database Explorer is absent", function()
            fixtures.configure({ entry = { data = { prompt = "Upstream", tools = { "app:upstream_tool" } } } })
            local result, err = isolated_build.execute(nil, {})
            test.is_nil(err)
            test.eq(#result.tools, 1)
            test.contains(result.prompt, "Database Explorer")
            test.contains(result.prompt, "kickside/db-explorer")
        end)

        test.it("adds the tools of the traits that exist and names the missing ability", function()
            local all = explorer_traits()
            fixtures.configure({
                entry = { data = { tools = {} } },
                explorers = { ["kickside.db_explorer.traits:schema_access"] = all["kickside.db_explorer.traits:schema_access"] },
            })
            local result = isolated_build.execute(nil, {})
            test.eq(#result.tools, 4)
            test.contains(result.prompt, "Database tools")
            test.contains(result.prompt, "kickside/db-explorer")
        end)

        test.it("preserves upstream build errors", function()
            local failure = errors.new({ kind = errors.INTERNAL, message = "Builder failed" })
            fixtures.configure({ entry = { data = { build_func_id = "app:broken_builder" } }, build_error = failure })
            local result, err = isolated_build.execute(nil, {})
            test.is_nil(result)
            test.eq(err, failure)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
