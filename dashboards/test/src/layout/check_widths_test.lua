-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Phase 3 T014: check_layout.at_widths gives, for each requested board width, the tree that the board uses, the
-- size of every tile's slot, and the slots that are smaller than the tile's claim plus the frame. It covers a
-- stored (or hand-written) tree and the layouts that the engine derives from rows.
local test = require("test")
local registry = require("registry")
local json = require("json")
local check_layout = require("check_layout")
local layout_lib = require("layout")
local claims = require("claims")
local board = require("board")

local FX, FY = board.FRAME_X, board.FRAME_Y
local DEFAULTS = { 1440, 1366, 1280, 1160, 768, 390 }

local function panel(id, size, extra)
    local node = { panel = id, size = size }
    for k, v in pairs(extra or {}) do
        node[k] = v
    end
    return node
end

local function tree(direction, children, size)
    return { direction = direction, children = children, size = size }
end

-- The size claim of a tile type, as the engine uses it.
local function claim_of(tile_type, options)
    local found = claims.find(claims.scan(), tile_type)
    return claims.size_for(found.descriptor, options)
end

local function spec_of(tiles, layout, extra)
    local spec = { frame_version = board.FRAME_VERSION, tiles = tiles, layout = layout }
    for k, v in pairs(extra or {}) do
        spec[k] = v
    end
    return spec
end

-- A check that must succeed: the list of widths, or a failed test.
local function at(spec, widths, opts)
    local out, err = check_layout.at_widths(spec, widths, opts)
    if out == nil then
        error("at_widths failed: " .. json.encode(err))
    end
    return out
end

local function slot_map(entry)
    local map: {[string]: any} = {}
    for _, slot in ipairs(entry.slots) do
        map[slot.tile] = slot
    end
    return map
end

