-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Binding of request arguments to the arguments a page declares (contracts section 4).
-- Shared by the read endpoint, the live service and the action endpoint.
--
--   args.classify(page_args)                     constants and whole markers (actions)
--   args.resolve(page_args, decls, request)      the arguments of one request (reads, versions, subscriptions)
--   args.markers(page_args)                      the inner markers of the argument `query`
--   args.check_places(page_args, places)         true when each inner marker stands in a declared place
--   args.valid_places(list)                      the list of places of a source entry, or nil
--   args.value_of(params, decl, name)            the value of one parameter after defaults, and whether it is empty
--   args.arg_to_stored(name, value)              one argument of the agent tools as the page stores it, and its filter names
--   args.args_to_agent(page_args)                the stored arguments of a point as the agent tools write them
--   args.filter_in(agent_args)                   the first argument that holds a filter form, and whether it is inside `query`
local json = require("json")

local M = {}

-- Deepest table nesting of the stored arguments of a point with an inner marker. The argument object is
-- the first table. It is the limit of action_log.within_depth, which the read applies to the result.
local MAX_DEPTH = 8

local function within_depth(value, depth)
    if type(value) ~= "table" then
        return true
    end
    if depth > MAX_DEPTH then
        return false
    end
    for _, v in pairs(value) do
        if not within_depth(v, depth + 1) then
            return false
        end
    end
    return true
end

-- True when a value holds a { "$param": name } reference to the given depth (8 for the old forms). The
-- argument `query` is searched deeper, so that a marker below the depth limit is found and refused.
local function holds_param(value, depth, limit)
    if type(value) ~= "table" or depth > (limit or 8) then
        return false
    end
    if value["$param"] ~= nil then
        return true
    end
    for _, v in pairs(value) do
        if holds_param(v, depth + 1, limit) then
            return true
        end
    end
    return false
end

local DEEP = 64

-- True for exactly { "$param": name }.
local function is_whole_param(value)
    if type(value) ~= "table" or type(value["$param"]) ~= "string" then
        return false
    end
    for k in pairs(value) do
        if k ~= "$param" then
            return false
        end
    end
    return true
end

-- Splits the page's declared args into constants (key -> value) and bound keys
-- (keys the page binds to a $param, which the request supplies). Publication
-- allows only these two forms. A stored page that still holds a $param inside
-- something else fails closed: the result is nil, nil, "mixed".
function M.classify(page_args)
    local constants, bound = {}, {}
    for key, value in pairs(page_args or {}) do
        if is_whole_param(value) then
            bound[key] = true
        elseif holds_param(value, 1) then
            return nil, nil, "mixed"
        else
            constants[key] = value
        end
    end
    return constants, bound
end

-- ── inner markers ────────────────────────────────────────────────────

