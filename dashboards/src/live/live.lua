-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The backend helper that module authors call where their data changes
-- (real-time contract section 6). Owner: WP8 (RC1).
--
--   local live = require("live")
--   live.signal("app.orders:by_region", { region = "north" })        -- "this point changed"
--   live.push("app.metrics:queue_length", { queue = "mail" }, data)  -- a stream, audience page
--   live.push("app.metrics:my_jobs", {}, data, { user = user_id })   -- a stream, audience viewer
--   live.topic("app.orders:by_region", { region = "north" })         -- the topic of a signal to everyone
--
-- Each function returns a result table, or nil plus an error table { code, message, field? }.
-- Nobody builds topics or finds hubs by hand. A refused call sends nothing.
-- The caller needs the rights to look up and send to processes, and to listen for the answer.
local check_points = require("check_points")
local shape = require("shape")
local topic_lib = require("live_topic")
local client = require("live_client")
local registry_scope = require("registry_scope")

local M = {}

M.CENTRAL_HUB = "wippy.central"

local function err(code, message, field)
    return nil, { code = code, message = message, field = field }
end

local function is_table(v)
    return type(v) == "table"
end

local function declaration(point_id)
    local decl = check_points.point_decl(point_id)
    if not decl then
        return nil, "the point is not declared"
    end
    local ok, why = topic_lib.check_declaration(decl.meta)
    if not ok then
        return nil, "the live declaration of the point is not valid: " .. tostring(why)
    end
    return decl
end

-- The schema a signal to everyone checks its arguments with: only the public_args, each with its
-- type from args_schema, none required and no other key allowed.
local function public_schema(args_schema, public_args)
    args_schema = is_table(args_schema) and args_schema or {}
    local declared = is_table(args_schema.properties) and args_schema.properties or {}
    local properties = {}
    for _, name in ipairs(public_args or {}) do
        properties[name] = declared[name] or {}
    end
    local schema = { type = "object", additionalProperties = false, properties = properties }
    for _, key in ipairs({ "$defs", "definitions" }) do
        if args_schema[key] ~= nil then
            schema[key] = args_schema[key]
        end
    end
    return schema
end

local function ask(op, fields)
    local reply, cerr = client.call(op, fields)
    if not reply then
        return err("unavailable", tostring(cerr))
    end
    if reply.error then
        return err(reply.error, reply.message or reply.error, reply.field)
    end
    return reply
end

-- The topic of a signal to everyone (audience: all) for these arguments.
function M.topic(point_id, args)
    local decl, why = declaration(point_id)
    if not decl then
        return err("undeclared", why)
    end
    local signal = is_table(decl.meta.live) and decl.meta.live.signal or nil
    if not is_table(signal) or signal.audience ~= "all" then
        return err("no_topic", "the point declares no signal to everyone")
    end
    local topic, bad = topic_lib.fill(signal.topic, args, signal.public_args)
    if not topic then
        return err("topic_arg", "the argument '" .. tostring(bad) .. "' cannot be part of a topic", tostring(bad))
    end
    return topic
end

-- A signal for a point. audience all: one message to the central hub; only the public_args are
-- checked and allowed. audience viewers: a message to every subscription of this point with these
-- arguments (opts.user: only that user's), checked against the whole args_schema.
function M.signal(point_id, args, opts)
    args = is_table(args) and args or {}
    local decl, why = declaration(point_id)
    if not decl then
        return err("undeclared", why)
    end
    local live = is_table(decl.meta.live) and decl.meta.live or nil
    local signal = live and is_table(live.signal) and live.signal or nil
    if not signal then
        return err("no_signal", "the point declares no signal")
    end
    local schema = decl.meta.args_schema
    if signal.audience == "all" then
        schema = public_schema(schema, signal.public_args)
    end
    local valid, vwhy = shape.validates(schema, topic_lib.object(args))
    if not valid then
        return err("invalid_args", "the arguments do not match the point: " .. tostring(vwhy))
    end
    if signal.audience == "all" then
        local topic, terr = M.topic(point_id, args)
        if not topic then
            return nil, terr
        end
        local hub = registry_scope.lookup_central_hub(M.CENTRAL_HUB)
        if not hub then
            return err("unavailable", "the relay hub " .. M.CENTRAL_HUB .. " is not running")
        end
        local sent, serr = process.send(hub, topic, { v = 1, kind = "signal" })
        if not sent then
            return err("unavailable", "cannot send the signal: " .. tostring(serr))
        end
        return { topic = topic, delivered = 1 }
    end
    return ask("signal", { point_id = point_id, args = args, user = is_table(opts) and opts.user or nil })
end

-- A stream push. The checks, the sequence number and the sending are done by the subscription service.
function M.push(point_id, args, payload, opts)
    local decl, why = declaration(point_id)
    if not decl then
        return err("undeclared", why)
    end
    local live = is_table(decl.meta.live) and decl.meta.live or nil
    if not live or not is_table(live.stream) then
        return err("no_stream", "the point declares no stream")
    end
    if payload == nil then
        return err("format_mismatch", "the payload is missing")
    end
    return ask("push", {
        point_id = point_id,
        args = is_table(args) and args or {},
        payload = payload,
        user = is_table(opts) and opts.user or nil,
    })
end

return M
