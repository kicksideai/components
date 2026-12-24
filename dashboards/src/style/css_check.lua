-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local check_util = require("check_util")
local M = {}

local SPACE = { [" "] = true, ["\t"] = true, ["\n"] = true, ["\r"] = true, ["\f"] = true }
local NEWLINE = { ["\n"] = true, ["\r"] = true, ["\f"] = true }
local EXTERNAL = {
    src = true, ["cross-fade"] = true, ["-webkit-cross-fade"] = true,
    element = true, ["-moz-element"] = true, paint = true, expression = true,
}
local POSITION = { static = true, relative = true, absolute = true, sticky = true }
local NAME_ATTRIBUTE = { ["data-page-name"] = true, ["data-tile-name"] = true }
local SIBLING = { ["+"] = true, ["~"] = true }
local GROUP_RULE = { media = true, supports = true }
local OUTSIDE = { html = true, body = true, ["*"] = true }
local CLOSE = { ["("] = ")", ["["] = "]" }
-- After ::part() the browser drops a structural pseudo-class, because it cannot see the tree inside the part.
local SELECTOR_LIST = { is = true, ["not"] = true, where = true }
local PART_STRUCTURAL = {
    ["nth-child"] = true, ["nth-last-child"] = true, ["nth-of-type"] = true, ["nth-last-of-type"] = true,
    ["first-child"] = true, ["last-child"] = true, ["only-child"] = true, ["first-of-type"] = true,
    ["last-of-type"] = true, ["only-of-type"] = true, empty = true, has = true, root = true,
}

local function name_byte(byte)
    return byte and (byte >= 128 or byte == 45 or byte == 95 or
        byte >= 48 and byte <= 57 or byte >= 65 and byte <= 90 or byte >= 97 and byte <= 122)
end

