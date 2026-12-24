-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Tiles of a page spec (tile contract): the claim lookup, the defaults a plugin tile brings, the
-- checks of one tile against the points and actions of the page, tile versions, and the check
-- of read data against the tiles that read it. Owner: WP3 (RC1).
--
-- Each check ends as pass, fail or unavailable (tile contract section 4.3):
--   fail         stops the publish;
--   unavailable  the engine cannot prove it before real data exists; the publish goes ahead,
--                M.report(spec) lists it, and the check after each read decides.
-- validate_tile returns { descriptor, data, actions, checks } or nil plus { code, message }.
local json = require("json")
local util = require("check_util")
local claims = require("claims")
local layout_lib = require("layout")
local board = require("board")
local shape = require("shape")
local database = require("database")
local check_points = require("check_points")
local check_artifact = require("check_artifact")
local surfaces = require("surfaces")

local M = {}

local fail, is_table, is_array, is_name = util.fail, util.is_table, util.is_array, util.is_name

M.MAX_PROPS_BYTES = 16384
-- The deepest nesting of options (and of the props of an artifact tile) that publication accepts. The
-- compiled props keep values down to twice this depth, so an accepted option always arrives whole.
M.MAX_OPTIONS_DEPTH = 16

local PARAM_JSON_TYPE = { select = "string", date = "string", string = "string", number = "number", boolean = "boolean" }
local STATE_KEYS = { refreshing = true, computing = true, error = true }

