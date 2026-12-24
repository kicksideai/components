-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Verifies MCP scope declarations, MCP presets (reader vs builder), dashboards_reader trait,
-- and multi-user access control on ListDashboards, DeleteDashboard, and ShareDashboard.
local test = require("test")
local registry = require("registry")
local access = require("access")
local list_dashboards = require("list_dashboards")
local delete_dashboard = require("delete_dashboard")
local share_dashboard = require("share_dashboard")

local READ_ONLY_TOOLS = {
    "kickside.dashboards.agent:mcp_guide",
    "kickside.dashboards.agent:list_dashboards",
    "kickside.dashboards.agent:read_dashboard_page",
    "kickside.dashboards.agent:catalogue",
    "kickside.dashboards.agent:design_guide",
    "kickside.dashboards.data:list_data_sources",
    "kickside.dashboards.data:describe_source",
    "kickside.dashboards.agent:preview_point",
    "kickside.dashboards.agent:polish_status",
    "kickside.dashboards.agent:capture_dashboard_page",
    "kickside.dashboards.agent:review_dashboard_page",
}

local WRITE_TOOLS = {
    "kickside.dashboards.agent:build_dashboard",
    "kickside.dashboards.agent:change_dashboard_page",
    "kickside.dashboards.agent:delete_dashboard",
    "kickside.dashboards.agent:start_polish",
    "kickside.dashboards.agent:stop_polish",
    "kickside.dashboards.agent:restore_polish_revision",
    "kickside.dashboards.data:store_rows",
    "kickside.dashboards.line:write_summary_line",
}

