-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The messages the engine sends to a subscription's topic (real-time contract section 5.3),
-- and the signal to everyone. Pure: they build tables. Owner: WP8 (RC1).
--
--   { v = 1, kind = "signal", seq = 7 }
--   { v = 1, kind = "alive" }
--   { v = 1, kind = "stream", seq = 42, mode = "replace", sent_at = "...", data = <result> }
--   { v = 1, kind = "stream_error", seq = 43, error = { code, input, field? } }
--
-- The relay encodes the payload of a message itself, and the runtime's JSON encoder cannot
-- write a null inside a list. A result that holds empty cells (the frame marker) therefore
-- travels as JSON text written by the engine, in `data_json` in place of `data`
-- (data point contract section 5.1). The tile helper reads both.
local frame = require("frame")

local M = {}

-- A signal. The signal to everyone has no seq.
function M.signal(seq)
    return { v = 1, kind = "signal", seq = seq }
end

-- The proof that the socket delivers, for a tile that asks for it. It is no change, so it has no seq.
function M.alive()
    return { v = 1, kind = "alive" }
end

-- A stream message with a whole result. Returns the message, or nil plus a reason when the
-- result cannot be encoded.
function M.stream(seq, sent_at, wire)
    local message = { v = 1, kind = "stream", seq = seq, mode = "replace", sent_at = sent_at }
    -- The same depth as frame.encode, so a marker that the writer would write is never left to the relay.
    if frame.contains_null(wire) then
        local text, err = frame.encode(wire)
        if err or type(text) ~= "string" then
            return nil, "the result cannot be encoded: " .. tostring(err)
        end
        message.data_json = text
    else
        message.data = wire
    end
    return message
end

-- The message that goes to a subscription whose tile cannot take the data. verdict is the
-- error of check_tiles.check_read: { tile, slot, input, field }.
function M.stream_error(seq, verdict)
    verdict = type(verdict) == "table" and verdict or {}
    local err = { code = "format_mismatch", input = verdict.input or "main" }
    if verdict.field ~= nil then
        err.field = verdict.field
    end
    if verdict.tile ~= nil then
        err.tile = verdict.tile
    end
    if verdict.slot ~= nil then
        err.slot = verdict.slot
    end
    return { v = 1, kind = "stream_error", seq = seq, error = err }
end

return M
