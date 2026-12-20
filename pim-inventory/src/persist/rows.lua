-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- SQL row decoding returns native errors through the persistence result slot.
local sql = require("sql")
local types = require("types")
local M = {}

function M.check(row: types.Row, texts: { string }, integers: { string }): error?
    for _, column in ipairs(texts) do
        if type(row[column]) ~= "string" then
            return errors.new({ kind = errors.INTERNAL, retryable = false, message = "inventory row lacks text " .. column,
                details = { code = "row_corrupt", column = column } })
        end
    end
    for _, column in ipairs(integers) do
        local raw = row[column]
        local value = type(raw) == "string" and tonumber(raw) or raw
        if type(value) ~= "number" or value ~= math.floor(value) then
            return errors.new({ kind = errors.INTERNAL, retryable = false, message = "inventory row lacks integer " .. column,
                details = { code = "row_corrupt", column = column } })
        end
        row[column] = math.floor(value)
    end
    return nil
end

function M.text(row: types.Row, column: string): string return row[column] :: string end
function M.int(row: types.Row, column: string): integer return row[column] :: integer end
function M.maybe(row: types.Row, column: string): string?
    local value = row[column]
    if type(value) == "string" and value ~= "" then return value :: string end
    return nil
end
local text, int, maybe = M.text, M.int, M.maybe

function M.location(row: types.Row): (types.Location?, error?)
    local err = M.check(row, { "location_id", "code", "title", "created_at", "updated_at" }, { "active" })
    if err then return nil, err end
    return { location_id = text(row, "location_id"), code = text(row, "code"), title = text(row, "title"), active = int(row, "active") == 1,
        created_at = text(row, "created_at"), updated_at = text(row, "updated_at") }, nil
end

function M.stock(row: types.Row): (types.Stock?, error?)
    local err = M.check(row, { "product_id", "location_id", "updated_at" }, { "on_hand", "reserved", "available" })
    if err then return nil, err end
    return { product_id = text(row, "product_id"), location_id = text(row, "location_id"), on_hand = int(row, "on_hand"),
        reserved = int(row, "reserved"), available = int(row, "available"), updated_at = text(row, "updated_at") }, nil
end

function M.reservation(row: types.Row): (types.Reservation?, error?)
    local err = M.check(row, { "reservation_id", "key", "product_id", "location_id", "state", "expires_at", "actor", "created_at", "updated_at" }, { "qty", "ttl_seconds" })
    if err then return nil, err end
    return { reservation_id = text(row, "reservation_id"), key = text(row, "key"), product_id = text(row, "product_id"),
        location_id = text(row, "location_id"), qty = int(row, "qty"), ttl_seconds = int(row, "ttl_seconds"), state = text(row, "state"), expires_at = text(row, "expires_at"),
        actor = text(row, "actor"), created_at = text(row, "created_at"), updated_at = text(row, "updated_at") }, nil
end

function M.movement(row: types.Row): (types.Movement?, error?)
    local err = M.check(row, { "movement_id", "product_id", "location_id", "kind", "actor", "at" }, { "delta_on_hand", "delta_reserved", "on_hand", "reserved", "product_available" })
    if err then return nil, err end
    local low = row.low_point
    local low_point: integer? = nil
    if low ~= nil and low ~= sql.NULL then
        local lerr = M.check(row, {}, { "low_point" })
        if lerr then return nil, lerr end
        low_point = int(row, "low_point")
    end
    return { movement_id = text(row, "movement_id"), key = maybe(row, "key"), product_id = text(row, "product_id"),
        location_id = text(row, "location_id"), kind = text(row, "kind"), delta_on_hand = int(row, "delta_on_hand"),
        delta_reserved = int(row, "delta_reserved"), on_hand = int(row, "on_hand"), reserved = int(row, "reserved"),
        product_available = int(row, "product_available"), low_point = low_point,
        reservation_id = maybe(row, "reservation_id"), note = maybe(row, "note"), actor = text(row, "actor"), at = text(row, "at") }, nil
end

return M
