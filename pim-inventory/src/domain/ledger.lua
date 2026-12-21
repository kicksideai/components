-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Pure stock ledger arithmetic, replay checks and state transitions.
local types = require("types")

local M = {}

type SettleDecision = { replay: boolean, delta_on_hand: integer?, kind: string? }
M.SettleDecision = SettleDecision

local function invalid(code: string, message: string, details: types.JsonObject?): error
    local d: types.JsonObject = details or {}
    d.code = code
    return errors.new({ kind = errors.INVALID, message = message, details = d })
end

local function conflict(code: string, message: string): error
    return errors.new({ kind = errors.CONFLICT, message = message, details = { code = code } })
end

-- apply_deltas updates a stock row's balances in place for one movement.
function M.apply_deltas(s: types.Stock, delta_on_hand: integer, delta_reserved: integer, now: string)
    s.on_hand = s.on_hand + delta_on_hand
    s.reserved = s.reserved + delta_reserved
    s.available = s.on_hand - s.reserved
    s.updated_at = now
end

-- low_point returns the reorder point when a movement crosses below it.
function M.low_point(delta_on_hand: integer, delta_reserved: integer, available: integer, reorder_point: integer?): integer?
    local delta_available = delta_on_hand - delta_reserved
    if reorder_point and reorder_point > 0 and delta_available < 0 and available < reorder_point and available - delta_available >= reorder_point then
        return reorder_point
    end
    return nil
end

function M.check_receive_replay(m: types.Movement, key: string, product_id: string, location_id: string, kind: string, delta: integer, note: string?): error?
    if m.product_id ~= product_id or m.location_id ~= location_id or m.kind ~= kind or m.delta_on_hand ~= delta or m.note ~= note then
        return conflict("idempotency_mismatch", "key " .. key .. " was used with a different request")
    end
    return nil
end

function M.check_adjust_replay(prior: types.Movement, key: string, product_id: string, location_id: string, on_hand: integer, note: string?): error?
    if prior.product_id ~= product_id or prior.location_id ~= location_id or prior.kind ~= "adjust" or prior.on_hand ~= on_hand or prior.note ~= note then
        return conflict("idempotency_mismatch", "key " .. key .. " was used with a different request")
    end
    return nil
end

function M.check_adjust(on_hand: integer, reserved: integer): error?
    if on_hand < reserved then
        return invalid("reserved_exceeds", "on_hand " .. on_hand .. " is below the " .. reserved .. " units held", { reserved = reserved })
    end
    return nil
end

function M.check_reserve_replay(prior: types.Reservation, key: string, product_id: string, location_id: string, qty: integer, ttl_seconds: integer): error?
    if prior.product_id ~= product_id or prior.location_id ~= location_id or prior.qty ~= qty or prior.ttl_seconds ~= ttl_seconds then
        return conflict("idempotency_mismatch", "key " .. key .. " was used with a different request")
    end
    return nil
end

function M.check_reserve(available: integer, qty: integer): error?
    if available < qty then
        return invalid("insufficient_stock", "only " .. available .. " of " .. qty .. " units available", { available = available })
    end
    return nil
end

-- settle_decision determines whether a reservation settlement replays, fails or writes a movement.
function M.settle_decision(current: types.Reservation, state: string): (SettleDecision?, error?)
    if current.state == state then return { replay = true }, nil end
    if current.state == "expired" then
        if state == "released" then return { replay = true }, nil end
        return nil, invalid("reservation_expired", "reservation expired at " .. current.expires_at, { expires_at = current.expires_at })
    end
    if current.state ~= "held" then
        return nil, conflict("reservation_settled", "reservation is already " .. current.state)
    end
    return {
        replay = false,
        delta_on_hand = state == "committed" and -current.qty or 0,
        kind = state == "committed" and "commit" or "release",
    }, nil
end

function M.release_decision(expires_at: string, now: string): (string, string, boolean)
    local expired = expires_at <= now
    return expired and "expired" or "released", expired and "expire" or "release", expired
end

return M