local function names(list)
    local out = {}
    for _, entry in ipairs(list) do
        out[#out + 1] = entry.board_width .. "=" .. entry.layout
    end
    return table.concat(out, ",")
end

local function define_tests()
    test.describe("layout-check-widths", function()
        local function beside(a, b, height) return tree("horizontal", { panel(a, "1fr"), panel(b, "1fr") }, height or "600px") end
        local function below(...)
            local children = {}
            for i, id in ipairs({ ... }) do children[i] = panel(id, "600px") end
            return tree("vertical", children)
        end
        local TABLES = { a = { type = "table" }, b = { type = "chart" }, c = { type = "chart" } }
        local function small_widths(spec, width)
            local count = 0
            for _, slot in ipairs(at(spec, { width })[1].too_small) do if slot.axis == "width" then count = count + 1 end end
            return count
        end

        test.it("widens a narrow place from its neighbour, or starts the tree at the width where it fits", function()
            local need = claim_of("table").width.min + FX
            local function page(start)
                return spec_of(TABLES, { breakpoints = { lg = start }, layouts = {
                    default = below("a", "b", "c"), lg = tree("vertical", { beside("a", "b"), panel("c", "600px") }) } })
            end
            local start = 2 * need - 24
            local spec = page(start)
            test.eq(small_widths(spec, start), 1, "the table is narrow at the start of the tree")
            local notes = check_layout.fit_widths(spec)
            test.eq(small_widths(spec, start), 0)
            test.eq(spec.layout.breakpoints.lg, start, "the neighbour has room, so the tree starts where it did")
            test.eq(#notes, 1)
            -- Two tables side by side have no room to give at that width.
            spec = page(start)
            spec.tiles = { a = { type = "table" }, b = { type = "table" }, c = { type = "chart" } }
            test.eq(#check_layout.fit_widths(spec), 1)
            test.eq(spec.layout.breakpoints.lg, 2 * need)
            test.eq(at(spec, { 2 * need - 1 })[1].layout, "default")
            test.eq(small_widths(spec, 2 * need), 0)
            test.is_nil(check_layout.fit_widths(spec), "a second pass changes nothing")
        end)

        test.it("uses the tree with columns on the board of an app with a side menu", function()
            local spec = spec_of(TABLES, { breakpoints = { xl = 1280 }, layouts = {
                default = below("a", "b", "c"), xl = tree("vertical", { beside("a", "b"), panel("c", "600px") }) } })
            test.eq(at(spec, { 1160 })[1].layout, "default")
            test.eq(#check_layout.fit_widths(spec), 1)
            test.eq(at(spec, { 1160 })[1].layout, "xl")
            test.eq(spec.layout.breakpoints.xl, 1160)
            -- A tree that starts at 1160 px itself keeps its place: two trees never start at the same width.
            spec = spec_of(TABLES, { breakpoints = { lg = 1160, xl = 1280 }, layouts = { default = below("a", "b", "c"),
                lg = below("a", "b", "c"), xl = tree("vertical", { beside("a", "b"), panel("c", "600px") }) } })
            test.eq(#check_layout.fit_widths(spec), 1)
            test.eq(spec.layout.breakpoints.lg .. " " .. spec.layout.breakpoints.xl, "1160 1280")
            test.eq(at(spec, { 1160 })[1].slots[1].width_px, 580)
        end)

        test.it("reports a page that shows every tile in one column at 1160 px", function()
            local tiles = { a = { type = "chart" }, b = { type = "chart" }, c = { type = "chart" }, d = { type = "table" } }
            local spec = spec_of(tiles, { layouts = { default = below("a", "b", "c", "d") } })
            local warning = check_layout.stacked_desktop(spec)
            test.eq(warning and warning.code, "stacked_desktop")
            test.eq(warning and warning.board_width, 1160)
            spec.layout.layouts.lg = tree("vertical", { beside("a", "b"), beside("c", "d") })
            test.is_nil(check_layout.stacked_desktop(spec))
            local tables = { a = { type = "table" }, b = { type = "table" }, c = { type = "table" }, d = { type = "kpi" } }
            test.is_nil(check_layout.stacked_desktop(spec_of(tables, { layouts = { default = below("a", "b", "c", "d") } })))
        end)

        test.it("reports a 150 px slot under a chart at each width where that tree is in use", function()
            local chart = claim_of("chart")
            test.ok(chart.height.min + FY > 150, "the chart needs more than 150 px of height")
            local spec = spec_of({ trend = { type = "chart" }, note = { type = "text" } }, {
                row_height = "fixed", breakpoints = { lg = 1024 },
                layouts = {
                    default = tree("vertical", { panel("trend", "150px"), panel("note", "300px") }),
                    lg = tree("vertical", { panel("trend", "500px"), panel("note", "300px") }),
                },
            })
            local out = at(spec, DEFAULTS)
            test.eq(names(out), "1440=lg,1366=lg,1280=lg,1160=lg,768=default,390=default")
            for _, entry in ipairs(out) do
                if entry.layout == "lg" then
                    test.eq(#entry.too_small, 0, "lg at " .. entry.board_width)
                else
                    test.eq(#entry.too_small, 1, "default at " .. entry.board_width)
                    local small = entry.too_small[1]
                    test.eq(small.tile, "trend")
                    test.eq(small.axis, "height")
                    test.eq(small.slot_px, 150)
                    test.eq(small.min_px, chart.height.min + FY)
                end
            end

            -- A tree that is too small in every width where it is used is reported at all of them.
            spec.layout.layouts.lg = tree("vertical", { panel("trend", "150px"), panel("note", "300px") })
            for _, entry in ipairs(at(spec, DEFAULTS)) do
                test.eq(#entry.too_small, 1, "at " .. entry.board_width)
                test.eq(entry.too_small[1].axis, "height")
            end
        end)

        test.it("returns the slots of a stored tree in the order of the tile ids, and the widths in the order given", function()
            local spec = spec_of({ b = { type = "text" }, a = { type = "text" } }, {
                row_height = "fixed", layouts = { default = tree("horizontal", { panel("b", "1fr"), panel("a", "3fr") }) },
            })
            local out = at(spec, { 800, 400, 800 })
            test.eq(#out, 3)
            test.eq(out[1].board_width, 800)
            test.eq(out[2].board_width, 400)
            test.eq(out[3].board_width, 800)
            test.eq(out[1].slots[1].tile, "a")
            test.eq(out[1].slots[2].tile, "b")
            test.eq(out[1].slots[1].width_px, 600)
            test.eq(out[1].slots[2].width_px, 200)
            test.eq(out[1].slots[1].height_px, 240)
            test.eq(out[2].slots[1].width_px, 300)
            -- No widths: the default widths, in their order.
            local default = at(spec)
            test.eq(#default, 6)
            for index, width in ipairs(DEFAULTS) do
                test.eq(default[index].board_width, width)
            end
        end)

        test.it("a slot equal to the minimum fits and one pixel less is too small", function()
            local tiles = { a = { type = "x" } }
            local exact = spec_of(tiles, { row_height = "fixed", layouts = { default = tree("vertical", { panel("a", (96 + FY) .. "px") }) } })
            local given = { tiles = { a = { width = { min = 320 }, height = { min = 96 } } } }
            test.eq(#at(exact, { 390 }, given)[1].too_small, 0)
            local below = spec_of(tiles, { row_height = "fixed", layouts = { default = tree("vertical", { panel("a", (95 + FY) .. "px") }) } })
            local small = at(below, { 390 }, given)[1].too_small
            test.eq(#small, 1)
            test.eq(small[1].slot_px, 95 + FY)
            test.eq(small[1].min_px, 96 + FY)
            -- The width: 320 plus the frame is the narrowest board, and a slot that equals it fits.
            local narrow = at(exact, { 364 }, given)[1]
            test.eq(narrow.slots[1].width_px, 364)
            test.eq(#narrow.too_small, 0)
            local wide = at(exact, { 390 }, { tiles = { a = { width = { min = 321 }, height = { min = 96 } } } })
            test.eq(#wide[1].too_small, 0)
            local over = at(exact, { 364 }, { tiles = { a = { width = { min = 321 }, height = { min = 96 } } } })
            test.eq(over[1].too_small[1].axis, "width")
            test.eq(over[1].too_small[1].slot_px, 364)
            test.eq(over[1].too_small[1].min_px, 321 + FX)
        end)

        test.it("a rows page reports every slot size at the default widths and has nothing too small", function()
            -- Claims written out, so that the expected numbers below follow from them and not from the resolver.
            local wide_claim = { width = { min = 240, preferred = 640 }, height = { min = 320, preferred = 320 } }
            local flat_claim = { width = { min = 160, preferred = 960 }, height = { min = 96, preferred = 140 } }
            local given = { tiles = { total = flat_claim, trend = wide_claim, split = wide_claim, notes = flat_claim } }
            local tiles = { total = { type = "x" }, trend = { type = "x" }, split = { type = "x" }, notes = { type = "x" } }
            local rows = { { "total" }, { "trend", "split" }, { "notes" } }
            -- A page with rows and no stored layout (a candidate before it is published) ...
            local candidate = at(spec_of(tiles, { row_height = "fixed" }, { rows = rows }), DEFAULTS, given)
            -- ... and a stored page: the rows next to the layout that the engine derived.
            local sizes = {}
            for id, claim in pairs(given.tiles) do
                sizes[id] = { size = claim }
            end
            local built = layout_lib.build(rows, sizes, { frame_x = FX, frame_y = FY })
            built.row_height = "fixed"
            local stored = at(spec_of(tiles, built, { rows = rows }), DEFAULTS, given)
            test.eq((json.encode(candidate)), (json.encode(stored)))

            -- The height of a row is the tallest preferred height plus FRAME_Y (68): 208 px for 140, 388 px for 320.
            -- Two charts of equal weight share a row from 568 px up (2 x (240 + FRAME_X 44)), so they do at md (640),
            -- and each has half the board. Below md every tile has its own row, as wide as the board.
            local expected = {
                { 1440, "xl", 1440, 720 }, { 1366, "lg", 1366, 683 }, { 1280, "lg", 1280, 640 },
                { 1160, "lg", 1160, 580 }, { 768, "md", 768, 384 }, { 390, "default", 390, 390 },
            }
            for index, want in ipairs(expected) do
                for _, label in ipairs({ "candidate", "stored" }) do
                    local entry = (label == "candidate" and candidate or stored)[index]
                    local where = label .. " at " .. want[1]
                    test.eq(entry.board_width, want[1], where)
                    test.eq(entry.layout, want[2], where)
                    test.eq(#entry.too_small, 0, where)
                    test.eq(#entry.slots, 4, where)
                    test.eq(entry.slots[1].tile, "notes")
                    test.eq(entry.slots[2].tile, "split")
                    test.eq(entry.slots[3].tile, "total")
                    test.eq(entry.slots[4].tile, "trend")
                    test.eq(entry.slots[1].width_px, want[3], where .. " notes width")
                    test.eq(entry.slots[1].height_px, 208, where .. " notes height")
                    test.eq(entry.slots[2].width_px, want[4], where .. " split width")
                    test.eq(entry.slots[2].height_px, 388, where .. " split height")
                    test.eq(entry.slots[3].width_px, want[3], where .. " total width")
                    test.eq(entry.slots[3].height_px, 208, where .. " total height")
                    test.eq(entry.slots[4].width_px, want[4], where .. " trend width")
                    test.eq(entry.slots[4].height_px, 388, where .. " trend height")
                end
            end
        end)

        test.it("a rows page leaves a header control out of the slots", function()
            local spec = spec_of({ picker = { type = "control.select" }, notes = { type = "text" } }, nil, {
                rows = { { "notes" } }, header = { controls = { "picker" } },
            })
            local out = at(spec, { 1440 })
            test.eq(#out[1].slots, 1)
            test.eq(out[1].slots[1].tile, "notes")
        end)

        test.it("the tree changes exactly at a breakpoint width", function()
            local spec = spec_of({ a = { type = "text" } }, {
                breakpoints = { md = 700, lg = 1000 },
                row_height = "fixed", layouts = {
                    default = tree("vertical", { panel("a", "300px") }),
                    md = tree("vertical", { panel("a", "310px") }),
                    lg = tree("vertical", { panel("a", "320px") }),
                },
            })
            local out = at(spec, { 699, 700, 701, 999, 1000, 1001 })
            test.eq(names(out), "699=default,700=md,701=md,999=md,1000=lg,1001=lg")
            test.eq(out[1].slots[1].height_px, 300)
            test.eq(out[2].slots[1].height_px, 310)
            test.eq(out[5].slots[1].height_px, 320)
        end)

        test.it("a width below the narrowest board is measured at the narrowest board", function()
            local spec = spec_of({ a = { type = "text" } }, {
                breakpoints = { md = 300 },
                row_height = "fixed", layouts = { default = tree("vertical", { panel("a", "300px") }), md = tree("vertical", { panel("a", "200px") }) },
            })
            local out = at(spec, { 200, 363, 364 })
            test.eq(out[1].board_width, 200)
            test.eq(out[1].slots[1].width_px, 364)
            -- A breakpoint below the narrowest board is in use from the start.
            test.eq(names(out), "200=md,363=md,364=md")
        end)

        test.it("a layout without breakpoints uses the board widths that the page gives the board", function()
            -- compile.lua gives the board the widths md 640, lg 1024 and xl 1440 when a layout has no breakpoints.
            local spec = spec_of({ a = { type = "text" } }, {
                row_height = "fixed", layouts = {
                    default = tree("vertical", { panel("a", "300px") }),
                    md = tree("vertical", { panel("a", "310px") }),
                },
            })
            test.eq(names(at(spec, { 639, 640, 1000 })), "639=default,640=md,1000=md")
        end)

        test.it("a tree that the breakpoints do not name starts at the width of the board library", function()
            -- @wippy-fe/layout keeps md at 768 when the page names only lg, so md is in use from 768 px.
            local spec = spec_of({ a = { type = "text" } }, {
                breakpoints = { lg = 1100 },
                row_height = "fixed", layouts = {
                    default = tree("vertical", { panel("a", "300px") }),
                    md = tree("vertical", { panel("a", "310px") }),
                    lg = tree("vertical", { panel("a", "320px") }),
                },
            })
            test.eq(names(at(spec, { 767, 768, 1099, 1100 })), "767=default,768=md,1099=md,1100=lg")
        end)

        test.it("measures the story layout fixture at the default widths with nothing too small", function()
            local layout = {
                breakpoints = { lg = 900 },
                layouts = {
                    default = {
                        direction = "vertical",
                        children = {
                            { panel = "main", size = "240px" },
                            { panel = "facts", size = "240px" },
                            { panel = "trend", size = "400px" },
                            { panel = "split", size = "400px" },
                            { panel = "notes", size = "240px" },
                        },
                    },
                    lg = {
                        direction = "horizontal",
                        children = {
                            {
                                direction = "vertical", size = "300px",
                                children = {
                                    { panel = "main", size = "1fr" },
                                    { panel = "facts", size = "1fr" },
                                    { panel = "notes", size = "1fr" },
                                },
                            },
                            {
                                direction = "vertical",
                                children = {
                                    { panel = "trend", size = "400px" },
                                    { panel = "split", size = "400px" },
                                },
                            },
                        },
                    },
                },
            }
            local spec = spec_of({
                main = { type = "kpi" }, facts = { type = "stats" }, trend = { type = "chart" },
                split = { type = "chart" }, notes = { type = "text" },
            }, layout)
            local out = at(spec, DEFAULTS)
            test.eq(names(out), "1440=lg,1366=lg,1280=lg,1160=lg,768=default,390=default")
            -- Each tile of the example has a size claim, so a slot that is too small would show.
            for id, tile in pairs(spec.tiles) do
                local found = claims.find(claims.scan(), tile.type)
                test.not_nil(found, id .. " has a claim")
                test.ok(found.descriptor.size.height.min > 0, id .. " has a height minimum")
            end
            for _, entry in ipairs(out) do
                local ids = {}
                for _, slot in ipairs(entry.slots) do
                    ids[#ids + 1] = slot.tile
                end
                test.eq(table.concat(ids, ","), "facts,main,notes,split,trend", "slots at " .. entry.board_width)
                test.eq(#entry.too_small, 0, json.encode(entry.too_small) .. " at " .. entry.board_width)
            end
        end)

        test.it("a page stored before frame_version 2 uses the old frame", function()
            local spec = { tiles = { a = { type = "x" } }, layout = { row_height = "fixed", layouts = { default = tree("vertical", { panel("a", "100px") }) } } }
            -- The old frame is 14 px wide and 38 px high, and the narrowest board is 320 + 14.
            local given = { tiles = { a = { width = { min = 320 }, height = { min = 63 } } } }
            local out = at(spec, { 334 }, given)
            test.eq(out[1].slots[1].width_px, 334)
            test.eq(#out[1].too_small, 1)
            test.eq(out[1].too_small[1].axis, "height")
            test.eq(out[1].too_small[1].min_px, 63 + 38)
            spec.layout.layouts.default.children[1].size = "100px"
            given.tiles.a.height.min = 62
            test.eq(#at(spec, { 334 }, given)[1].too_small, 0)
        end)

        test.it("refuses a spec with no layout or rows, a rows list that cannot be laid out and wrong widths", function()
            local none, err = check_layout.at_widths({ tiles = { a = { type = "text" } } }, DEFAULTS)
            test.is_nil(none)
            test.eq(err.code, "invalid_spec")
            local missing, merr = check_layout.at_widths(spec_of({ a = { type = "text" }, b = { type = "text" } }, nil, { rows = { { "a" } } }), DEFAULTS)
            test.is_nil(missing)
            test.eq(merr.code, "invalid_spec")
            test.eq(merr.tile, "b")
            local unknown, uerr = check_layout.at_widths(spec_of({ a = { type = "no.such.tile" } }, nil, { rows = { { "a" } } }), DEFAULTS)
            test.is_nil(unknown)
            test.eq(uerr.tile, "a")
            local ok = spec_of({ a = { type = "text" } }, { row_height = "fixed", layouts = { default = tree("vertical", { panel("a", "300px") }) } })
            for _, bad in ipairs({ "1440", { 1440, "390" }, { 1440, 0 / 0 }, { 1440, math.huge } }) do
                local out, werr = check_layout.at_widths(ok, bad)
                test.is_nil(out)
                test.eq(werr.code, "invalid_widths")
            end
            local empty = at(ok, {})
            test.eq(#empty, 0)
            local not_table, terr = check_layout.at_widths("page", DEFAULTS)
            test.is_nil(not_table)
            test.eq(terr.code, "invalid_spec")
        end)

        test.it("leaves the warnings of a hand-written layout as they were", function()
            local spec = spec_of({ a = { type = "x" } }, { row_height = "fixed", layouts = { default = tree("vertical", { panel("a", "100px") }) } })
            local given = { tiles = { a = { width = { min = 160 }, height = { min = 96 } } } }
            local found = check_layout.warnings(spec, given)
            test.eq(#found, 1)
            test.eq(found[1].code, "slot_too_small")
            test.eq(found[1].board_width, 364)
            test.eq(found[1].slot_px, 100)
            local entry = at(spec, { 364 }, given)[1]
            test.eq(entry.too_small[1].slot_px, found[1].slot_px)
            test.eq(entry.too_small[1].min_px, found[1].min_px)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
