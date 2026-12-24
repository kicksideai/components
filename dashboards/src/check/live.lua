-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Real-time checks of a tile's inputs at publication (real-time contract sections 8 and 9,
-- tile contract section 7). Owner: WP8 (RC1).
local topic = require("live_topic")
local util = require("check_util")
local entries = require("entries")

local M = {}

local fail, is_table = util.fail, util.is_table

-- The stream part of a tile type's claim, from the descriptor entry the check gets. The
-- descriptor is read from any of these places, so the check works for a claim on a
-- view.component entry (tile contract section 2) and for a flat descriptor:
--   meta.stream, meta.descriptor.stream, meta.implements[i].descriptor.stream, stream
local function stream_claim(descriptor)
    if not is_table(descriptor) then
        return nil
    end
    local meta = is_table(descriptor.meta) and descriptor.meta or descriptor
    if is_table(meta.stream) then
        return meta.stream
    end
    if is_table(meta.descriptor) and is_table(meta.descriptor.stream) then
        return meta.descriptor.stream
    end
    if is_table(meta.implements) then
        for _, claim in pairs(meta.implements) do
            if is_table(claim) and is_table(claim.descriptor) and is_table(claim.descriptor.stream) then
                return claim.descriptor.stream
            end
        end
    end
    return nil
end

local function has_mode(modes, mode)
    if not is_table(modes) then
        return false
    end
    for _, m in ipairs(modes) do
        if m == mode then
            return true
        end
    end
    return false
end

-- The page tile's `live` object: only { "stream": true | false }.
local function check_tile_live(tile_id, live)
    if live == nil then
        return true
    end
    if not is_table(live) then
        return fail("invalid_spec", "tile '" .. tostring(tile_id) .. "': live must be an object")
    end
    for key, value in pairs(live) do
        if key ~= "stream" then
            return fail("invalid_spec", "tile '" .. tostring(tile_id) .. "': live has no field '" .. tostring(key) .. "'")
        end
        if type(value) ~= "boolean" then
            return fail("invalid_spec", "tile '" .. tostring(tile_id) .. "': live.stream must be true or false")
        end
    end
    return true
end

-- tile_id: the tile's id; tile: the tile in the page spec; point_decl: the
-- declaration entry of the point that feeds the input; descriptor: the tile
-- type's descriptor entry; input: the input name. Called once for every tile input.
-- Returns true, or nil plus { code, message }.
--
-- A page that binds a stream point to a tile input whose claim cannot take the point's
-- stream mode is refused, unless the page tile sets "live": { "stream": false }: the tile
-- then uses signals or timed refresh. A point whose live declaration is malformed is refused.
function M.validate_tile_live(tile_id, tile, point_decl, descriptor, input)
    local ok, err = check_tile_live(tile_id, is_table(tile) and tile.live or nil)
    if not ok then
        return nil, err
    end
    local meta = is_table(point_decl) and point_decl.meta
    if not is_table(meta) or meta.live == nil then
        return true
    end
    local declared, why = topic.check_declaration(meta)
    if not declared then
        return fail("invalid_spec", "tile '" .. tostring(tile_id) .. "': the live declaration of the point is not valid: " .. tostring(why))
    end
    -- A version function must exist, and it must be a function. A caller who may not read the entry is not told:
    -- the check then passes, and the read tells the tile when the function cannot run (live contract section 12).
    local version = meta.live.version
    if type(version) == "string" then
        local entry, lookup = entries.get(version)
        if not entry and lookup == "missing" then
            return fail("invalid_spec", "tile '" .. tostring(tile_id) .. "': the version function '" .. version .. "' of the point is not declared")
        end
        if entry and not (type(entry.kind) == "string" and entry.kind:match("^function%.")) then
            return fail("invalid_spec", "tile '" .. tostring(tile_id) .. "': the version '" .. version .. "' of the point is not a function")
        end
    end
    local stream = meta.live.stream
    if not is_table(stream) then
        return true
    end
    if is_table(tile) and is_table(tile.live) and tile.live.stream == false then
        return true
    end
    local mode = stream.mode or "replace"
    local claim = stream_claim(descriptor)
    local accepted = claim ~= nil and has_mode(claim.modes, mode) and (claim.input == nil or claim.input == input)
    if not accepted then
        return fail("format_mismatch", "tile '" .. tostring(tile_id) .. "': input '" .. tostring(input)
            .. "' cannot take the stream (mode " .. mode .. ") of its point; set \"live\": { \"stream\": false } on the tile to use signals or timed refresh")
    end
    return true
end

return M
