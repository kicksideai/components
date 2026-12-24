-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Page spec rules that need no database: ids, routes and the spec envelope.
local test = require("test")
local spec = require("spec")
local compile = require("compile")
local surfaces = require("surfaces")

local NS = "app.tests.claims:"

local function code_of(ok, err)
    test.is_nil(ok)
    test.not_nil(err)
    return err and err.code
end

-- A page spec with text tiles on one record point. `tiles` maps a tile id to the fields of the tile
-- that the test sets (the type and the data input are added).
local function page(id, tiles, extra)
    local spec_tiles = {}
    local ids = {}
    for tile_id, fields in pairs(tiles) do
        local tile = { type = "text", data = { main = "rt" } }
        if fields.type ~= nil then
            tile = {}
        end
        for k, v in pairs(fields) do
            tile[k] = v
        end
        spec_tiles[tile_id] = tile
        ids[#ids + 1] = tile_id
    end
    table.sort(ids)
    local rows = {}
    for _, tile_id in ipairs(ids) do
        rows[#rows + 1] = { tile_id }
    end
    local out = {
        spec = spec.SPEC_NAME,
        id = id,
        title = "Surface " .. id,
        route = "/surface/" .. id:gsub("_", "-"),
        params = {},
        data = { rt = { kind = "function", ref = NS .. "record_text" } },
        actions = {},
        tiles = spec_tiles,
        rows = rows,
    }
    for k, v in pairs(extra or {}) do
        out[k] = v
    end
    return out
end

local function message_of(ok, err)
    test.is_nil(ok)
    test.not_nil(err)
    test.eq(err.code, "invalid_spec")
    return tostring(err.message)
end

local function define_tests()
    test.describe("the surface of a tile (Phase 3)", function()
        test.it("accepts card, plain and a type that a host declares, and keeps an absent value absent", function()
            for _, name in ipairs({ "card", "plain", "ribbon", "flat_note" }) do
                local checked, err = spec.validate(page("s_ok", { t = { surface = name } }))
                test.not_nil(checked, name .. ": " .. tostring(err and err.message))
                test.eq(checked.tiles.t.surface, name)
            end
            local checked, err = spec.validate(page("s_absent", { t = {} }))
            test.not_nil(checked, tostring(err and err.message))
            test.is_nil(checked.tiles.t.surface)
            test.is_nil(checked.tiles.t.name)
            test.is_nil(checked.name)
        end)

        test.it("refuses a name that is not declared, and lists the declared names", function()
            local text = message_of(spec.validate(page("s_bad", { t = { surface = "glass" } })))
            test.ok(text:find("tile 't'", 1, true) ~= nil, text)
            test.ok(text:find("declared surface type", 1, true) ~= nil, text)
            test.ok(text:find("card, plain", 1, true) ~= nil, text)
            test.ok(text:find("flat_note", 1, true) ~= nil, text)
            test.ok(text:find("ribbon", 1, true) ~= nil, text)
        end)

        test.it("refuses a surface that is not text, and a different case of a declared name", function()
            message_of(spec.validate(page("s_num", { t = { surface = 5 } })))
            message_of(spec.validate(page("s_bool", { t = { surface = true } })))
            message_of(spec.validate(page("s_case", { t = { surface = "Card" } })))
            message_of(spec.validate(page("s_empty", { t = { surface = "" } })))
        end)

        test.it("is independent of emphasis", function()
            for _, emphasis in ipairs({ "hero", "default", "quiet" }) do
                local checked, err = spec.validate(page("s_emph", { t = { surface = "plain", emphasis = emphasis } }))
                test.not_nil(checked, tostring(err and err.message))
            end
            local text = message_of(spec.validate(page("s_emph_bad", { t = { surface = "plain", emphasis = "loud" } })))
            test.ok(text:find("emphasis", 1, true) ~= nil, text)
        end)

        test.it("passes on a header control, where it has no effect", function()
            local checked, err = spec.validate(page("s_header", {
                t = {},
                sel = { type = "control.select", param = "st", surface = "plain" },
            }, {
                rows = { { "t" } },
                params = { st = { type = "select", label = "Status", default = "all", options = { data = "opts" } } },
                data = {
                    rt = { kind = "function", ref = NS .. "record_text" },
                    opts = { kind = "function", ref = NS .. "options_point" },
                },
                header = { controls = { "sel" } },
            }))
            test.not_nil(checked, tostring(err and err.message))
            test.eq(checked.tiles.sel.surface, "plain")
        end)

        test.it("reads the declared surface types once for one page, however many tiles set a surface", function()
            local original = surfaces.find
            local calls = 0
            surfaces.find = function()
                calls = calls + 1
                return original()
            end
            local checked, err = spec.validate(page("s_once", {
                a = { surface = "plain" }, b = { surface = "card" }, c = { surface = "ribbon" }, d = { surface = "flat_note" }, e = {},
            }))
            surfaces.find = original
            test.not_nil(checked, tostring(err and err.message))
            test.eq(calls, 1)
        end)

        test.it("refuses a publish with the code internal when the registry cannot be read, and says so", function()
            local original = surfaces.find
            surfaces.find = function() return {}, "registry unavailable" end
            local checked, err = spec.validate(page("s_down", { t = { surface = "card" } }))
            -- A page without surface does not need the lookup.
            local plain, perr = spec.validate(page("s_down_none", { t = {} }))
            surfaces.find = original
            test.is_nil(checked)
            test.eq(err.code, "internal")
            test.ok(err.message:find("could not be read", 1, true) ~= nil, err.message)
            test.ok(err.message:find("registry unavailable", 1, true) == nil, "the registry text must stay out")
            test.not_nil(plain, tostring(perr and perr.message))
        end)

        test.it("is not refused by a reader that does not know it: an unknown tile key passes", function()
            -- Version 0.0.4 checks no list of tile keys, so a page that holds `surface` opens there too.
            local checked, err = spec.validate(page("s_unknown", { t = { future_setting = "x" } }))
            test.not_nil(checked, tostring(err and err.message))
        end)
    end)

    test.describe("the names of a page and its tiles (Phase 3)", function()
        local RULE = "^[a-z][a-z0-9-]{0,40}$"

        test.it("accepts names of the form and keeps them as set", function()
            local checked, err = spec.validate(page("n_ok", { weekly = { name = "weekly-chart" }, daily = { name = "d" } }, { name = "usage-growth" }))
            test.not_nil(checked, tostring(err and err.message))
            test.eq(checked.name, "usage-growth")
            test.eq(checked.tiles.weekly.name, "weekly-chart")
            -- 41 characters (the length of an id) pass, 42 fail (next case).
            local limit = "a" .. string.rep("b", 40)
            test.eq(#limit, 41)
            test.not_nil((spec.validate(page("n_long", { t = { name = limit } }, { name = limit }))))
            test.not_nil((spec.validate(page("n_long40", { t = { name = "a" .. string.rep("b", 39) } }))))
        end)

        test.it("refuses a tile name of the wrong form and names the rule", function()
            local long = "a" .. string.rep("b", 41)
            for _, bad in ipairs({ "Upper", "9lives", "has_underscore", "has space", "-lead", "quote\"", "", long }) do
                local text = message_of(spec.validate(page("n_bad", { t = { name = bad } })))
                test.ok(text:find(RULE, 1, true) ~= nil, "no rule in: " .. text)
                test.ok(text:find("tile 't'", 1, true) ~= nil, text)
            end
            local text = message_of(spec.validate(page("n_type", { t = { name = 7 } })))
            test.ok(text:find(RULE, 1, true) ~= nil, text)
        end)

        test.it("refuses a page name of the wrong form and names the rule", function()
            for _, bad in ipairs({ "Upper", "a_b", "9x", "", string.rep("a", 42) }) do
                local text = message_of(spec.validate(page("n_page_bad", { t = {} }, { name = bad })))
                test.ok(text:find(RULE, 1, true) ~= nil, text)
            end
        end)

        test.it("refuses two tiles with one name and names both tiles", function()
            local text = message_of(spec.validate(page("n_dup", { a = { name = "same" }, b = { name = "same" } })))
            test.ok(text:find("'a'", 1, true) ~= nil, text)
            test.ok(text:find("'b'", 1, true) ~= nil, text)
            test.ok(text:find("same", 1, true) ~= nil, text)
        end)

        test.it("counts the default name of an id: a set name that equals it is refused", function()
            local text = message_of(spec.validate(page("n_dup_default", { weekly_chart = {}, other = { name = "weekly-chart" } })))
            test.ok(text:find("'weekly_chart'", 1, true) ~= nil, text)
            test.ok(text:find("'other'", 1, true) ~= nil, text)
            test.ok(text:find("weekly-chart", 1, true) ~= nil, text)
            -- The same clash when the set name is on the tile that sorts first.
            local again = message_of(spec.validate(page("n_dup_default2", { zeta = {}, a = { name = "zeta" } })))
            test.ok(again:find("'zeta'", 1, true) ~= nil and again:find("'a'", 1, true) ~= nil, again)
        end)

        test.it("allows one name on several pages, and renaming a tile away from a default", function()
            test.not_nil((spec.validate(page("n_one", { t = { name = "shared" } }, { name = "shared" }))))
            test.not_nil((spec.validate(page("n_two", { t = { name = "shared" } }, { name = "shared" }))))
            test.not_nil((spec.validate(page("n_rename", { weekly_chart = { name = "weekly-trend" }, other = { name = "weekly-chart" } }))))
        end)

        test.it("validates a page stored without names unchanged and writes no default name", function()
            local source = page("n_none", { weekly_chart = {}, daily = {} })
            local checked, err = spec.validate(source)
            test.not_nil(checked, tostring(err and err.message))
            test.is_nil(checked.name)
            test.is_nil(checked.tiles.weekly_chart.name)
            test.is_nil(checked.tiles.daily.name)
        end)
    end)

    test.describe("the compiled props of surfaces and names (Phase 3)", function()
        local function compiled(source)
            local checked, err = spec.validate(source)
            test.not_nil(checked, tostring(err and err.message))
            local props, cerr = compile.compile(checked, checked.id, 1, {})
            test.not_nil(props, tostring(cerr))
            return props, checked
        end

        test.it("validates optional page CSS and compiles only the scoped copy", function()
            local css = "[data-page-name=growth] > .tile { color: red }"
            local props, checked = compiled(page("usage_growth", { weekly_chart = {} }, { style = { css = css } }))
            test.eq(checked.style.css, css)
            test.eq(props.pageCss, ".board" .. css)
            local legacy = compiled(page("usage_growth", { weekly_chart = {} }))
            test.is_nil(legacy.pageCss)
            local keys = {}
            for key in pairs(legacy) do keys[#keys + 1] = key end
            table.sort(keys)
            test.eq(table.concat(keys, ","), "frame,id,layout,name,page-url,params,revision,tiles,title,widths")
            local empty = compiled(page("usage_growth", { weekly_chart = {} }, { style = {} }))
            test.eq(empty.pageCss, "")
        end)

        test.it("renders a stored page without its CSS when a stricter check refuses that CSS", function()
            local checked = spec.validate(page("usage_growth", { weekly_chart = {} }))
            test.not_nil(checked)
            -- Stored before a stricter check: the spec bypasses validation here on purpose.
            checked.style = { css = "@import 'x';" }
            local props, cerr = compile.compile(checked, checked.id, 1, {})
            test.not_nil(props, tostring(cerr))
            test.eq(props.pageCss, "")
            checked.style = { css = 17 }
            local typed = compile.compile(checked, checked.id, 1, {})
            test.not_nil(typed, "a stored style.css that is not text must not break the page")
            test.is_nil(typed.pageCss)
        end)

        test.it("compiles stored CSS that names an unknown part, in full", function()
            local css = '[data-page-name=growth] dash-kpi::part(valeu):first-child { color: red }\n'
                .. '[data-tile-name=weekly-chart] dash-kpi::part(value) span { font-size: 2rem }'
            local checked, err = spec.validate(page("usage_growth", { weekly_chart = {} }, { style = { css = css } }))
            test.not_nil(checked, tostring(err and err.message))
            test.eq(checked.style.css, css)
            local props, cerr = compile.compile(checked, checked.id, 1, {})
            test.not_nil(props, tostring(cerr))
            test.eq(props.pageCss, ".board" .. css:gsub("\n", "\n.board ", 1))
        end)

        test.it("rejects a malformed style and gives CSS finding locations", function()
            for _, style in ipairs({ false, { css = 5 }, { unknown = true } }) do
                test.eq(code_of(spec.validate(page("usage_growth", { t = {} }, { style = style }))), "invalid_spec")
            end
            local _, err = spec.validate(page("usage_growth", { t = {} }, { style = { css = "\n  @import 'x';" } }))
            test.eq(err.field, "style.css")
            local finding = err.findings[1]
            test.eq(finding.code, "css_import")
            test.eq(finding.line, 2)
            test.eq(finding.column, 3)
            test.eq(finding.construct, "@import")
        end)

        test.it("compiles the default names of a page stored without names", function()
            local props = compiled(page("usage_growth", { weekly_chart = {}, daily = {} }))
            test.eq(props.name, "usage-growth")
            test.eq(props.tiles.weekly_chart.name, "weekly-chart")
            test.eq(props.tiles.daily.name, "daily")
        end)

        test.it("compiles the names that the spec sets", function()
            local props = compiled(page("usage_growth", { weekly_chart = { name = "weekly" }, daily = {} }, { name = "growth" }))
            test.eq(props.name, "growth")
            test.eq(props.tiles.weekly_chart.name, "weekly")
            test.eq(props.tiles.daily.name, "daily")
        end)

        test.it("carries surface and surface_base only for a tile that sets a surface", function()
            local props = compiled(page("c_surface", {
                none = {},
                card_tile = { surface = "card" },
                plain_tile = { surface = "plain" },
                ribbon_tile = { surface = "ribbon" },
                flat_tile = { surface = "flat_note" },
            }))
            test.is_nil(props.tiles.none.surface)
            test.is_nil(props.tiles.none.surface_base)
            test.eq(props.tiles.card_tile.surface, "card")
            test.eq(props.tiles.card_tile.surface_base, "card")
            test.eq(props.tiles.plain_tile.surface, "plain")
            test.eq(props.tiles.plain_tile.surface_base, "plain")
            test.eq(props.tiles.ribbon_tile.surface, "ribbon")
            test.eq(props.tiles.ribbon_tile.surface_base, "card")
            test.eq(props.tiles.flat_tile.surface, "flat_note")
            test.eq(props.tiles.flat_tile.surface_base, "plain")
        end)

        test.it("compiles a stored name that is not declared any more with base card, and does not fail", function()
            local source = page("c_gone", { t = { surface = "plain" } })
            local checked = spec.validate(source)
            test.not_nil(checked)
            checked.tiles.t.surface = "retired_type"
            local props, err = compile.compile(checked, "c_gone", 1, {})
            test.not_nil(props, tostring(err))
            test.eq(props.tiles.t.surface, "retired_type")
            test.eq(props.tiles.t.surface_base, "card")
        end)

        test.it("draws each stored surface as a card, and does not fail, when the registry cannot be read", function()
            local checked = spec.validate(page("c_down", { a = { surface = "plain" }, b = { surface = "ribbon" }, c = {} }))
            test.not_nil(checked)
            local original = surfaces.find
            surfaces.find = function() return {}, "registry unavailable" end
            local props, err = compile.compile(checked, "c_down", 1, {})
            surfaces.find = original
            test.not_nil(props, tostring(err))
            test.eq(props.tiles.a.surface, "plain")
            test.eq(props.tiles.a.surface_base, "card")
            test.eq(props.tiles.b.surface_base, "card")
            test.is_nil(props.tiles.c.surface)
        end)

        test.it("compiles a stored page whose tile name clashes with a default name, and the next validation refuses it naming both tiles", function()
            -- Another writer stored `other.name = "weekly-chart"`. Version 0.0.4 ignores the key.
            local stored = page("c_clash", { weekly_chart = {}, other = {} })
            local checked = spec.validate(stored)
            test.not_nil(checked)
            checked.tiles.other.name = "weekly-chart"
            local props, err = compile.compile(checked, "c_clash", 1, {})
            test.not_nil(props, tostring(err))
            test.eq(props.tiles.weekly_chart.name, "weekly-chart")
            test.eq(props.tiles.other.name, "weekly-chart")
            local text = message_of(spec.validate(checked))
            test.ok(text:find("'weekly_chart'", 1, true) ~= nil and text:find("'other'", 1, true) ~= nil, text)
        end)

        test.it("keeps surface and name on a tile whose installed version is gone", function()
            local source = page("c_old", { t = { surface = "plain", name = "old-tile" } })
            local checked = spec.validate(source)
            test.not_nil(checked)
            local props, err = compile.compile(checked, "c_old", 1, { t = { tile = "text", major = 99, version = "99.0.0" } })
            test.not_nil(props, tostring(err))
            test.not_nil(props.tiles.t.incompatible)
            test.eq(props.tiles.t.name, "old-tile")
            test.eq(props.tiles.t.surface, "plain")
            test.eq(props.tiles.t.surface_base, "plain")
        end)
    end)

    test.describe("kickside/dashboards page spec", function()
        test.it("accepts lower case page ids of 2 to 41 characters", function()
            test.ok(spec.is_page_id("llm_usage"))
            test.ok(not spec.is_page_id("a"))
            test.ok(not spec.is_page_id("Upper"))
            test.ok(not spec.is_page_id("9lives"))
        end)

        test.it("builds entry ids and mount routes", function()
            test.eq(spec.entry_id("llm_usage"), "kickside.dashboards.pages:llm_usage")
            test.eq(spec.mount_route("/reports/llm-usage"), "/reports/llm-usage/:part(.*)*")
        end)

        test.it("checks routes", function()
            test.ok((spec.validate_route("/reports/llm-usage")))
            test.eq(code_of(spec.validate_route("/Reports/x")), "invalid_route")
            test.eq(code_of(spec.validate_route("/reports/")), "invalid_route")
            test.eq(code_of(spec.validate_route("/a/b/c/d/e")), "invalid_route")
            test.eq(code_of(spec.validate_route("/login/x")), "reserved_route")
        end)

        test.it("refuses a layout panel without size, in default and in a breakpoint tree, and names the panel (T012b)", function()
            local function with(default_size, lg_size)
                local tree = function(size)
                    return { direction = "vertical", children = { { panel = "a", size = size } } }
                end
                local out = page("layout_size", { a = {} }, {
                    layout = { breakpoints = { lg = 1100 }, row_height = "fixed", layouts = { default = tree(default_size), lg = tree(lg_size) } },
                })
                out.rows = nil
                return spec.validate(out)
            end
            test.ok((with("1fr", "300px")))
            local m1 = message_of(with(nil, "300px"))
            test.ok(m1:find("layout 'default'", 1, true) ~= nil and m1:find("panel 'a' needs a size", 1, true) ~= nil, m1)
            local m2 = message_of(with("1fr", nil))
            test.ok(m2:find("layout 'lg'", 1, true) ~= nil and m2:find("panel 'a' needs a size", 1, true) ~= nil, m2)
            local m3 = message_of(with("wide", "1fr"))
            test.ok(m3:find("size of panel 'a' must be Nfr, Npx or N%", 1, true) ~= nil, m3)
            test.is_nil((m3:find("needs a size", 1, true)))
        end)

        test.it("refuses a body that is not a page spec", function()
            test.eq(code_of(spec.validate("text")), "invalid_spec")
            test.eq(code_of(spec.validate({ spec = "other/v1" })), "invalid_spec")
            test.eq(code_of(spec.validate({ spec = spec.SPEC_NAME, id = "x", title = "T", route = "/r" })), "invalid_spec")
            test.eq(code_of(spec.validate({ spec = spec.SPEC_NAME, id = "ok_id", title = "", route = "/r" })), "invalid_spec")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
