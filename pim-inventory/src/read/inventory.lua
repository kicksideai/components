-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Inventory read methods: location listing, stock queries and reservation reads.
local component = require("component")
local access = require("access")
local consts = require("consts")
local store = require("store")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

local L = consts.LIMITS

function M.list_locations(input: unknown): (types.ListLocationsResult?, error?)
    local _, err = access.admit("list_locations", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.ListLocationsRequest
    local limit: integer = r.limit or L.page
    if limit < 1 or limit > L.page then return nil, access.invalid("limit must be 1.." .. L.page) end
    return store.read(function(db: persist_types.Executor): (types.ListLocationsResult?, error?)
        local rows, lerr = store.locations(db, r.catalog_id, r.active == true, r.after, limit + 1)
        if lerr or not rows then return nil, lerr end
        local next: string? = nil
        if #rows > limit then
            rows[limit + 1] = nil
            next = rows[limit].code
        end
        return { locations = rows, next = next }, nil
    end)
end

function M.get_stock(input: unknown): (types.StockResult?, error?)
    local _, err = access.admit("get_stock", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.StockRequest
    local ids: { string } = {}
    if r.product then
        local p, perr = access.product_of(r.catalog_id, r.product)
        if perr or not p then return nil, perr end
        ids[1] = p.product_id
    elseif r.products then
        if #r.products > L.page then return nil, access.invalid("at most " .. L.page .. " products per read") end
        for _, id in ipairs(r.products) do
            local product, perr = access.product_of(r.catalog_id, { id = id })
            if perr or not product then return nil, perr end
            ids[#ids + 1] = product.product_id
        end
    else
        return nil, access.invalid("product or products required")
    end
    local limit: integer = r.limit or L.page
    if limit < 1 or limit > L.page then return nil, access.invalid("limit must be 1.." .. L.page) end
    return store.read(function(db: persist_types.Executor): (types.StockResult?, error?)
        local location_id: string? = nil
        if r.location then
            local l, lerr = access.location_of(db, r.catalog_id, r.location)
            if lerr or not l then return nil, lerr end
            location_id = l.location_id
        end
        local stocks: { types.Stock } = {}
        if not r.after or r.after.kind == "stock" then
            local rows, serr = store.stock_rows(db, r.catalog_id, ids, location_id, limit + 1, r.after)
            if serr or not rows then return nil, serr end
            stocks = rows
            if #stocks > limit then
                stocks[limit + 1] = nil
                local last = stocks[limit]
                return { stock = stocks, held = {}, next = { kind = "stock", product_id = last.product_id, location_id = last.location_id } }, nil
            end
        end
        local after = r.after and r.after.kind == "held" and r.after or nil
        local remaining: integer = limit - #stocks
        local held, herr = store.held_of_products(db, r.catalog_id, ids, remaining + 1, after, location_id)
        if herr or not held then return nil, herr end
        local next: types.StockCursor? = nil
        if #held > remaining then
            held[remaining + 1] = nil
            if remaining == 0 then
                local last = stocks[#stocks]
                next = { kind = "stock", product_id = last.product_id, location_id = last.location_id }
            else
                local last = held[remaining]
                next = { kind = "held", expires_at = last.expires_at, reservation_id = last.reservation_id }
            end
        end
        return { stock = stocks, held = held, next = next }, nil
    end)
end

function M.get_reservation(input: unknown): ({ reservation: types.Reservation }?, error?)
    local _, err = access.admit("get_reservation", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.SettleRequest
    return store.read(function(db: persist_types.Executor): ({ reservation: types.Reservation }?, error?)
        local found, ferr = access.find_reservation(db, r.catalog_id, r.key, r.reservation_id)
        if ferr then return nil, ferr end
        if not found then return nil, errors.new({ details = { code = "reservation_not_found" }, kind = errors.NOT_FOUND, message = "reservation not found" }) end
        return { reservation = found }, nil
    end)
end

function M.list_reservations(input: unknown): (types.ListReservationsResult?, error?)
    local _, err = access.admit("list_reservations", input, component.ACCESS.READ)
    if err then return nil, err end
    local r = input :: types.ListReservationsRequest
    local limit = r.limit or 50
    if limit < 1 or limit > L.page then return nil, access.invalid("limit must be 1.." .. L.page) end
    if r.state ~= nil and not consts.STATES[r.state :: string] then return nil, access.invalid("unknown state " .. tostring(r.state)) end
    local product_id: string? = nil
    if r.product then
        local p, perr = access.product_of(r.catalog_id, r.product)
        if perr or not p then return nil, perr end
        product_id = p.product_id
    end
    return store.read(function(db: persist_types.Executor): (types.ListReservationsResult?, error?)
        local rows, lerr = store.reservations(db, r.catalog_id, product_id, r.state, r.after, limit)
        if lerr or not rows then return nil, lerr end
        local next: string? = nil
        if #rows > limit then
            rows[limit + 1] = nil
            next = rows[limit].reservation_id
        end
        return { reservations = rows, next = next }, nil
    end)
end

return M
