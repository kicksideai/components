-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Apply operations to a copy, then publish once with the revision the caller read.
local json = require("json")
local registry = require("registry")
local funcs = require("funcs")
local access = require("access")
local page_store = require("page_store")
local page_rows = require("page_rows")
local read_page = require("read_page")
local plan = require("plan")
local build = require("build")
local publish = require("publish")
local publish_keys = require("publish_keys")
local shape = require("shape")
local claims = require("claims")
local check_tiles = require("check_tiles")
local surfaces = require("surfaces")
local check_util = require("check_util")
local spec_lib = require("spec")
local css_check = require("css_check")
local capture_client = require("capture_client")
local fit_panels = require("fit_panels")
local check_layout = require("check_layout")
local composition = require("composition")
local args_lib = require("args")
local M = {}

-- The copy of read_page keeps the JSON container types of stored settings (an empty object stays an object).
local copy = read_page.copy

local function equal(a, b)
    if a == b then return true end
    if type(a) ~= "table" or type(b) ~= "table" then return false end
    if next(a) == nil and next(b) == nil then return json.encode(a) == json.encode(b) end
    for key, value in pairs(a) do
        if not equal(value, b[key]) then return false end
    end
    for key in pairs(b) do
        if a[key] == nil then return false end
    end
    return true
end

-- True when a changed page of rows places the same tiles with the same content settings in the same frame.
local function params_in(value, out, depth)
    if type(value) ~= "table" or depth > 64 then return out end
    if type(value["$param"]) == "string" then out[value["$param"]] = true end
    for _, child in pairs(value) do params_in(child, out, depth + 1) end
    return out
end

-- True when a tile is new, or reads other data than before: another point, argument or mapper, or another default of a filter
-- that one of its arguments follows.
local function data_changed(before, after, id)
    local old, new = (before.tiles or {})[id], after.tiles[id]
    if not old then return true end
    for input, key in pairs(new.data or {}) do
        local old_key = (old.data or {})[input]
        local was, now = old_key and (before.data or {})[old_key], (after.data or {})[key]
        if not was or not now or not equal(was, now) then return true end
        for name in pairs(params_in(now.args, {}, 0)) do
            if not equal(((before.params or {})[name] or {}).default, ((after.params or {})[name] or {}).default) then return true end
        end
    end
    return false
end

local function same_heights(before, after)
    if not before.layout or before.frame_version ~= after.frame_version or not equal(before.rows, after.rows)
        or not equal(before.data, after.data) then return false end
    for id, tile in pairs(after.tiles) do
        local old = before.tiles[id]
        if not old then return false end
        for _, key in ipairs({ "type", "options", "fields", "data" }) do
            if not equal(old[key], tile[key]) then return false end
        end
    end
    return true
end

-- Project the parts of a spec that can change how an action or artifact behaves.
-- Resolve implicit tile bindings with the same rules the engine uses.
local function interactions(spec, scan)
    local result = { actions = next(spec.actions or {}) and spec.actions or nil, tiles = {}, data = {}, params = {} }
    local references
    local function include_data(key)
        local entry = (spec.data or {})[key]
        if entry and not result.data[key] then
            result.data[key] = entry
            references(entry)
        end
    end
    local function include_param(key)
        local param = (spec.params or {})[key]
        if param and not result.params[key] then
            result.params[key] = param
            if param.options then include_data(param.options.data) end
        end
    end
    references = function(value)
        if type(value) ~= "table" then return end
        include_param(value["$param"])
        for _, child in pairs(value) do references(child) end
    end
    local function include_tile(id, tile, descriptor, actions)
        local data = check_tiles.tile_data(spec, tile, descriptor)
        result.tiles[id] = {
            type = tile.type, on = tile.on, click_sets = tile.click_sets, actions = actions,
            action_bindings = tile.actions, param = tile.param, params = tile.params, options = tile.options, data = data,
            data_bindings = tile.data, fields = tile.fields, artifact = tile.type == "artifact" and tile or nil,
        }
        references(result.tiles[id])
        for _, key in pairs(data) do include_data(key) end
        include_param(tile.param)
        include_param(tile.click_sets)
        for _, name in ipairs(tile.params or {}) do include_param(name) end
        for _, name in ipairs(descriptor and descriptor.params or {}) do include_param(name) end
        for _, handler in pairs(tile.on or {}) do
            for key in pairs(handler.set or {}) do include_param(key) end
        end
    end
    references(result.actions)
    for id, tile in pairs(spec.tiles) do
        local claim = claims.find(scan, tile.type)
        local descriptor = claim and claim.descriptor
        local actions = check_tiles.tile_actions(spec, tile, descriptor)
        if tile.type == "artifact" or tile.on or tile.click_sets or next(actions) then
            include_tile(id, tile, descriptor, actions)
        end
    end
    -- A control can change a parameter consumed by an action or artifact.
    for id, tile in pairs(spec.tiles) do
        if result.params[tile.param] and not result.tiles[id] then
            result.tiles[id] = { type = tile.type, param = tile.param, options = tile.options }
        end
    end
    for _, id in ipairs(spec.header and spec.header.controls or {}) do
        if result.tiles[id] then result.tiles[id].header = true end
    end
    return result
end

