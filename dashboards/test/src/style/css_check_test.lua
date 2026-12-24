-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local time = require("time")
local css_check = require("css_check")

local function rejected(css, code)
    local result = css_check.check(css)
    test.eq(result.ok, false, css)
    test.eq(result.findings[1].code, code, css)
    return result.findings[1]
end

local function scoped(css, expected)
    local result = css_check.check(css)
    test.eq(result.ok, true, css)
    test.eq(result.scoped, expected)
end

local cases = {
    { "css_import", "@import 'x';", [[@\69mport 'x';]] },
    { "css_import", "@namespace 'x';", [[@\namespace 'x';]] },
    { "css_external", ".a{background:url(x)}", [[.a{background:\75 rl(x)}]] },
    { "css_external", ".a{background:image-set('x' 1x)}", [[.a{background:\69 mage-set('x' 1x)}]] },
    { "css_external", ".a{width:expression(x)}", [[.a{width:\65xpression(x)}]] },
    { "css_external", "@font-face{font-family:x}", [[@\66ont-face{font-family:x}]] },
    { "css_selector_outside", ":host(.a){}", [[:\68ost(.a){}]] },
    { "css_selector_outside", ".a::slotted(.b){}", [[.a::\73lotted(.b){}]] },
    { "css_selector_outside", ":root{}", [[:\root{}]] },
    { "css_selector_outside", "html{}", [[\68tml{}]] },
    { "css_selector_outside", "body{}", [[\62 ody{}]] },
    { "css_selector_outside", "*{}", [[\2a {}]] },
    { "css_position_fixed", ".a{position:fixed}", [[.a{\70osition: \66 ixed}]] },
    { "css_syntax", "@layer x;", [[@\6c ayer x;]] },
    { "css_syntax", ".a{color:'x}", [[.a{color:\]] },
}

local function define_tests()
    test.describe("restricted page CSS", function()
        test.it("keeps the first 20 findings and counts the rest", function()
            local rule = "@import 'x';\n"
            local full = css_check.check(rule:rep(20))
            test.eq(#full.findings, 20)
            test.is_nil(full.more_findings)

            local result = css_check.check(rule:rep(100))
            test.eq(result.ok, false)
            test.eq(#result.findings, 20)
            test.eq(result.more_findings, 80)
            for i, finding in ipairs(result.findings) do
                test.eq(finding.code, "css_import")
                test.eq(finding.line, i)
            end
        end)

        test.it("scopes uppercase HTML attribute names and warns about unknown values", function()
            local css = '[DATA-PAGE-NAME="sales"] { color: red }'
            scoped(css, ".board" .. css)
            local warnings = css_check.unknown_names({ id = "sales", style = { css = css ..
                '\n[DATA-TILE-NAME="Missing"] { color: red }' } })
            test.eq(#warnings, 1)
            test.eq(warnings[1].attribute, "data-tile-name")
            test.eq(warnings[1].name, "Missing")
        end)

        test.it("warns about text in a numbered theme shade (T3 live check)", function()
            local spec = { id = "t3_theme_check", tiles = { monthly_orders = {} }, style = { css = [[
[data-tile-name="monthly-orders"] { --dash-chart-accent: var(--p-success-800); color: var(--p-text-color) }
[data-tile-name="monthly-orders"] dash-chart::part(title) { color: var(--p-success-800); }
[data-tile-name="monthly-orders"] { border-color: var(--p-primary-200); -webkit-text-fill-color: var(--p-primary-50) }
[data-tile-name="monthly-orders"] { color: var(--p-success-color); background: var(--p-surface-900) }
]] } }
            local warnings = css_check.unknown_names(spec)
            test.eq(#warnings, 2)
            test.eq(warnings[1].code, "css_text_fixed_shade")
            test.eq(warnings[1].name, "--p-success-800")
            test.eq(warnings[1].property, "color")
            test.eq(warnings[1].line, 2)
            test.ok(warnings[1].hint:find("--p-text-color", 1, true) ~= nil)
            test.eq(warnings[2].name, "--p-primary-50")
            test.eq(warnings[2].property, "-webkit-text-fill-color")
            test.eq(warnings[2].line, 3)
            test.ok(css_check.check(spec.style.css).ok)
        end)

        test.it("warns about unknown effective names in selector order", function()
            local spec = { id = "usage_report", tiles = { sessions_by_month = {}, calls_total = { name = "calls" } } }
            test.eq(#css_check.unknown_names(spec), 0)
            spec.style = { css = [[
[data-tile-name="sessions-by-month"] { color: red }
[data-tile-name="SESSIONS-BY-MONTH" I] { color: red }
[data-page-name="USAGE-REPORT" i] { color: red }
  [data-tile-name="sessions_by_month"] { color: red }
[data-page-name="usage_report"] { color: red }
[data-tile-name="calls-total"] { color: red }
[data-tile-name="SESSIONS-BY-MONTH" s] { color: red }
]] }
            local warnings = css_check.unknown_names(spec)
            test.eq(#warnings, 4)
            test.eq(warnings[1].code, "css_unknown_name")
            test.eq(warnings[1].attribute, "data-tile-name")
            test.eq(warnings[1].name, "sessions_by_month")
            test.eq(warnings[1].line, 4)
            test.eq(warnings[1].column, 3)
            test.eq(warnings[1].hint, "did you mean sessions-by-month?")
            test.eq(warnings[2].attribute, "data-page-name")
            test.eq(warnings[2].name, "usage_report")
            test.eq(warnings[3].hint, "did you mean calls?")
            test.eq(warnings[4].name, "SESSIONS-BY-MONTH")
        end)

        do -- ::part() in page CSS
            -- A host tile ("acme-card") declares a css block. "acme-plain" has none, so it has no entry.
            local declared = { tags = {
                ["dash-kpi"] = { "baseline", "caption", "delta", "details", "label", "value" },
                ["dash-select"] = { "control", "label" },
                ["acme-card"] = { "badge", "title" },
                ["acme-wide"] = { "a", "b", "c", "d", "e", "f", "g", "h", "i" },
            } }
            local function warned(css, spec, with)
                spec = spec or { id = "sales", tiles = { revenue = {}, region = {} } }
                spec.style = { css = css }
                return css_check.unknown_names(spec, with or declared)
            end

            test.it("accepts a declared part, alone or with a pseudo-class", function()
                for _, css in ipairs({
                    '[data-tile-name="revenue"] dash-kpi::part(value) { font-size: var(--p-text-xl) }',
                    '[data-tile-name="revenue"] dash-kpi::part(value):hover { color: var(--p-primary-color) }',
                    '[data-tile-name="revenue"] dash-kpi::part(label):focus-visible { color: red }',
                    '[data-tile-name="revenue"] dash-kpi::part(label):active { color: red }',
                    '[data-tile-name="revenue"] DASH-KPI::part(delta) { color: red }',
                    '[data-tile-name="revenue"] dash-kpi::part(label value) { color: red }',
                    '[data-tile-name="revenue"] dash-kpi::part(label), [data-tile-name="revenue"] dash-kpi::part(value) { color: red }',
                    '@media (min-width: 600px) { [data-tile-name="revenue"] dash-kpi::part(value) { color: red } }',
                }) do
                    test.eq(#warned(css), 0, css)
                end
            end)

            test.it("scopes the selector as before", function()
                scoped('[data-tile-name="a"] dash-kpi::part(value) { color: red }',
                    '.board [data-tile-name="a"] dash-kpi::part(value) { color: red }')
            end)

            test.it("warns about an unknown part and lists the declared names", function()
                local css = '[data-tile-name="revenue"] dash-kpi::part(valeu) { color: red }'
                local warnings = warned(css)
                test.eq(#warnings, 1)
                test.eq(warnings[1].code, "css_unknown_part")
                test.eq(warnings[1].tag, "dash-kpi")
                test.eq(warnings[1].name, "valeu")
                test.eq(warnings[1].line, 1)
                test.eq(warnings[1].column, 36)
                test.eq(warnings[1].hint, "declared parts of dash-kpi: baseline, caption, delta, details, label, value")
                test.eq(css_check.check(css).ok, true)
                -- Only the unknown name of a list is named.
                local list = warned('[data-tile-name="revenue"] dash-kpi::part(label nope) { color: red }')
                test.eq(#list, 1)
                test.eq(list[1].name, "nope")
                -- Part names are case sensitive.
                test.eq(warned('[data-tile-name="revenue"] dash-kpi::part(Value) { color: red }')[1].name, "Value")
            end)

            test.it("allows non-structural pseudo-classes and pseudo-elements after a part", function()
                for _, tail in ipairs({
                    ":hover", ":focus", ":focus-visible", ":focus-within", ":active", ":disabled", ":checked",
                    ":not(.x)", ":hover:focus-visible", "::before", "::after", "::placeholder", "::marker",
                    "::selection", ":hover::after",
                }) do
                    test.eq(#warned('[data-tile-name="revenue"] dash-kpi::part(value)' .. tail .. " { color: red }"), 0, tail)
                end
            end)

            test.it("warns about a structural pseudo-class after a part", function()
                for _, case in ipairs({
                    { ":nth-child(2)", ":nth-child" }, { ":nth-last-child(1)", ":nth-last-child" },
                    { ":nth-of-type(2n)", ":nth-of-type" }, { ":nth-last-of-type(1)", ":nth-last-of-type" },
                    { ":first-child", ":first-child" }, { ":last-child", ":last-child" },
                    { ":only-child", ":only-child" }, { ":first-of-type", ":first-of-type" },
                    { ":last-of-type", ":last-of-type" }, { ":only-of-type", ":only-of-type" },
                    { ":empty", ":empty" }, { ":has(.x)", ":has" },
                    { ":hover:first-child", ":first-child" }, { "::before:first-child", ":first-child" },
                }) do
                    local warnings = warned('[data-tile-name="revenue"] dash-kpi::part(value)' .. case[1] .. " { color: red }")
                    test.eq(#warnings, 1, case[1])
                    test.eq(warnings[1].code, "css_part_ignored", case[1])
                    test.eq(warnings[1].tag, "dash-kpi")
                    test.eq(warnings[1].name, "value")
                    test.ok(warnings[1].hint:find("'" .. case[2] .. "'", 1, true), warnings[1].hint)
                end
                -- A structural pseudo-class before the part, on the tile itself, is fine.
                test.eq(#warned('[data-tile-name="revenue"] dash-kpi:first-child::part(value) { color: red }'), 0)
            end)

            test.it("warns about a combinator or a descendant after a part", function()
                for _, tail in ipairs({ " span", " > span", ">span", " + p", " ~ p", " :hover", ":hover span" }) do
                    local warnings = warned('[data-tile-name="revenue"] dash-kpi::part(value)' .. tail .. " { color: red }")
                    test.eq(#warnings, 1, tail)
                    test.eq(warnings[1].code, "css_part_ignored", tail)
                end
                local descendant = warned('[data-tile-name="revenue"] dash-kpi::part(value) span { color: red }')
                test.ok(descendant[1].hint:find("descendant", 1, true), descendant[1].hint)
                -- A comma ends the selector: the next one is a new selector, not a descendant.
                test.eq(#warned('[data-tile-name="revenue"] dash-kpi::part(value), [data-tile-name="revenue"] span { color: red }'), 0)
            end)

            test.it("warns about a class, an id, an attribute selector or a second ::part() after a part", function()
                for _, case in ipairs({
                    { ".x", "." }, { "#y", "#" }, { "[data-a]", "[" }, { '[data-a="b"]', "[" },
                    { ":hover.x", "." }, { "::part(label)", "::part" },
                }) do
                    local warnings = warned('[data-tile-name="revenue"] dash-kpi::part(value)' .. case[1] .. " { color: red }")
                    test.eq(#warnings, 1, case[1])
                    test.eq(warnings[1].code, "css_part_ignored", case[1])
                    test.eq(warnings[1].name, "value")
                    test.ok(warnings[1].hint:find("'" .. case[2], 1, true), warnings[1].hint)
                end
                -- The same constructs before the part are fine.
                test.eq(#warned('[data-tile-name="revenue"] dash-kpi.x#y[data-a]::part(value) { color: red }'), 0)
            end)

            test.it("gives both warnings for one selector and keeps selector order across all warnings", function()
                local warnings = warned('[data-tile-name="missing"] dash-kpi::part(nope):first-child { color: red }\n'
                    .. '[data-tile-name="revenue"] dash-kpi::part(value) { color: red }')
                test.eq(#warnings, 3)
                test.eq(warnings[1].code, "css_unknown_name")
                test.eq(warnings[2].code, "css_unknown_part")
                test.eq(warnings[3].code, "css_part_ignored")
                test.eq(warnings[2].line, 1)
                test.eq(warnings[3].line, 1)
            end)

            test.it("checks the parts of a host tile that has a css block", function()
                test.eq(#warned('[data-tile-name="revenue"] acme-card::part(title) { color: red }'), 0)
                local warnings = warned('[data-tile-name="revenue"] acme-card::part(heading) { color: red }')
                test.eq(#warnings, 1)
                test.eq(warnings[1].code, "css_unknown_part")
                test.eq(warnings[1].hint, "declared parts of acme-card: badge, title")
            end)

            test.it("does not check a tile without a css block", function()
                test.eq(#warned('[data-tile-name="revenue"] acme-plain::part(anything) { color: red }'), 0)
                -- No type selector, or a class: the tag is not known, so the name is not checked.
                test.eq(#warned('[data-tile-name="revenue"] ::part(anything) { color: red }'), 0)
                test.eq(#warned('[data-tile-name="revenue"] .x::part(anything) { color: red }'), 0)
                -- The ignored-part warning needs no declaration.
                local warnings = warned('[data-tile-name="revenue"] acme-plain::part(anything) span { color: red }')
                test.eq(#warnings, 1)
                test.eq(warnings[1].code, "css_part_ignored")
                -- No declared parts at all: only the other warnings remain.
                local bare = css_check.unknown_names({ id = "sales", tiles = { revenue = {} }, style = { css =
                    '[data-tile-name="revenue"] dash-kpi::part(nope) { color: red }' } })
                test.eq(#bare, 0)
            end)

            test.it("finds a typo under @media and @supports", function()
                for _, wrap in ipairs({ "@media (min-width: 600px) { %s }", "@supports (display: grid) { %s }",
                    "@media (min-width: 600px) { @supports (display: grid) { %s } }" }) do
                    local css = string.format(wrap, '[data-tile-name="revenue"] dash-kpi::part(valeu) { color: red }')
                    local warnings = warned(css)
                    test.eq(#warnings, 1, css)
                    test.eq(warnings[1].code, "css_unknown_part", css)
                    test.eq(warnings[1].name, "valeu", css)
                end
            end)

            test.it("reads an escaped or upper case ::part and warns about both sides of a comma", function()
                for _, selector in ipairs({ "dash-kpi::par\\74(valeu)", "dash-kpi::PART(valeu)", "DASH-KPI::Part(valeu)",
                    "dash-kpi::\\70 art(valeu)" }) do
                    local warnings = warned('[data-tile-name="revenue"] ' .. selector .. " { color: red }")
                    test.eq(#warnings, 1, selector)
                    test.eq(warnings[1].code, "css_unknown_part", selector)
                end
                local both = warned('[data-tile-name="revenue"] dash-kpi::part(one), [data-tile-name="revenue"] dash-select::part(two) { color: red }')
                test.eq(#both, 2)
                test.eq(both[1].name, "one")
                test.eq(both[1].tag, "dash-kpi")
                test.eq(both[2].name, "two")
                test.eq(both[2].tag, "dash-select")
            end)

            test.it("reads ::part() inside :is(), :not() and :where()", function()
                for _, selector in ipairs({ ":is(dash-kpi::part(valeu))", ":where(dash-kpi::part(valeu))",
                    ":not(dash-select::part(x), dash-kpi::part(valeu))", ":is( dash-kpi::part(valeu):hover )",
                    ":is(.a, dash-kpi::part(valeu)) :is(span)" }) do
                    local css = '[data-tile-name="revenue"] ' .. selector .. " { color: red }"
                    local found = false
                    for _, warning in ipairs(warned(css)) do
                        test.eq(warning.code, "css_unknown_part", css)
                        found = found or warning.name == "valeu"
                    end
                    test.ok(found, css)
                end
                test.eq(#warned('[data-tile-name="revenue"] :is(dash-kpi::part(value), dash-select::part(label)) { color: red }'), 0)
                -- A structural pseudo-class after a part inside :is() is ignored by the browser too.
                local inner = warned('[data-tile-name="revenue"] :is(dash-kpi::part(value):first-child) { color: red }')
                test.eq(#inner, 1)
                test.eq(inner[1].code, "css_part_ignored")
                -- The group stays closed: what follows it belongs to the outer selector.
                test.eq(#warned('[data-tile-name="revenue"] :is(dash-kpi::part(value)), dash-kpi::part(label) { color: red }'), 0)
            end)

            test.it("needs identifiers inside ::part()", function()
                for _, arguments in ipairs({ "label()", "label(x)", "1x", "label.x", "label,value", '"label"', "" }) do
                    local css = '[data-tile-name="revenue"] dash-kpi::part(' .. arguments .. ") { color: red }"
                    test.eq(#warned(css), 0, css)
                end
                test.eq(#warned('[data-tile-name="revenue"] dash-kpi::part( label  value ) { color: red }'), 0)
            end)

            test.it("judges an identifier by the text as written", function()
                -- A lone hyphen, and a name that starts with a hyphen and a digit, are not names.
                for _, arguments in ipairs({ "-", "-1", "-5x" }) do
                    local css = '[data-tile-name="revenue"] dash-kpi::part(' .. arguments .. ") { color: red }"
                    test.eq(#warned(css), 0, css)
                end
                -- An escape that gives a digit, a hyphen and a letter, and a double hyphen, are names.
                for _, case in ipairs({ { "\\31 x", "1x" }, { "-x", "-x" }, { "--", "--" }, { "\\2d x", "-x" }, { "_a", "_a" } }) do
                    local css = '[data-tile-name="revenue"] dash-kpi::part(' .. case[1] .. ") { color: red }"
                    local warnings = warned(css)
                    test.eq(#warnings, 1, css)
                    test.eq(warnings[1].code, "css_unknown_part", css)
                    test.eq(warnings[1].name, case[2], css)
                end
            end)

            test.it("keeps a tile name to its own branch of a selector list", function()
                local with = { tags = { ["dash-kpi"] = { "extra", "label" } }, tiles = {
                    old = { tag = "dash-kpi", parts = { "label" } }, current = { tag = "dash-kpi", parts = { "extra", "label" } },
                } }
                local spec = { id = "sales", tiles = { old = {}, current = {} } }
                -- The second branch has no tile name, so it is judged against all versions.
                test.eq(#warned(':is([data-tile-name="old"] dash-kpi::part(label), dash-kpi::part(extra)) { color: red }', spec, with), 0)
                test.eq(#warned('[data-tile-name="old"] dash-kpi::part(label), dash-kpi::part(extra) { color: red }', spec, with), 0)
                -- The first branch is judged against "old".
                local first = warned(':is([data-tile-name="old"] dash-kpi::part(extra), dash-kpi::part(label)) { color: red }', spec, with)
                test.eq(#first, 1)
                test.eq(first[1].code, "css_unknown_part")
                -- A tile name before the list reaches every branch, and it is back after the list.
                local outer = warned('[data-tile-name="old"] :is(dash-kpi::part(extra), dash-kpi::part(label)) { color: red }', spec, with)
                test.eq(#outer, 1)
                test.eq(outer[1].name, "extra")
                test.eq(#warned(':is([data-tile-name="current"] dash-kpi::part(label)) dash-kpi::part(extra) { color: red }', spec, with), 0)
                local after = warned('[data-tile-name="old"] :is([data-tile-name="current"] dash-kpi::part(extra)) dash-kpi::part(extra) { color: red }', spec, with)
                test.eq(#after, 1)
            end)

            test.it("treats an unspaced || as a combinator after a part", function()
                for _, tail in ipairs({ "||td", " || td", "||" }) do
                    local warnings = warned('[data-tile-name="revenue"] dash-kpi::part(value)' .. tail .. " { color: red }")
                    test.eq(#warnings, 1, tail)
                    test.eq(warnings[1].code, "css_part_ignored", tail)
                end
            end)

            test.it("names the second ::part() in the hint", function()
                local warnings = warned('[data-tile-name="revenue"] dash-kpi::part(value)::part(label) { color: red }')
                test.eq(#warnings, 1)
                test.eq(warnings[1].code, "css_part_ignored")
                test.ok(warnings[1].hint:find("'::part(label)'", 1, true), warnings[1].hint)
                test.ok(warnings[1].hint:find("only a non-structural pseudo-class or a pseudo-element may follow", 1, true), warnings[1].hint)
            end)

            test.it("bounds the list of declared names in the hint", function()
                local warnings = warned('[data-tile-name="revenue"] acme-wide::part(zzz) { color: red }')
                test.eq(#warnings, 1)
                test.eq(warnings[1].hint, "declared parts of acme-wide: a, b, c, d, e, f, g, h, \226\128\166 see DashboardCatalogue css.parts")
                -- Eight names are listed in full.
                local exact = css_check.unknown_names({ id = "sales", tiles = { revenue = {} }, style = { css =
                    '[data-tile-name="revenue"] acme-eight::part(zzz) { color: red }' } },
                    { tags = { ["acme-eight"] = { "a", "b", "c", "d", "e", "f", "g", "h" } } })
                test.eq(exact[1].hint, "declared parts of acme-eight: a, b, c, d, e, f, g, h")
            end)

            test.it("checks a named tile against its own version and a bare tag against all versions", function()
                -- Version 1 of the tile declares label; version 2 adds extra. The page uses version 1 for "revenue".
                local with = { tags = { ["dash-kpi"] = { "extra", "label" } }, tiles = {
                    revenue = { tag = "dash-kpi", parts = { "label" } },
                    region = { tag = "dash-kpi", parts = { "extra", "label" } },
                    plain = { tag = "dash-kpi", parts = {} },
                } }
                local spec = { id = "sales", tiles = { revenue = {}, region = {}, plain = {} } }
                local own = warned('[data-tile-name="revenue"] dash-kpi::part(extra) { color: red }', spec, with)
                test.eq(#own, 1)
                test.eq(own[1].code, "css_unknown_part")
                test.eq(own[1].hint, "declared parts of dash-kpi: label")
                test.eq(#warned('[data-tile-name="region"] dash-kpi::part(extra) { color: red }', spec, with), 0)
                -- A bare tag selector uses the union.
                test.eq(#warned("dash-kpi::part(extra) { color: red }", spec, with), 0)
                test.eq(#warned("dash-kpi::part(nope) { color: red }", spec, with), 1)
                -- A tile whose own version declares no parts is not checked, and a selector for another tag falls back.
                test.eq(#warned('[data-tile-name="plain"] dash-kpi::part(nope) { color: red }', spec, with), 0)
                test.eq(#warned('[data-tile-name="revenue"] dash-select::part(nope) { color: red }', spec, with), 0)
                -- A name that no tile has falls back to the union.
                local ghost = warned('[data-tile-name="ghost"] dash-kpi::part(extra) { color: red }', spec, with)
                test.eq(#ghost, 1)
                test.eq(ghost[1].code, "css_unknown_name")
                test.eq(#warned('[data-tile-name="ghost"] dash-kpi::part(nope) { color: red }', spec, with), 2)
            end)

            test.it("treats a header control like any other tile", function()
                local spec = { id = "sales", tiles = { revenue = {}, region = { name = "region-filter" } },
                    header = { controls = { "region" } } }
                test.eq(#warned('[data-tile-name="region-filter"] dash-select::part(control):hover { color: red }', spec), 0)
                local warnings = warned('[data-tile-name="region-filter"] dash-select::part(contol) { color: red }', spec)
                test.eq(#warnings, 1)
                test.eq(warnings[1].code, "css_unknown_part")
                test.eq(warnings[1].hint, "declared parts of dash-select: control, label")
            end)
        end

        test.it("refuses plain and escaped constructs", function()
            for _, case in ipairs(cases) do
                rejected(case[2], case[1])
                rejected(case[3], case[1])
            end
        end)

        test.it("refuses sibling selectors that can escape the board", function()
            for _, selector in ipairs({
                "+ .dialog", "~ .dialog", ".tile, + .dialog",
                "[data-page-name=sales].compact:hover + .dialog",
                "[data-page-name=sales][data-ready]~.dialog",
            }) do
                rejected(selector .. "{}", "css_selector_outside")
            end
            scoped("[data-page-name=sales] .tile + .tile{}", ".board[data-page-name=sales] .tile + .tile{}")
        end)

        test.it("refuses top-layer pseudo-elements that paint over the viewport", function()
            for _, selector in ipairs({ ".tile::backdrop", "::backdrop", "::view-transition-old(root)", ".x::BACKDROP" }) do
                rejected(selector .. "{}", "css_selector_outside")
            end
        end)

        test.it("refuses all external function names including escapes", function()
            for _, name in ipairs({ "url", "src", "image", "image-set", "-webkit-image-set", "cross-fade",
                "-webkit-cross-fade", "element", "-moz-element", "paint", "expression", "myURL", "myImage",
                [[\73rc]], [[-webkit-\69mage-set]], [[\70 aint]], [[\63 ross-fade]] }) do
                rejected(".a { background: " .. name .. "(x) }", "css_external")
            end
        end)

        test.it("allows only one safe position keyword", function()
            for _, value in ipairs({ "fixed", "var(--p)", "env(x)", "static sticky", "inherit",
                "relative()", "" }) do
                rejected(".a { position: " .. value .. " }", "css_position_fixed")
            end
            for _, value in ipairs({ "static", "relative", "absolute", "sticky", [[\73ticky]] }) do
                local rule = ".a { position: " .. value .. " }"
                scoped(rule, ".board " .. rule)
            end
        end)

        test.it("refuses important in declarations, including escapes, whitespace and comments", function()
            for _, value in ipairs({
                "red !important", "red ! IMPORTANT", "red !/**/important",
                [[red !\69 mportant]], [[red \21 important]], [[red \!/**/important]],
                "red !important extra",
            }) do
                rejected(".a { color: " .. value .. " }", "css_important")
            end
            rejected(".a { position: sticky !important }", "css_important")
            rejected("@media (width > 20px) { .a { --accent: red !important } }", "css_important")
            local literal = [[.a { /* !important */ content: "!important"; }]]
            scoped(literal, ".board " .. literal)
        end)

        test.it("locates a refusal inside media on line three", function()
            local finding = rejected("@media (min-width: 20px) {\n  .tile {\n    position: fixed;\n  }\n}",
                "css_position_fixed")
            test.eq(finding.line, 3)
            test.eq(finding.column, 5)
            test.eq(finding.construct, "position: fixed")
        end)

        test.it("lists multiple refusals and bounds their text", function()
            local css = "@" .. string.rep("a", 100) .. "; .a{background:url(x);position:fixed}"
            local result = css_check.check(css)
            test.eq(result.ok, false)
            test.eq(#result.findings, 3)
            test.eq(#result.findings[1].construct, 80)
            test.eq(result.findings[2].code, "css_external")
            test.eq(result.findings[3].code, "css_position_fixed")
        end)

        test.it("scopes selector lists and board attributes", function()
            local selectors = {
                '[data-page-name="sales"].compact > [data-tile-name="summary"]',
                '[data-surface="raised"]:hover',
                '[data-surface-base="standard"] [data-emphasis="hero"]:focus-visible',
                'section.frame:is(.left, .right)',
            }
            scoped(table.concat(selectors, ", ") .. " { --accent: red; }",
                ".board" .. selectors[1] .. ", .board " .. selectors[2] .. ", .board " ..
                selectors[3] .. ", .board " .. selectors[4] .. " { --accent: red; }")
        end)

        test.it("scopes rules inside media and supports", function()
            local prefix = "@media (width > 20px) and (prefers-color-scheme: dark) " ..
                "and (prefers-reduced-motion: reduce) { @supports (display: grid) { "
            scoped(prefix .. ".a, .b { display: grid } } }",
                prefix .. ".board .a, .board .b { display: grid } } }")
        end)

        test.it("preserves comments and strings and permits empty input", function()
            local declarations = [[ { /* url( */ content: "url("; }]]
            scoped("/* url( */ .a" .. declarations, "/* url( */ .board .a" .. declarations)
            scoped("", "")
            scoped(" \t\r\n", "")
        end)

        -- This test guards against work that grows faster than the input (a quadratic scan). It does not hold one
        -- call to a fixed limit: on a loaded runner a single call takes several times longer than on a quiet one.
        -- Load only adds time, so the fastest of five runs per size is the least disturbed one, and the test compares
        -- the two. The large input is 32 times the small one. Linear work costs about 32 times more and a quadratic
        -- scan about 1000 times more, so the limit of 200 times separates them with room for timer noise on the small
        -- input. A fixed ceiling stays as a last guard against a hang.
        test.it("checks 200 KB in time that grows with the size of the input", function()
            local rule = ".tile{color: red; padding: 2px;} "
            local function css_of(bytes) return string.rep(rule, math.ceil(bytes / #rule)) end
            local function fastest(css)
                local best
                for _ = 1, 5 do
                    local start = time.now():unix_nano()
                    local result = css_check.check(css)
                    local elapsed = time.now():unix_nano() - start
                    test.eq(result.ok, true)
                    best = math.min(best or elapsed, elapsed)
                end
                return best
            end
            local small, large = css_of(6250), css_of(200000)
            local result = css_check.check(large)
            test.eq(result.ok, true)
            test.eq(#result.scoped, #large + math.ceil(200000 / #rule) * #".board ")
            local small_ns, large_ns = fastest(small), fastest(large)
            test.ok(large_ns < 200 * small_ns,
                ("6.25 KB took %d ns and 200 KB took %d ns (limit: 200 times)"):format(small_ns, large_ns))
            test.ok(large_ns < 20 * 1000000000, tostring(large_ns) .. " ns")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
