-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Types of the inventory plugin: rows, requests and results.
local sql = require("sql")

local M = {}

type JsonObject = { [string]: unknown }
type Row = { [string]: unknown }
-- A database handle or an open transaction; statements run on either.
type Executor = sql.DB | sql.Transaction
-- The kickside.pim:scope match request PIM sends for the stock scope.
type ScopeParams = { [string]: { [string]: unknown } }
type ScopeMatchRequest = { catalog_id: string, stamp: { as_of: integer, generation: integer }, params: ScopeParams, after: string?, limit: integer }
type ScopeMatchResult = { ids: { string }, after: string? }

type Location = { location_id: string, code: string, title: string, active: boolean, created_at: string, updated_at: string }
type Stock = { product_id: string, location_id: string, on_hand: integer, reserved: integer, available: integer, updated_at: string }
type Reservation = {
    reservation_id: string, key: string, product_id: string, location_id: string, qty: integer, state: string,
    expires_at: string, ttl_seconds: integer, actor: string, created_at: string, updated_at: string,
}
-- Movement is one ledger row: the deltas it applied, the row balances after it,
-- the product's available units over every location after it, and the reorder
-- point it took the product under, when it did.
type Movement = {
    movement_id: string, key: string?, product_id: string, location_id: string, kind: string, delta_on_hand: integer,
    delta_reserved: integer, on_hand: integer, reserved: integer, product_available: integer, low_point: integer?,
    reservation_id: string?, note: string?, actor: string, at: string,
}

-- Config is the plugin's effective configuration for one catalog.
type Config = { hold_seconds: integer }

type ProductRef = { id: string?, sku: string? }
type LocationRef = { id: string?, code: string? }

type UpsertLocationRequest = { catalog_id: string, location: { id: string?, code: string, title: string, active: boolean? } }
type UpsertLocationResult = { location: Location, created: boolean }
type ListLocationsRequest = { catalog_id: string, active: boolean?, after: string?, limit: integer? }
type ListLocationsResult = { locations: { Location }, next: string? }
type StockCursor = { kind: string, product_id: string?, location_id: string?, expires_at: string?, reservation_id: string? }
type StockRequest = { catalog_id: string, product: ProductRef?, products: { string }?, location: LocationRef?, limit: integer?, after: StockCursor? }
type StockResult = { stock: { Stock }, held: { Reservation }, next: StockCursor? }
type ReceiveRequest = { catalog_id: string, key: string, product: ProductRef, location: LocationRef, qty: integer, note: string? }
type AdjustRequest = { catalog_id: string, key: string, product: ProductRef, location: LocationRef, on_hand: integer, note: string? }
type MovementResult = { movement: Movement, stock: Stock, replayed: boolean }
type ReserveRequest = { catalog_id: string, key: string, product: ProductRef, location: LocationRef, qty: integer, ttl_seconds: integer? }
type SettleRequest = { catalog_id: string, key: string?, reservation_id: string? }
type ReservationResult = { reservation: Reservation, stock: Stock, replayed: boolean }
type ListReservationsRequest = { catalog_id: string, product: ProductRef?, state: string?, after: string?, limit: integer? }
type ListReservationsResult = { reservations: { Reservation }, next: string? }
type SweepRequest = { catalog_id: string }
type SweepResult = { expired: integer }

M.JsonObject = JsonObject
M.Row = Row
M.Executor = Executor
M.ScopeParams = ScopeParams
M.ScopeMatchRequest = ScopeMatchRequest
M.ScopeMatchResult = ScopeMatchResult
M.Location = Location
M.Stock = Stock
M.Reservation = Reservation
M.Movement = Movement
M.Config = Config
M.ProductRef = ProductRef
M.LocationRef = LocationRef
M.UpsertLocationRequest = UpsertLocationRequest
M.UpsertLocationResult = UpsertLocationResult
M.ListLocationsRequest = ListLocationsRequest
M.ListLocationsResult = ListLocationsResult
M.StockCursor = StockCursor
M.StockRequest = StockRequest
M.StockResult = StockResult
M.ReceiveRequest = ReceiveRequest
M.AdjustRequest = AdjustRequest
M.MovementResult = MovementResult
M.ReserveRequest = ReserveRequest
M.SettleRequest = SettleRequest
M.ReservationResult = ReservationResult
M.ListReservationsRequest = ListReservationsRequest
M.ListReservationsResult = ListReservationsResult
M.SweepRequest = SweepRequest
M.SweepResult = SweepResult

return M