local function sorted_keys(t)
    local keys = {}
    for k in pairs(t) do
        keys[#keys + 1] = k
    end
    table.sort(keys, function(a, b) return tostring(a) < tostring(b) end)
    return keys
end

-- exact: an empty list inside the value is not equal to an empty object.
local function deep_equal(a, b, exact)
    if type(a) ~= type(b) then
        return false
    end
    if type(a) ~= "table" then
        return a == b
    end
    for k, v in pairs(a) do
        local other = b[k]
        if not deep_equal(v, other, exact) then
            return false
        end
        if exact and type(v) == "table" and next(v) == nil and json.encode(v) ~= json.encode(other) then
            return false
        end
    end
    for k in pairs(b) do
        if a[k] == nil then
            return false
        end
    end
    return true
end

M.deep_equal = deep_equal

local function as_list(v)
    if type(v) == "table" then
        return v
    end
    if v == nil then
        return {}
    end
    return { v }
end

local function list_has(list, value)
    for _, v in ipairs(list) do
        if v == value then
            return true
        end
    end
    return false
end

-- ── claim lookup ───────────────────────────────────────────────────────

-- The entry-like answer of a claim: `descriptor` is the normalized claim, `meta` holds the same
-- fields with `tag` and `tile_type` added, for callers that read a descriptor entry's meta.
local function wrap(claim)
    local meta = {}
    for k, v in pairs(claim.descriptor) do
        meta[k] = v
    end
    meta.tag = claim.tag
    meta.tile_type = claim.tile
    return {
        id = claim.id,
        tile = claim.tile,
        tile_version = claim.tile_version,
        major = claim.major,
        tag = claim.tag,
        listed = claim.listed,
        size_line = claim.size_line,
        css = claim.css,
        descriptor = claim.descriptor,
        meta = meta,
    }
end

-- The installed claim of a tile type: its highest major, or the given major.
-- Returns nil when there is none.
function M.descriptor(tile_type, major)
    if type(tile_type) ~= "string" or tile_type == "" then
        return nil
    end
    local claim = claims.find(claims.scan(), tile_type, major)
    if not claim then
        return nil
    end
    return wrap(claim)
end

-- Kept for the callers that used the first name.
M.tile_descriptor = M.descriptor

-- The tile versions that publication stored for a page: { [tile_id] = { tile, major, version } },
-- or nil when the page has none (or the database cannot be read).
function M.stored_versions(page_id)
    if type(page_id) ~= "string" then
        return nil
    end
    local db, err = database.get()
    if err then
        return nil
    end
    local rows, qerr = db:query("SELECT tile_versions FROM dash_pages WHERE page_id = ?", { page_id })
    db:release()
    if qerr or not rows or not rows[1] or type(rows[1].tile_versions) ~= "string" then
        return nil
    end
    local decoded = json.decode(rows[1].tile_versions)
    if type(decoded) ~= "table" then
        return nil
    end
    return decoded
end

-- The claim a stored page uses for one tile: the installed claim with the stored major; a page
-- stored before versions were kept (no record for the tile) uses the highest installed major.
-- `scan` is a claims.scan() result. Returns the wrapped claim, or nil plus the stored record
-- when its major is not installed (the tile is then incompatible), or nil when no claim exists.
function M.resolve(scan, tile, versions, tile_id)
    local stored = type(versions) == "table" and versions[tile_id] or nil
    if is_table(stored) and type(stored.major) == "number" then
        local claim = claims.find(scan, tile.type, stored.major)
        if not claim then
            return nil, stored
        end
        return wrap(claim)
    end
    local claim = claims.find(scan, tile.type)
    if not claim then
        return nil, nil
    end
    return wrap(claim)
end

-- The claim each tile of a page was validated with, as { [tile_id] = { tile, major, version } }.
-- Publication stores it in dash_pages.tile_versions.
function M.versions(spec)
    local out = {}
    local scan = claims.scan()
    for id, tile in pairs(is_table(spec) and is_table(spec.tiles) and spec.tiles or {}) do
        local claim = is_table(tile) and claims.find(scan, tile.type) or nil
        if claim then
            out[id] = { tile = claim.tile, major = claim.major, version = claim.tile_version }
        end
    end
    return out
end

-- ── helpers ────────────────────────────────────────────────────────────

-- The page-local name of the point that has this declaration and these arguments, or nil. exact: see deep_equal.
local function point_with(data, ref, args, exact)
    for _, name in ipairs(sorted_keys(data)) do
        local p = data[name]
        if is_table(p) and p.ref == ref and deep_equal(p.args or {}, args or {}, exact) then
            return name
        end
    end
    return nil
end

-- Arguments as version 0.0.12 copied them from a claim: each empty object became an empty list.
local function old_copy(value)
    if not is_table(value) then
        return value
    end
    local out = {}
    for k, v in pairs(value) do
        out[k] = old_copy(v)
    end
    return out
end

-- True for a data entry with the members that version 0.0.12 wrote for a default, and no other.
local function is_generated(entry)
    if not is_table(entry) or entry.kind ~= "function" then
        return false
    end
    for key in pairs(entry) do
        if key ~= "kind" and key ~= "ref" and key ~= "args" then
            return false
        end
    end
    return true
end

-- The data entry that version 0.0.12 stored for this default, or nil. Its name comes from a tile of the page, also
-- from another tile with the same default, because equal defaults shared one entry. An entry that a tile or a
-- parameter names, or that is exactly the default of a tile, is not such an entry.
local function old_default(spec, descriptors, default)
    local taken, names = {}, {}
    for _, tile in pairs(spec.tiles) do
        for _, name in pairs(is_table(tile) and is_table(tile.data) and tile.data or {}) do
            taken[name] = true
        end
    end
    for _, param in pairs(is_table(spec.params) and spec.params or {}) do
        if is_table(param) and is_table(param.options) and param.options.data ~= nil then
            taken[param.options.data] = true
        end
    end
    for id, d in pairs(descriptors) do
        for input, other in pairs(d.default_data) do
            names[id], names[id .. "_" .. input] = true, true
            local name = point_with(spec.data, other.point, other.args, true)
            if name then
                taken[name] = true
            end
        end
    end
    for _, name in ipairs(sorted_keys(names)) do
        local entry = spec.data[name]
        if not taken[name] and is_generated(entry) and point_with({ [name] = entry }, default.point, old_copy(default.args), true) then
            return name
        end
    end
    return nil
end

local function action_with(actions, ref)
    for _, name in ipairs(sorted_keys(actions)) do
        local a = actions[name]
        if is_table(a) and a.ref == ref then
            return name
        end
    end
    return nil
end

-- The point of each input of a tile, as { [input] = page-local point name }: what the page
-- names, then the claim's default points, then the options point of a control's parameter.
function M.tile_data(spec, tile, descriptor)
    local out = {}
    for input, point in pairs(is_table(tile.data) and tile.data or {}) do
        out[input] = point
    end
    for input, default in pairs(descriptor and descriptor.default_data or {}) do
        if out[input] == nil then
            -- A page of version 0.0.12 can hold an empty object of the default as an empty list.
            local name = point_with(spec.data or {}, default.point, default.args, true)
                or point_with(spec.data or {}, default.point, default.args)
            if name then
                out[input] = name
            end
        end
    end
    local param = type(tile.param) == "string" and is_table(spec.params) and spec.params[tile.param] or nil
    if is_table(param) and is_table(param.options) and type(param.options.data) == "string" then
        out.main = param.options.data
    end
    return out
end

-- The page-local action of each action name of a tile.
function M.tile_actions(spec, tile, descriptor)
    local out = {}
    for name, action in pairs(is_table(tile.actions) and tile.actions or {}) do
        out[name] = action
    end
    for name, ref in pairs(descriptor and descriptor.default_actions or {}) do
        if out[name] == nil then
            local local_name = action_with(spec.actions or {}, ref)
            if local_name then
                out[name] = local_name
            end
        end
    end
    return out
end

-- shape_ok: does a point's output shape satisfy a tile input's shape list?
local function shape_ok(input, got)
    return list_has(claims.shape_list(input), got)
end

-- The output a page's point gives a tile: the page's own `output` for an open point (the page
-- picks the mapping), else the declaration's `output`. `fields` come from the output, or from the
-- declaration's `fields` list (version 0.0.1).
local function described_output(page_point, decl)
    local meta = decl.meta
    local out = meta.output
    if meta.mapping == "open" and is_table(page_point) and is_table(page_point.output) then
        out = page_point.output
    end
    if not is_table(out) then
        return nil, nil
    end
    local fields = out.fields
    if fields == nil and meta.output == out then
        fields = meta.fields
    end
    return out, fields
end

-- The effective output of a page's point: the page entry's `output` for an open point, else the
-- declaration's `output`. Returns the output and its fields (or nil, nil).
M.effective_output = described_output

-- ── schema normalization (tile contract section 4.3) ──────────────────

local DROP = { title = true, description = true, examples = true }
local SCHEMA_MAPS = { properties = true, patternProperties = true, definitions = true, ["$defs"] = true, dependentSchemas = true }
local SCHEMA_ONE = {
    items = true, additionalItems = true, additionalProperties = true, unevaluatedProperties = true, unevaluatedItems = true,
    contains = true, propertyNames = true, ["not"] = true, ["if"] = true, ["then"] = true, ["else"] = true,
}
local SCHEMA_LISTS = { allOf = true, anyOf = true, oneOf = true, prefixItems = true }

local function pointer(root, ref)
    local node = root
    for part in ref:sub(3):gmatch("[^/]+") do
        part = part:gsub("~1", "/"):gsub("~0", "~")
        if type(node) ~= "table" then
            return nil
        end
        node = node[part]
    end
    return node
end

local normalize

local function normalize_list(list, root, depth, ctx)
    local out = {}
    for i, v in ipairs(list) do
        out[i] = normalize(v, root, depth + 1, ctx)
    end
    return out
end

-- Expands local $ref and removes title, description and examples. Key order never matters,
-- because the comparison below is by key. A reference that cannot be expanded (an external one, a
-- missing target, or one that loops) stays in the result and sets ctx.unresolved, so two schemas
-- with different references never compare equal as if they had been expanded.
normalize = function(node, root, depth, ctx)
    if type(node) ~= "table" then
        return node
    end
    if depth > 24 then
        ctx.unresolved = true
        return node
    end
    local out = {}
    local ref = node["$ref"]
    if ref ~= nil then
        local target = type(ref) == "string" and ref:sub(1, 2) == "#/" and pointer(root, ref) or nil
        if type(target) == "table" then
            out = normalize(target, root, depth + 1, ctx)
        else
            ctx.unresolved = true
            out["$ref"] = ref
        end
    end
    for k, v in pairs(node) do
        if k ~= "$ref" and not DROP[k] and k ~= "$defs" and k ~= "definitions" then
            if SCHEMA_MAPS[k] and type(v) == "table" then
                local map = {}
                for name, sub in pairs(v) do
                    map[name] = normalize(sub, root, depth + 1, ctx)
                end
                out[k] = map
            elseif SCHEMA_ONE[k] and type(v) == "table" then
                if v[1] ~= nil then
                    out[k] = normalize_list(v, root, depth, ctx)
                else
                    out[k] = normalize(v, root, depth + 1, ctx)
                end
            elseif SCHEMA_LISTS[k] and type(v) == "table" then
                out[k] = normalize_list(v, root, depth, ctx)
            else
                out[k] = v
            end
        end
    end
    return out
end

-- Compares two JSON Schemas after normalization. Returns equal, unresolved: when unresolved is true, a
-- reference in one of them could not be expanded, so the engine cannot call them equal (the check
-- is then unavailable).
function M.schemas_equal(a, b)
    local ctx = { unresolved = false }
    local na = normalize(a, a, 1, ctx)
    local nb = normalize(b, b, 1, ctx)
    return deep_equal(na, nb), ctx.unresolved
end

-- True only when the schemas are equal and every reference was expanded.
local function proven_equal(a, b)
    local equal, unresolved = M.schemas_equal(a, b)
    return equal and not unresolved
end

-- ── the checks of one tile ─────────────────────────────────────────────

local function add(list, tile_id, check, outcome, reason, extra)
    local item = { tile = tile_id, check = check, outcome = outcome, reason = reason }
    for k, v in pairs(extra or {}) do
        item[k] = v
    end
    list[#list + 1] = item
end

-- A schema for one action argument is "simple" when it uses only type, enum, required and properties
-- (and the keywords that normalization removes) and is not an object or an array.
local SIMPLE_KEYS = { type = true, enum = true, required = true, properties = true, title = true, description = true, examples = true }

local function simple_schema(ps)
    if type(ps) ~= "table" then
        return false
    end
    for _, t in ipairs(as_list(ps.type)) do
        if t == "object" or t == "array" then
            return false
        end
    end
    for k in pairs(ps) do
        if not SIMPLE_KEYS[k] then
            return false
        end
    end
    return true
end

local function types_equal(a, b)
    local x, y = as_list(a), as_list(b)
    if #x ~= #y then
        return false
    end
    for _, t in ipairs(x) do
        if not list_has(y, t) then
            return false
        end
    end
    return true
end

-- The mapping of one tile action to a page action (tile contract section 6).
local function check_action(list, tile_id, name, descriptor, page_action, decl, spec)
    local where = "tile '" .. tile_id .. "' action '" .. name .. "'"
    local function result(outcome, reason)
        add(list, tile_id, "action", outcome, reason and (where .. ": " .. reason) or nil, { action = name })
    end
    local claim_action = descriptor.actions[name]
    if not claim_action then
        return result("fail", "the tile type has no action '" .. name .. "'")
    end
    local meta = decl.meta
    local schema = is_table(meta.args_schema) and meta.args_schema or {}
    local props = is_table(schema.properties) and schema.properties or {}
    local required = is_table(schema.required) and schema.required or {}
    local tile_args = is_table(meta.tile_args) and meta.tile_args or {}
    local page_args = is_table(page_action.args) and page_action.args or {}
    local claim_props = is_table(claim_action.args.properties) and claim_action.args.properties or {}
    local claim_required = is_table(claim_action.args.required) and claim_action.args.required or {}
    local before = #list

    -- Each argument that the declaration requires comes from the page action or from the tile.
    for _, req in ipairs(required) do
        if page_args[req] == nil and not list_has(tile_args, req) then
            return result("fail", "the declared action requires '" .. tostring(req)
                .. "', which neither the page action nor the declaration's tile_args give")
        end
    end

    -- Arguments that the page action gives itself.
    for _, key in ipairs(sorted_keys(page_args)) do
        local value = page_args[key]
        local ps = props[key]
        if ps == nil then
            if schema.additionalProperties == false then
                return result("fail", "the declared action has no argument '" .. key .. "'")
            end
        elseif is_table(value) and value["$param"] ~= nil then
            local param = is_table(spec.params) and spec.params[value["$param"]] or nil
            local json_type = param and PARAM_JSON_TYPE[param.type]
            if json_type and ps.type ~= nil then
                local ok = false
                for _, t in ipairs(as_list(ps.type)) do
                    ok = ok or t == json_type
                end
                if not ok then
                    return result("fail", "parameter '" .. tostring(value["$param"]) .. "' is a " .. tostring(param.type)
                        .. " and argument '" .. key .. "' takes " .. table.concat(as_list(ps.type), " or "))
                end
            end
            if is_table(ps.enum) then
                if not param or param.type ~= "select" then
                    return result("fail", "argument '" .. key .. "' takes a fixed set of values, so its parameter must be a selection")
                end
                result("unavailable", "the options of parameter '" .. tostring(value["$param"])
                    .. "' are not known before a read, so the engine cannot check them against the values of argument '" .. key .. "'")
            end
        elseif not shape.validates(ps, value) then
            return result("fail", "the fixed value of argument '" .. key .. "' is not valid for the declared action")
        end
    end

    -- Arguments that the tile sends.
    for _, key in ipairs(tile_args) do
        local ps = props[key]
        local cps = claim_props[key]
        if ps ~= nil then
            local needed = list_has(required, key)
            if needed and not list_has(claim_required, key) then
                return result("fail", "the declared action requires '" .. key .. "', and the tile type does not mark it as required")
            end
            if not simple_schema(ps) then
                if cps == nil or not proven_equal(cps, ps) then
                    result("unavailable", "argument '" .. key .. "' has a schema that the engine compares only for equality, and the tile type's schema differs")
                end
            elseif cps == nil then
                if needed then
                    return result("fail", "the tile type does not describe argument '" .. key .. "'")
                end
            else
                if ps.type ~= nil and not types_equal(ps.type, cps.type) then
                    return result("fail", "argument '" .. key .. "' is " .. table.concat(as_list(ps.type), " or ")
                        .. " in the declared action and " .. (cps.type ~= nil and table.concat(as_list(cps.type), " or ") or "untyped") .. " in the tile type")
                end
                if is_table(ps.enum) then
                    if is_table(cps.enum) then
                        for _, v in ipairs(cps.enum) do
                            if not list_has(ps.enum, v) then
                                return result("fail", "the tile type may send '" .. tostring(v) .. "' for argument '" .. key
                                    .. "', which the declared action does not accept")
                            end
                        end
                    else
                        result("unavailable", "the tile type does not limit the values of argument '" .. key .. "'")
                    end
                end
            end
        end
    end
    if #list == before then
        result("pass")
    end
end

-- The slot, shape and schema checks of one tile input against the point's described output.
local function check_input(list, tile_id, input_name, descriptor, tile, page_point, decl)
    local input = descriptor.inputs[input_name]
    local where = "tile '" .. tile_id .. "' input '" .. input_name .. "'"
    local out, fields = described_output(page_point, decl)
    local got = out and out.shape or nil
    if not shape_ok(input, got) then
        return add(list, tile_id, "shape", "fail", where .. " does not accept the shape of its point (" .. tostring(got) .. ")",
            { input = input_name, code = "format_mismatch" })
    end
    if list_has(claims.shape_list(input), "schema") and got == "schema" then
        if out and is_table(out.schema) and proven_equal(out.schema, input.schema) then
            return add(list, tile_id, "schema", "pass", nil, { input = input_name })
        end
        return add(list, tile_id, "schema", "unavailable",
            where .. ": the point's output schema is not equal to the input's schema after normalization; each read is checked instead",
            { input = input_name })
    end
    if #claims.slots_of(descriptor, input_name) == 0 then
        return add(list, tile_id, "slots", "pass", nil, { input = input_name })
    end
    if not is_table(fields) or #fields == 0 then
        return add(list, tile_id, "slots", "unavailable",
            where .. ": the point describes no output fields, so its slots are checked on each read", { input = input_name })
    end
    local ok, err = claims.check_slots(descriptor, input_name, tile.fields, claims.frame_lookup(fields), tile.options)
    if not ok then
        return add(list, tile_id, "slots", "fail", where .. ": " .. err.reason,
            { input = input_name, slot = err.slot, field = err.field, code = "format_mismatch" })
    end
    add(list, tile_id, "slots", "pass", nil, { input = input_name })
end

-- All checks of one tile, as a list of { tile, check, outcome, reason, ... }.
local function run_checks(tile_id, tile, spec, descriptor, data, actions, point_decls, action_decls)
    local list = {}
    for _, input_name in ipairs(sorted_keys(data)) do
        local point = data[input_name]
        if descriptor.inputs[input_name] and point_decls[point] then
            check_input(list, tile_id, input_name, descriptor, tile, spec.data[point], point_decls[point])
        end
    end
    for _, name in ipairs(sorted_keys(actions)) do
        local page_action = actions[name]
        if action_decls[page_action] and is_table(spec.actions[page_action]) then
            check_action(list, tile_id, name, descriptor, spec.actions[page_action], action_decls[page_action], spec)
        end
    end
    return list
end

-- The checks of every tile of a validated page: { tile, check, outcome, reason, ... }. Publication
-- reports the entries whose outcome is unavailable.
function M.report(spec)
    local out = {}
    local scan = claims.scan()
    local point_decls, action_decls = {}, {}
    for name, p in pairs(spec.data or {}) do
        point_decls[name] = check_points.point_decl(p.ref)
    end
    for name, a in pairs(spec.actions or {}) do
        action_decls[name] = check_points.action_decl(a.ref)
    end
    for _, id in ipairs(sorted_keys(spec.tiles or {})) do
        local tile = spec.tiles[id]
        local claim = is_table(tile) and claims.find(scan, tile.type) or nil
        if claim then
            local descriptor = claim.descriptor
            local list = run_checks(id, tile, spec, descriptor, M.tile_data(spec, tile, descriptor),
                M.tile_actions(spec, tile, descriptor), point_decls, action_decls)
            for _, item in ipairs(list) do
                out[#out + 1] = item
            end
        end
    end
    return out
end

-- The checks of a page that ended as unavailable.
function M.unavailable(spec)
    local out = {}
    for _, item in ipairs(M.report(spec)) do
        if item.outcome == "unavailable" then
            out[#out + 1] = item
        end
    end
    return out
end

-- ── defaults a tile brings, and the layout from rows ───────────────────

local function free_name(map, preferred, fallback)
    if map[preferred] == nil and is_name(preferred) then
        return preferred
    end
    if map[fallback] == nil and is_name(fallback) then
        return fallback
    end
    return nil
end

-- A tile's claim names its default points and actions (tile contract section 2). When the page does
-- not declare one, add it to the page under a free local name, so a page can place the tile with only
-- its type. When the page has `rows` and no `layout`, build the layout from the tiles' size claims.
-- The validated spec, with these additions, is what gets stored.
-- Returns true, or nil plus { code, message } when the rows cannot be laid out.
function M.add_tile_defaults(spec)
    local scan = claims.scan()
    local descriptors, all_known = {}, true
    for _, id in ipairs(sorted_keys(spec.tiles)) do
        local tile = spec.tiles[id]
        local claim = is_table(tile) and type(tile.type) == "string" and claims.find(scan, tile.type) or nil
        if claim then
            descriptors[id] = claim.descriptor
        else
            all_known = false
        end
    end

    for _, id in ipairs(sorted_keys(descriptors)) do
        local tile, d = spec.tiles[id], descriptors[id]
        if d.tile == "kpi" and tile.details ~= nil then
            if tile.options ~= nil and not is_table(tile.options) then
                return fail("invalid_spec", "tile '" .. id .. "': options must be an object")
            end
            if is_table(tile.options) and tile.options.details ~= nil and not deep_equal(tile.details, tile.options.details) then
                return fail("invalid_spec", "tile '" .. id .. "': details and options.details must agree")
            end
            tile.options = claims.copy(tile.options or {})
            tile.options.details = claims.copy(tile.details)
        end
        for _, input in ipairs(sorted_keys(d.default_data)) do
            local default = d.default_data[input]
            local set_by_tile = is_table(tile.data) and tile.data[input] ~= nil
            if not set_by_tile and point_with(spec.data, default.point, default.args, true) == nil then
                local old = old_default(spec, descriptors, default)
                local name = not old and free_name(spec.data, id, id .. "_" .. input) or nil
                if old then
                    spec.data[old].args = claims.copy(default.args)
                elseif name then
                    local entry = { kind = "function", ref = default.point }
                    if next(default.args) ~= nil then
                        entry.args = claims.copy(default.args)
                    end
                    spec.data[name] = entry
                end
            end
        end
        for _, action in ipairs(sorted_keys(d.default_actions)) do
            local ref = d.default_actions[action]
            local set_by_tile = is_table(tile.actions) and tile.actions[action] ~= nil
            if not set_by_tile and action_with(spec.actions, ref) == nil then
                local name = free_name(spec.actions, action, id .. "_" .. action)
                if name then
                    spec.actions[name] = { kind = "function", ref = ref }
                end
            end
        end
    end

    -- With an unknown tile type the publish check names that tile, so the layout waits for it.
    if spec.rows ~= nil and spec.layout == nil and all_known then
        local sizes = {}
        local controls = {}
        for _, id in ipairs(spec.header and spec.header.controls or {}) do
            controls[id] = true
        end
        for id, d in pairs(descriptors) do
            if not controls[id] then
                sizes[id] = { size = claims.size_for(d, spec.tiles[id].options, spec.tiles[id].fields,
                    d.tile == "text" and claims.sample(spec.tiles[id], spec.data, "text")) }
            end
        end
        local frame = board.frame(spec)
        local built, errors = layout_lib.build(spec.rows, sizes, { frame_x = frame.x, frame_y = frame.y })
        if not built then
            local first = errors[1]
            local extra = #errors > 1 and (" (and " .. (#errors - 1) .. " more)") or ""
            return fail("invalid_spec", "rows: " .. tostring(first.message) .. extra)
        end
        spec.layout = built
    end
    return true
end

-- ── publish checks of one tile ─────────────────────────────────────────

-- The deepest nesting of tables in a value (a scalar is 0).
local function depth_of(value, depth)
    if type(value) ~= "table" or depth > M.MAX_OPTIONS_DEPTH then
        return depth
    end
    local deepest = depth + 1
    for _, v in pairs(value) do
        local d = depth_of(v, depth + 1)
        if d > deepest then
            deepest = d
        end
    end
    return deepest
end

function M.check_options(where, descriptor, options)
    if depth_of(options, 0) > M.MAX_OPTIONS_DEPTH then
        return fail("invalid_spec", where .. ": options are nested deeper than " .. M.MAX_OPTIONS_DEPTH .. " levels")
    end
    local ok, why, verr = shape.validates(descriptor.options_schema, options)
    if not ok then
        local text = verr ~= nil and tostring(verr) or tostring(why)
        return fail("invalid_spec", where .. ": options are not valid for the tile type: " .. text)
    end
    return true
end

local function claim_problem(scan, tile_type)
    local list = claims.diagnostics_for(scan, tile_type)
    if #list == 0 then
        return ""
    end
    local d = list[1]
    return "; its claim is not valid: component " .. tostring(d.entry) .. ", field " .. tostring(d.field) .. ": " .. tostring(d.reason)
end

-- The declared surface types, read once for one validation: `context` (optional) is a table that the
-- caller keeps for the whole spec. Returns the list, or nil plus true when the registry cannot be read.
local function declared_surfaces(context)
    if context ~= nil and context.surfaces ~= nil then
        return context.surfaces, context.surfaces_failed
    end
    local list, err = surfaces.declared()
    local failed = err ~= nil
    if context ~= nil then
        context.surfaces, context.surfaces_failed = list, failed
    end
    return list, failed
end

-- `context` (optional) is shared by the calls of one spec validation, so that the declared surface types
-- are read once for the page.
function M.validate_tile(id, tile, spec, point_decls, action_decls, context)
    local where = "tile '" .. tostring(id) .. "'"
    if not is_name(id) then
        return fail("invalid_spec", "bad tile id")
    end
    if not is_table(tile) or type(tile.type) ~= "string" then
        return fail("invalid_spec", where .. " needs a type")
    end
    if tile.emphasis ~= nil and tile.emphasis ~= "hero" and tile.emphasis ~= "default" and tile.emphasis ~= "quiet" then
        return fail("invalid_spec", where .. ": emphasis must be hero, default or quiet")
    end
    -- name: a readable name for CSS (the tile id with each _ written as - when it is absent).
    if tile.name ~= nil and not util.is_readable_name(tile.name) then
        return fail("invalid_spec", where .. ": name must match " .. util.NAME_RULE .. " (lower case letters, digits and -, starting with a letter, at most 41 characters)")
    end
    -- surface: the name of a declared surface type, independent of emphasis. A header control may
    -- carry it; it has no effect there.
    if tile.surface ~= nil then
        local list, failed = declared_surfaces(context)
        if failed then
            return fail("internal", where .. ": the declared surface types could not be read, so surface cannot be checked; try again")
        end
        local declared = {}
        local found = false
        for _, item in ipairs(list) do
            declared[#declared + 1] = item.name
            if item.name == tile.surface then
                found = true
            end
        end
        if type(tile.surface) ~= "string" or not found then
            return fail("invalid_spec", where .. ": surface must be the name of a declared surface type (" .. table.concat(declared, ", ") .. ")")
        end
    end
    local scan = claims.scan()
    local claim = claims.find(scan, tile.type)
    if not claim then
        return fail("unknown_tile", where .. " has an unknown type '" .. tile.type .. "'" .. claim_problem(scan, tile.type))
    end
    local desc = wrap(claim)
    local d = claim.descriptor
    local inputs = d.inputs

    -- data: input name -> page-local point name; the claim's defaults fill the rest.
    if tile.data ~= nil then
        if not is_table(tile.data) then
            return fail("invalid_spec", where .. ": data must be an object")
        end
        for input in pairs(tile.data) do
            if not is_name(input) then
                return fail("invalid_spec", where .. ": data keys must be input names")
            end
        end
    end
    for input, default in pairs(d.default_data) do
        if (not is_table(tile.data) or tile.data[input] == nil) and point_with(spec.data, default.point, default.args) == nil then
            return fail("undeclared_point", where .. ": the page does not declare the default point of input '" .. input .. "'")
        end
    end
    local data = M.tile_data(spec, tile, d)
    for input, point in pairs(data) do
        if type(point) ~= "string" or spec.data[point] == nil then
            return fail("undeclared_point", where .. ": input '" .. tostring(input) .. "' names a point the page does not declare")
        end
        local input_def = inputs[input]
        if not is_table(input_def) then
            return fail("invalid_spec", where .. ": the tile type has no input '" .. tostring(input) .. "'")
        end
        if claims.shape_list(input_def)[1] == "none" then
            return fail("invalid_spec", where .. ": input '" .. input .. "' takes no data")
        end
    end
    for _, input in ipairs(sorted_keys(inputs)) do
        local def = inputs[input]
        if claims.needs_data(def) and data[input] == nil then
            return fail("undeclared_point", where .. ": input '" .. input .. "' needs a data point")
        end
    end
    for _, input in ipairs(sorted_keys(data)) do
        local point = data[input]
        local out = described_output(spec.data[point], point_decls[point])
        if not shape_ok(inputs[input], out and out.shape or nil) then
            return fail("format_mismatch", where .. ": input '" .. input .. "' does not accept the shape of point '" .. point .. "'")
        end
    end

    -- actions: tile action name -> page-local action name.
    if tile.actions ~= nil then
        if not is_table(tile.actions) then
            return fail("invalid_spec", where .. ": actions must be an object")
        end
        for name in pairs(tile.actions) do
            if not is_name(name) then
                return fail("invalid_spec", where .. ": action keys must be action names")
            end
            if d.actions[name] == nil then
                return fail("invalid_spec", where .. ": the tile type has no action '" .. tostring(name) .. "'")
            end
        end
    end
    for name, ref in pairs(d.default_actions) do
        if (not is_table(tile.actions) or tile.actions[name] == nil) and action_with(spec.actions, ref) == nil then
            return fail("undeclared_action", where .. ": the page does not declare the default action '" .. name .. "'")
        end
    end
    local actions = M.tile_actions(spec, tile, d)
    for name, action in pairs(actions) do
        if type(action) ~= "string" or spec.actions[action] == nil then
            return fail("undeclared_action", where .. ": action '" .. tostring(name) .. "' names an action the page does not declare")
        end
    end

    -- param: a control tile writes one page parameter.
    if tile.param ~= nil then
        local p = type(tile.param) == "string" and spec.params[tile.param] or nil
        if not p then
            return fail("invalid_spec", where .. ": param names an undeclared parameter")
        end
        if p.options ~= nil then
            if not is_table(p.options) or type(p.options.data) ~= "string" or spec.data[p.options.data] == nil then
                return fail("undeclared_point", where .. ": the options point of parameter '" .. tile.param .. "' is not declared")
            end
            local out = described_output(spec.data[p.options.data], point_decls[p.options.data])
            if not is_table(out) or out.shape ~= "options" then
                return fail("format_mismatch", where .. ": the options point of parameter '" .. tile.param .. "' must have the shape options")
            end
        end
    end

    -- params the tile reads directly
    if tile.params ~= nil then
        if not is_array(tile.params) then
            return fail("invalid_spec", where .. ": params must be a list")
        end
        for _, name in ipairs(tile.params) do
            if type(name) ~= "string" or spec.params[name] == nil then
                return fail("invalid_spec", where .. ": params names an undeclared parameter")
            end
        end
    end

    -- The narrow columns of a table are some of its columns.
    local narrow = d.tile == "table" and is_table(tile.options) and tile.options.narrow_columns
    local shown = is_table(tile.fields) and tile.fields.columns or nil
    if is_table(narrow) and shown ~= nil then
        local known = {}
        for _, name in ipairs(is_table(shown) and shown or { shown }) do known[name] = true end
        for _, name in ipairs(narrow) do
            if not known[name] then
                return fail("invalid_spec", where .. ": options.narrow_columns names '" .. tostring(name) .. "', which is not in fields.columns")
            end
        end
    end

    -- The live claim of a KPI follows the change against the previous value, and fills its three placeholders only.
    local live_claim = d.tile == "kpi" and is_table(tile.options) and tile.options.claim
    if is_table(live_claim) then
        if not is_table(tile.fields) or tile.fields.previous == nil then
            return fail("invalid_spec", where .. ": options.claim needs fields.previous, because its text follows the change")
        end
        for _, key in ipairs(sorted_keys(live_claim)) do
            for name in tostring(live_claim[key]):gmatch("{([^{}]*)}") do
                if name ~= "delta" and name ~= "value" and name ~= "previous" then
                    return fail("invalid_spec", where .. ": options.claim." .. key .. " has an unknown placeholder {" .. name
                        .. "}; use {delta}, {value} or {previous}")
                end
            end
        end
    end

    -- fields: slot name -> data field name, or a list of them
    if tile.fields ~= nil then
        if not is_table(tile.fields) then
            return fail("invalid_spec", where .. ": fields must be an object")
        end
        local has_slots = next(d.fields) ~= nil
        for key, value in pairs(tile.fields) do
            if has_slots and d.fields[key] == nil then
                return fail("invalid_spec", where .. ": the tile type has no field '" .. tostring(key) .. "'")
            end
            local ok = type(value) == "string"
            if is_table(value) then
                ok = is_array(value) and #value > 0
                for _, v in ipairs(value) do
                    ok = ok and type(v) == "string"
                end
            end
            if not ok then
                return fail("invalid_spec", where .. ": field '" .. tostring(key) .. "' must map to a field name or a list of them")
            end
        end
    end

    -- options and the state display preference
    if tile.options ~= nil and not is_table(tile.options) then
        return fail("invalid_spec", where .. ": options must be an object")
    end
    local ook, oerr = M.check_options(where, d, tile.options or {})
    if not ook then
        return nil, oerr
    end
    if tile.type == "artifact" then
        local aok, aerr = check_artifact.options(where, tile, spec)
        if not aok then
            return nil, aerr
        end
    end
    if tile.state_display ~= nil then
        if not is_table(tile.state_display) then
            return fail("invalid_spec", where .. ": state_display must be an object")
        end
        for key, value in pairs(tile.state_display) do
            if not STATE_KEYS[key] then
                return fail("invalid_spec", where .. ": state_display has an unknown state '" .. tostring(key) .. "' (use refreshing, computing or error)")
            end
            if value ~= "keep" and value ~= "replace" then
                return fail("invalid_spec", where .. ": state_display '" .. key .. "' must be keep or replace")
            end
        end
    end

    -- live: the page can turn the stream of this tile off (real-time contract section 8)
    if tile.live ~= nil then
        if not is_table(tile.live) then
            return fail("invalid_spec", where .. ": live must be an object")
        end
        for key, value in pairs(tile.live) do
            if key ~= "stream" then
                return fail("invalid_spec", where .. ": live has an unknown key '" .. tostring(key) .. "' (use stream)")
            end
            if type(value) ~= "boolean" then
                return fail("invalid_spec", where .. ": live.stream must be true or false")
            end
        end
    end

    -- on: event name -> { set = { param = value | { $event = "x" } } }
    if tile.on ~= nil then
        if not is_table(tile.on) then
            return fail("invalid_spec", where .. ": on must be an object")
        end
        for event, handler in pairs(tile.on) do
            if d.events[event] == nil then
                return fail("invalid_spec", where .. ": the tile type has no event '" .. tostring(event) .. "'")
            end
            if not is_table(handler) or not is_table(handler.set) then
                return fail("invalid_spec", where .. ": handler of '" .. event .. "' needs a 'set' object")
            end
            for pname in pairs(handler.set) do
                if spec.params[pname] == nil then
                    return fail("invalid_spec", where .. ": handler of '" .. event .. "' sets an undeclared parameter")
                end
            end
        end
    end

    -- the shape, slot, schema and action checks (pass, fail or unavailable)
    local checks = run_checks(id, tile, spec, d, data, actions, point_decls, action_decls)
    for _, item in ipairs(checks) do
        if item.outcome == "fail" then
            return fail(item.code or "invalid_spec", item.reason)
        end
    end

    return { descriptor = desc, data = data, actions = actions, checks = checks }
end

-- Chart tones that change nothing. Tones use x values for pie, doughnut and polar area charts and for bars of one
-- measure, and series field values for the other Cartesian charts. A ring uses its x value or its value_label if it has no
-- category. A Cartesian chart without a series field and without such bars has no matching tone keys. Returns one
-- warning { code = "tones_unused", tile, message } for each such tile, in tile id order.
local ROUND_KINDS = { pie = true, doughnut = true, polarArea = true, ring = true }
local BAR_KINDS = { bar = true, stacked_bar = true }

function M.unused_tones(spec)
    local out = {}
    local tiles = type(spec) == "table" and type(spec.tiles) == "table" and spec.tiles or {}
    for _, id in ipairs(sorted_keys(tiles)) do
        local tile = tiles[id]
        local options = type(tile) == "table" and type(tile.options) == "table" and tile.options or nil
        local tones = options and options.tones
        if (tile.type == "chart" or tile.type == "chart.echarts") and type(tones) == "table" and next(tones) ~= nil
            and not ROUND_KINDS[options.kind or "bar"] then
            local fields = type(tile.fields) == "table" and tile.fields or {}
            local measures = type(fields.y) == "table" and fields.y or { fields.y }
            local has_series = fields.series ~= nil and fields.series ~= ""
            local tone_by_bar = not has_series and #measures == 1 and BAR_KINDS[options.kind or "bar"] == true
            if not has_series and not tone_by_bar then
                out[#out + 1] = {
                    code = "tones_unused", tile = id,
                    message = "Tile '" .. tostring(id) .. "' has tones, but this chart has no series field, so the tones"
                        .. " change nothing. A tones key is a value of the series field, not a measure. Remove tones."
                        .. " To recolour the chart, set --dash-chart-accent on the tile in page CSS with a theme token"
                        .. " (DesignGuide colour-surfaces rule 12).",
                }
            else
                for _, key in ipairs(sorted_keys(tones)) do
                    local is_measure = false
                    for _, measure in ipairs(measures) do
                        if key == measure then
                            is_measure = true
                            break
                        end
                    end
                    if is_measure then
                        out[#out + 1] = {
                            code = "tones_unused", tile = id,
                            message = "Tile '" .. tostring(id) .. "' has a tones key '" .. key .. "' that names a measure."
                                .. " A tones key is a value of the " .. (tone_by_bar and "field x" or "series field")
                                .. ", not a measure, so it changes nothing. Remove it."
                                .. " To recolour the chart, set --dash-chart-accent on the tile in page CSS with a theme token"
                                .. " (DesignGuide colour-surfaces rule 12).",
                        }
                        break
                    end
                end
            end
        end
    end
    return out
end

-- The names of the tiles of one page must differ. A tile without a name counts as its id with each _
-- written as -. Returns true, or nil plus { code, message } that names both tiles. The tile names
-- themselves are checked by validate_tile.
function M.check_names(spec)
    if not is_table(spec) or not is_table(spec.tiles) then
        return true
    end
    local owner = {}
    for _, id in ipairs(sorted_keys(spec.tiles)) do
        local tile = spec.tiles[id]
        if is_table(tile) then
            local name = util.effective_name(tile.name, id)
            local other = owner[name]
            if other ~= nil then
                local function how(tile_id)
                    if is_table(spec.tiles[tile_id]) and spec.tiles[tile_id].name ~= nil then
                        return "name '" .. name .. "'"
                    end
                    return "the default name '" .. name .. "' of its id"
                end
                return fail("invalid_spec", "tiles '" .. other .. "' and '" .. id .. "' have the same name '" .. name .. "' ("
                    .. "tile '" .. other .. "' has " .. how(other) .. ", tile '" .. id .. "' has " .. how(id)
                    .. "); give one of them another name")
            end
            owner[name] = id
        end
    end
    return true
end

-- ── the check after a read ─────────────────────────────────────────────

-- Checks the data a point returned against the tiles of the page that read it (tile contract
-- section 4.3). Returns true, or nil plus { tile, slot, input, field, reason } for the first
-- tile that cannot take the data. `versions` (optional) is the page's stored tile versions;
-- without it they are read from the database when a tile reads the point.
function M.check_read(spec, point_name, data, versions, no_rows)
    if not is_table(spec) or not is_table(spec.tiles) then
        return true
    end
    local scan = claims.scan()
    local loaded = versions
    if loaded == nil then
        loaded = M.stored_versions(spec.id) or {}
    end
    for _, id in ipairs(sorted_keys(spec.tiles)) do
        local tile = spec.tiles[id]
        if is_table(tile) and type(tile.type) == "string" then
            -- The claim that the page was published with decides which inputs the tile has and which
            -- default points it reads; a newer major with other defaults changes nothing here. A major
            -- that is not installed shows an incompatibility error in the tile and blocks no data.
            local resolved = M.resolve(scan, tile, loaded, id)
            if resolved then
                local map = M.tile_data(spec, tile, resolved.descriptor)
                for _, input in ipairs(sorted_keys(map)) do
                    if map[input] == point_name then
                        local ok, err = claims.check_input_data(resolved.descriptor, input, data, tile.fields, tile.options, no_rows)
                        if not ok then
                            return nil, { tile = id, slot = err.slot, input = input, field = err.field, reason = err.reason }
                        end
                        -- The record of the artifact tile's input gives its artifact_id or props: the rules of
                        -- interfaces.md f.2 and f.2a apply to it, with the options of this tile.
                        if tile.type == "artifact" and input == "main" then
                            local rok, rerr = check_artifact.record(data, tile.options)
                            if not rok then
                                return nil, { tile = id, input = input, field = rerr.field, reason = rerr.message, code = rerr.code }
                            end
                        end
                    end
                end
            end
        end
    end
    return true
end

return M