local function tokenize(css)
    local i, line, column = 1, 1, 1

    local function advance()
        local byte = css:byte(i)
        local char = css:sub(i, i)
        i = i + 1
        if NEWLINE[char] then
            if char == "\r" and css:sub(i, i) == "\n" then i = i + 1 end
            line, column = line + 1, 1
        elseif byte < 128 or byte >= 192 then
            column = column + 1
        end
    end

    local function escape()
        advance()
        local char = css:sub(i, i)
        if char == "" or NEWLINE[char] then return nil end
        local first = i
        while i - first < 6 and css:sub(i, i):match("^%x$") do advance() end
        if i == first then
            advance()
            while css:byte(i) and css:byte(i) >= 128 and css:byte(i) < 192 do advance() end
            return css:sub(first, i - 1)
        end
        local value = tonumber(css:sub(first, i - 1), 16)
        if SPACE[css:sub(i, i)] then advance() end
        if value == 0 or value > 0x10ffff or value >= 0xd800 and value <= 0xdfff then
            return "\239\191\189"
        end
        if value < 128 then return string.char(value) end
        local tail = 128 + value % 64
        value = math.floor(value / 64)
        if value < 32 then return string.char(192 + value, tail) end
        local middle = 128 + value % 64
        value = math.floor(value / 64)
        if value < 16 then return string.char(224 + value, middle, tail) end
        return string.char(240 + math.floor(value / 64), 128 + value % 64, middle, tail)
    end

    local function name()
        local parts, first = {}, i
        while i <= #css do
            if name_byte(css:byte(i)) then
                advance()
            elseif css:sub(i, i) == "\\" then
                parts[#parts + 1] = css:sub(first, i - 1)
                local decoded = escape()
                if not decoded then return nil end
                parts[#parts + 1], first = decoded, i
            else
                break
            end
        end
        parts[#parts + 1] = css:sub(first, i - 1)
        return table.concat(parts)
    end

    return function()
        local spaced = false
        while i <= #css do
            local char = css:sub(i, i)
            local token = { first = i, line = line, column = column, spaced = spaced }
            if SPACE[char] then
                spaced = true
                advance()
            elseif css:sub(i, i + 1) == "/*" then
                local finish = css:find("*/", i + 2, true)
                if not finish then
                    token.kind, token.last = "invalid", #css
                    return token
                end
                while i <= finish + 1 do advance() end
            else
                if char == "'" or char == '"' then
                    advance()
                    local parts, first = {}, i
                    while i <= #css and css:sub(i, i) ~= char and not NEWLINE[css:sub(i, i)] do
                        if css:sub(i, i) == "\\" then
                            parts[#parts + 1] = css:sub(first, i - 1)
                            if NEWLINE[css:sub(i + 1, i + 1)] then
                                advance()
                                advance()
                            else
                                parts[#parts + 1] = escape()
                            end
                            first = i
                        else
                            advance()
                        end
                    end
                    token.kind = "invalid"
                    if css:sub(i, i) == char then
                        parts[#parts + 1] = css:sub(first, i - 1)
                        token.value = table.concat(parts)
                        advance()
                        token.kind = "string"
                    end
                elseif char == "@" or char == "\\" or name_byte(css:byte(i)) then
                    token.kind = char == "@" and "at" or "name"
                    if char == "@" then advance() end
                    token.value = name()
                    if not token.value or token.value == "" then
                        token.kind = "invalid"
                    else
                        token.lower = token.value:lower()
                    end
                else
                    advance()
                    token.kind = char
                end
                token.last = i - 1
                return token
            end
        end
        return { kind = "eof", first = i, last = i - 1, line = line, column = column }
    end
end

-- An exact name selector, with an optional CSS attribute case flag.
local function name_attribute(tokens)
    local key, equals, value, flag, close = tokens[2], tokens[3], tokens[4], tokens[5], tokens[6]
    if not key or key.kind ~= "name" or not NAME_ATTRIBUTE[key.lower] or
        not equals or equals.kind ~= "=" or not value or (value.kind ~= "string" and value.kind ~= "name") then
        return nil
    end
    if flag and (flag.kind == "]" or close and close.kind == "]" and (flag.lower == "i" or flag.lower == "s")) then
        return key.lower, value.value, flag.lower == "i"
    end
end

local MAX_FINDINGS = 20

-- The properties that colour text, and a numbered theme shade: --p-<name>-<number>, for example --p-success-800 or
-- --p-primary-50. A numbered shade keeps one value in the light and the dark theme.
local TEXT_COLOUR = { color = true, ["-webkit-text-fill-color"] = true }
local NUMBERED_SHADE = "^%-%-p%-[%a%-]*%a%-%d+$"

-- `selectors` and `parts` are optional lists that the call fills. A part use is
-- { tag, names, line, column, ignored, after }: `tag` is the type selector of the compound (or nil), `ignored` is
-- "pseudo-class" (a structural one), "selector" (a class, an id, an attribute selector or a second ::part()) or
-- "descendant" (a combinator or a descendant) when the browser drops the rule, and `after` is the text of the
-- first such construct.
-- `shades` is an optional list that the call fills with each numbered theme shade (such as --p-success-800) in the
-- value of a text colour property: { name, property, line, column }.
function M.check(css, names, selectors, parts, shades)
    local findings, output, groups = {}, {}, {}
    local next_token = tokenize(css)
    local places, attribute, page_compound, position = {}, nil, false, nil
    local copied, rules, more_findings = 1, 0, 0
    local mode, previous, at_rule = "rule", nil, nil
    local head, selector_start, property, colon, in_value = {}, nil, nil, nil, false

    local function refuse(code, first, last)
        if #findings >= MAX_FINDINGS then
            more_findings = more_findings + 1
            return
        end
        local start = tonumber(first.first) or 1
        local finish = math.min(tonumber((last or first).last) or start, start + 79)
        while css:byte(finish + 1) and css:byte(finish + 1) >= 128 and css:byte(finish + 1) < 192 do
            finish = finish - 1
        end
        findings[#findings + 1] = {
            code = code, line = first.line, column = first.column,
            construct = css:sub(start, finish),
        }
    end

    -- The ::part() state of the selector that is being read. `sel` is the state of the selector (or of the
    -- selector inside :is(), :not() or :where()) that the next token belongs to; `scopes` mirrors `groups` for the
    -- brackets of a selector: { list = true, outer = state } for a selector list, { part = use } for the names of
    -- ::part(), and {} for any other group (its tokens are not read).
    local sel = { fresh = true }
    local scopes: {any} = {}
    local segment_tile -- the last [data-tile-name] of the selector that is being read

    local function end_part(reason)
        local use = sel.use
        if use then
            use.ignored = use.ignored or reason
            parts[#parts + 1] = use
            sel.use = nil
        end
    end

    local function ignore_after(token, reason, last)
        local use = sel.use
        if use and not use.ignored then
            use.ignored = reason
            use.after = css:sub(token.first, (last or token).last)
        end
    end

    local function flush_use()
        if sel.use then parts[#parts + 1] = sel.use end
    end

    -- An identifier, by the CSS rules on the text as written: it starts with a letter, an underscore, a non-ASCII
    -- character or an escape, or with a hyphen and one of those or a second hyphen. A digit, or a lone hyphen, does
    -- not start one; an escape such as \31 x does.
    local function is_ident(token)
        if token.kind ~= "name" then return false end
        local raw = css:sub(token.first, token.last)
        return raw:match("^[%a_\\\128-\255]") ~= nil or raw:match("^%-[%a_\\\128-\255%-]") ~= nil
    end

    local function close_scope(token)
        local scope = table.remove(scopes)
        if not scope then return end
        if scope.part then
            local opening = scope.part
            if opening.second then
                ignore_after(opening.colon, "selector", token)
            elseif not opening.bad and #opening.names > 0 then
                sel.use = opening
            end
        elseif scope.list then
            flush_use()
            sel, segment_tile = scope.outer, scope.tile
        end
    end

    local function open_scope(token, last)
        local scope = {}
        local pseudo = sel.pseudo
        if pseudo and last and pseudo.token == last then
            if pseudo.double and pseudo.name == "part" then
                if sel.use then
                    scope.part = { second = true, colon = sel.colon, names = {} }
                else
                    scope.part = { tag = sel.tag, names = {}, line = sel.colon.line, column = sel.colon.column,
                        tile = segment_tile }
                end
            elseif not pseudo.double and SELECTOR_LIST[pseudo.name] then
                scope.list, scope.outer, scope.tile = true, sel, segment_tile
                sel = { fresh = true }
            end
        end
        scopes[#scopes + 1] = scope
    end

    local function track_part(token, kind, top)
        local scope = scopes[#scopes]
        if kind == "(" or kind == "[" then
            if scope and (scope.part or not scope.list) then
                -- Anything but a name inside ::part(), or a group inside a group that is not read, voids the use.
                if scope.part then scope.part.bad = true end
                scopes[#scopes + 1] = {}
                return
            end
            local last = sel.last
            if kind == "[" then
                if scope == nil or scope.list then ignore_after(token, "selector") end
                scopes[#scopes + 1] = {}
            else
                open_scope(token, last)
            end
            return
        end
        if top and kind == top then
            if scope and scope.part then
                -- The closing token of ::part(...).
                close_scope(token)
            elseif scope and scope.list then
                close_scope(token)
            else
                table.remove(scopes)
            end
            return
        end
        if scope and not scope.list then
            if scope.part then
                if is_ident(token) then
                    scope.part.names[#scope.part.names + 1] = token.value
                else
                    scope.part.bad = true
                end
            end
            return
        end
        if not scope and (kind == "{" or kind == ",") then return end
        if scope and kind == "," then
            -- A [data-tile-name] inside one branch does not reach the next branch.
            flush_use()
            sel, segment_tile = { fresh = true }, scope.tile
            return
        end
        if kind == "|" then
            if sel.skip_bar then
                sel.skip_bar = false
                return
            end
            if css:sub(token.first, token.first + 1) == "||" then sel.skip_bar = true end
        end
        local combinator = SIBLING[kind] or kind == ">" or sel.skip_bar
        if token.spaced or combinator then
            end_part("descendant")
            sel.tag, sel.fresh, sel.pseudo, sel.last = nil, true, nil, nil
        end
        if combinator then return end
        local last = sel.last
        sel.last = token
        if sel.fresh then
            sel.fresh = false
            if kind == "name" then
                sel.tag = token.lower
                return
            end
        end
        if kind == ":" then
            if last and last.kind == ":" then
                sel.double = true
            else
                sel.double, sel.colon = false, token
            end
        elseif kind == "name" and last and last.kind == ":" then
            sel.pseudo = { name = token.lower, double = sel.double, token = token }
            if not sel.double and PART_STRUCTURAL[token.lower] then
                ignore_after(sel.colon, "pseudo-class", token)
            end
        elseif kind == "." or kind == "#" then
            ignore_after(token, "selector")
        end
    end

    local function scope_selector()
        if parts then
            flush_use()
            sel, scopes, segment_tile = { fresh = true }, {}, nil
        end
        local first = head[1]
        if not first then return end
        local page = first.kind == "[" and name_attribute(head) == "data-page-name"
        local start = tonumber(first.first) or copied
        output[#output + 1] = css:sub(copied, start - 1)
        output[#output + 1] = page and ".board" or ".board "
        copied, head, page_compound = start, {}, false
    end

    while true do
        local token = next_token()
        local kind = token.kind
        if kind == "invalid" then
            refuse("css_syntax", token)
            break
        end
        if kind == "eof" then
            if mode ~= "rule" or rules > 0 then refuse("css_syntax", token) end
            break
        end

        local top = groups[#groups]
        if kind == "(" and previous and previous.kind == "name" and previous.last + 1 == token.first
            and (EXTERNAL[previous.lower] or previous.lower:find("url", 1, true) or
                previous.lower:find("image", 1, true)) then
            refuse("css_external", previous, token)
        end
        if kind == "at" then
            if token.lower == "import" or token.lower == "namespace" then
                refuse("css_import", token)
            elseif token.lower == "font-face" then
                refuse("css_external", token)
            elseif mode ~= "rule" or not GROUP_RULE[token.lower] then
                refuse("css_syntax", token)
            end
        end

        if mode == "rule" then
            if kind == "at" then
                mode, at_rule = "at", token
            elseif kind == "}" and rules > 0 then
                rules = rules - 1
            else
                mode, selector_start = "selector", true
            end
        end

        if mode == "selector" then
            if not top then
                if SIBLING[kind] and (#head == 0 or page_compound) then
                    refuse("css_selector_outside", token)
                end
                if token.spaced or SIBLING[kind] or kind == ">" or kind == "|" then
                    page_compound = false
                end
            end
            if kind == "[" then
                attribute = { token }
            elseif attribute then
                attribute[#attribute + 1] = token
                if kind == "]" then
                    local key, value, insensitive = name_attribute(attribute)
                    if key == "data-tile-name" then segment_tile = { name = value, insensitive = insensitive } end
                    if key and selectors then
                        selectors[#selectors + 1] = {
                            attribute = key, name = value, insensitive = insensitive,
                            line = attribute[1].line, column = attribute[1].column,
                        }
                    end
                    if key == "data-page-name" and #groups == 1 then page_compound = true end
                    local match = key and names and names[key] and names[key][insensitive and value:lower() or value]
                    if match then
                        local list = places[match] or {}
                        list[#list + 1] = { line = attribute[1].line, column = attribute[1].column }
                        places[match] = list
                    end
                    attribute = nil
                elseif #attribute >= 6 then
                    attribute = nil
                end
            end
        end

        if shades and mode == "declaration" and in_value and kind == "name" and property
            and TEXT_COLOUR[property.lower] and token.lower:match(NUMBERED_SHADE) then
            shades[#shades + 1] = { name = token.value, property = property.value, line = token.line, column = token.column }
        end

        if mode == "declaration" and in_value and not top and kind == "name" then
            if token.lower == "important" and previous and (previous.kind == "!" or previous.lower == "!") then
                refuse("css_important", previous, token)
            elseif token.lower == "!important" then
                refuse("css_important", token)
            end
        end

        if position then
            if not top and (kind == ";" or kind == "}") then
                -- The priority marker is refused separately from the position value.
                local first, bang, priority = position[1], position[2], position[3]
                if not first or first.kind ~= "name" or not POSITION[first.lower] or
                    (#position ~= 1 and not (#position == 3 and bang.kind == "!" and
                        priority.kind == "name" and priority.lower == "important")) then
                    refuse("css_position_fixed", property, previous)
                end
                position = nil
            elseif #position < 4 then
                position[#position + 1] = token
            end
        end

        if mode == "selector" and (top or kind ~= "{" and kind ~= ",") then
            if selector_start and (OUTSIDE[token.lower] and kind == "name" or kind == "*") then
                refuse("css_selector_outside", token)
            end
            -- ::backdrop and ::view-transition paint in the top layer, over the whole viewport.
            if kind == "name" and colon and (token.lower == "host" or token.lower == "root" or
                token.lower == "backdrop" or token.lower:sub(1, 15) == "view-transition" or
                token.lower == "slotted" and colon ~= previous) then
                refuse("css_selector_outside", colon, token)
            end
            if #head < 6 then head[#head + 1] = token end
        end

        if parts and mode == "selector" then track_part(token, kind, top) end

        if mode == "selector" then
            if kind == ":" then
                colon = previous and previous.kind == ":" and colon or token
            else
                colon = nil
            end
            selector_start = kind == "(" or kind == ","
        end

        if kind == "{" and (mode == "skip" or mode == "declaration" and in_value and
            property.value:sub(1, 2) == "--") then
            groups[#groups + 1] = "}"
        elseif CLOSE[kind] and mode ~= "rule" then
            groups[#groups + 1] = CLOSE[kind]
        elseif top and kind == top then
            groups[#groups] = nil
            if mode == "skip" and #groups == 0 then mode = "rule" end
        elseif kind == ")" or kind == "]" or top and (kind == "{" or kind == "}") then
            refuse("css_syntax", token)
            break
        elseif not top then
            if mode == "selector" and (kind == "," or kind == "{") then
                if #head == 0 then
                    refuse("css_syntax", token)
                    break
                end
                scope_selector()
                if kind == "{" then mode = "declaration" end
            elseif mode == "selector" and (kind == "}" or kind == ";") then
                refuse("css_syntax", token)
                break
            elseif mode == "at" and (kind == "{" or kind == ";") then
                mode = "rule"
                if GROUP_RULE[at_rule.lower] then
                    if kind == ";" or previous == at_rule then refuse("css_syntax", token) end
                    if kind == "{" then rules = rules + 1 end
                elseif kind == "{" then
                    mode, groups[1] = "skip", "}"
                end
            elseif mode == "at" and kind == "}" then
                refuse("css_syntax", token)
                break
            elseif mode == "declaration" then
                if kind == ";" or kind == "}" then
                    if property and not in_value then refuse("css_syntax", property) end
                    property, in_value = nil, false
                    if kind == "}" then mode = "rule" end
                elseif kind == "{" then
                    refuse("css_syntax", token)
                    break
                elseif not property then
                    if kind == "name" then
                        property = token
                    elseif kind ~= "at" then
                        refuse("css_syntax", token)
                        break
                    end
                elseif not in_value then
                    if kind ~= ":" then
                        refuse("css_syntax", token)
                        break
                    end
                    in_value = true
                    if property.lower == "position" then position = {} end
                end
            end
        end
        previous = token
    end

    if #findings > 0 then
        return { ok = false, findings = findings, more_findings = more_findings > 0 and more_findings or nil }
    end
    if not previous then return { ok = true, scoped = "" } end
    output[#output + 1] = css:sub(copied)
    return { ok = true, scoped = table.concat(output), places = names and places or nil }
end

local function comparable(name, insensitive)
    return insensitive and name:lower() or name
end

-- Puts the warnings in selector order. table.sort is not stable, so the old index breaks ties.
local function sort_by_position(warnings)
    local order = {}
    for i, warning in ipairs(warnings) do order[warning] = i end
    table.sort(warnings, function(a, b)
        if a.line ~= b.line then return a.line < b.line end
        if a.column ~= b.column then return a.column < b.column end
        return order[a] < order[b]
    end)
end

local MAX_LISTED_PARTS = 8

local function part_list(list)
    if #list <= MAX_LISTED_PARTS then return table.concat(list, ", ") end
    return table.concat(list, ", ", 1, MAX_LISTED_PARTS) .. ", \226\128\166 see DashboardCatalogue css.parts"
end

-- The warnings for the ::part() uses. `declared.tags` maps a tile tag to the sorted list of its declared parts,
-- over every installed version. `declared.tiles` maps a tile id to { tag, parts } of the version that the tile
-- uses. A tag that is not in the map is not checked (the tile has no css block), and a use without a tag is not
-- checked. A selector that names a tile instance is checked against the parts of that tile; a bare tag selector
-- against the union of the versions.
local function part_warnings(uses, declared, tile_ids)
    declared = declared or {}
    local out = {}
    for _, use in ipairs(uses) do
        local list
        if use.tag then
            list = declared.tags and declared.tags[use.tag]
            local id = use.tile and tile_ids(use.tile)
            local own = id and declared.tiles and declared.tiles[id]
            if own and own.tag == use.tag then list = #own.parts > 0 and own.parts or nil end
        end
        if list then
            local set = {}
            for _, name in ipairs(list) do set[name] = true end
            for _, name in ipairs(use.names) do
                if not set[name] then
                    out[#out + 1] = {
                        code = "css_unknown_part", tag = use.tag, name = name,
                        line = use.line, column = use.column,
                        hint = "declared parts of " .. use.tag .. ": " .. part_list(list),
                    }
                end
            end
        end
        if use.ignored then
            local what = use.ignored == "descendant" and "a descendant or combinator"
                or ("'" .. tostring(use.after) .. "'")
            out[#out + 1] = {
                code = "css_part_ignored", tag = use.tag, name = use.names[1],
                line = use.line, column = use.column,
                hint = "the browser ignores " .. what .. " after ::part(); only a non-structural pseudo-class or a pseudo-element may follow",
            }
        end
    end
    return out
end

-- Returns warnings for valid CSS, in selector order. `declared_parts` is optional: { tags = { [tile tag] = { part
-- name... } }, tiles = { [tile id] = { tag = tag, parts = { part name... } } } }, as claims.declared_parts gives it.
function M.unknown_names(spec, declared_parts)
    local css = spec.style and spec.style.css
    if not css or css == "" then return {} end

    local selectors, uses, shades = {}, {}, {}
    if not M.check(css, nil, selectors, uses, shades).ok then return {} end
    local page_name = check_util.effective_name(spec.name, spec.id)
    local tiles = {}
    for id, tile in pairs(spec.tiles or {}) do
        tiles[id] = check_util.effective_name(tile.name, id)
    end

    local warnings = {}
    for _, selector in ipairs(selectors) do
        local wanted = comparable(selector.name, selector.insensitive)
        local found, suggestion
        if selector.attribute == "data-page-name" then
            found = comparable(page_name, selector.insensitive) == wanted
        else
            local normalized = check_util.default_name(wanted)
            for id, name in pairs(tiles) do
                local actual = comparable(name, selector.insensitive)
                if actual == wanted then
                    found = true
                    break
                end
                if check_util.default_name(actual) == normalized
                    or check_util.default_name(comparable(id, selector.insensitive)) == normalized then
                    if not suggestion or name < suggestion then suggestion = name end
                end
            end
        end
        if not found then
            warnings[#warnings + 1] = {
                code = "css_unknown_name", attribute = selector.attribute, name = selector.name,
                line = selector.line, column = selector.column,
                hint = suggestion and ("did you mean " .. suggestion .. "?") or "use an effective name from this page",
            }
        end
    end
    -- The one tile that a [data-tile-name] selector names, or nil when it names none or several.
    local function tile_id(named)
        local wanted, found = comparable(named.name, named.insensitive), nil
        for id, name in pairs(tiles) do
            if comparable(name, named.insensitive) == wanted then
                if found then return nil end
                found = id
            end
        end
        return found
    end
    local part = part_warnings(uses, declared_parts, tile_id)
    for _, warning in ipairs(part) do warnings[#warnings + 1] = warning end
    -- Text in a numbered shade passes contrast in one theme only (DesignGuide colour-surfaces rules 8 and 11).
    for _, shade in ipairs(shades) do
        warnings[#warnings + 1] = {
            code = "css_text_fixed_shade", name = shade.name, property = shade.property,
            line = shade.line, column = shade.column,
            hint = "a numbered shade keeps one value in the light and the dark theme, so the text fails contrast in one"
                .. " of them; use --p-text-color or --p-text-muted-color, or --p-primary-contrast-color on the primary fill",
        }
    end
    if #part > 0 or #shades > 0 then sort_by_position(warnings) end
    return warnings
end

return M