-- The items of a list, in order, or nil for a table that is not a list. The keys are compared by value,
-- because a whole number can arrive as a float (mapper_call.lua does the same).
local function list_items(t)
    local keys = {}
    for k in pairs(t) do
        if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
            return nil
        end
        keys[#keys + 1] = k
    end
    if #keys == 0 then
        return nil
    end
    table.sort(keys)
    local items = {}
    for i, k in ipairs(keys) do
        items[i] = t[k]
    end
    return items, keys
end

-- The form of an inner marker: { "$param": name } and, optionally, when_empty: "no_rows".
local function marker_form(value)
    if type(value["$param"]) ~= "string" then
        return nil
    end
    for k, v in pairs(value) do
        if k ~= "$param" and not (k == "when_empty" and v == "no_rows") then
            return nil
        end
    end
    return { name = value["$param"], when_empty = value.when_empty }
end

-- A name of a place. Each key on the way to a marker has this form, so a key such as "filters[].value"
-- cannot imitate the path of a declared place.
local NAME_PATTERN = "^[a-z][a-z0-9_]*$"

-- Walks the value of the argument `query`. Each marker must be a member of an object that is an item of a
-- list. Appends { path, name, when_empty } to `found`. Returns true, or nil for a marker in any other form.
local function find_markers(object, path, is_item, found)
    for key, value in pairs(object) do
        if type(key) ~= "string" then
            return nil
        end
        if type(value) == "table" then
            if value["$param"] ~= nil then
                local form = marker_form(value)
                if not is_item or not form or not key:match(NAME_PATTERN) then
                    return nil
                end
                form.path = path .. "." .. key
                found[#found + 1] = form
            elseif holds_param(value, 1, DEEP) then
                if not key:match(NAME_PATTERN) then
                    return nil
                end
                local items, keys = list_items(value)
                if items then
                    -- A null item would be lost when the list is made again, and the fixed part must not change.
                    if keys[#keys] ~= #keys then
                        return nil
                    end
                    for _, item in ipairs(items) do
                        -- A marker as an item of the list has no member to lose, so it is not allowed. An item
                        -- without a marker is fixed, and it can have any form.
                        if type(item) == "table" and holds_param(item, 1, DEEP) and (item["$param"] ~= nil
                            or not find_markers(item, path .. "." .. key .. "[]", true, found)) then
                            return nil
                        end
                    end
                elseif not find_markers(value, path .. "." .. key, false, found) then
                    return nil
                end
            end
        end
    end
    return true
end

-- The inner markers of the stored arguments, in order of their paths, or nil plus "mixed" when a marker
-- stands in a form that is not allowed (a marker outside the argument `query`, inside something that
-- is not a list item, in a list with a null item, with another member, or deeper than the depth limit). A whole marker is no inner
-- marker. The result is an empty list for a page with none.
function M.markers(page_args)
    local found = {}
    for key, value in pairs(page_args or {}) do
        if type(value) == "table" and not is_whole_param(value) and holds_param(value, 1, key == "query" and DEEP or nil) then
            if key ~= "query" or value["$param"] ~= nil or list_items(value) then
                return nil, "mixed"
            end
            if not within_depth(page_args, 1) or not find_markers(value, "query", false, found) then
                return nil, "mixed"
            end
        end
    end
    table.sort(found, function(a, b)
        return a.path < b.path
    end)
    return found
end

-- True when each inner marker stands in a place that the source entry declares (places: a list of texts).
-- Otherwise nil plus the path of the first marker that does not, or nil, nil, "mixed" for a broken form.
function M.check_places(page_args, places)
    local found, problem = M.markers(page_args)
    if not found then
        return nil, nil, problem
    end
    local declared = {}
    for _, place in ipairs(type(places) == "table" and places or {}) do
        declared[place] = true
    end
    for _, marker in ipairs(found) do
        if not declared[marker.path] then
            return nil, marker.path
        end
    end
    return true
end

-- The form of a place (source contract section 2): names of [a-z][a-z0-9_]*, joined with ".". The first name
-- is `query`. A name can end in [], which means "each item of this list". The name before the last one ends
-- in [], and the last one does not, so the object around a marker is always an item of a list. A place that
-- no page can use, because it needs more than MAX_DEPTH tables, is not valid.
local function valid_place(text)
    if type(text) ~= "string" or #text > 200 then
        return false
    end
    local names = {}
    for name in (text .. "."):gmatch("([^.]*)%.") do
        names[#names + 1] = name
    end
    if #names < 2 or names[1] ~= "query" then
        return false
    end
    -- The tables on the way to a marker: the argument object, the marker, and for each name before the last
    -- one its value and, for a list, its item.
    local tables = 2
    for i, name in ipairs(names) do
        local base, list = name:match("^([a-z][a-z0-9_]*)(%[%])$")
        if not base then
            base = name:match("^([a-z][a-z0-9_]*)$")
            list = nil
        end
        if not base then
            return false
        end
        if i == #names - 1 and not list then
            return false
        end
        if i == #names and list then
            return false
        end
        if i < #names then
            tables = tables + (list and 2 or 1)
        end
    end
    return tables <= MAX_DEPTH
end

-- The list of places of a source entry: 1 to 16 texts of the form above. One wrong text gives no places (nil).
function M.valid_places(list)
    if type(list) ~= "table" then
        return nil
    end
    local items, keys = list_items(list)
    if not items or #items > 16 or keys[#keys] ~= #keys then
        return nil
    end
    for _, place in ipairs(items) do
        if not valid_place(place) then
            return nil
        end
    end
    return items
end

-- ── the form of the agent tools ──────────────────────────────────────

-- The agent writes a page parameter as { "filter": "<name>" }. Inside the argument `query`, at any depth, an
-- object with exactly the member `filter` (a text), or exactly `filter` and when_empty: "no_rows", is an inner
-- marker. Every other object is a fixed value. The two directions are here, so that the build, the change and
-- the read tools agree. A table that is empty is returned as it is, because only the codec knows whether a
-- decoded empty table was a list or an object, and a new table would lose it.

local function filter_form(value)
    if type(value.filter) ~= "string" then
        return nil
    end
    for k, v in pairs(value) do
        if k ~= "filter" and not (k == "when_empty" and v == "no_rows") then
            return nil
        end
    end
    return { name = value.filter, when_empty = value.when_empty }
end

-- The stored form of a value inside `query`. The names of the filters that it holds go into `names`.
local function inner_to_stored(value, names, depth)
    if type(value) ~= "table" or next(value) == nil or depth > DEEP then
        return value
    end
    local form = filter_form(value)
    if form then
        names[#names + 1] = form.name
        return { ["$param"] = form.name, when_empty = form.when_empty }
    end
    local out = {}
    for k, v in pairs(value) do
        out[k] = inner_to_stored(v, names, depth + 1)
    end
    return out
end

local function inner_to_agent(value, depth)
    if type(value) ~= "table" or next(value) == nil or depth > DEEP then
        return value
    end
    local form = marker_form(value)
    if form then
        return { filter = form.name, when_empty = form.when_empty }
    end
    local out = {}
    for k, v in pairs(value) do
        out[k] = inner_to_agent(v, depth + 1)
    end
    return out
end

-- One argument of a point as the page stores it. An object with a member `filter` is a whole marker. The
-- argument `query` can have a member `filter` of its own, so there only the two exact forms count, at the
-- root and at any depth. Returns the stored value, which is the given value itself when nothing changed, and
-- the list of filter names that it uses.
function M.arg_to_stored(name, value)
    if type(value) ~= "table" then
        return value, {}
    end
    if name ~= "query" then
        if value.filter ~= nil then
            return { ["$param"] = value.filter }, { value.filter }
        end
        return value, {}
    end
    local names = {}
    local stored = inner_to_stored(value, names, 1)
    return stored, names
end

-- The stored arguments of a point as the agent tools write them: a whole marker and an inner marker become
-- the filter form. Another value stays as it is.
function M.args_to_agent(page_args)
    local out = table.create(0, 1)
    for key, value in pairs(page_args or {}) do
        if type(value) == "table" and value["$param"] then
            out[key] = { filter = value["$param"] }
        elseif key == "query" and type(value) == "table" then
            out[key] = inner_to_agent(value, 1)
        else
            out[key] = value
        end
    end
    return out
end

-- The first argument (by name) of the agent form that holds a filter in one of the two exact forms. Returns
-- its name and true when the filter is inside `query`, or nil.
function M.filter_in(agent_args)
    local names = {}
    for name in pairs(type(agent_args) == "table" and agent_args or {}) do
        names[#names + 1] = name
    end
    table.sort(names, function(a, b)
        return tostring(a) < tostring(b)
    end)
    for _, name in ipairs(names) do
        local value = agent_args[name]
        if type(value) == "table" then
            if filter_form(value) then
                return name, false
            end
            local used = {}
            if name == "query" then
                inner_to_stored(value, used, 1)
            end
            if #used > 0 then
                return name, true
            end
        end
    end
    return nil
end

-- ── resolve ──────────────────────────────────────────────────────────

-- A copy through the codec keeps the type of an empty object and of an empty list. A plain copy would
-- write each empty table as a list (the same way as agent/read_page.lua copies stored settings).
local function copy(value)
    local text = json.encode(value)
    local out = text and json.decode(text)
    if out == nil then
        return nil
    end
    return out
end

-- The value of a parameter and whether it is empty. A name in the request has its own value, also an
-- empty one. A missing name gets the default of the page parameter, and a default that is itself empty
-- counts as no default. Returns the value (nil when there is none), and true when it is empty.
local function value_of(params, decl, name)
    if params.empty[name] then
        return params.values[name], true
    end
    if params.values[name] ~= nil then
        return params.values[name], false
    end
    local default
    if type(decl) == "table" then
        default = decl.default
    end
    if default ~= nil and default ~= "" then
        return default, false
    end
    return nil, true
end

M.value_of = value_of

-- The most bytes that the values of one request may have in all places together. One value can stand in many
-- places, so a small request could otherwise make a very large query, and a very large key of a subscription.
M.MAX_FILLED_BYTES = 65536

-- Counts a value that goes into the arguments. Returns false when all values together are too large.
local function counted(state, value)
    state.bytes = (state.bytes or 0) + (type(value) == "string" and #value or 8)
    if state.bytes > M.MAX_FILLED_BYTES then
        state.too_large = true
        return false
    end
    return true
end

-- Puts the values into a list item and the items below it. Returns true when the item stays.
-- state.no_rows is set by an empty value of a marker with when_empty, and state.too_large by too many bytes.
local function fill(object, decls, params, state)
    local keep = true
    for key, value in pairs(object) do
        if type(value) == "table" then
            if value["$param"] ~= nil then
                local form = marker_form(value)
                local decl = form and decls[form.name]
                if not decl then
                    state.broken = true
                    return false
                end
                local v, empty = value_of(params, decl, form.name)
                if empty or v == nil then
                    if form.when_empty == "no_rows" then
                        state.no_rows = true
                    end
                    keep = false
                elseif counted(state, v) then
                    object[key] = v
                else
                    return false
                end
            else
                -- A value without a marker stays as it is, also a list with an empty slot.
                local marked = holds_param(value, 1, DEEP)
                local items, keys
                if marked then
                    items, keys = list_items(value)
                end
                if items then
                    local kept = {}
                    for _, item in ipairs(items) do
                        if type(item) ~= "table" or fill(item, decls, params, state) then
                            kept[#kept + 1] = item
                        end
                        if state.broken or state.too_large then
                            return false
                        end
                    end
                    -- The same table is filled again, so an empty list stays a list.
                    for _, k in ipairs(keys) do
                        value[k] = nil
                    end
                    for i, item in ipairs(kept) do
                        value[i] = item
                    end
                elseif marked then
                    if not fill(value, decls, params, state) then
                        -- An object that is not a list item cannot lose a member.
                        state.broken = not state.too_large
                        return false
                    end
                end
            end
        end
    end
    return keep
end

-- Requests of the old form: `args` and no `params`, no inner marker. The page's constants always win. The
-- request may supply only the keys that the page binds to a $param, and a constant key in the request is
-- replaced by the page's value, because the board sends the resolved args of the whole data-sources entry.
local function merge_old(constants, bound, requested)
    local merged = {}
    for key, value in pairs(requested) do
        if bound[key] then
            merged[key] = value
        elseif constants[key] == nil then
            return nil, key
        end
    end
    for key, value in pairs(constants) do
        merged[key] = value
    end
    return merged
end

local function first_key(t)
    local first
    for k in pairs(t) do
        if first == nil or tostring(k) < tostring(first) then
            first = k
        end
    end
    return first
end

-- The arguments of one request.
--   page_args  the stored arguments of the point
--   decls      the parameters of the page (spec.params)
--   request    { args = <decoded args or nil>, params = <result of params.parse or nil> }
-- Returns { args, no_rows, inner }, or nil plus a code and a field:
--   page_broken   the stored arguments hold a marker that cannot be bound safely
--   invalid_args  the request is not valid; the field names the key or the parameter, or is "params" when
--                 the values are too large for the places that they go into
-- `inner` is the list of inner markers ({ path, name, when_empty }), or nil for a page with none.
-- With no_rows = true there are no args: an empty value of a marker with when_empty: "no_rows".
function M.resolve(page_args, decls, request)
    page_args = page_args or {}
    if type(page_args) ~= "table" then
        return nil, "page_broken"
    end
    decls = type(decls) == "table" and decls or {}
    request = request or {}
    local requested = request.args or {}
    local params = request.params
    local has_params = type(params) == "table" and params.present ~= false

    local constants, bound, problem = M.classify(page_args)
    -- classify looks 8 tables deep. A marker in `query` below that is found here and refused.
    local query = page_args.query
    if constants and type(query) == "table" and not is_whole_param(query) and holds_param(query, 1, DEEP) then
        constants, bound, problem = nil, nil, "mixed"
    end
    local markers
    if not constants then
        -- The only form that classify refuses and that is allowed: inner markers in the argument `query`.
        local found, merr = M.markers(page_args)
        if not found then
            return nil, "page_broken", merr
        end
        markers = found
        constants, bound = {}, {}
        for key, value in pairs(page_args) do
            if is_whole_param(value) then
                bound[key] = true
            elseif key ~= "query" then
                constants[key] = value
            end
        end
        if #markers == 0 then
            return nil, "page_broken", problem
        end
    end

    -- Old form: no inner marker and no params. The result is the one of 0.0.11.
    if not markers and not has_params then
        local merged, bad = merge_old(constants, bound, requested)
        if not merged then
            return nil, "invalid_args", bad
        end
        return { args = merged, no_rows = false }
    end

    -- New forms. `params` and a key in `args` never go together, and an inner marker takes no `args` key:
    -- the board could change a field, an operator or a filter only there.
    local extra = first_key(requested)
    if extra ~= nil then
        return nil, "invalid_args", tostring(extra)
    end
    params = has_params and params or { values = {}, empty = {} }
    for name in pairs(params.values) do
        if decls[name] == nil then
            return nil, "invalid_args", "params." .. tostring(name)
        end
    end
    for name in pairs(params.empty) do
        if decls[name] == nil then
            return nil, "invalid_args", "params." .. tostring(name)
        end
    end

    local merged = {}
    for key, value in pairs(constants) do
        merged[key] = value
    end
    local state = {}
    -- A whole marker: null and a missing name without a default leave the argument out, an empty text is passed on.
    for key in pairs(bound) do
        local name = page_args[key]["$param"]
        if decls[name] == nil then
            return nil, "page_broken", key
        end
        local v = value_of(params, decls[name], name)
        if v ~= nil then
            if not counted(state, v) then
                return nil, "invalid_args", "params"
            end
            merged[key] = v
        end
    end

    if markers then
        local query = copy(page_args.query)
        if query == nil then
            return nil, "page_broken", "query"
        end
        fill(query, decls, params, state)
        if state.too_large then
            return nil, "invalid_args", "params"
        end
        if state.broken then
            return nil, "page_broken", "query"
        end
        if state.no_rows then
            return { no_rows = true, inner = markers }
        end
        merged.query = query
    end
    return { args = merged, no_rows = false, inner = markers }
end

return M