local function make_ports(state)
    local grants = state.grants or {}
    local deleted = {}
    local granted = {}
    local revoked = {}
    local ports = {
        security = { can = function() return false end },
        actor_id = function() return state.actor end,
        exists = function(cid) return state.exists[cid] == true end,
        level = function(cid) return state.levels[cid] or 0 end,
        page = function(page_id) return state.pages[page_id] end,
        snapshot = function(page_id)
            local p = state.pages[page_id]
            if not p then return nil end
            return {
                page_id = p.page_id,
                entry_id = "kickside.dashboards.pages:" .. p.page_id,
                created_by = p.created_by,
                creation_id = p.creation_id,
                revision = p.revision or 1,
            }
        end,
        query = function()
            local rows = {}
            for cid, lvl in pairs(state.levels or {}) do
                if lvl >= 1 then rows[#rows + 1] = { component_id = cid, access_level = lvl } end
            end
            return rows
        end,
        get = function(cid)
            if state.deleting and state.deleting[cid] then
                return { success = true, deleting_at = "2026-12-24T00:00:00Z", deletion_job = { status = "running" } }
            end
            return { success = true }
        end,
        delete = function(cid)
            deleted[#deleted + 1] = cid
            return { success = true, job_id = "job-" .. cid }
        end,
        register = function(req)
            state.exists[req.component_id] = true
            state.levels[req.component_id] = 15
            state.owner[req.component_id] = state.actor
            return { success = true }
        end,
        owner = function(cid) return state.owner[cid] end,
        list_access = function(cid) return grants[cid] or {}, state.owner[cid], nil end,
        grant_subtree = function(cid, subject, mask)
            granted[#granted + 1] = { cid = cid, subject = subject, mask = mask }
            return { success = true }
        end,
        revoke_subtree = function(cid, subject)
            revoked[#revoked + 1] = { cid = cid, subject = subject }
            return { success = true }
        end,
    }
    return ports, { deleted = deleted, granted = granted, revoked = revoked }
end

local function define_tests()
    test.describe("Dashboards MCP scopes and presets", function()
        test.it("separates read-only and mutating MCP scopes across every dashboard tool", function()
            for _, id in ipairs(READ_ONLY_TOOLS) do
                local entry, err = registry.get(id)
                test.is_nil(err, id)
                test.not_nil(entry, id)
                test.eq(entry.meta.public, true, id .. " must be public")
                test.not_nil(entry.meta.mcp, id .. " missing meta.mcp")
                test.eq(#entry.meta.mcp.required_scopes, 1, id)
                test.eq(entry.meta.mcp.required_scopes[1], "state.read", id)
            end
            for _, id in ipairs(WRITE_TOOLS) do
                local entry, err = registry.get(id)
                test.is_nil(err, id)
                test.not_nil(entry, id)
                test.eq(entry.meta.public, true, id .. " must be public")
                test.not_nil(entry.meta.mcp, id .. " missing meta.mcp")
                local has_read, has_write = false, false
                for _, s in ipairs(entry.meta.mcp.required_scopes or {}) do
                    if s == "state.read" then has_read = true end
                    if s == "state.write" then has_write = true end
                end
                test.is_true(has_read and has_write, id .. " must require state.read + state.write")
            end
            local share_tool = registry.get("kickside.dashboards.agent:share_dashboard")
            test.not_nil(share_tool)
            test.eq(share_tool.meta.public, true)
            test.eq(share_tool.meta.mcp.required_scopes[1], "state.read")
            test.eq(share_tool.meta.mcp.action_scopes.grant, "state.write")
            test.eq(share_tool.meta.mcp.action_scopes.revoke, "state.write")
            test.is_nil(share_tool.meta.mcp.action_scopes.list)
        end)

        test.it("ships reader and builder MCP presets and a public read-only trait", function()
            local reader = registry.get("kickside.dashboards.mcp:reader")
            test.not_nil(reader)
            test.eq(reader.meta.type, "mcp.preset")
            test.eq(reader.data.access_mode, "traits")
            test.eq(#reader.data.scopes, 1)
            test.eq(reader.data.scopes[1], "state.read")
            test.eq(reader.data.default_active[1], "kickside.dashboards.agent:dashboards_reader")
            for _, id in ipairs(reader.meta.tool_ids) do
                local t = registry.get(id)
                test.not_nil(t, id)
                test.eq(t.meta.mcp.required_scopes[1], "state.read", id)
                test.eq(#t.meta.mcp.required_scopes, 1, "reader preset must not contain write tool " .. id)
            end

            local builder = registry.get("kickside.dashboards.mcp:builder")
            test.not_nil(builder)
            test.eq(builder.meta.type, "mcp.preset")
            test.eq(#builder.data.scopes, 2)
            test.eq(builder.data.default_active[1], "kickside.dashboards.agent:dashboards_mcp")

            local rtrait = registry.get("kickside.dashboards.agent:dashboards_reader")
            test.not_nil(rtrait)
            test.eq(rtrait.meta.type, "agent.trait")
            test.eq(rtrait.meta.public, true)
        end)
    end)

    test.describe("ListDashboards, DeleteDashboard, and ShareDashboard multi-user ACLs", function()
        local cid_own = access.component_id("aqa_overview", "c1")
        local cid_shared = access.component_id("sales_board", "c2")
        local cid_private = access.component_id("secret_hr", "c3")

        local registry_entries = {
            { id = "kickside.dashboards.pages:aqa_overview", meta = { type = "view.page", managed_by = "kickside.dashboards", title = "AQA Overview", route = "/dash/aqa" } },
            { id = "kickside.dashboards.pages:sales_board", meta = { type = "view.page", managed_by = "kickside.dashboards", title = "Sales Board", route = "/dash/sales" } },
            { id = "kickside.dashboards.pages:secret_hr", meta = { type = "view.page", managed_by = "kickside.dashboards", title = "Secret HR", route = "/dash/hr" } },
        }

        local function base_state(actor, levels)
            return {
                actor = actor,
                exists = { [cid_own] = true, [cid_shared] = true, [cid_private] = true },
                levels = levels,
                owner = { [cid_own] = "alice", [cid_shared] = "bob", [cid_private] = "bob" },
                grants = { [cid_own] = { { subject_id = "bob", subject_type = "user", access_mask = 1 } } },
                pages = {
                    aqa_overview = { page_id = "aqa_overview", title = "AQA Overview", created_by = "alice", creation_id = "c1", revision = 3 },
                    sales_board = { page_id = "sales_board", title = "Sales Board", created_by = "bob", creation_id = "c2", revision = 1 },
                    secret_hr = { page_id = "secret_hr", title = "Secret HR", created_by = "bob", creation_id = "c3", revision = 2 },
                },
            }
        end

        test.it("ListDashboards returns only pages the caller can READ, with effective permissions and query filtering", function()
            local ports = make_ports(base_state("alice", { [cid_own] = 15, [cid_shared] = 1 }))
            local tool = list_dashboards.new({ find = function() return registry_entries end }, ports, function(r) return "https://app.test/dashboards" .. r end)

            local all = tool.handler({})
            test.eq(all.ok, true)
            test.eq(all.total, 2)
            test.eq(all.dashboards[1].page_id, "aqa_overview")
            test.eq(all.dashboards[1].can_edit, true)
            test.eq(all.dashboards[1].can_share, true)
            test.eq(all.dashboards[1].can_delete, true)
            test.eq(all.dashboards[1].url, "https://app.test/dashboards/dash/aqa")
            test.eq(all.dashboards[2].page_id, "sales_board")
            test.eq(all.dashboards[2].can_edit, false)
            test.eq(all.dashboards[2].can_share, false)
            test.eq(all.dashboards[2].can_delete, false)

            local filtered = tool.handler({ query = "sales" })
            test.eq(filtered.ok, true)
            test.eq(filtered.total, 1)
            test.eq(filtered.dashboards[1].page_id, "sales_board")

            -- Bob's secret_hr is completely invisible to Alice even when searched directly
            local hidden = tool.handler({ query = "secret" })
            test.eq(hidden.ok, true)
            test.eq(hidden.total, 0)
        end)

        test.it("ListDashboards refuses unauthenticated callers", function()
            local ports = make_ports(base_state(nil, {}))
            local tool = list_dashboards.new({ find = function() return registry_entries end }, ports)
            local res = tool.handler({})
            test.eq(res.ok, false)
            test.eq(res.error.code, "unauthenticated")
        end)

        test.it("DeleteDashboard enforces READ+DELETE, hides unauthorized pages as not_found, and requires confirmation", function()
            -- Unrelated user sees not_found even with confirmed=true
            local p_stranger, obs_s = make_ports(base_state("charlie", {}))
            local r_stranger = delete_dashboard.new(p_stranger).handler({ page_id = "aqa_overview", confirmed = true })
            test.eq(r_stranger.ok, false)
            test.eq(r_stranger.error.code, "not_found")
            test.eq(#obs_s.deleted, 0)

            -- Reader/writer without DELETE bit gets denied
            local p_writer, obs_w = make_ports(base_state("bob", { [cid_own] = 3 }))
            local r_writer = delete_dashboard.new(p_writer).handler({ page_id = "aqa_overview", confirmed = true })
            test.eq(r_writer.ok, false)
            test.eq(r_writer.error.code, "denied")
            test.eq(#obs_w.deleted, 0)

            -- Owner without confirmed=true gets needs_confirmation and deletes nothing
            local p_owner, obs_o = make_ports(base_state("alice", { [cid_own] = 15 }))
            local r_unconfirmed = delete_dashboard.new(p_owner).handler({ page_id = "aqa_overview" })
            test.eq(r_unconfirmed.ok, false)
            test.eq(r_unconfirmed.needs_confirmation, true)
            test.eq(#obs_o.deleted, 0)

            -- Owner with confirmed=true starts KickSide component deletion
            local r_ok = delete_dashboard.new(p_owner).handler({ page_id = "aqa_overview", confirmed = true })
            test.eq(r_ok.ok, true)
            test.eq(r_ok.in_progress, true)
            test.eq(r_ok.component_id, cid_own)
            test.eq(#obs_o.deleted, 1)
            test.eq(obs_o.deleted[1], cid_own)
        end)

        test.it("ShareDashboard enforces READ+ADMIN, protects owner immutability, and manages grants", function()
            -- Unrelated user sees not_found
            local p_stranger = make_ports(base_state("charlie", {}))
            local r_s = share_dashboard.new(p_stranger).handler({ page_id = "aqa_overview", action = "list" })
            test.eq(r_s.ok, false)
            test.eq(r_s.error.code, "not_found")

            -- Reader/writer without ADMIN bit gets denied
            local p_writer = make_ports(base_state("bob", { [cid_own] = 3 }))
            local r_w = share_dashboard.new(p_writer).handler({ page_id = "aqa_overview", action = "grant", subject_id = "charlie", subject_type = "user", access = "read" })
            test.eq(r_w.ok, false)
            test.eq(r_w.error.code, "denied")

            -- Owner can list, grant, and revoke; cannot modify own grant
            local p_owner, obs = make_ports(base_state("alice", { [cid_own] = 15 }))
            local tool = share_dashboard.new(p_owner)

            local listed = tool.handler({ page_id = "aqa_overview", action = "list" })
            test.eq(listed.ok, true)
            test.eq(listed.owner, "alice")
            test.eq(listed.component_id, cid_own)
            test.eq(#listed.grants, 1)
            test.contains(listed.note, "underlying data sources")

            local self_mod = tool.handler({ page_id = "aqa_overview", action = "revoke", subject_id = "alice", subject_type = "user" })
            test.eq(self_mod.ok, false)
            test.eq(self_mod.error.code, "owner_immutable")

            local granted = tool.handler({ page_id = "aqa_overview", action = "grant", subject_id = "charlie", subject_type = "user", access = "edit" })
            test.eq(granted.ok, true)
            test.eq(granted.access_mask, 3)
            test.eq(#obs.granted, 1)
            test.eq(obs.granted[1].mask, 3)

            local revoked = tool.handler({ page_id = "aqa_overview", action = "revoke", subject_id = "bob", subject_type = "user" })
            test.eq(revoked.ok, true)
            test.eq(#obs.revoked, 1)
            test.eq(obs.revoked[1].subject.subject_id, "bob")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