local function changed_ids(before, after)
    local ids = {}
    for id, value in pairs(before or {}) do
        if not equal(value, (after or {})[id]) then ids[#ids + 1] = id end
    end
    for id in pairs(after or {}) do
        if (before or {})[id] == nil then ids[#ids + 1] = id end
    end
    table.sort(ids)
    return ids
end

local function consent_summary(before, after)
    local parts = {}
    local function list(label, ids)
        if #ids > 0 then parts[#parts + 1] = label .. table.concat(ids, ", ") end
    end
    list("Actions changed: ", changed_ids(before.actions, after.actions))
    local artifacts, bindings = {}, {}
    for _, id in ipairs(changed_ids(before.tiles, after.tiles)) do
        local old, new = before.tiles[id] or {}, after.tiles[id] or {}
        if not equal(old.artifact, new.artifact) then artifacts[#artifacts + 1] = id end
        local fields = {}
        for _, field in ipairs(changed_ids(old, new)) do
            if field ~= "artifact" then fields[#fields + 1] = field:gsub("_", " ") end
        end
        if #fields > 0 then bindings[#bindings + 1] = id .. " (" .. table.concat(fields, ", ") .. ")" end
    end
    list("Artifact tiles changed: ", artifacts)
    list("Tile bindings changed: ", bindings)
    list("Data bindings changed: ", changed_ids(before.data, after.data))
    list("Parameter bindings changed: ", changed_ids(before.params, after.params))
    return table.concat(parts, ". ") .. "."
end

local function consent_key(base, candidate, revision)
    local scan = claims.scan()
    local projected = interactions(candidate, scan)
    local before = interactions(base, scan)
    if equal(before, projected) then return nil end
    local summary = consent_summary(before, projected)
    local encoded = json.encode({ page_id = base.id, base_revision = revision, interactions = projected, summary = summary })
    local canonical = publish_keys.canonical(encoded)
    if not canonical then return nil, "Cannot identify the change that needs consent." end
    return publish_keys.hash_text(canonical), nil, summary
end

local function slot_id(slot)
    return type(slot) == "table" and slot.tile or slot
end

local function find(rows, tile)
    for r, row in ipairs(rows) do
        for p, slot in ipairs(row) do
            if slot_id(slot) == tile then return r, p end
        end
    end
end

local function used(spec, key)
    local n = 0
    for _, tile in pairs(spec.tiles) do
        for _, name in pairs(tile.data or {}) do if name == key then n = n + 1 end end
    end
    for _, param in pairs(spec.params or {}) do
        if param.options and param.options.data == key then n = n + 1 end
    end
    return n
end

local function data_name(spec, preferred)
    local base = preferred:sub(1, 34)
    local key, n = base, 1
    while spec.data[key] do n = n + 1; key = base .. "_" .. n end
    return key
end

local function bind(args)
    -- An object also when it is empty: a plain empty table would be stored as a list.
    local out = table.create(0, 1)
    for name, value in pairs(args or {}) do
        out[name] = copy((args_lib.arg_to_stored(name, value)))
    end
    return out
end

-- The refusal of a set_arg value that is an object for an argument other than `query`, as a message, or nil.
local function object_value_message(op)
    if op.op == "set_arg" and op.param == nil and type(op.value) == "table" and op.arg ~= "query" then
        return "Tile " .. tostring(op.tile) .. ": the value of argument '" .. tostring(op.arg) .. "' must be a text, a number or a boolean. "
            .. "Only the argument query takes an object."
    end
end

local function mark(row, tile, main)
    for i, slot in ipairs(row) do
        local id = slot_id(slot)
        if id == tile then
            row[i] = main and { tile = id, emphasis = "high" } or id
        elseif main then
            row[i] = id
        end
    end
end

-- count: the number of rows that the agent counted, before the operation took a tile out of its row. The number after
-- the last row adds a new row at the end.
local function insert(rows, op, slot, count)
    local number, new = op.row, op.insert_row
    if number == count + 1 then number, new = #rows + 1, true end
    if number > #rows + (new and 1 or 0) then
        return false, "row", "Row " .. op.row .. " does not exist" .. (#rows < count and " when the tile has left its row" or "")
            .. ". Give row 1 to " .. #rows .. " for an existing row, or row " .. (count + 1) .. " for a new row at the end."
    end
    if new then table.insert(rows, number, {}) end
    local row = rows[number]
    if not row then return false, "row" end
    local position = op.position or (#row + 1)
    if position > #row + 1 then return false, "position" end
    table.insert(row, position, slot)
    if type(slot) == "table" and slot.emphasis == "high" then mark(row, slot.tile, true) end
    return true
end

-- The operations that need no row. A call that holds only these keeps the stored layout and the rows, and
-- works on every page. set_tile_data changes the data of one tile and moves nothing. The schema errors of these
-- operations and of set_layout name the field (refused_design_op).
local DESIGN_OPS = { set_page = true, set_tile = true, set_tile_data = true }

-- The row fields of add_tile. A page with a layout tree has no rows: the place of a tile is a panel in set_layout.
local ROW_FIELDS = { "row", "insert_row", "position", "main" }

-- The ids of the tiles that a layout tree places: every tile except a header control.
local function placed_tiles(spec)
    local controls = {}
    for _, id in ipairs(type(spec.header) == "table" and spec.header.controls or {}) do controls[id] = true end
    local out = {}
    for id in pairs(spec.tiles) do
        if not controls[id] then out[id] = true end
    end
    return out
end

-- What a design check describes: each row cell as it is stored (the tile, its main mark, span and size), in order,
-- or the layout tree of a page without rows, and the composition. A page with rows has its layout derived from the
-- rows again, so its stored layout does not count. A cell with nothing but its tile counts as the tile id.
local function placement(spec)
    if type(spec.rows) ~= "table" then return { layout = spec.layout, composition = spec.composition } end
    local rows = {}
    for i, row in ipairs(spec.rows) do
        rows[i] = {}
        for j, cell in ipairs(type(row) == "table" and row or {}) do
            local keys = 0
            if type(cell) == "table" then for _ in pairs(cell) do keys = keys + 1 end end
            rows[i][j] = (keys == 1 and cell.tile ~= nil) and cell.tile or cell
        end
    end
    return { rows = rows, composition = spec.composition }
end

local function sorted_keys(t)
    local keys = {}
    for k in pairs(t) do keys[#keys + 1] = k end
    table.sort(keys)
    return keys
end

-- The design fields of a tile that set_tile changes, in the order of its summary. `remove_options`
-- stands for a JSON null in `options`: the runtime hands a null argument to Lua as an absent key.
local TILE_FIELDS = { "surface", "name", "emphasis", "label", "options", "remove_options", "state_display" }

-- Checks one text field of set_tile. Returns nil, or a problem { field, message }.
local function tile_field_problem(spec, op, field)
    local value = op[field]
    if field == "surface" then
        local names = surfaces.names()
        local why = plan.surface_problem(value, names)
        return why and { field = "surface", message = "The surface of tile " .. op.tile .. " was refused: " .. why .. "." }
    elseif field == "name" then
        -- The engine checks the form and the clash again when it validates the page. This check
        -- names the tile that holds the name.
        for other, tile in pairs(spec.tiles) do
            if other ~= op.tile and check_util.effective_name(tile.name, other) == value then
                return { field = "name", message = "The name '" .. tostring(value) .. "' belongs to tile " .. other
                    .. ". Give tile " .. op.tile .. " another name." }
            end
        end
    end
end

-- The options of a tile after the change: the stored options, merged with `options` key by key, with
-- `label` and without the keys of `remove_options`. Returns { options (nil when none is left),
-- removed, absent, details }: the names of the removed options that the tile held, the names that it did not hold, and whether
-- `details` was touched (the KPI tile stores it as options.details and as the older details of the
-- tile, and a change of one must change both). Or nil plus a problem.
local function merged_options(op, tile)
    local merged = copy(type(tile.options) == "table" and tile.options or {})
    local given = type(op.options) == "table" and op.options or {}
    for _, key in ipairs(sorted_keys(given)) do merged[key] = copy(given[key]) end
    if op.label ~= nil then
        if given.label ~= nil then
            return nil, { field = "label", message = "Tile " .. op.tile .. ": give label or options.label, not both." }
        end
        if type(op.label) ~= "string" or op.label == "" then
            return nil, { field = "label", message = "Tile " .. op.tile .. ": label must be a text that is not empty. Use remove_options with label to remove it." }
        end
        merged.label = op.label
    end
    local removed, absent = {}, {}
    for _, key in ipairs(op.remove_options or {}) do
        if given[key] ~= nil or (key == "label" and op.label ~= nil) then
            return nil, { field = "options." .. tostring(key),
                message = "Tile " .. op.tile .. ": option '" .. tostring(key) .. "' is both set and removed." }
        end
        local held = merged[key] ~= nil or (key == "details" and tile.details ~= nil)
        table.insert(held and removed or absent, key)
        merged[key] = nil
    end
    local details = given.details ~= nil
    for _, key in ipairs(removed) do details = details or key == "details" end
    return { options = next(merged) ~= nil and merged or nil, removed = removed, absent = absent, details = details }
end

local function set_tile(spec, op, tile)
    local given = false
    for _, field in ipairs(TILE_FIELDS) do
        if op[field] ~= nil then given = true end
    end
    if not given then
        return nil, { field = "surface", message = "Give surface, name or both, or emphasis, options, remove_options, label or state_display for tile "
            .. op.tile .. "." }
    end
    for _, field in ipairs({ "surface", "name" }) do
        if op[field] ~= nil then
            local problem = tile_field_problem(spec, op, field)
            if problem then return nil, problem end
        end
    end
    local touches_options = op.options ~= nil or op.label ~= nil or op.remove_options ~= nil
    local merged = { removed = {}, absent = {} }
    if touches_options then
        local problem
        merged, problem = merged_options(op, tile)
        if not merged then return nil, problem end
    end
    local options = merged.options
    -- The build tool's checks for the emphasis, the state display and the options of this tile type. The
    -- options that are left are checked also when none is left, so that a removed required option is refused.
    local errors = plan.check_design(op.tile, tile.type, {
        emphasis = op.emphasis, state_display = op.state_display, options = touches_options and (options or {}) or nil,
    })
    if #errors > 0 then
        return nil, { field = errors[1].field, message = "Tile " .. op.tile .. ": " .. errors[1].message .. "." }
    end
    local done = {}
    for _, field in ipairs({ "surface", "name", "emphasis" }) do
        if op[field] ~= nil then
            tile[field] = op[field]
            done[#done + 1] = field .. " " .. tostring(op[field])
        end
    end
    if touches_options then
        tile.options = options
        if merged.details then tile.details = nil end
        local parts = {}
        for _, key in ipairs(sorted_keys(op.options or {})) do parts[#parts + 1] = key end
        if op.label ~= nil then parts[#parts + 1] = "label" end
        if #parts > 0 then done[#done + 1] = "options " .. table.concat(parts, ", ") end
        if #merged.removed > 0 then done[#done + 1] = "removed options " .. table.concat(merged.removed, ", ") end
        if #merged.absent > 0 then done[#done + 1] = "options not set: " .. table.concat(merged.absent, ", ") end
    end
    if op.state_display ~= nil then
        local had = tile.state_display ~= nil
        tile.state_display = next(op.state_display) ~= nil and copy(op.state_display) or nil
        done[#done + 1] = next(op.state_display) ~= nil and "state_display"
            or (had and "removed state_display" or "state_display was not set")
    end
    return "set tile " .. op.tile .. ": " .. (#done > 0 and table.concat(done, ", ") or "no change")
end

-- Replaces the data and the fields of one tile (set_tile_data). The new data is compiled with the build
-- logic for one tile (plan.compile_tile_data). The tile keeps everything else, and so do the rows and the
-- layout. The data entries that no tile and no parameter uses any more are removed. The limit of 12 data
-- entries is checked once, on the final page of the call (see run).
local function set_tile_data(spec, op, tile)
    local result, errors = plan.compile_tile_data(spec, op)
    if not result then
        local err = errors[1]
        return nil, { field = err.field, code = err.code, message = "Tile " .. op.tile .. ": " .. err.message }
    end
    spec.data = spec.data or {}
    local old = {}
    for _, key in pairs(tile.data or {}) do old[#old + 1] = key end
    for key, entry in pairs(result.entries) do
        -- An empty parameter object of a mapper is stored as an object.
        if type(entry.mapper) == "table" and type(entry.mapper.params) == "table" and next(entry.mapper.params) == nil then
            entry.mapper.params = table.create(0, 1)
        end
        spec.data[key] = entry
    end
    tile.data = next(result.data) ~= nil and result.data or nil
    tile.fields = result.fields ~= nil and copy(result.fields) or nil
    for _, key in ipairs(old) do
        if spec.data[key] ~= nil and used(spec, key) == 0 then spec.data[key] = nil end
    end
    local parts = {}
    if op.point ~= nil then parts[#parts + 1] = "point " .. tostring(op.point) end
    for _, input in ipairs(sorted_keys(type(op.data) == "table" and op.data or {})) do
        local given = op.data[input]
        parts[#parts + 1] = "input " .. input .. " point " .. tostring(type(given) == "table" and given.point or "?")
    end
    if next(op.fields or {}) ~= nil then parts[#parts + 1] = "fields" end
    return "set data of tile " .. op.tile .. ": " .. table.concat(parts, ", ")
end

local HEADER_FIELDS = { "eyebrow", "subtitle", "badge", "badge_note" }

-- The title of a page, as the build tool takes it: no control character (checked before the outer spaces are
-- cut, so a leading or trailing tab or line break is refused) and 1 to 80 characters after the outer spaces.
-- The comparison is the one of the build: outer spaces and the case of A to Z only, with the other pages of the
-- owner of this page. A page without an owner has no title to clash with.
local function title_problem(spec, title, owner)
    local text = type(title) == "string" and not title:find("%c") and title:gsub("^%s+", ""):gsub("%s+$", "") or ""
    if text == "" or #text > 80 then
        return nil, { field = "title", message = "title must be a text of 1 to 80 characters, without a control character." }
    end
    local other, err = build.title_owner(text, spec.id, owner)
    if err then
        return nil, { field = "title", code = "internal", message = "The stored pages could not be read: " .. tostring(err) .. "." }
    end
    if other then
        -- Only a page that the caller may view is named. A title is unique for each owner.
        local who = read_page.can_view(other) and ("page " .. other) or "another page"
        return nil, { field = "title", code = "page_exists", message = "The title '" .. text .. "' is already used by " .. who
            .. ". Titles are compared without outer spaces and without the case of the letters A to Z. Ask the user for another title." }
    end
    return text
end

local function set_page(spec, op, owner)
    if op.css ~= nil and op.remove_css == true then
        return nil, { field = "css", message = "CSS cannot be set and removed in the same operation." }
    end
    local given = op.name ~= nil or op.title ~= nil or op.footer ~= nil or #(op.remove_header or {}) > 0
        or op.css ~= nil or op.remove_css == true
    for _, key in ipairs(HEADER_FIELDS) do
        if type(op.header) == "table" and op.header[key] ~= nil then given = true end
    end
    if not given then
        return nil, { field = "changes", message = "Give at least one of name, title, header (eyebrow, subtitle, badge, badge_note), remove_header, footer, css or remove_css." }
    end
    for _, key in ipairs(op.remove_header or {}) do
        if type(op.header) == "table" and op.header[key] ~= nil then
            return nil, { field = "header." .. key, message = "Header field '" .. key .. "' is both set and removed." }
        end
    end
    local done = {}
    if op.name ~= nil then
        if not check_util.is_readable_name(op.name) then
            return nil, { field = "name", message = "The page name '" .. tostring(op.name)
                .. "' must start with a letter, then lower case letters, digits and hyphens, at most 41 characters." }
        end
    end
    local title
    if op.title ~= nil then
        local problem
        title, problem = title_problem(spec, op.title, owner)
        if not title then return nil, problem end
    end
    if op.footer ~= nil and op.footer ~= "full" and op.footer ~= "quiet" and op.footer ~= "report" then
        return nil, { field = "footer", message = "footer must be full, quiet or report." }
    end
    if op.name ~= nil then spec.name = op.name; done[#done + 1] = "name " .. op.name end
    if title then spec.title = title; done[#done + 1] = "title " .. title end
    if op.footer ~= nil then spec.footer = op.footer; done[#done + 1] = "footer " .. op.footer end
    if op.css ~= nil then
        spec.style = { css = op.css }
        done[#done + 1] = "set CSS"
    elseif op.remove_css == true then
        spec.style = nil
        done[#done + 1] = "removed CSS"
    end
    if type(op.header) == "table" or #(op.remove_header or {}) > 0 then
        local header = copy(spec.header or {})
        for _, key in ipairs(HEADER_FIELDS) do
            local value = type(op.header) == "table" and op.header[key] or nil
            if value ~= nil then
                -- The engine accepts an empty text for a header field, so it is stored as it is.
                header[key] = value
                done[#done + 1] = "header " .. key
            end
        end
        local removed, absent = {}, {}
        for _, key in ipairs(op.remove_header or {}) do
            table.insert(header[key] ~= nil and removed or absent, key)
            header[key] = nil
        end
        if #removed > 0 then done[#done + 1] = "removed header " .. table.concat(removed, ", ") end
        if #absent > 0 then done[#done + 1] = "header not set: " .. table.concat(absent, ", ") end
        if next(header) == nil then
            spec.header = nil
            if #removed > 0 then done[#done + 1] = "the page has no header now" end
        else
            spec.header = header
            local first = next(header)
            if #removed > 0 and first == "controls" and next(header, first) == nil then
                done[#done + 1] = "the header holds only controls now"
            end
        end
    end
    return "set page: " .. table.concat(done, ", ")
end

local function apply(spec, op, how)
    if op.op == "set_page" then
        return set_page(spec, op, how and how.owner)
    elseif op.op == "set_tile" then
        local tile = spec.tiles[op.tile]
        if not tile then return nil, { field = "tile", message = "The page has no tile '" .. op.tile .. "'." } end
        return set_tile(spec, op, tile)
    elseif op.op == "set_tile_data" then
        local tile = spec.tiles[op.tile]
        if not tile then return nil, { field = "tile", message = "The page has no tile '" .. op.tile .. "'." } end
        return set_tile_data(spec, op, tile)
    end
    -- A page with a layout tree, and a call with set_layout, have no rows (see run).
    local rows = spec.rows
    if op.op == "add_tile" then
        local result, errs = plan.compile_tile(spec, op.new_tile)
        if not result then return nil, errs[1] end
        if not rows then return "added tile " .. result.id end
        local ok, field, message = insert(rows, op, op.main and { tile = result.id, emphasis = "high" } or result.id, #rows)
        if not ok then return nil, { field = field, message = message } end
        return "added tile " .. result.id .. " in row " .. op.row
    elseif op.op == "set_param" then
        spec.params = spec.params or {}
        local param = spec.params[op.name] or {}
        if not param.type and not op.type then return nil, { field = "type" } end
        for _, field in ipairs({ "type", "label", "default", "from_path" }) do
            if op[field] ~= nil then param[field] = op[field] end
        end
        if op.options_point ~= nil or op.options_args ~= nil then
            local old = param.options and param.options.data
            local entry = copy(old and spec.data[old] or { kind = "function" })
            if op.options_point then entry.ref = op.options_point end
            if not entry.ref then return nil, { field = "options_point" } end
            if op.options_args ~= nil then entry.args = bind(op.options_args) end
            local key = data_name(spec, op.name .. "_options")
            spec.data[key] = entry
            param.options = copy(param.options or {})
            param.options.data = key
            spec.params[op.name] = param
            if old and used(spec, old) == 0 then spec.data[old] = nil end
        end
        spec.params[op.name] = param
        return "set parameter " .. op.name
    end
    local tile = spec.tiles[op.tile]
    local r, p
    if rows then r, p = find(rows, op.tile) end
    local controls = spec.header and spec.header.controls or {}
    local header_position
    for i, id in ipairs(controls) do
        if id == op.tile then header_position = i; break end
    end
    if not tile then return nil, { field = "tile" } end
    if op.op == "remove_tile" then
        if header_position then
            table.remove(controls, header_position)
        elseif not rows then
            -- A page with a layout tree: the tile leaves the set, and set_layout of the call places the others.
        elseif r and p then
            table.remove(rows[r], p)
            if #rows[r] == 0 then table.remove(rows, r) end
        else
            return nil, { field = "tile" }
        end
        spec.tiles[op.tile] = nil
        -- The words that the user wrote for this tile go with it. A new tile can take the id.
        local check = spec.design_check
        if check and check.user_words then
            local kept = {}
            for _, item in ipairs(check.user_words) do
                if item.tile ~= op.tile then kept[#kept + 1] = item end
            end
            check.user_words = #kept > 0 and kept or nil
        end
        for _, key in pairs(tile.data or {}) do
            if used(spec, key) == 0 then spec.data[key] = nil end
        end
        return "removed tile " .. op.tile
    end
    if op.op == "move_tile" or op.op == "set_main" then
        if not rows then
            return nil, { code = "layout_not_editable", field = "op", message = "The page has no rows: " .. op.op .. " does not apply. Use set_layout." }
        end
        if not r or not p then return nil, { field = "tile" } end
        if op.op == "move_tile" then
            local count = #rows
            local slot = table.remove(rows[r], p)
            if #rows[r] == 0 then table.remove(rows, r) end
            local ok, field, message = insert(rows, op, slot, count)
            if not ok then return nil, { field = field, message = message } end
            return "moved tile " .. op.tile .. " to row " .. tostring((find(rows, op.tile)))
        end
        mark(rows[r], op.tile, op.main ~= false)
        return "set main mark for tile " .. op.tile
    end
    -- On a page with rows, set_arg needs a tile with a place in the rows (a header control has none, as before).
    if rows and (not r or not p) then return nil, { field = "tile" } end
    if op.op == "set_arg" then
        local input = op.input or "main"
        local key = tile.data and tile.data[input]
        if not key or not spec.data[key] then return nil, { field = "input" } end
        if op.param and not (spec.params and spec.params[op.param]) then return nil, { field = "param" } end
        local value, filters = nil, {}
        if not op.param then
            local message = object_value_message(op)
            if message then return nil, { field = "value", message = message } end
            value, filters = args_lib.arg_to_stored(op.arg, op.value)
            -- A query is an object. An empty list means the same as an empty object here.
            if type(value) == "table" and next(value) == nil then value = table.create(0, 1) end
            for _, filter in ipairs(filters) do
                if not (spec.params and spec.params[filter]) then return nil, { field = "value", filter = filter } end
            end
        end
        if used(spec, key) > 1 then
            local new = data_name(spec, op.tile .. "_" .. input)
            spec.data[new] = copy(spec.data[key])
            tile.data[input], key = new, new
        end
        local entry = spec.data[key]
        if how and how.declared_args then
            -- A set_arg for a tile whose data this call replaces applies to the new data. The point must declare it.
            local props = plan.point_args(entry.ref)
            if props and props[op.arg] == nil then
                local names = sorted_keys(props)
                return nil, { field = "arg", message = "Tile " .. op.tile .. ": point " .. tostring(entry.ref) .. " has no argument '"
                    .. tostring(op.arg) .. "'" .. (#names > 0 and (" (it takes " .. table.concat(names, ", ") .. ")") or " (it takes none)") .. "." }
            end
        end
        entry.args = entry.args or {}
        if op.param then entry.args[op.arg] = { ["$param"] = op.param }
        else entry.args[op.arg] = copy(value) end
        return "set argument " .. op.arg .. " of tile " .. op.tile
    end
    return nil, { field = "op" }
end

-- Which design operation does the schema refuse, and at which field? Returns the operation and the
-- name of its first field that the schema refuses, or nil when the failure is not in a set_page, set_tile,
-- set_tile_data, set_layout or remove_tile.
local function refused_design_op(schema, request)
    for _, op in ipairs(type(request.changes) == "table" and request.changes or {}) do
        if type(op) == "table" and (DESIGN_OPS[op.op] or op.op == "set_layout" or op.op == "remove_tile" or op.op == "fit_panels" or op.op == "compose_layout") then
            for _, branch in ipairs(schema.properties.changes.items.anyOf) do
                if op.op == branch.properties.op.enum[1] then
                    local function accepts(candidate)
                        return json.validate_string(shape.schema_value(branch), json.encode(shape.conform(branch, candidate)))
                    end
                    if not accepts(op) then
                        local composition_schema = branch.properties.composition
                        if composition_schema and type(op.composition) == "table" and op.composition.side ~= nil
                            and (op.composition.pattern == "story_rail"
                                or not shape.validates(composition_schema.properties.side, op.composition.side)) then
                            return op, "composition.side"
                        end
                        for _, key in ipairs(sorted_keys(op)) do
                            if key ~= "op" and key ~= "tile" then
                                if not accepts({ op = op.op, tile = op.tile, [key] = op[key] }) then
                                    return op, key
                                end
                            end
                        end
                        return op, op.op == "set_layout" and "layout" or op.op == "compose_layout" and "composition" or nil
                    end
                end
            end
        end
    end
end

-- The layout of a set_layout operation, checked as the build tool checks the layout of a page (the keys of
-- the object and of the nodes, the phone rule). The engine checks the trees against the final tiles of the
-- page when the change is validated. Returns the layout to store, or nil plus a problem { field, tile, code, message }.
local function layout_of(op)
    local layout, errors = plan.check_layout(op.layout, "set_layout")
    if layout then return copy(layout) end
    local err = errors[1]
    return nil, { field = err.field or "layout", tile = err.tile, code = err.code, message = err.message }
end

-- The operations of a call apply in the order given (set_tile_data after the others, set_layout last). A tile or a
-- parameter that an operation names must exist at its place. When a later operation of the call creates it, the
-- message says so, and says what to put first. Returns the problem, with a message.
local function order_problem(changes, index, op, problem)
    if problem.field == "tile" and type(op.tile) == "string" then
        for j = index + 1, #changes do
            local later = changes[j]
            if later.op == "add_tile" and type(later.new_tile) == "table" and later.new_tile.id == op.tile then
                problem.message = "Tile " .. op.tile .. " does not exist yet at this point; put add_tile before the operation that changes it."
                return problem
            end
        end
        problem.message = problem.message or ("The page has no tile '" .. op.tile .. "'.")
    elseif problem.field == "value" and problem.filter ~= nil then
        local named = tostring(problem.filter)
        problem.message = "Tile " .. tostring(op.tile) .. ": the value of argument '" .. tostring(op.arg) .. "' uses filter '" .. named
            .. "', and the page has no such parameter."
        for j = index + 1, #changes do
            if changes[j].op == "set_param" and changes[j].name == problem.filter then
                problem.message = "Tile " .. tostring(op.tile) .. ": filter '" .. named .. "' does not exist yet at this point; put set_param before the set_arg that uses it."
                return problem
            end
        end
        problem.message = problem.message .. " Create it with set_param, before the set_arg."
    elseif problem.field == "param" and type(op.param) == "string" then
        for j = index + 1, #changes do
            if changes[j].op == "set_param" and changes[j].name == op.param then
                problem.message = "Tile " .. tostring(op.tile) .. ": parameter " .. op.param
                    .. " does not exist yet at this point; put set_param before the set_arg that uses it."
                return problem
            end
        end
        problem.message = "Tile " .. tostring(op.tile) .. ": the page has no parameter '" .. op.param .. "'. Create it with set_param, before the set_arg."
    end
    return problem
end

local function layout_summary(layout, was_rows)
    local names = sorted_keys(layout.layouts)
    return "set layout: " .. (was_rows and "replaced the rows with " or "replaced the layout with ") .. #names .. " tree"
        .. (#names == 1 and "" or "s") .. " (" .. table.concat(names, ", ") .. ")"
end

local function conflict(stored, revision)
    local out = read_page.failure("revision_conflict", "The page changed since it was read.", { current_revision = revision })
    out.hint = "Call ReadDashboardPage and base the next attempt on the current page, or ask the user."
    if stored and read_page.can_view(stored.page_id) then out.current_page = read_page.describe(stored) end
    return out
end

local function rename_notices(before, after, changes)
    local css = after.style and after.style.css
    if not css or css == "" then return nil end
    local names = { ["data-page-name"] = {}, ["data-tile-name"] = {} }
    local old_names = {}
    for _, op in ipairs(changes) do
        if op.name ~= nil and (op.op == "set_page" or op.op == "set_tile") then
            local key, id, old, new
            if op.op == "set_page" then
                key, id, old, new = "data-page-name", after.id, before, after
            else
                key, id = "data-tile-name", op.tile
                old, new = before.tiles[id], after.tiles[id]
            end
            if old and new then
                local old_name = check_util.effective_name(old.name, id)
                if old_name ~= check_util.effective_name(new.name, id) and not names[key][old_name] then
                    old_names[#old_names + 1] = old_name
                    names[key][old_name] = #old_names
                end
            end
        end
    end
    if #old_names == 0 then return nil end
    local places = css_check.check(css, names).places or {}
    local notices = {}
    for i, old_name in ipairs(old_names) do
        if places[i] then notices[#notices + 1] = { old_name = old_name, places = places[i] } end
    end
    return #notices > 0 and notices or nil
end

-- Does a chart write its values on the plot? A pie, a doughnut or a polar area does with size values. Bars of one measure do
-- unless show_values is false.
local RINGS = { pie = true, doughnut = true, polarArea = true }
local function shows_values(tile)
    if type(tile) ~= "table" or tile.type ~= "chart" or type(tile.options) ~= "table" then return false end
    local options, fields = tile.options, type(tile.fields) == "table" and tile.fields or {}
    if RINGS[options.kind] then return options.size == "values" end
    local one = fields.series == nil and (type(fields.y) ~= "table" or #fields.y <= 1)
    return options.kind == "bar" and one and not options.stacked and options.show_values ~= false
end

local function run(params, opts)
    -- The edit right on the page comes first (access-host); a host binding answers as for a missing page.
    local gate_id = type(params) == "table" and type(params.page_id) == "string" and params.page_id or nil
    if not access.can("edit", gate_id) then
        if access.hides() then return read_page.failure("not_found", "Unknown page") end
        return read_page.failure("denied", "You may not publish dashboard pages.")
    end
    if type(params) ~= "table" then return read_page.failure("invalid_change", "The request must be an object.") end
    -- The check inputs are read before the schema, so that the answer names the field.
    local cerr = build.check_only_error(params.check_only)
    if cerr then return read_page.failure(cerr.code, cerr.message, { field = cerr.field }) end
    local widths, werr = build.read_widths(params.widths)
    if not widths then return read_page.failure(werr.code, werr.message, { field = werr.field }) end
    local aerr = build.accept_error(params.accept_small_slots)
    if aerr then return read_page.failure(aerr.code, aerr.message, { field = aerr.field }) end
    local field, rule = spec_lib.design_check_error(params.design_check)
    if field then return read_page.failure("invalid_change", field .. " " .. rule, { field = field }) end
    local check_only = params.check_only == true
    local entry = registry.get("kickside.dashboards.agent:change_dashboard_page")
    local schema = json.decode(entry.meta.input_schema)
    -- Select the operation branch before conforming empty objects such as options_args.
    local request = copy(params)
    for _, op in ipairs(type(request.changes) == "table" and request.changes or {}) do
        if type(op) == "table" and (op.op == "set_tile" or op.op == "set_tile_data") and type(op.tile) ~= "string" then
            return read_page.failure("invalid_change", op.op .. " needs the id of the tile.", { field = "tile" })
        end
    end
    for _, op in ipairs(type(request.changes) == "table" and request.changes or {}) do
        local message = type(op) == "table" and object_value_message(op)
        if message then return read_page.failure("invalid_change", message, { field = "value", tile = op.tile }) end
    end
    for i, op in ipairs(type(request.changes) == "table" and request.changes or {}) do
        if type(op) == "table" then
            for _, branch in ipairs(schema.properties.changes.items.anyOf) do
                if op.op == branch.properties.op.enum[1]
                    and (op.op ~= "set_arg" or (op.param ~= nil) == (branch.properties.param ~= nil)) then
                    request.changes[i] = shape.conform(branch, op)
                    break
                end
            end
        end
    end
    local valid = json.validate_string(shape.schema_value(schema), json.encode(request))
    if not valid then
        local op, field = refused_design_op(schema, request)
        if op then
            for _, row_field in ipairs(ROW_FIELDS) do
                if op.op == "remove_tile" and field == row_field then
                    return read_page.failure("invalid_change", "remove_tile takes no " .. field .. ": it removes the tile wherever it is. "
                        .. "On a page with a layout, the new place of the other tiles is in set_layout.", { field = field, tile = op.tile })
                end
            end
            return read_page.failure("invalid_change", "The " .. op.op .. " operation does not match the tool schema"
                .. (field and (" at the field '" .. field .. "'") or "") .. (op.tile and (" (tile " .. tostring(op.tile) .. ")") or "") .. ".",
                { field = field or "changes", tile = op.tile })
        end
        return read_page.failure("invalid_change", "The change request does not match the tool schema.", { field = "changes" })
    end
    local stored, err = page_store.get(params.page_id)
    if not stored then return read_page.failure(err.code, err.message) end
    if params.base_revision ~= stored.revision then return conflict(stored, stored.revision) end
    -- A person names a page. Polish never does, also with a consent of the owner.
    for _, op in ipairs(opts and opts.polish and params.changes or {}) do
        if op.op == "set_page" and op.title ~= nil and op.title ~= stored.title then
            return read_page.failure("title_kept", "A polish run keeps the title of the page, with its letter case and spaces. Nothing was changed.",
                { field = "title", hint = "Send the change again without the title." })
        end
    end
    -- A call with design operations only works on every page and keeps its layout: the rows of a page
    -- with rows (the engine derives the layout from them again), the stored tree of a page without rows.
    -- A page without rows has a layout tree (it was written by hand or by set_layout). On such a page, and in a
    -- call with set_layout, there are no rows: add_tile and remove_tile take no row, move_tile and set_main
    -- are refused, and a call that changes the set of tiles must hold the new tree.
    local fit
    for _, op in ipairs(params.changes) do
        if op.op == "fit_panels" then
            if not read_page.can_view(params.page_id) then return read_page.failure("denied", "The page change was refused.") end
            if #params.changes ~= 1 then
                return read_page.failure("invalid_change", "Send fit_panels on its own so the measurements match the layout and tiles.", { field = "changes" })
            end
            if fit_panels.by_content(stored.spec) and params.design_check == nil then
                local url = build.page_link(stored.route)
                return { ok = true, id = stored.page_id, page_id = stored.page_id, revision = stored.revision, route = stored.route,
                    url = url, link = "[" .. stored.title .. "](" .. url .. ")", changes = {}, reply = fit_panels.BY_CONTENT }
            end
            local captures = capture_client.measurements(params.page_id, params.base_revision, op.width)
            if captures and op.width == nil and #captures > 0 then
                -- The kept captures show some trees only. The open browser measures the other trees without an image.
                local reply = funcs.new():call("kickside.dashboards.agent:measure_page_run", { page_id = params.page_id })
                local measured = type(reply) == "table" and reply.result or nil
                if measured and measured.ok and measured.revision == params.base_revision then captures = measured.captures end
            end
            if not captures then return read_page.failure("capture_failed", "Could not read the kept panel measurements.") end
            local problem
            fit, problem = fit_panels.apply(stored.spec, captures, copy, sorted_keys)
            if not fit then return read_page.failure(problem.code, problem.message, { field = "layout" }) end
        end
    end
    local layout_op, layout_index
    for i, op in ipairs(params.changes) do
        if op.op == "set_layout" or op.op == "compose_layout" then
            if layout_op then
                return read_page.failure("invalid_change", "A call holds at most one set_layout or compose_layout. Send the whole layout in one operation.",
                    { field = "layout" })
            end
            layout_op, layout_index = op, i
        end
    end
    local was_rows = page_rows.of(stored.spec) ~= nil
    local tree_mode = layout_op ~= nil or not was_rows
    local new_layout
    if layout_op and layout_op.op == "set_layout" then
        local problem
        new_layout, problem = layout_of(layout_op)
        if not new_layout then
            return read_page.failure(problem.code or "invalid_layout", problem.message, { field = problem.field, tile = problem.tile })
        end
    end
    for _, op in ipairs(params.changes) do
        if tree_mode and (op.op == "move_tile" or op.op == "set_main") then
            local why = was_rows and ("The call holds set_layout, and its layout replaces the rows, so " .. op.op
                .. " cannot be in the same call. Give the place of the tile in the layout of set_layout.")
                or ("The page has a layout tree and no rows, so " .. op.op .. " does not apply. Send the whole new layout with set_layout.")
            return read_page.failure(was_rows and "invalid_change" or "layout_not_editable", why, { field = "op", tile = op.tile })
        elseif op.op == "add_tile" then
            local id = type(op.new_tile) == "table" and op.new_tile.id or nil
            if tree_mode then
                for _, field in ipairs(ROW_FIELDS) do
                    if op[field] ~= nil then
                        return read_page.failure("invalid_change", "add_tile takes no " .. field .. " here: the "
                            .. (was_rows and "layout of this call replaces the rows" or "page has a layout tree and no rows")
                            .. ". Give the place of the new tile in the layout of set_layout.", { field = field, tile = id })
                    end
                end
            elseif op.row == nil then
                return read_page.failure("invalid_change", "add_tile needs row on a page with rows.", { field = "row", tile = id })
            end
        end
    end
    local spec = copy(stored.spec)
    if params.design_check ~= nil then spec.design_check = copy(params.design_check)
    else spec_lib.without_stale_design_check(spec) end
    spec.publish, spec.base_revision = true, params.base_revision
    if was_rows then spec.layout = page_rows.layout_setting(stored.spec) end
    if tree_mode then spec.rows = nil end
    local fitted = fit and #fit.changes > 0
    if fitted then spec.layout, spec.rows = fit.layout, nil end
    local before_tiles = placed_tiles(spec)
    local changes, header_touched = {}, false
    local moved, strip_suggestion
    -- The order of the operations of a call: every operation except the rebinds first (so that set_tile has
    -- set the final options of a tile), then the set_tile_data operations in call order, then the set_arg
    -- operations for tiles that a rebind replaced (they apply to the new data). The summaries keep call order.
    local rebound, first, data_ops, late, last_rebound = {}, {}, {}, {}, nil
    for _, op in ipairs(params.changes) do
        if op.op == "set_tile_data" then rebound[op.tile] = true end
    end
    for i, op in ipairs(params.changes) do
        if op.op == "set_tile_data" then data_ops[#data_ops + 1] = i
        elseif op.op == "set_arg" and rebound[op.tile] then late[#late + 1] = i
        elseif op.op == "fit_panels" then
            for _, change in ipairs(fit.changes) do changes[#changes + 1] = change end
            if #fit.unmeasured > 0 then
                changes[#changes + 1] = "Trees without measurements: " .. table.concat(fit.unmeasured, ", ")
            end
            if #changes == 0 then changes[1] = "All measured panels already fit." end
        elseif op.op == "set_layout" or op.op == "compose_layout" then -- applied after every other operation, see below
        else first[#first + 1] = i end
    end
    for _, list in ipairs({ first, data_ops, late }) do
        for _, i in ipairs(list) do
            local op = params.changes[i]
            local summary, problem = apply(spec, op, { declared_args = list == late or nil, owner = stored.created_by })
            if not summary then
                problem = order_problem(params.changes, i, op, problem)
                return read_page.failure(problem.code or "invalid_change", problem.message or "The operation could not be applied.",
                    { field = problem.field, tile = op.tile or (op.new_tile and op.new_tile.id) })
            end
            changes[i] = summary
            if op.op == "set_tile_data" then last_rebound = op.tile end
            header_touched = header_touched or (op.op == "set_page" and (op.header ~= nil or op.footer ~= nil or op.remove_header ~= nil))
        end
    end
    if layout_op then
        -- The layout of the call is set last, so that the order of the operations does not change the result.
        -- The engine checks every tree against the final tiles of the page when the change is validated.
        if layout_op.op == "compose_layout" then
            local controls, problem = spec_lib.validate_header(spec)
            if controls then
                plan.apply_page_defaults(spec, controls)
                new_layout, problem, moved, strip_suggestion = composition.build(spec, layout_op.composition, controls)
            end
            if not new_layout then
                if not read_page.can_view(params.page_id) then
                    return read_page.failure(problem.code, "The page change was refused.")
                end
                return read_page.failure(problem.code, problem.message, { field = problem.field, tile = problem.tile })
            end
            local checked, errors = plan.check_layout(new_layout, "compose_layout")
            if not checked then
                local first = errors[1]
                return read_page.failure(first.code, first.message, { field = first.field, tile = first.tile })
            end
            spec.composition = copy(layout_op.composition)
        else
            spec.composition = nil
        end
        new_layout.row_height = new_layout.row_height or (page_rows.layout_setting(stored.spec) or {}).row_height
        spec.layout, spec.rows = new_layout, nil
        changes[layout_index] = layout_summary(new_layout, was_rows)
    elseif not was_rows then
        -- The stored tree places the tiles that the page had. A call that changes the set of tiles needs the new tree.
        local after_tiles = placed_tiles(spec)
        local added, removed = {}, {}
        for id in pairs(after_tiles) do if not before_tiles[id] then added[#added + 1] = id end end
        for id in pairs(before_tiles) do if not after_tiles[id] then removed[#removed + 1] = id end end
        if #added + #removed > 0 then
            table.sort(added); table.sort(removed)
            local parts = {}
            if #added > 0 then parts[#parts + 1] = "added " .. table.concat(added, ", ") end
            if #removed > 0 then parts[#parts + 1] = "removed " .. table.concat(removed, ", ") end
            return read_page.failure("layout_not_editable", "The page has a layout tree, and this call changes its tiles (" .. table.concat(parts, "; ")
                .. "). Add a set_layout operation with the whole new layout, which places every tile once.",
                { field = "layout", tile = added[1] or removed[1] })
        end
    end
    -- A real layout change makes the stored design check stale. A check sent with the call replaces it.
    -- The words of the user do not depend on the layout, so they stay.
    if params.design_check == nil and spec.design_check and not equal(placement(spec), placement(stored.spec)) then
        local old = spec.design_check
        spec.design_check = old.user_words and {
            page_type = old.page_type, structure = "The layout changed after the last check.", failed = {}, limits = {}, user_words = old.user_words,
        } or nil
    end
    if last_rebound then
        -- The limit of the engine applies to the final page of the call, after every operation.
        local entries = 0
        for _ in pairs(spec.data or {}) do entries = entries + 1 end
        if entries > plan.MAX_DATA then
            return read_page.failure("too_many_points", "Tile " .. last_rebound .. ": the page would read " .. entries
                .. " different data entries; a page may use at most " .. plan.MAX_DATA .. ".", { field = "data", tile = last_rebound })
        end
    end
    if header_touched then
        -- The engine rules for the footer and the header, checked here so that the answer names the field.
        local _, herr = spec_lib.validate_header({ header = spec.header, footer = spec.footer, params = spec.params or {}, tiles = spec.tiles })
        if herr then
            local key = tostring(herr.message):match("header%.([a-z_]+)")
            return read_page.failure("invalid_change", tostring(herr.message),
                { field = key and ("header." .. key) or (tostring(herr.message):find("^footer") and "footer" or "header") })
        end
    end
    local count = 0
    for _ in pairs(spec.tiles) do count = count + 1 end
    if count > 30 then return read_page.failure("too_many_tiles", "A page may have at most 30 tiles.") end
    -- The values of a chart are the numbers that the person reads. Polish keeps them visible, also when it changes the kind.
    for id, before in pairs(opts and opts.polish and stored.spec.tiles or {}) do
        if spec.tiles[id] and shows_values(before) and not shows_values(spec.tiles[id]) then
            return read_page.failure("values_kept", "A polish run keeps the values of the chart " .. id .. " visible. Nothing was changed.",
                { tile = id, field = "options", hint = "Keep show_values on bars of one measure, or size values on a pie, a doughnut or a polar area." })
        end
    end
    -- The right to view comes first: a caller without it gets no tile id, field or size from any answer of a check.
    local viewer = read_page.can_view(params.page_id)
    -- A stored tree, including a fitted tree, uses the frame its panels were sized for.
    local keep_frame = not was_rows and not layout_op
    local candidate = { spec = spec, title = spec.title, data_owner = {} }
    local checked, invalid = build.validated(candidate, keep_frame)
    if not checked then
        if not viewer then return read_page.failure(invalid.code or "invalid_change", "The page change was refused.") end
        return { ok = false, errors = { invalid } }
    end
    local by_rows = checked.rows ~= nil
    local polish = opts ~= nil and opts.dataflow_id ~= nil
    local width_notes = layout_op and check_layout.fit_widths(checked) or nil
    if width_notes then spec.layout = copy(checked.layout) end
    local keeps_heights = by_rows and same_heights(stored.spec, checked)
    -- A read that fails for a tile that this call adds or edits, or whose data it changes in another way (the default of a
    -- filter), is an error. Every other fault is a warning: the call did not make it, and it must not keep the change back.
    -- A removed tile counts too: a new tile of the same call can have its id.
    local touched, EDITS = {}, { set_tile = true, set_tile_data = true, set_arg = true, remove_tile = true }
    for _, op in ipairs(params.changes) do
        if EDITS[op.op] and type(op.tile) == "string" then touched[op.tile] = true end
    end
    for id in pairs(spec.tiles) do touched[id] = touched[id] or data_changed(stored.spec, spec, id) or nil end
    local samples, faults
    if viewer then samples, faults = build.content_samples(checked, by_rows and not keeps_heights, true) end
    local read_errors, read_warnings = build.read_findings(candidate, faults or {}, function(fault) return touched[fault.tile] end)
    if #read_errors > 0 then
        -- A tile can be broken before a polish run starts. The run works on the rest of the page.
        local hint = opts and opts.polish and "Leave each tile of these errors as it is. Send the change again without it and name the tile in your notes." or nil
        return { ok = false, errors = read_errors, hint = hint }
    end
    local repeated = build.repeated_text(checked, samples)
    if repeated then
        if not viewer then return read_page.failure(repeated.code, "The page change was refused.") end
        return { ok = false, errors = { repeated } }
    end
    if by_rows and viewer then
        -- The layout comes from the rows again, so its panels get their content heights again, as in a build. A change
        -- that touches nothing that sets a height keeps the stored heights.
        if keeps_heights then
            checked, invalid = build.validated(candidate, nil, copy(stored.spec.layout))
        else
            checked, invalid = build.sized(candidate, checked, samples)
        end
        if not checked then return { ok = false, errors = { invalid } } end
    end
    if check_only then
        -- A check stores nothing: no publish, no key, no new revision.
        local block, merr = build.measure(checked, widths, nil, stored.spec, fitted, samples)
        if not block then
            if not viewer then return read_page.failure(merr.code or "invalid_spec", "The page change was refused.") end
            return read_page.failure(merr.code, merr.message, { field = merr.field, tile = merr.tile })
        end
        if not viewer then
            -- No tile ids and no sizes for a caller who may not view the page.
            local hidden = {}
            for i, entry in ipairs(block.widths) do hidden[i] = { board_width = entry.board_width } end
            block = { saved = false, visual = "not_verified", widths = hidden, warnings = {}, unavailable = {} }
        end
        local warnings = viewer and css_check.unknown_names(checked, claims.declared_parts(checked)) or {}
        -- The data of the tiles that this call changes. The other tiles were like this before.
        local reads = {}
        for _, warning in ipairs(read_warnings) do if touched[warning.tile] then reads[#reads + 1] = warning end end
        return { ok = true, check_only = true, css_warnings = #warnings > 0 and warnings or nil, id = stored.page_id, revision = stored.revision, changes = changes, moved = viewer and moved or nil, check = block,
            warnings = #read_warnings > 0 and read_warnings or nil,
            reply = "This was a check. Nothing was saved and the revision is still " .. tostring(stored.revision)
                .. ". Report existing slot warnings as known. " .. build.next_step({ block }, "ChangeDashboardPage", polish, reads)
                .. (viewer and width_notes and (" " .. table.concat(width_notes, " ")) or "")
                .. (viewer and strip_suggestion and (" " .. strip_suggestion) or "") }
    end
    if not fit or fitted then
        local key, err, summary = consent_key(stored.spec, checked, stored.revision)
        if err then return read_page.failure("internal", err) end
        local confirmed = params.confirmed == true and (not opts or not opts.bound_consent or (opts.consent_key == key
            and opts.consent_summary == summary))
        if key and not confirmed then
            return read_page.failure("confirmation_required", "Ask the user to confirm, then call again with confirmed: true.",
                viewer and { consent_key = key, consent_summary = summary } or nil)
        end
    end
    -- A publish checks the default widths. New or changed small slots need accept_small_slots.
    local gate, gerr = build.measure(checked, nil, nil, stored.spec, fitted, samples)
    if not gate then
        if not viewer then return read_page.failure(gerr.code or "invalid_spec", "The page change was refused.") end
        return read_page.failure(gerr.code, gerr.message, { field = gerr.field, tile = gerr.tile })
    end
    -- A design_check that comes with a fit that changes nothing is still saved, as a change of its own.
    if fit and not fitted and params.design_check == nil then
        local url = build.page_link(stored.route)
        return { ok = true, id = stored.page_id, page_id = stored.page_id, revision = stored.revision, route = stored.route,
            url = url, link = viewer and ("[" .. stored.title .. "](" .. url .. ")") or nil,
            changes = changes, check = viewer and gate or nil, reply = "No panel sizes changed." }
    end
    local small = {}
    local slot_errors = build.slot_errors(spec.title, gate, polish)
    for _, warning in ipairs(slot_errors) do
        local measured = fit and fit.measured[warning.layout]
        -- Intrinsic height measured in the browser supersedes the generic height claim for a fitted tile.
        if warning.axis ~= "height" or not measured or not measured[warning.tile] then
            small[#small + 1] = warning
        end
    end
    if #small > 0 and (params.accept_small_slots ~= true or polish) then
        if not viewer then return read_page.failure("slot_too_small", "The page change was refused.") end
        local refused = { ok = false, errors = small,
            hint = "Make each place that is too small larger and send the change again with a new layout. "
                .. (polish and "" or build.AFTER_TWO_TRIES) }
        return refused
    end
    local result, perr = ((opts or {}).publish or publish.publish)(json.encode(spec), {
        keep_frame = keep_frame, dataflow_id = opts and opts.dataflow_id,
        checked_layout = by_rows and viewer and checked.layout or nil,
    })
    if not result then
        if perr.code == "revision_conflict" then
            local current = page_store.get(params.page_id)
            return conflict(current, perr.current_revision)
        end
        return read_page.failure(perr.code, "The page change was refused.")
    end
    if result.state == "applying" then
        local out = read_page.failure("applying", "The change is still applying. Read the page again.", { idempotency_key = result.idempotency_key })
        return out
    end
    local url = build.page_link(result.route)
    local out = { ok = true, id = result.id, page_id = result.id, route = result.route, url = url, revision = result.revision,
        changes = changes, moved = viewer and moved or nil, reply = "The page was published with these changes: " .. table.concat(changes, "; ")
            .. ". Report the widths checked (`check.widths`). Start the four review lines with Main number:, Comparisons:, Evidence:, and Phone order:. "
            .. "Without a current image, say \"Visual appearance not verified\"."
            .. (viewer and strip_suggestion and (" " .. strip_suggestion) or "") }
    if viewer then
        gate.saved = true
        out.check = gate
    else
        -- No tile ids and no sizes for a caller who may not view the page.
        local hidden = {}
        for i, entry in ipairs(gate.widths) do hidden[i] = { board_width = entry.board_width } end
        out.check = { saved = true, visual = "not_verified", widths = hidden, warnings = {}, unavailable = {} }
    end
    if read_page.can_view(result.id) then
        local warnings = css_check.unknown_names(checked, claims.declared_parts(checked))
        out.css_warnings = #warnings > 0 and warnings or nil
        out.rename_notices = rename_notices(stored.spec, checked, params.changes)
        out.inspect_routes = build.inspect_routes(result.route)
        local current = page_store.get(result.id)
        if current then out.page = read_page.describe(current); out.link = out.page.link end
        out.warnings = build.publish_warnings(result.warnings, gate)
        if #read_warnings > 0 then
            out.warnings = out.warnings or {}
            for _, warning in ipairs(read_warnings) do out.warnings[#out.warnings + 1] = warning end
        end
        -- Only the tiles that this call changes: the others were like this before.
        local reads = {}
        for _, warning in ipairs(read_warnings) do if touched[warning.tile] then reads[#reads + 1] = warning end end
        local tiles = build.unread_tiles(reads)
        if tiles then out.reply = out.reply .. " Read the data entries in `warnings`: " .. tiles .. " Correct each query that you can correct, and name the other tiles in your answer." end
        out.reply = out.reply .. " Follow the screenshot step for the published revision. Report the link exactly as given. There is no undo."
    end
    return out
end

function M.run(params, opts)
    local out = run(params, opts)
    if not out.ok and (type(params) ~= "table" or type(params.page_id) ~= "string" or not read_page.can_view(params.page_id)) then
        -- Engine errors may quote stored titles, tile values or spec text.
        local errors = {}
        for _, err in ipairs(out.errors or {}) do
            errors[#errors + 1] = { code = err.code, message = "The page change was refused.",
                current_revision = err.current_revision, idempotency_key = err.idempotency_key }
        end
        out.errors, out.current_page = errors, nil
    end
    return out
end

return M
