-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The `params` of a request: the values that a viewer chose for the parameters of a page
-- (data point contract section 4.1). One parser for reads, subscriptions and actions.
--
-- The runtime decodes JSON null as an absent key, so decoded data alone cannot tell
-- {"owner":null} from {} or from {"unknown":null}. The parser therefore reads the raw text:
--   1. publish_keys.canonical refuses text that is not JSON, and an object with a member name twice.
--   2. json.validate_string checks the raw text against a schema made from the page parameters: an
--      object, no other names, and for each name its type, null, or an empty text.
--   3. For each declared name that is absent after decoding, a schema with `required` tells
--      "present and null" from "missing".
--
--   params.parse(raw, decls)         the text of the params object
--   params.parse_member(body, decls) the text of a JSON body in which `params` is one member
--
-- decls: the parameters of the page (spec.params). Both functions return a table, or nil plus
-- { code = "invalid_args", field = "params" | "params.<name>", message }:
--   present  false when the request has no params at all (raw is nil or "", or the member is missing)
--   values   name -> value, for each name that is present and not null (an empty text stays in it)
--   empty    name -> true, for each name that is present and null or an empty text
--   text     the text as it came, from params.parse only. The subscription address of an answer repeats it
--            unchanged, because a tile compares this address with its own, character by character
-- A name that is missing is in neither table: the caller applies the default of the page parameter.
local json = require("json")
local publish_keys = require("publish_keys")
local shape = require("shape")

local M = {}

-- The most bytes of the params text.
M.MAX_BYTES = 8192

local function refuse(field, message)
    return nil, { code = "invalid_args", field = field, message = message }
end

-- An empty object for the validator: an empty Lua table would encode as a list.
local function object(t)
    if next(t) == nil then
        return table.create(0, 1)
    end
    return t
end

local DATE_PATTERN = "^[0-9]{4}-[0-9]{2}-[0-9]{2}$"

-- The schema of one value: its type, null, or an empty text (the viewer chose "no value").
local function value_schema(decl)
    local kind = type(decl) == "table" and decl.type
    if kind == "select" or kind == "string" then
        return { type = { "string", "null" } }
    elseif kind == "number" then
        return { anyOf = { { type = "number" }, { type = "null" }, { const = "" } } }
    elseif kind == "boolean" then
        return { anyOf = { { type = "boolean" }, { type = "null" }, { const = "" } } }
    elseif kind == "date" then
        return { anyOf = { { type = "string", pattern = DATE_PATTERN }, { type = "null" }, { const = "" } } }
    end
    return { type = "null" }
end

local function params_schema(decls)
    local properties = {}
    for name, decl in pairs(decls) do
        properties[name] = value_schema(decl)
    end
    return { type = "object", additionalProperties = false, properties = object(properties) }
end

-- The path of the failing place that json.validate_string reports ("/owner", "/params/owner"), or nil.
local function error_path(err)
    if err == nil then
        return nil
    end
    local kind = type(err)
    if kind == "userdata" or kind == "table" then
        local ok, details = pcall(function()
            return err:details()
        end)
        local first = ok and type(details) == "table" and type(details.errors) == "table" and details.errors[1] or nil
        if type(first) == "table" and type(first.instance_path) == "string" then
            return first.instance_path
        end
    end
    local text = tostring(err):gsub("^validation failed:%s*", "")
    return text:match("^(/[^:%s]*)")
end

-- The field of a refusal: the declared name at the failing place, else "params". An unknown name is never
-- echoed back, so a request cannot make the server print text that it chose.
local function field_of(err, decls, prefix)
    local path = error_path(err)
    if path == nil then
        return "params"
    end
    if prefix ~= "" then
        if path:sub(1, #prefix) ~= prefix then
            return "params"
        end
        path = path:sub(#prefix + 1)
    end
    local name = path:match("^/([^/]+)")
    if name ~= nil and type(decls[name]) == "table" then
        return "params." .. name
    end
    return "params"
end

local function finite(v)
    return v == v and v ~= math.huge and v ~= -math.huge
end

-- The values of a checked object. `where` is the decoded params object, `schema_at` wraps a schema for
-- the place of the object in the raw text (the object itself, or the member `params` of a body).
local function read_values(raw, where, decls, schema_at)
    local out = { present = true, values = {}, empty = {} }
    for name, decl in pairs(decls) do
        local v = where[name]
        if v == nil then
            -- Absent after decoding: JSON null, or a missing name.
            if json.validate_string(schema_at({ type = "object", required = { name } }), raw) then
                out.empty[name] = true
            end
        elseif v == "" then
            out.values[name] = v
            out.empty[name] = true
        else
            if type(decl) == "table" and decl.type == "number" and type(v) == "number" and not finite(v) then
                return refuse("params." .. name, "a number must be finite")
            end
            if type(decl) == "table" and decl.type == "date" and type(v) == "string" and not shape.valid_date(v) then
                return refuse("params." .. name, "a date must be a calendar date YYYY-MM-DD")
            end
            out.values[name] = v
        end
    end
    return out
end

function M.parse(raw, decls)
    decls = type(decls) == "table" and decls or {}
    if raw == nil or raw == "" then
        return { present = false, values = {}, empty = {} }
    end
    if type(raw) ~= "string" then
        return refuse("params", "params is not text")
    end
    if #raw > M.MAX_BYTES then
        return refuse("params", "params is too large")
    end
    local canonical, cerr = publish_keys.canonical(raw)
    if not canonical then
        return refuse("params", type(cerr) == "table" and cerr.message or "params is not valid JSON")
    end
    local ok, verr = json.validate_string(params_schema(decls), raw)
    if not ok then
        return refuse(field_of(verr, decls, ""), "params does not fit the parameters of the page")
    end
    local decoded = json.decode(raw)
    if type(decoded) ~= "table" then
        return refuse("params", "params is not a JSON object")
    end
    local out, rerr = read_values(raw, decoded, decls, function(schema)
        return schema
    end)
    if not out then
        return nil, rerr
    end
    out.text = raw
    return out
end

function M.parse_member(body, decls)
    decls = type(decls) == "table" and decls or {}
    if type(body) ~= "string" or body == "" then
        return { present = false, values = {}, empty = {} }
    end
    local canonical, cerr = publish_keys.canonical(body)
    if not canonical then
        return refuse("params", type(cerr) == "table" and cerr.message or "the body is not valid JSON")
    end
    local wrapped = { type = "object", properties = { params = params_schema(decls) } }
    local ok, verr = json.validate_string(wrapped, body)
    if not ok then
        return refuse(field_of(verr, decls, "/params"), "params does not fit the parameters of the page")
    end
    local decoded = json.decode(body)
    if type(decoded) ~= "table" then
        return refuse("params", "the body is not a JSON object")
    end
    -- A member with the value null was refused above, so a nil member is a missing member.
    local member = decoded.params
    if member == nil then
        return { present = false, values = {}, empty = {} }
    end
    if type(member) ~= "table" then
        return refuse("params", "params must be an object")
    end
    -- Counted without JSON escapes, so an action never refuses values that a read of the same tile accepts.
    local bytes = 0
    for name, value in pairs(member) do
        bytes = bytes + #tostring(name) + #tostring(value)
    end
    if bytes > M.MAX_BYTES then
        return refuse("params", "params is too large")
    end
    return read_values(body, member, decls, function(schema)
        return { type = "object", properties = { params = schema } }
    end)
end

return M
