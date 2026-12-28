-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local scoped = require("scoped")
local scope_fixture = require("scope_fixture")

local TRACKER = "app:catalog_tracker_ui"
local ALTERNATE = "app:catalog_alternate_ui"
local PACK = "app:catalog_tracker_pack"

local function create(session: scoped.Session, title: string, app: string?, pack: string?): string
    return assert(session.call("create", { idempotency_key = title, title = title, ui_app = app, pack = pack })).catalog_id
end

local function define()
    test.describe("catalog UI binding", function()
        test.it("owns the protected UI metadata key in the catalog binding namespace", function()
            local key = assert(registry.get("kickside.pim.binding:ui_app_key"))
            test.eq(key.meta.key, "pim_ui_app")
            test.eq(key.data.validator, "kickside.pim.binding:authorize_ui_app")
            test.eq(assert(registry.get(key.data.validator)).kind, "function.lua")
            test.is_nil(registry.get("kickside.pim.command:ui_app_key"))
        end)

        test.it("filters the caller's readable catalogs by UI before pagination", function()
            local owner, hidden_owner, reader = scoped.member(), scoped.member(), scoped.member()
            local first = create(owner, "Tracker catalog", TRACKER)
            local packed = create(owner, "Packed catalog", nil, PACK)
            local other = create(owner, "Alternate catalog", ALTERNATE, PACK)
            local unbound = create(owner, "Unbound catalog", nil)
            create(hidden_owner, "Hidden catalog", TRACKER)
            for _, id in ipairs({ first, packed, other, unbound }) do
                local _, err = owner.call("grant", { subject_id = reader.id, mask = 1 }, id)
                assert(not err, tostring(err))
            end

            local page = assert(reader.call("list", { ui_app = TRACKER, limit = 1 }))
            test.eq(#page.catalogs, 1)
            test.eq(page.catalogs[1].ui_app, TRACKER)
            test.not_nil(page.after)
            local last = assert(reader.call("list", { ui_app = TRACKER, limit = 1, after = page.after }))
            test.eq(#last.catalogs, 1)
            test.eq(last.catalogs[1].ui_app, TRACKER)
            test.is_nil(last.after)
            local ids = { [page.catalogs[1].catalog_id] = true, [last.catalogs[1].catalog_id] = true }
            test.is_true(ids[first])
            test.is_true(ids[packed])

            local response = scope_fixture.data(reader.http("GET", "?ui_app=app%3Acatalog_alternate_ui", nil), "filtered directory")
            test.eq(#response.catalogs, 1)
            test.eq(response.catalogs[1].catalog_id, other)
            test.eq(response.catalogs[1].ui_app, ALTERNATE)
            local summary = scope_fixture.data(reader.http("GET", "/" .. unbound .. "/summary", nil), "unbound summary")
            test.is_nil(summary.ui_app)
            test.eq(#assert(reader.call("list", { ui_app = TRACKER, admin_only = true })).catalogs, 0)
            test.eq(#assert(reader.call("list", { ui_app = TRACKER, text = "Packed" })).catalogs, 1)
        end)

        test.it("validates a binding before creation and during admin changes", function()
            local owner, writer, admin = scoped.admin(), scoped.member(), scoped.admin()
            for _, id in ipairs({ "app:missing_catalog_ui", PACK, "app:catalog_invalid_ui", "invalid" }) do
                local _, err = owner.call("create", { idempotency_key = "validated", ui_app = id })
                test.not_nil(err)
                test.eq(err:kind(), errors.INVALID)
                test.eq(err:details().code, "invalid_ui_app")
            end
            local _, missing_pack = owner.call("create", { idempotency_key = "validated", pack = "app:missing_catalog_pack" })
            test.not_nil(missing_pack)
            test.eq(missing_pack:details().code, "invalid_pack")
            local catalog = create(owner, "validated", TRACKER)
            local _, replay_err = owner.call("create", { idempotency_key = "validated", title = "validated", ui_app = ALTERNATE })
            test.not_nil(replay_err)
            test.eq(replay_err:details().code, "idempotency_conflict")
            local _, grant_err = owner.call("grant", { subject_id = writer.id, mask = 3 }, catalog)
            assert(not grant_err, tostring(grant_err))
            local _, denied = writer.call("update", { ui_app = ALTERNATE }, catalog)
            scope_fixture.denied(denied, "catalog WRITE cannot change the binding")
            local raw = assert(writer.call("set_component_meta", { pim_ui_app = ALTERNATE }, catalog))
            test.is_false(raw.success, "general component metadata writes cannot bypass PIM admission")
            local outsider = scoped.outsider()
            local _, outsider_err = owner.call("grant", { subject_id = outsider.id, mask = 3 }, catalog)
            assert(not outsider_err, tostring(outsider_err))
            local outsider_write, err = outsider.call("set_component_meta", { pim_ui_app = ALTERNATE }, catalog)
            test.is_nil(err)
            test.is_false(outsider_write.success)
            test.eq(outsider_write.kind, errors.PERMISSION_DENIED)
            local _, invalid = owner.call("update", { ui_app = PACK }, catalog)
            test.not_nil(invalid)
            test.eq(invalid:details().code, "invalid_ui_app")
            test.eq(assert(owner.call("get_catalog", {}, catalog)).ui_app, TRACKER)

            local updated = scope_fixture.data(owner.http("POST", "/" .. catalog .. "/settings", { ui_app = ALTERNATE }), "update")
            test.eq(updated.ui_app, ALTERNATE)
            assert(owner.call("apply_schema", { declaration = { vocabularies = { { code = "sizes" } } } }, catalog))
            test.eq(assert(owner.call("get_catalog", {}, catalog)).ui_app, ALTERNATE)
            test.eq(#assert(writer.call("list", { ui_app = ALTERNATE })).catalogs, 1)
            local _, admin_err = owner.call("grant", { subject_id = admin.id, mask = 8 }, catalog)
            assert(not admin_err, tostring(admin_err))
            local cleared = assert(admin.call("update", { ui_app = "" }, catalog))
            test.is_nil(cleared.ui_app)
            test.is_nil(assert(owner.call("get_catalog", {}, catalog)).ui_app)
            test.eq(#assert(writer.call("list", { ui_app = ALTERNATE })).catalogs, 0)
            test.eq(assert(writer.call("list", {})).catalogs[1].catalog_id, catalog)
            local replayed = assert(owner.call("create", { idempotency_key = "validated", title = "validated", ui_app = TRACKER }))
            test.is_true(replayed.replayed)
            test.is_nil(assert(owner.call("get_catalog", {}, catalog)).ui_app)
        end)

        test.it("edits catalog title, description, icon and ui_app with ADMIN enforcement", function()
            local owner, writer, admin = scoped.admin(), scoped.member(), scoped.admin()
            local catalog = create(owner, "Initial catalog", nil)
            assert(owner.call("grant", { subject_id = writer.id, mask = 3 }, catalog))
            assert(owner.call("grant", { subject_id = admin.id, mask = 8 }, catalog))

            -- Non-admin (WRITE) is denied identity edits.
            local _, writer_denied = writer.call("update", { title = "Blocked rename" }, catalog)
            scope_fixture.denied(writer_denied, "catalog WRITE cannot edit catalog identity")

            -- Validation errors on blank/overlong title and invalid ui_app.
            local _, blank_err = owner.call("update", { title = "   " }, catalog)
            test.eq(assert(blank_err):details().code, "catalog_title_blank")
            local _, long_err = owner.call("update", { title = string.rep("x", 256) }, catalog)
            test.eq(assert(long_err):details().code, "catalog_title_too_long")

            -- Full identity update via HTTP POST /pim/catalogs/{id}/settings.
            local updated = scope_fixture.data(owner.http("POST", "/" .. catalog .. "/settings", {
                title = "  Outdoor Gear  ",
                description = "Tents, packs and boots",
                icon = "tabler:mountain",
                ui_app = TRACKER,
            }), "identity update")
            test.eq(updated.catalog_id, catalog)
            test.eq(updated.title, "Outdoor Gear")
            test.eq(updated.description, "Tents, packs and boots")
            test.eq(updated.icon, "tabler:mountain")
            test.eq(updated.ui_app, TRACKER)

            -- Summary and directory reads expose description and icon alongside title and ui_app.
            local summary = assert(owner.call("get_catalog", {}, catalog))
            test.eq(summary.title, "Outdoor Gear")
            test.eq(summary.description, "Tents, packs and boots")
            test.eq(summary.icon, "tabler:mountain")
            test.eq(summary.ui_app, TRACKER)
            local listed = assert(writer.call("list", { ui_app = TRACKER }))
            local found
            for _, row in ipairs(listed.catalogs) do
                if row.catalog_id == catalog then found = row end
            end
            test.not_nil(found)
            test.eq(found.title, "Outdoor Gear")
            test.eq(found.description, "Tents, packs and boots")
            test.eq(found.icon, "tabler:mountain")

            -- Clearing description, icon and ui_app preserves title.
            local cleared = assert(admin.call("update", { description = "", icon = "", ui_app = "" }, catalog))
            test.eq(cleared.title, "Outdoor Gear")
            test.is_nil(cleared.description)
            test.is_nil(cleared.icon)
            test.is_nil(cleared.ui_app)
            local after_clear = assert(owner.call("get_catalog", {}, catalog))
            test.eq(after_clear.title, "Outdoor Gear")
            test.is_nil(after_clear.description)
            test.is_nil(after_clear.icon)
            test.is_nil(after_clear.ui_app)
        end)

        test.it("discovers standalone ui_apps and schema-carrying packs, creates with merge/starter, and supports pack_plan/pack_apply", function()
            local STANDALONE_APP = "standalone.ui:catalog_app"
            local STANDALONE_COMP_APP = "standalone.ui:widget_app"
            local PLUGIN_NS_BYPASS_APP = "app:bypass_standalone_app"
            local STANDALONE_PACK = "standalone.pack:starter_pack"
            local BROKEN_PACK = "standalone.pack:broken_pack"
            local MISSING_PLUGIN_PACK = "standalone.pack:missing_plugin_pack"
            local ACCESS_POLICY = "standalone.pack:member_access"
            local CONFLICT_PLUGIN = "app.conflict:plugin"
            local CONFLICT_DESCRIBE = "app.conflict:describe"
            local CONFLICT_ADMIT = "app.conflict:admit"

            local cleanup_ids = {
                STANDALONE_APP, STANDALONE_COMP_APP, PLUGIN_NS_BYPASS_APP,
                STANDALONE_PACK, BROKEN_PACK, MISSING_PLUGIN_PACK, ACCESS_POLICY,
                CONFLICT_PLUGIN, "app.conflict:plugin_b", CONFLICT_DESCRIBE, "app.conflict:lifecycle", CONFLICT_ADMIT,
            }
            local function cleanup()
                local changes = assert(registry.snapshot()):changes()
                local dirty = false
                for _, id in ipairs(cleanup_ids) do
                    if registry.get(id) then changes:delete(id); dirty = true end
                end
                if dirty then assert(changes:apply()) end
            end
            cleanup()

            local ok, run_err = pcall(function()
                local changes = assert(registry.snapshot()):changes()
                changes:create({
                    id = STANDALONE_APP, kind = "registry.entry",
                    meta = {
                        type = "kickside.pim.ui.app", title = "Standalone Catalog App",
                        icon = "tabler:layout-grid", page = "/standalone-pim",
                        packs = { STANDALONE_PACK },
                    },
                })
                changes:create({
                    id = STANDALONE_COMP_APP, kind = "registry.entry",
                    meta = {
                        type = "kickside.pim.ui.app", title = "Standalone Widget App",
                        icon = "tabler:box", component = "standalone-pim-widget",
                    },
                })
                -- Standalone entry inside an existing plugin namespace ('app') must NOT bypass plugin admission.
                changes:create({
                    id = PLUGIN_NS_BYPASS_APP, kind = "registry.entry",
                    meta = {
                        type = "kickside.pim.ui.app", title = "Bypass App",
                        icon = "tabler:alert-circle", page = "/bypass",
                    },
                })
                changes:create({
                    id = STANDALONE_PACK, kind = "registry.entry",
                    meta = {
                        type = "kickside.pim.pack", title = "Starter Catalog Pack",
                        version = "1.0.0", icon = "tabler:sparkles",
                        description = "Standard product family, vocabulary and starter items.",
                    },
                    data = {
                        ui_app = STANDALONE_APP,
                        requires = { "app:probe_bare_plugin" },
                        declaration = {
                            vocabularies = { { code = "brands" } },
                            aspects = { { namespace = "base", attributes = {
                                { code = "title", type = "kickside.pim.types:text", index = "key" },
                                { code = "brand", type = "kickside.pim.types:select", vocabulary = "brands", index = "key" },
                            } } },
                            families = { { code = "goods", aspects = { "base" } } },
                        },
                        starter = {
                            items = {
                                { term = { vocabulary = "brands", code = "acme" }, labels = { en = "Acme" } },
                                { product = { sku = "STARTER-1" }, create = { family = "goods" }, set = {
                                    { attr = "base.title", value = "Starter Item" },
                                    { attr = "base.brand", value = "acme" },
                                } },
                            },
                        },
                    },
                })
                changes:create({
                    id = BROKEN_PACK, kind = "registry.entry",
                    meta = {
                        type = "kickside.pim.pack", title = "Broken Pack",
                        version = "0.1.0", icon = "tabler:alert-triangle",
                        description = "Contains forbidden removals.",
                    },
                    data = {
                        declaration = { remove = { vocabularies = { "brands" } } },
                    },
                })
                changes:create({
                    id = MISSING_PLUGIN_PACK, kind = "registry.entry",
                    meta = {
                        type = "kickside.pim.pack", title = "Missing Plugin Pack",
                        version = "1.0.0", icon = "tabler:puzzle-off",
                        description = "Needs an uninstalled plugin.",
                    },
                    data = {
                        requires = { "missing.ns:plugin" },
                        declaration = { vocabularies = { { code = "extra" } } },
                    },
                })
                changes:create({
                    id = ACCESS_POLICY, kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { "kickside.security.groups:members" },
                        policy = {
                            resources = {
                                STANDALONE_APP, STANDALONE_COMP_APP, PLUGIN_NS_BYPASS_APP,
                                STANDALONE_PACK, BROKEN_PACK, MISSING_PLUGIN_PACK,
                            },
                            actions = { "registry.get", "registry.find" },
                            effect = "allow",
                        },
                    },
                })
                assert(changes:apply())

                local admin, member = scoped.admin(), scoped.member()

                -- GET /pim/packs returns standalone packs, UI apps, plugin readiness, problems, and can_create_catalog.
                local admin_packs = scope_fixture.data(admin.api("GET", "/pim/packs", nil), "admin list_packs")
                test.is_true(admin_packs.can_create_catalog)
                local member_packs = scope_fixture.data(member.api("GET", "/pim/packs", nil), "member list_packs")
                test.is_false(member_packs.can_create_catalog)

                local by_pack, by_app = {}, {}
                for _, p in ipairs(admin_packs.packs) do by_pack[p.id] = p end
                for _, a in ipairs(admin_packs.ui_apps) do by_app[a.id] = a end

                test.not_nil(by_app[STANDALONE_APP])
                test.eq(by_app[STANDALONE_APP].page, "/standalone-pim")
                test.eq(by_app[STANDALONE_APP].packs[1], STANDALONE_PACK)
                test.not_nil(by_app[STANDALONE_COMP_APP])
                test.eq(by_app[STANDALONE_COMP_APP].component, "standalone-pim-widget")
                test.is_nil(by_app[PLUGIN_NS_BYPASS_APP], "plugin namespace entry cannot bypass plugin admission")

                local starter_pack = assert(by_pack[STANDALONE_PACK])
                test.eq(starter_pack.title, "Starter Catalog Pack")
                test.eq(starter_pack.version, "1.0.0")
                test.eq(starter_pack.ui_app, STANDALONE_APP)
                test.is_true(starter_pack.has_declaration)
                test.is_true(starter_pack.has_starter)
                test.eq(starter_pack.requires[1], "app:probe_bare_plugin")
                test.is_true(starter_pack.plugins[1].installed)
                test.is_nil(starter_pack.plugins[1].problem)

                local broken = assert(by_pack[BROKEN_PACK])
                test.eq(broken.problem.code, "invalid_pack")
                local missing_plugin = assert(by_pack[MISSING_PLUGIN_PACK])
                test.is_false(missing_plugin.plugins[1].installed)
                test.eq(missing_plugin.plugins[1].problem.code, "unknown_plugin")

                -- Reject plugin-namespace bypass app, broken pack, and missing required plugin on create.
                local _, bypass_err = admin.call("create", { idempotency_key = "bypass-app", ui_app = PLUGIN_NS_BYPASS_APP })
                test.eq(assert(bypass_err):details().code, "invalid_ui_app")
                local _, broken_err = admin.call("create", { idempotency_key = "broken-pack", pack = BROKEN_PACK })
                test.eq(assert(broken_err):details().code, "invalid_pack")
                local _, missing_err = admin.call("create", { idempotency_key = "missing-plugin-pack", pack = MISSING_PLUGIN_PACK })
                test.eq(assert(missing_err):details().code, "unknown_plugin")

                -- Create catalog from standalone schema-carrying pack (with default starter seeding).
                local created = assert(admin.call("create", {
                    idempotency_key = "standalone-pack-seeded",
                    title = "Seeded Catalog",
                    pack = STANDALONE_PACK,
                }))
                local seeded_id = created.catalog_id
                local seeded_summary = assert(admin.call("get_catalog", {}, seeded_id))
                test.eq(seeded_summary.ui_app, STANDALONE_APP)
                test.eq(seeded_summary.icon, "tabler:sparkles")
                local seeded_schema = assert(admin.call("get_schema", {}, seeded_id))
                test.not_nil(seeded_schema.attributes["base.title"])
                test.not_nil(seeded_schema.attributes["base.brand"])
                test.not_nil(seeded_schema.families.goods)
                test.not_nil(seeded_schema.vocabularies.brands)
                local found_bare = false
                for _, pl in ipairs(seeded_schema.plugins) do
                    if pl.plugin == "app:probe_bare_plugin" and pl.active then found_bare = true end
                end
                test.is_true(found_bare, "required plugin is activated on pack creation")

                local seeded_terms = assert(admin.call("list_terms", { vocabulary = "brands" }, seeded_id))
                test.eq(#seeded_terms.terms, 1)
                test.eq(seeded_terms.terms[1].code, "acme")
                local seeded_product = assert(admin.call("get", { product = { sku = "STARTER-1" } }, seeded_id))
                test.eq(seeded_product.values["base.title"].value, "Starter Item")
                test.eq(seeded_product.values["base.brand"].value.ref[2], "brands:acme")

                -- schema_options also includes standalone ui_apps and valid standalone packs.
                local opts = assert(admin.call("schema_options", {}, seeded_id))
                local opt_apps, opt_packs = {}, {}
                for _, a in ipairs(opts.ui_apps) do opt_apps[a.id] = a end
                for _, p in ipairs(opts.packs) do opt_packs[p.id] = p end
                test.not_nil(opt_apps[STANDALONE_APP])
                test.not_nil(opt_packs[STANDALONE_PACK])
                test.is_nil(opt_packs[BROKEN_PACK], "invalid packs are omitted from schema_options")

                -- Create with explicit ui_app override, declaration override, and starter = false.
                local overridden = assert(admin.call("create", {
                    idempotency_key = "standalone-pack-override",
                    title = "Overridden Catalog",
                    pack = STANDALONE_PACK,
                    ui_app = STANDALONE_COMP_APP,
                    starter = false,
                    declaration = {
                        aspects = { { namespace = "base", attributes = {
                            { code = "subtitle", type = "kickside.pim.types:text" },
                        } } },
                    },
                }))
                local ov_id = overridden.catalog_id
                test.eq(assert(admin.call("get_catalog", {}, ov_id)).ui_app, STANDALONE_COMP_APP)
                local ov_schema = assert(admin.call("get_schema", {}, ov_id))
                test.not_nil(ov_schema.attributes["base.title"], "pack attribute preserved")
                test.not_nil(ov_schema.attributes["base.subtitle"], "caller declaration override merged")
                test.eq(#assert(admin.call("list_terms", { vocabulary = "brands" }, ov_id)).terms, 0)
                test.eq(#assert(admin.call("query", {}, ov_id)).items, 0)

                -- PackPlan & PackApply on an existing empty catalog + ADMIN ACL check.
                local existing_id = create(admin, "Existing empty catalog", nil)
                assert(admin.call("grant", { subject_id = member.id, mask = 3 }, existing_id))
                local _, plan_denied = member.call("pack_plan", { pack = STANDALONE_PACK }, existing_id)
                scope_fixture.denied(plan_denied, "WRITE cannot plan a pack")
                local _, apply_denied = member.call("pack_apply", { pack = STANDALONE_PACK }, existing_id)
                scope_fixture.denied(apply_denied, "WRITE cannot apply a pack")

                local planned = scope_fixture.data(admin.http("POST", "/" .. existing_id .. "/packs/plan", {
                    pack = STANDALONE_PACK, version = "1.0.0", expected_generation = 1,
                }), "pack_plan")
                test.eq(planned.pack, STANDALONE_PACK)
                test.eq(planned.generation, 2)
                test.eq(planned.class, "additive")
                test.eq(assert(admin.call("get_schema", {}, existing_id)).generation, 1)

                local applied = scope_fixture.data(admin.http("POST", "/" .. existing_id .. "/packs/apply", {
                    pack = STANDALONE_PACK, version = "1.0.0", expected_generation = 1, starter = true,
                }), "pack_apply")
                test.eq(applied.pack, STANDALONE_PACK)
                test.eq(applied.generation, 2)
                test.eq(assert(admin.call("get_catalog", {}, existing_id)).ui_app, STANDALONE_APP)
                test.not_nil(assert(admin.call("get", { product = { sku = "STARTER-1" } }, existing_id)))

                -- Seam conflict detection when two admitted plugins claim the same ui_app and pack.
                local c = assert(registry.snapshot()):changes()
                local conflict_source = [[
return {
    describe = function()
        return {
            interface_version = 1, title = "Conflict plugin",
            attachment = "app:plugin_attachment", manifest = "app.conflict:manifest",
            ui_apps = { { id = "app.conflict:shared_app", title = "Shared App", icon = "tabler:box", page = "/shared" } },
            packs = { { id = "app.conflict:shared_pack", title = "Shared Pack", ui_app = "app.conflict:shared_app" } },
        }
    end,
    lifecycle = function() return {} end,
}
]]
                c:create({ id = CONFLICT_DESCRIBE, kind = "function.lua", meta = {}, data = { source = conflict_source, method = "describe" } })
                c:create({ id = "app.conflict:lifecycle", kind = "function.lua", meta = {}, data = { source = conflict_source, method = "lifecycle" } })
                c:create({ id = CONFLICT_PLUGIN, kind = "contract.binding", meta = {}, data = {
                    contracts = { { contract = "kickside.pim:plugin", methods = {
                        describe = CONFLICT_DESCRIBE, validate_config = "app.conflict:lifecycle",
                        attached = "app.conflict:lifecycle", detached = "app.conflict:lifecycle",
                    } } },
                } })
                c:create({ id = "app.conflict:plugin_b", kind = "contract.binding", meta = {}, data = {
                    contracts = { { contract = "kickside.pim:plugin", methods = {
                        describe = CONFLICT_DESCRIBE, validate_config = "app.conflict:lifecycle",
                        attached = "app.conflict:lifecycle", detached = "app.conflict:lifecycle",
                    } } },
                } })
                c:create({ id = CONFLICT_ADMIT, kind = "security.policy", meta = { private = true }, data = {
                    groups = { "kickside.pim.security:plugins" },
                    policy = { resources = { CONFLICT_PLUGIN, "app.conflict:plugin_b" }, actions = { "contract.open" }, effect = "allow" },
                } })
                assert(c:apply())

                local conflict_opts = assert(admin.call("schema_options", {}, existing_id))
                for _, a in ipairs(conflict_opts.ui_apps) do test.is_true(a.id ~= "app.conflict:shared_app") end
                for _, p in ipairs(conflict_opts.packs) do test.is_true(p.id ~= "app.conflict:shared_pack") end
                local _, conflict_app_err = admin.call("update", { ui_app = "app.conflict:shared_app" }, existing_id)
                test.eq(assert(conflict_app_err):details().code, "invalid_ui_app")
                local _, conflict_pack_err = admin.call("create", { idempotency_key = "conflict-pack", pack = "app.conflict:shared_pack" })
                test.eq(assert(conflict_pack_err):details().code, "invalid_pack")
                local conflict_packs = assert(admin.call("list_packs", {}))
                local bad_pack
                for _, p in ipairs(conflict_packs.packs) do
                    if p.id == "app.conflict:shared_pack" then bad_pack = p end
                end
                test.not_nil(bad_pack)
                test.eq(bad_pack.problem.code, "invalid_pack")
            end)
            cleanup()
            assert(ok, tostring(run_err))
        end)
    end)
end

return { run = test.run_cases(define) }
